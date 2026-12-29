"""Live hover, keyboard, touch and artifact-help coverage checks."""
import json
import time


def run(browser, base, folders):
    url=base+'/'+folders[0].name+'/index.html#step-2'
    browser.navigate(url)
    selector='.final-sections .field-help'
    browser.evaluate('document.querySelector('+json.dumps(selector)+').scrollIntoView({block:"center"})')
    pos=browser.evaluate('(()=>{const r=document.querySelector('+json.dumps(selector)+').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()')
    browser.call('Input.dispatchMouseEvent',dict(type='mouseMoved',x=pos['x'],y=pos['y']))
    assert browser.evaluate('!document.querySelector("#slate-help-tooltip").hidden')
    assert 'lenses' in browser.evaluate('document.querySelector("#slate-help-tooltip").textContent')
    # Pointer may enter the tooltip to read it without losing it.
    box=browser.evaluate('(()=>{const r=document.querySelector("#slate-help-tooltip").getBoundingClientRect();return {x:r.x+20,y:r.y+20};})()')
    browser.call('Input.dispatchMouseEvent',dict(type='mouseMoved',x=box['x'],y=box['y']))
    time.sleep(.25)
    assert browser.evaluate('!document.querySelector("#slate-help-tooltip").hidden')
    browser.call('Input.dispatchKeyEvent',dict(type='keyDown',key='Escape',code='Escape'))
    assert browser.evaluate('document.querySelector("#slate-help-tooltip").hidden')

    # Keyboard-only discovery and linked accessible descriptions.
    browser.evaluate('document.querySelectorAll(".final-sections .field-help")[1].focus()')
    assert 'not the final shortlist' in browser.evaluate('document.querySelector("#slate-help-tooltip").textContent')
    assert browser.evaluate('document.activeElement.getAttribute("aria-describedby")') == 'slate-help-tooltip'
    browser.call('Input.dispatchKeyEvent',dict(type='keyDown',key='Enter',code='Enter'))
    assert browser.evaluate('!document.querySelector("#slate-help-tooltip").hidden')
    browser.click('.sheet-heading')
    assert browser.evaluate('document.querySelector("#slate-help-tooltip").hidden')

    # Help never changes a field or navigates away from the editor.
    browser.click('.creation-link');time.sleep(.08)
    before=browser.evaluate('document.querySelector("[data-field]").value')
    history=browser.evaluate('JSON.parse(localStorage.getItem(WorkflowCore.key(WORKFLOW.slug))).history.length')
    browser.click('.artifact-tool .field-label .field-help')
    assert browser.evaluate('document.querySelector("[data-field]").value') == before
    assert browser.evaluate('JSON.parse(localStorage.getItem(WorkflowCore.key(WORKFLOW.slug))).history.length') == history
    assert browser.evaluate('location.hash') == '#step-2/tool'
    # Tooltip content is inserted as plain text even if passed markup.
    browser.evaluate('const h=document.querySelector(".field-help");h.dataset.helpText="<img src=x onerror=window.HELP_XSS=1>";h.click()')
    assert browser.evaluate('document.querySelector("#slate-help-tooltip img")===null && !window.HELP_XSS')

    # Scrolled table help is rendered outside clipping containers and fits mobile.
    browser.call('Emulation.setDeviceMetricsOverride',dict(width=390,height=844,deviceScaleFactor=1,mobile=True))
    browser.navigate(url)
    browser.evaluate('document.querySelector(".sheet-heading .field-help").scrollIntoView({block:"center"})')
    pos=browser.evaluate('(()=>{const r=document.querySelector(".sheet-heading .field-help").getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()')
    browser.call('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=[dict(x=pos['x'],y=pos['y'])]))
    browser.call('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
    time.sleep(.08)
    assert browser.evaluate('!document.querySelector("#slate-help-tooltip").hidden')
    assert browser.evaluate('(()=>{const r=document.querySelector("#slate-help-tooltip").getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight;})()')
    assert browser.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    browser.evaluate('location.hash="#step-3"');time.sleep(.08)
    assert browser.evaluate('document.querySelector("#slate-help-tooltip").hidden')
    browser.call('Emulation.setDeviceMetricsOverride',dict(width=1440,height=1100,deviceScaleFactor=1,mobile=False))
    print('PASS help: hover persistence, Escape, keyboard descriptions, click/tap, outside dismissal, unchanged data, HTML escaping and mobile bounds')