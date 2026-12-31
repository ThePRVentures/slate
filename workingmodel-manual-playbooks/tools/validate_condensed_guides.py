"""Check the condensed set for source coverage, useful actions and no app coupling."""
from pathlib import Path
import re
from build_condensed_guides import OUT,SOURCE,ROOT,parse
from condensed_actions import steps

def main():
    sources=sorted(SOURCE.glob('*.md'));files=sorted(OUT.glob('*.md'))
    assert len(files)==len(sources)==15
    authored=steps();total=0;words=0
    for stage,(src,file) in enumerate(zip(sources,files),1):
        title,original=parse(src);text=file.read_text(encoding='utf-8')
        assert title in text and src.name in text
        assert re.findall(r'^## Step (\d+) — ',text,re.M)==[str(i) for i in range(1,8)]
        assert not re.search(r'\bslate\b|localhost|creation tool|integration roadmap|simulated signature',text,re.I)
        for n,s in enumerate(original,1):
            block=text.split(f'## Step {n} — ',1)[1].split('\n## Step ',1)[0]
            assert block.startswith(s['title'])
            assert s['owner'] in block and s['output'] in block
            for header in ['**Start with:**','**Tools:**','**How to do it:**','**Save / pass on:**','**Check before moving on:**']:
                assert header in block
            actions=re.findall(r'^\d+\. (.+)$',block,re.M)
            assert tuple(actions)==authored[stage-1][n-1]
            assert 3<=len(actions)<=4
            assert 120<=len(block.split())<=440,(file,n,len(block.split()))
            assert 'https://' in block
            total+=1
        count=len(text.split());words+=count
        assert count<3100,(file,count)
        print(f'PASS {stage:02}: seven concise, source-aligned manual steps ({count} words)')
    index=(ROOT/'CONDENSED-GUIDES.md').read_text(encoding='utf-8')
    for link in re.findall(r'\]\(([^)]+)\)',index):assert (ROOT/link).is_file(),link
    brainstorm=files[0].read_text(encoding='utf-8').split('## Step 2',1)[1].split('## Step 3',1)[0]
    assert 'Google phrases' in brainstorm and 'case studies' in brainstorm and 'Source URL' in brainstorm
    assert total==105
    print(f'PASS total: {len(files)} documents, {total} steps, {sum(len(s) for f in authored for s in f)} concrete actions, {words:,} words; no application-specific instructions.')
    print('Checks validate content coverage, not live vendor access or company SOP adoption.')

if __name__=='__main__':main()