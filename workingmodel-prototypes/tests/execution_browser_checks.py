"""Exercise input provenance, non-adjacent mapping and per-step manual result persistence."""
import time

def run(browser,base,folders):
    first=base+'/'+folders[0].name+'/index.html'
    browser.navigate(first+'#step-4/tool')
    browser.evaluate('window.confirm=()=>true')
    assert browser.evaluate('!!document.querySelector("[data-input-id=step-1]") && !!document.querySelector("[data-input-id=step-3]")')
    assert 'Distinct segment definition' in browser.evaluate('document.querySelector("[data-input-id=step-3]").textContent')
    browser.click('[data-execution-action="copy-input"][data-input="step-1"]')
    assert 'INPUT REFERENCE:' in browser.evaluate('document.querySelector("#working-notes").value')
    browser.click('[data-tool-action="import"]')
    browser.evaluate('document.querySelector("#mapping-source").value="step-1";document.querySelector("#mapping-source").dispatchEvent(new Event("change"))')
    assert browser.evaluate('document.querySelector("[data-map-col] option:nth-child(2)").textContent') == 'Constraint'
    browser.click('[data-tool-action="close-dialog"]')
    browser.evaluate('document.querySelector("#manual-title").value="Research source snapshot";document.querySelector("#manual-result").value="Synthetic research notes; not externally verified";document.querySelector("#manual-url").value="https://example.com/research";const c=document.querySelector("[data-manual-check]");c.checked=true')
    browser.click('[data-action="save"]')
    browser.navigate(first+'#step-4/tool')
    assert browser.evaluate('document.querySelector("#manual-title").value')=='Research source snapshot'
    assert browser.evaluate('document.querySelector("[data-manual-check]").checked')
    browser.click('[data-execution-action="add-reference"]')
    assert browser.evaluate('document.querySelectorAll(".manual-references article").length')==1
    browser.click('[data-action="view-artifact"]');time.sleep(.08)
    assert 'Research source snapshot' in browser.evaluate('document.querySelector(".artifact-sheet").textContent')
    browser.navigate(first+'#step-5/tool')
    assert browser.evaluate('document.querySelectorAll(".manual-references article").length')==0
    browser.navigate(first+'#step-4/tool')
    assert browser.evaluate('document.querySelector(".manual-references a").getAttribute("rel")')=='noopener noreferrer'
    browser.evaluate('document.querySelector("#manual-title").value="Unsafe";document.querySelector("#manual-result").value="Blocked reference";document.querySelector("#manual-url").value="javascript:alert(1)"')
    browser.click('[data-execution-action="add-reference"]')
    assert 'http(s)' in browser.evaluate('document.querySelector("#toast").textContent')
    assert browser.evaluate('document.querySelectorAll(".manual-references article").length')==1
    assert browser.evaluate('[...document.querySelectorAll(".external-launch")].every(a=>a.target==="_blank"&&a.rel.includes("noopener")&&a.href.startsWith("https://"))')
    browser.navigate(base+'/'+folders[9].name+'/index.html#step-1/tool')
    assert browser.evaluate('!!document.querySelector("[data-input-id=original-pains]")')
    browser.call('Emulation.setDeviceMetricsOverride',dict(width=390,height=844,deviceScaleFactor=1,mobile=True))
    assert browser.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    browser.call('Emulation.setDeviceMetricsOverride',dict(width=1440,height=1100,deviceScaleFactor=1,mobile=False))
    print('PASS per-step execution: exact input fields, non-adjacent mapping, source copies, reference draft/persistence/isolation, URL safety, Stage 4 hypothesis input and mobile layout')