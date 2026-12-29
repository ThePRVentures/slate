"""Additional live checks called by browser_smoke.py using its isolated CDP session."""
import json
import time
import base64


def run(browser, base, folders, shots):
    def page(stage, step):
        url=base+'/'+folders[stage-1].name+'/index.html#step-'+str(step)+'/tool'
        browser.navigate(url)
        browser.evaluate('window.confirm=()=>true;window.prompt=()=>"Research group"')
        browser.click('[data-action="example"]')
        return url

    def value(selector, value):
        browser.evaluate('(()=>{const el=document.querySelector('+json.dumps(selector)+');el.value='+json.dumps(value)+';el.dispatchEvent(new Event("input",{bubbles:true}));})()')

    def saved(expression):
        return browser.evaluate('(()=>{const s=JSON.parse(localStorage.getItem(WorkflowCore.key(WORKFLOW.slug)));return '+expression+';})()')

    # Document outline, Markdown preview and upstream column mapping.
    page(1,1)
    value('[data-field="Offering & value"]','An edited offering from the document studio')
    browser.click('[data-tool-action="preview"]')
    assert 'An edited offering' in browser.evaluate('document.querySelector(".draft-preview").textContent')
    browser.click('[data-tool-action="close-dialog"]')
    # A draft renders in final form without becoming approved, including before debounce.
    value('[data-field="Offering & value"]','Notebook draft — preserve this immediately')
    browser.click('[data-action="view-artifact"]')
    time.sleep(.08)
    assert browser.evaluate('location.hash') == '#step-1'
    assert 'Notebook draft — preserve this immediately' in browser.evaluate('document.querySelector(".artifact-sheet").textContent')
    assert not browser.evaluate('!!document.querySelector(".approval-stamp")')
    assert saved('s.steps[0].status') == 'draft'
    browser.click('.creation-link');time.sleep(.08)
    value('[data-field="Offering & value"]','Saved when using browser Back')
    browser.evaluate('history.back()');time.sleep(.1)
    assert 'Saved when using browser Back' in browser.evaluate('document.querySelector(".artifact-sheet").textContent')
    browser.evaluate('history.forward()');time.sleep(.1)
    assert browser.evaluate('document.querySelector("[data-field]").value') == 'Saved when using browser Back'
    assert browser.evaluate('getComputedStyle(document.documentElement).fontSize') == '12px'
    page(1,2)
    browser.click('[data-tool-action="import"]')
    assert browser.evaluate('!!document.querySelector("[data-map-col]")')
    value('[data-map-col="0"]','0')
    browser.click('[data-tool-action="apply-import"]')
    assert saved('s.steps[1].rows.length') > 3
    browser.click('[data-tool-action="lane"]')
    assert 'Research group' in browser.evaluate('document.querySelector(".artifact-board").textContent')
    board_url=base+'/'+folders[0].name+'/index.html#step-2/tool'
    value('[data-row="0"][data-col="1"]','Function')
    browser.evaluate('document.querySelector("[data-row=\\"0\\"][data-col=\\"1\\"]").dispatchEvent(new Event("change"))')
    assert saved('s.steps[1].rows[0][1]') == 'Function'

    # Notebook text insertion, independent pages and actual persistence.
    notebook_url=page(8,5)
    value('[data-field="Meeting notes"]','Original meeting notes')
    browser.click('[data-tool-action="page"][data-index="1"]')
    browser.click('[data-tool-action="stamp"]')
    browser.click('[data-tool-action="quote"]')
    assert 'Customer quote:' in saved('s.steps[4].fields["Meeting notes"]')
    browser.click('[data-tool-action="page"][data-index="2"]')
    value('[data-field="Customer quotes"]','The customer actually said this.')
    browser.click('[data-action="save"]')
    browser.navigate(notebook_url)
    assert saved('s.steps[4].fields["Customer quotes"]') == 'The customer actually said this.'
    assert 'Original meeting notes' in saved('s.steps[4].fields["Meeting notes"]')

    # Evidence filtering and real record merge with conflict preservation.
    page(2,2)
    value('#evidence-search','harbor')
    assert browser.evaluate('document.querySelectorAll("[data-search-text]:not([hidden])").length') == 1
    page(2,3)
    browser.evaluate('document.querySelectorAll("[data-merge]").forEach(el=>el.checked=true)')
    browser.click('[data-tool-action="merge"]')
    assert saved('s.steps[2].rows.length') == 1
    assert ' | ' in saved('s.steps[2].rows[0][0]')

    # Transparent calculator scenario save / restore.
    page(5,4)
    value('#scenario-name','Base estimate')
    browser.click('[data-tool-action="save-scenario"]')
    value('[data-field="Deal value (EUR)"]','96000')
    browser.click('[data-action="save"]')
    assert '24,000' in browser.evaluate('document.querySelector("#metrics").textContent')
    browser.click('[data-tool-action="load-scenario"]')
    assert saved('s.steps[3].fields["Deal value (EUR)"]') == '48000'

    # Designer: create an explicit connection, reposition through inspector and pointer drag.
    canvas_url=page(12,3)
    browser.evaluate('document.querySelector("#edge-to").selectedIndex=1')
    value('#edge-label','Matched invoice payload')
    browser.click('[data-tool-action="connect"]')
    assert saved('s.steps[2].tool.edges.length') == 1
    value('[data-node-field="x"]','175')
    value('[data-node-field="title"]','Invoice ingestion')
    browser.click('[data-action="save"]')
    assert browser.evaluate('document.querySelector("[data-node]").style.left') == '175px'
    browser.evaluate('document.querySelector("[data-node]").scrollIntoView({block:"center"})')
    pos=browser.evaluate('(()=>{const r=document.querySelector("[data-node]").getBoundingClientRect();return {x:r.x+70,y:r.y+40};})()')
    browser.call('Input.dispatchMouseEvent',dict(type='mousePressed',x=pos['x'],y=pos['y'],button='left',clickCount=1))
    browser.call('Input.dispatchMouseEvent',dict(type='mouseMoved',x=pos['x']+50,y=pos['y']+20,button='left',buttons=1))
    browser.call('Input.dispatchMouseEvent',dict(type='mouseReleased',x=pos['x']+50,y=pos['y']+20,button='left',clickCount=1))
    assert saved('s.steps[2].tool.nodes[0].x') == 225
    browser.navigate(canvas_url)
    assert saved('s.steps[2].tool.nodes[0].title') == 'Invoice ingestion'
    assert saved('s.steps[2].tool.edges[0].label') == 'Matched invoice payload'
    browser.evaluate('document.querySelector(".artifact-tool").scrollIntoView()')
    time.sleep(.1)
    (shots/'artifact-design.png').write_bytes(base64.b64decode(browser.call('Page.captureScreenshot',dict(format='png'))['data']))
    browser.evaluate('window.confirm=()=>true')
    browser.click('[data-tool-action="remove-node"]')
    assert saved('s.steps[2].tool.edges.length') == 0

    # Click-through screens and actions are a functioning miniature prototype.
    page(13,2)
    browser.evaluate('document.querySelector("#edge-to").selectedIndex=1')
    value('#edge-label','Review matching')
    browser.click('[data-tool-action="connect"]')
    browser.click('[data-tool-action="run"]')
    first=browser.evaluate('document.querySelector(".prototype-screen h2").textContent')
    browser.click('[data-tool-action="navigate-screen"]')
    assert browser.evaluate('document.querySelector(".prototype-screen h2").textContent') != first
    browser.click('[data-tool-action="restart"]')
    assert browser.evaluate('document.querySelector(".prototype-screen h2").textContent') == first

    # Schedule controls use entered local times; message previews use real text.
    page(8,2)
    value('#slot-date','2027-02-08');value('#slot-time','14:30')
    browser.click('[data-tool-action="set-slot"]')
    assert saved('s.steps[1].fields["Meeting date & time"]') == '2027-02-08 14:30'
    page(7,3)
    value('[data-field="First-touch message"]','Hello Morgan, a new draft message.')
    assert 'a new draft message' in browser.evaluate('document.querySelector("#message-preview").textContent')

    # Qualification can use either framework without destroying prior evidence.
    page(11,1)
    value('[data-field="Qualification framework"]','BANT')
    browser.click('[data-tool-action="framework"]')
    assert saved('s.steps[0].rows.length') == 11
    browser.click('[data-tool-action="framework"]')
    assert saved('s.steps[0].rows.length') == 11

    # Local checkmarks persist, and simulated signatures cannot imply real signing.
    page(6,4)
    browser.evaluate('const cb=document.querySelector("[data-tool-check]");cb.checked=true;cb.dispatchEvent(new Event("input",{bubbles:true}))')
    browser.click('[data-action="save"]')
    assert saved('s.steps[3].tool.checks["row-0"]') is True
    page(14,7)
    value('[data-field="Seller signature"]','Pending')
    browser.click('[data-tool-action="sign"]')
    assert saved('s.steps[6].fields["Seller signature"]') == 'Simulated signed'

    # Verify all specialist primary tools remain contained on narrow screens.
    browser.call('Emulation.setDeviceMetricsOverride',dict(width=390,height=844,deviceScaleFactor=1,mobile=True))
    for url in [canvas_url,board_url,notebook_url,base+'/'+folders[6].name+'/index.html#step-3/tool']:
        browser.navigate(url)
        assert browser.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1'), url
    browser.call('Emulation.setDeviceMetricsOverride',dict(width=1440,height=1100,deviceScaleFactor=1,mobile=False))
    print('PASS specialist tools: documents, upstream mapping, boards, notebooks, evidence, merging, scenarios, drag/connect designer, click-through prototype, schedule, messages, frameworks, review checks, signatures and mobile containment')