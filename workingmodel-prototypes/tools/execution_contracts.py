"""Build a distinct manual execution contract for every stage/step from the playbooks."""
from pathlib import Path
import importlib.util


def load(name, filename):
    path = Path(__file__).resolve().parents[2] / 'workingmodel-manual-playbooks' / 'tools' / filename
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


PROCEDURES = load('slate_manual_procedures', 'procedures.py').PROCEDURES
TOOLS = load('slate_manual_tools', 'tool_registry.py').TOOLS

# Explicit within-workflow dependencies, including non-adjacent artifacts still
# needed to perform the activity. Step 1 consumes the lifecycle entry artifact.
DEPENDENCIES = [
    [[], [1], [1,2], [1,3], [1,3,4], [3,4,5], [1,3,4,5,6]],
    [[], [1], [1,2], [1,3], [1,4], [1,3,4,5], [1,5,6]],
    [[], [1], [1,2], [1,2,3], [1,2,4], [2,3,4,5], [1,4,5,6]],
    [[], [1], [1,2], [1,3], [3,4], [2,3,4,5], [2,3,4,5,6]],
    [[], [1], [1,2], [1,2,3], [1,2,3,4], [2,3,4,5], [1,3,4,5,6]],
    [[], [1], [1,2], [1,3], [1,3,4], [1,2,4,5], [1,4,5,6]],
    [[], [1], [1,2], [1,2,3], [1,3,4], [1,3,4,5], [1,3,5,6]],
    [[], [1], [1,2], [1,2,3], [1,2,3,4], [1,4,5], [1,2,5,6]],
    [[], [1], [1,2], [1,2,3], [2,3,4], [1,2,3,4,5], [2,3,4,5,6]],
    [[], [1], [1,2], [1,2,3], [2,3,4], [1,2,3,4,5], [1,3,4,5,6]],
    [[], [1], [1,2], [1,2,3], [1,2,3,4], [1,2,3,4,5], [1,3,4,5,6]],
    [[], [1], [1,2], [1,2,3], [1,2,3,4], [1,2,3,4,5], [1,2,3,4,5,6]],
    [[], [1], [1,2], [1,2,3], [1,3,4], [1,2,3,4,5], [1,3,4,5,6]],
    [[], [1], [1,2], [1,2,3], [1,3,4], [1,2,3,4,5], [1,3,4,5,6]],
    [[], [1], [1,2], [1,2,3], [1,3,4], [1,3,4,5], [1,4,5,6]]
]

# Inputs a tool cannot obtain just by reading earlier generated artifacts.
SUPPLIES = [
    'Leadership objective; offering/capability description; existing customer examples; geography, deal-size and industry exclusions.',
    'Approved search sources or directory access; company-identification criteria and desired counts; current official company pages.',
    'Canonical company domain and entity identifiers; permitted source/filing access; account owner research depth and time budget.',
    'Current capability sheet and relevant industry experience; original company sources; customer confirmation is not yet available.',
    'Approved price basis; delivery capacity and rates; relevant historical win evidence or an explicitly labeled assumption.',
    'Current professional identity sources; jurisdiction/channel contact policy; permission evidence and a current suppression list.',
    'Authorized work mailbox or sequencer; current channel permissions and suppression state; sender identity and recipient timezone.',
    'Customer availability and actual reply thread; authorized calendar/meeting access; recording permission or a notes-only plan.',
    'Available customer stakeholders; permitted process documents/screenshots; recording/storage consent and access restrictions.',
    'Confirmation standard agreed with the reviewer; direct customer evidence and authority of the confirming stakeholders.',
    'Chosen MEDDICC/BANT rubric; real customer budget/authority/decision evidence; internal pursuit bar and delivery capacity.',
    'Approved capability catalog; customer technology/non-functional constraints; delivery rates and authorized test environment.',
    'Safe synthetic or approved anonymized data; actual prototype/build environment; test criteria, customer availability and recording permission.',
    'Approved contract templates and price/discount policy; approver matrix; authorized legal/finance reviewers and signing provider.',
    'Delivery team and approved engineering environment; real baseline/current measurements; customer acceptance, support and renewal policy.'
]


def attach_execution(flows):
    assert len(flows) == len(PROCEDURES) == len(DEPENDENCIES) == len(SUPPLIES) == 15
    for flow in flows:
        n = flow['number']
        for i, step in enumerate(flow['steps']):
            proc = PROCEDURES[n-1][i]
            required = []
            if n == 1:
                entry = dict(id='entry', kind='entry', stage=0, step=0,
                             title='Leadership brief / business intent', fields=['Offering', 'Objective', 'Constraints', 'Ideal customers'], columns=[],
                             purpose='Sets the commercial direction and boundaries for this workflow.')
            else:
                prev=flows[n-2]['steps'][-1]
                entry = source(prev, n-1, 'entry', 'entry', 'Carries the accepted lifecycle context, selected records and caveats into this workflow.')
            required.append(entry)
            for number in DEPENDENCIES[n-1][i]:
                prev=flow['steps'][number-1]
                purpose=('Immediate input: use this output to begin the current activity.' if number == i
                         else f'Reference the original {prev["editor"]["title"]} so its constraints, evidence and decisions are not lost in later summaries.')
                required.append(source(prev,n,f'step-{number}','local',purpose))
            if n in (9,10):
                required.append(source(flows[3]['steps'][6],4,'original-pains','external',
                    'Use the original Stage 4 hypotheses as questions to test against customer discovery evidence; preserve the original pain IDs.'))
            # Every final report needs the step outputs, even when those are not the immediate predecessor.
            step['execution'] = dict(id=f'S{n:02d}-P{i+1:02d}', actions=proc['actions'], completion=proc['check'],
                                     inputs=required, supplies=SUPPLIES[n-1], tools=proc['tools'],
                                     future=proc['future'])
            assert all(x['kind']!='local' or x['step']<i+1 for x in required)
    return {key:dict(id=key,name=v[0],url=v[1],use=v[2],access=v[3],returns=v[4],mode=v[5]) for key,v in TOOLS.items()}


def source(step, stage, ident, kind, purpose):
    return dict(id=ident,kind=kind,stage=stage,step=step['number'],title=step['output'],
                fields=[f['label'] for f in step['fields']],columns=step['columns'],purpose=purpose)