"""Produce exactly 15 concise human-only workflow guides. No application imports."""
from pathlib import Path
import re
from condensed_actions import steps
from procedures import PROCEDURES
from tool_registry import TOOLS

ROOT=Path(__file__).resolve().parents[1]
SOURCE=ROOT.parent/'workingmodel'
OUT=ROOT/'condensed-workflows'

# Brainstorming deliberately includes light external idea discovery, before
# the deeper validation in Step 4. No search or source content is invented.
TOOL_OVERRIDES={(1,2):['search','website','board','sheets']}

def parse(path):
    text=path.read_text(encoding='utf-8')
    title=text.splitlines()[0][2:].split(' - The Human')[0]
    result=[]
    for m in re.finditer(r'^### Step (\d+) - (.*?)\n(.*?)(?=^### Step |^## |\Z)',text,re.M|re.S):
        role=re.search(r' \((.*?)\)$',m[2])
        output=re.search(r'\*\*Produces:\*\* (.*?)(?: \*\*Hands to:\*\*|\n|$)',m[3])
        assert role and output
        result.append(dict(number=int(m[1]),title=m[2][:role.start()],owner=role[1],output=output[1].rstrip('.')))
    assert len(result)==7
    return title,result

def tool_link(key):
    name,url,*_=TOOLS[key]
    # Human-only tool names, not platform/integration instructions.
    return f'[{name}]({url})' if url else name+' (use the actual company/vendor URL)'

def render(stage,path,all_sources,actions):
    title,source_steps=all_sources[stage-1]
    intro=f'''# {stage:02d}. {title} — concise manual guide

Seven practical steps: what to open, what to inspect or ask, what to record, and what to hand off. Tool names are examples; use your approved equivalent. Website layouts, access and subscription features vary. These are recommended procedures, not an audit of your team's current practice.

**Source model:** `{path.name}`. Keep one document for narrative, one spreadsheet for repeated records, and source links/dates beside important claims. Save a dated version for review. Numerical examples and search phrases below are illustrative, not verified findings.

**Access rules:** Use licensed/permitted sources and minimum necessary data. Do not bypass private access or treat public contact details as permission to send. Engineering, legal/compliance and signing decisions require the responsible authorized person.

'''
    result=[intro]
    for index,s in enumerate(source_steps):
        n=index+1;proc=PROCEDURES[stage-1][index]
        if index:
            inp=f'Step {n-1}: {source_steps[index-1]["output"]}; retain earlier sources and constraints.'
        elif stage==1:
            inp='Leadership goal, actual offering/capabilities, existing customer examples and known constraints.'
        else:
            inp=f'Stage {stage-1} — {all_sources[stage-2][0]}: {all_sources[stage-2][1][-1]["output"]}.'
        if stage in (9,10):inp+=' Also keep the original Stage 4 pain hypotheses available for comparison.'
        nxt=(f'Step {n+1} — {source_steps[index+1]["title"]}' if n<7 else
             f'Stage {stage+1} — {all_sources[stage][0]}' if stage<15 else
             'Stage 4 for a new pain hypothesis, or Stage 5 for an evidence-backed opportunity on the same account')
        check=proc['check'].replace('No real contacting from a demo approval.', 'Contact only after the authorized reviewer has approved the real channel and purpose.')
        check=check.replace('A signed seller copy, email promise or Slate simulation does not prove both parties executed the contract.', 'A signed seller copy or email promise does not prove both parties executed the contract.')
        check=check.replace('A saved timestamp in Slate is not a booking.', 'A written meeting time is not a booking.')
        result.append(f'''## Step {n} — {s['title']}

**Who:** {s['owner']}  
**Start with:** {inp}  
**Tools:** {'; '.join(tool_link(k) for k in TOOL_OVERRIDES.get((stage,n),proc['tools']))}.

**How to do it:**

'''+ '\n'.join(f'{i+1}. {a}' for i,a in enumerate(actions[index]))+
f'''

**Save / pass on:** {s['output']}. Give the editable file or record link, source references, review date and unresolved caveats to **{nxt}**.

**Check before moving on:** {check}

---

''')
    return ''.join(result)

def build():
    sources=sorted(SOURCE.glob('*.md'))
    assert len(sources)==15
    parsed=[parse(p) for p in sources]
    authored=steps()
    OUT.mkdir(exist_ok=True)
    links=[]
    for stage,p in enumerate(sources,1):
        name=p.name.replace('-human-flow.md','-manual-guide.md')
        content=render(stage,p,parsed,authored[stage-1])
        assert not re.search(r'\bslate\b|localhost|creation tool|integration roadmap',content,re.I)
        (OUT/name).write_text(content,encoding='utf-8')
        links.append(f'- {stage:02d}. [{parsed[stage-1][0]}](condensed-workflows/{name})')
    (ROOT/'CONDENSED-GUIDES.md').write_text('''# Concise manual workflow guides

**15 Markdown documents, seven steps each.** These guides describe the real human work independently of any application. Each step gives the starting input, specific tool links, three or four concrete actions, the saved output, next recipient and a quality check.

The instructions explain how to perform the action, not just its name. For example, market brainstorming starts with existing customer evidence, then uses targeted web searches and original case studies/job pages to discover adjacent industries; a board records the resulting candidate markets. Ranking and confirmation happen later.

'''+ '\n'.join(links)+'''

## Read this set first

This condensed set is the current guide collection. The earlier long-form guides and starter templates have been removed. No application changes or external actions are made by creating this documentation.

To check the document coverage, run:

```powershell
python 'E:\\businesscopilit\\workingmodel-manual-playbooks\\tools\\build_condensed_guides.py'
python 'E:\\businesscopilit\\workingmodel-manual-playbooks\\tools\\validate_condensed_guides.py'
```
''',encoding='utf-8')
    print('Wrote 15 concise workflow documents with 105 steps to '+str(OUT))

if __name__=='__main__':build()