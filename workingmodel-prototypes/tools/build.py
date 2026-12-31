"""Build static, offline-capable prototypes from all human working models."""
from pathlib import Path
import html
import json
import re
import textwrap
from catalog import CATALOG, BRANCHES
from editors import EDITORS, editor_for
from help_content import enrich
from execution_contracts import attach_execution

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT.parent / 'workingmodel'


def plain(value):
    return value.replace('**', '').replace('*', '').strip()


def section(source, number):
    match = re.search(rf'^## {number}\. .*?\n(.*?)(?=^## |\Z)', source, re.M | re.S)
    return match.group(1).strip().strip('-').strip() if match else ''


def parse(path, index):
    source = path.read_text(encoding='utf-8')
    blocks = list(re.finditer(r'^### Step (\d+) - (.*?)\n(.*?)(?=^### Step |^## |\Z)', source, re.M | re.S))
    assert len(blocks) == len(CATALOG[index]) == 7, path
    steps = []
    for i, match in enumerate(blocks):
        heading, body = match[2], match[3].strip().strip('-').strip()
        role = re.search(r' \((.*?)\)$', heading)
        title = heading[:role.start()] if role else heading
        output = re.search(r'\*\*Produces:\*\* (.*?)(?: \*\*Hands to:\*\*|\n|$)', body)
        assert output, (path, i)
        activity = [plain(line.lstrip('- ').strip()) for line in body.splitlines()
                    if line.strip() and not line.startswith('---') and '**Produces:**' not in line]
        steps.append(enrich(dict(number=i+1, title=title, owner=role[1] if role else 'Workflow owner',
                          output=plain(output[1]).rstrip('.'), activities=activity,
                          sourceLine=source[:match.start()].count('\n')+1, editor=editor_for(index+1,i), **CATALOG[index][i])))
    title = source.splitlines()[0][2:].split(' - The Human')[0]
    return dict(number=index+1, slug=path.stem, title=title,
                goal=plain(re.search(r'What it achieves:\*\* (.*)', source)[1]),
                sourceFile=path.name, source=source, steps=steps,
                sections={str(n): section(source, n) for n in [1, 2, 4, 5, 6, 7, 8]},
                branches=[dict(fromStep=a, to=b, condition=c) for a,b,c in BRANCHES[index+1]])


def mermaid(flow):
    def clean(value):
        return value.replace('&', 'and').replace('"', "'").replace('<', '').replace('>', '')
    lines = ['flowchart TD', f'  IN(["Stage {flow["number"]}: incoming brief / previous stage artifact"])']
    for step in flow['steps']:
        label = f'{step["number"]}. {step["title"]}<br/>Owner: {step["owner"]}<br/>Output: {step["output"]}'
        lines.append(f'  S{step["number"]}["{clean(label).replace("br/", "<br/>")}"]')
        lines.append('  G'+str(step['number'])+'{"Required inputs + records + human review complete?"}')
    lines += ['  IN --> S1']
    for step in flow['steps']:
        n = step['number']
        lines += [f'  S{n} --> G{n}', f'  G{n} -->|"No: correct this step"| S{n}',
                  f'  G{n} -->|"Yes: approve output"| '+(f'S{n+1}' if n < 7 else 'OUT')]
    next_label = 'Relationship maintained; expansion returns to Stage 4 / 5' if flow['number'] == 15 else f'Approved artifact to Stage {flow["number"]+1}'
    lines += [f'  OUT(["{next_label}"])']
    targets = {b['to'] for b in flow['branches']}
    for target in sorted(targets):
        if target in ['STOP', 'HOLD']:
            lines += [f'  {target}(["{"Stop / exclude; preserve evidence" if target == "STOP" else "Hold / nurture; do not advance"}"])']
        elif target.startswith('STAGE'):
            lines += [f'  {target}(["Return to Stage {target[5:]}"])']
    for branch in flow['branches']:
        lines += [f'  S{branch["fromStep"]} -.->|"{clean(branch["condition"])}"| {branch["to"]}']
    lines += ['  classDef step fill:#f0f5ff,stroke:#4966dd,color:#17223b;',
              '  class '+','.join(f'S{n}' for n in range(1,8))+' step;']
    return '\n'.join(lines)+'\n'


def svg_chart(flow):
    """Render a real vector chart without relying on a Mermaid CDN."""
    esc = html.escape
    width, height = 1440, 1730
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc">',
             f'<title id="title">{esc(flow["title"])} workflow</title>',
             '<desc id="desc">Seven human-owned steps, artifact handoffs, approval gate, and labeled exception routes.</desc>',
             '<defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#596b91"/></marker></defs>',
             '<style>text{font-family:Segoe UI,Arial,sans-serif;fill:#192744}.small{font-size:14px;fill:#52627f}.title{font-size:25px;font-weight:700}.node{fill:#fff;stroke:#cad5e7;stroke-width:1.5}.edge{fill:none;stroke:#596b91;stroke-width:1.8;marker-end:url(#arrow)}.back{fill:none;stroke:#b17c30;stroke-width:1.5;stroke-dasharray:6 4;marker-end:url(#arrow)}</style>',
             f'<rect width="{width}" height="{height}" fill="#f4f7fc"/>',
             f'<text x="40" y="48" class="title">{flow["number"]:02d} · {esc(flow["title"])}</text>',
             '<text x="40" y="78" class="small">Source-derived process · each approved output becomes the next step’s input · all execution is simulated</text>',
             '<rect x="230" y="105" width="750" height="52" rx="26" fill="#e4ecff"/>',
             '<text x="250" y="137">INPUT · Leadership brief / approved previous-stage handoff</text>']
    for step in flow['steps']:
        n = step['number']; y = 195 + (n-1)*180
        parts += [f'<path class="edge" d="M605 {157 if n == 1 else y-40} V{y}"/>',
                  f'<a href="index.html#step-{n}" target="_top"><rect class="node" x="230" y="{y}" width="750" height="140" rx="12"/>',
                  f'<text x="250" y="{y+28}" font-size="19" font-weight="700">{n}. {esc(step["title"])}</text>',
                  f'<text x="250" y="{y+52}" class="small">Owner: {esc(step["owner"])}</text>']
        for j, line in enumerate(textwrap.wrap('OUTPUT: '+step['output'], width=91)):
            parts += [f'<text x="250" y="{y+77+j*19}" class="small">{esc(line)}</text>']
        parts += [f'<text x="250" y="{y+121}" class="small">Gate: required fields + record rows + evidence review + explicit approval</text></a>']
        branches = [b for b in flow['branches'] if b['fromStep'] == n]
        for bidx, branch in enumerate(branches):
            bx = 1000; by = y+12+bidx*44
            for j, line in enumerate(textwrap.wrap(branch['condition'], width=44)):
                parts += [f'<text x="{bx}" y="{by+j*16}" class="small">{esc(line)}</text>']
            target = branch['to']
            if re.fullmatch(r'S\d', target):
                ty = 265 + (int(target[1:])-1)*180; lane = 65+bidx*37
                parts += [f'<path class="back" d="M230 {y+70+bidx*10} H{lane} V{ty} H230"/>',
                          f'<text x="{lane+5}" y="{y+65+bidx*17}" class="small">↩ {esc(target)}</text>']
            else:
                parts += [f'<path class="back" d="M980 {by+6} H990"/>']
    parts += ['<path class="edge" d="M605 1415 V1470"/>',
              '<path d="M605 1470 L780 1520 L605 1570 L430 1520 Z" fill="#e4ecff" stroke="#4966dd"/>',
              '<text x="496" y="1518" font-size="16">Final human approval</text>',
              '<text x="510" y="1540" class="small">All gates satisfied?</text>',
              '<path class="edge" d="M605 1570 V1620"/>',
              '<text x="618" y="1597" class="small">Yes</text>',
              '<rect x="230" y="1620" width="750" height="60" rx="25" fill="#dff3e9"/>',
              f'<text x="250" y="1657">{esc("OUTPUT · Expansion hand-back → Stage 4 / 5" if flow["number"] == 15 else "OUTPUT · Approved handoff → Stage "+str(flow["number"]+1))}</text>',
              '<path class="back" d="M430 1520 H180 V1345 H230"/>',
              '<text x="205" y="1500" class="small">No: rework / hold</text>', '</svg>']
    palette = {'#f4f7fc':'#f5f7fa', '#192744':'#29394c', '#52627f':'#64758b',
               '#cad5e7':'#d4dfe9', '#596b91':'#607e98', '#e4ecff':'#eaf2f8',
               '#4966dd':'#486d8d', '#dff3e9':'#e8f2ec'}
    rendered = '\n'.join(parts)
    for old, new in palette.items():
        rendered = rendered.replace(old, new)
    return rendered


def page(title, scripts, body='', stylesheet='../shared/styles.css'):
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#202b3b"><title>{html.escape(title)} · Slate</title>
<link rel="stylesheet" href="{stylesheet}"><link rel="stylesheet" href="{stylesheet.replace('styles.css','artifact-editors.css')}"><link rel="stylesheet" href="{stylesheet.replace('styles.css','slate.css')}"></head><body>{body}
<noscript>This interactive prototype requires JavaScript. The flowchart and source Markdown remain readable without it.</noscript>
{''.join(f'<script src="{s}"></script>' for s in scripts)}</body></html>'''


def build():
    sources = sorted(SOURCES.glob('*.md'))
    assert len(sources) == len(CATALOG) == len(EDITORS) == 15
    assert all(len(steps)==7 for steps in EDITORS)
    flows = [parse(path, i) for i,path in enumerate(sources)]
    tool_registry = attach_execution(flows)
    manifest = [dict(number=f['number'], slug=f['slug'], title=f['title'], goal=f['goal'], steps=len(f['steps'])) for f in flows]
    (ROOT/'shared').mkdir(exist_ok=True)
    (ROOT/'shared'/'manual-tools.js').write_text('window.SLATE_TOOLS = '+json.dumps(tool_registry,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
    (ROOT/'shared'/'manifest.js').write_text('window.WORKFLOW_MANIFEST = '+json.dumps(manifest, ensure_ascii=False, indent=2)+';\n', encoding='utf-8')
    help_data = {str(f['number']): {str(s['number']): dict(title=s['editor']['title'], output=s['outputHelp'], records=s['recordsHelp'],
                 fields={v['label']:v['help'] for v in s['fields']}, columns=dict(zip(s['columns'],s['columnHelp'])))
                 for s in f['steps']} for f in flows}
    (ROOT/'shared'/'help-data.js').write_text('window.SLATE_HELP = '+json.dumps(help_data,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
    for flow in flows:
        folder = ROOT / flow['slug']; folder.mkdir(exist_ok=True)
        for step in flow['steps']:
            step['input'] = flow['steps'][step['number']-2]['output'] if step['number'] > 1 else plain(flow['sections']['2'])
        (folder/'workflow.js').write_text('window.WORKFLOW = '+json.dumps(flow, ensure_ascii=False, indent=2)+';\n', encoding='utf-8')
        (folder/'index.html').write_text(page(flow['title'], ['../shared/manifest.js', 'workflow.js', '../shared/help-data.js', '../shared/help.js', '../shared/artifact-model.js', '../shared/execution-core.js', '../shared/core.js', '../shared/manual-tools.js', '../shared/execution-ui.js', '../shared/artifact-editors.js', '../shared/app.js'], '<div id="app"></div><div id="toast" role="status" aria-live="polite"></div>'), encoding='utf-8')
        (folder/'source.md').write_text(flow['source'], encoding='utf-8')
        chart = mermaid(flow)
        (folder/'flowchart.mmd').write_text(chart, encoding='utf-8')
        (folder/'flowchart.svg').write_text(svg_chart(flow), encoding='utf-8')
        (folder/'flowchart.html').write_text(page(flow['title']+' flowchart', [], f'<main class="chart-page"><a href="index.html">← Back to application</a><h1>{html.escape(flow["title"])}</h1><p>Open the vector chart for full-size detail. Dashed paths show rework and exceptions.</p><p><a href="flowchart.svg">Open SVG</a> · <a href="flowchart.mmd" download>Download Mermaid source</a></p><object type="image/svg+xml" data="flowchart.svg" aria-label="Detailed workflow chart"><a href="flowchart.svg">View chart</a></object></main>'), encoding='utf-8')
        rows = '\n'.join(f'| {s["number"]}. {s["title"]} | {s["owner"]} | {s["output"]} |' for s in flow['steps'])
        tool_rows = '\n'.join(f'| {s["number"]}. {s["title"]} | {s["editor"]["kind"]} | {s["editor"]["title"]} | {s["editor"]["instructions"]} |' for s in flow['steps'])
        (folder/'ARTIFACT-UI.md').write_text(f'''# {flow['title']} — artifact creation interfaces

Every step has a working authoring tool, not just a description of the intended output.
Open `index.html#step-1` to read the artifact overview. The small creation-tool link opens `index.html#step-1/tool`. Each of the seven steps uses this same overview → tool → output pattern.

| Step | UI type | Artifact workspace | How the human uses it |
|---|---|---|---|
{tool_rows}

All tools edit the same persisted workflow state. Draft Markdown export includes the entered fields, records and notes. Visual designs and prototypes persist nodes and explicit connections in the approved artifact; SVG exports are standalone. Record import maps actual upstream columns into selected target fields without silently overwriting current work. Human review is always separate from artifact creation.
''', encoding='utf-8')
        (folder/'README.md').write_text(f'''# {flow['title']} — interactive dummy application

Source: `../../workingmodel/{flow['sourceFile']}` (unmodified; complete reference copy in `source.md`).

Open `index.html` from the local server described in the parent README. Slate opens each step with a clean, final-form artifact overview. Follow the small creation-tool link to edit fields, records and designs, then use Save & view artifact to return. Draft previews are not approvals. Example data is fictional and never signifies real research, outreach, consent, signatures, or implementation.

## Step coverage

| Step | Human owner | Output |
|---|---|---|
{rows}

## Diagrams

See `ARTIFACT-UI.md` for the seven step-specific authoring tools and instructions.

- `flowchart.html`: readable rendered chart, with links to steps.
- `flowchart.svg`: standalone vector chart; no internet or renderer required.
- `flowchart.mmd`: editable Mermaid diagram with approval gates and exception routes.

## Detailed workflow

```mermaid
{chart}```

## Interaction notes

Load a fictional example into each step or enter your own dummy data. Save drafts freely; approve only after reviewing the input and source guidance. Approved outputs carry field values, table records, upstream lineage and review rationale. Later steps require current upstream approval; changing earlier work invalidates downstream approvals without deleting their records. Use the review/rework action to reopen prior work and retain history.

The final handoff is explicitly published to the next lifecycle application. All progress stays in this browser on this origin. Export JSON for a backup. Run the parent test suite for coverage and business-rule validation.
''', encoding='utf-8')
    (ROOT/'index.html').write_text(page('Customer lifecycle', ['shared/manifest.js', 'shared/artifact-model.js', 'shared/execution-core.js', 'shared/core.js', 'shared/portal.js'], '<div id="app"></div>', 'shared/styles.css'), encoding='utf-8')
    coverage='\n'.join(f'| {f["number"]} | {s["number"]} | {s["editor"]["kind"]} | {s["editor"]["title"]} | {s["output"]} |' for f in flows for s in f['steps'])
    (ROOT/'ARTIFACT-UI-COVERAGE.md').write_text('# All 105 artifact authoring workspaces\n\n| Stage | Step | UI tool | Workspace | Produced artifact |\n|---|---|---|---|---|\n'+coverage+'\n',encoding='utf-8')
    print(f'Built {len(flows)} applications, {sum(len(f["steps"]) for f in flows)} step contracts, and 15 SVG/Mermaid flowcharts.')


if __name__ == '__main__':
    build()