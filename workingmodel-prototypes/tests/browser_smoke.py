"""Live Edge/CDP smoke tests. Uses the environment's existing websocket-client.

No WebDriver download needed. Runs an isolated browser profile and ephemeral server.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import os
import socket
import subprocess
import tempfile
import threading
import time
import urllib.request
import xml.etree.ElementTree as ET
import websocket

ROOT = Path(__file__).resolve().parents[1]
EDGE = Path(os.environ.get('WORKFLOW_BROWSER', r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'))


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def handle(self):
        try:
            super().handle()
        except (ConnectionResetError, BrokenPipeError):
            # Chromium cancels requests during navigation / browser shutdown.
            pass


class Browser:
    def __init__(self, ws):
        self.ws = ws
        self.id = 0
        self.exceptions = []

    def call(self, method, params=None):
        self.id += 1
        request_id = self.id
        self.ws.send(json.dumps(dict(id=request_id, method=method, params=params or {})))
        while True:
            result = json.loads(self.ws.recv())
            if result.get('method') == 'Runtime.exceptionThrown':
                self.exceptions.append(result['params'])
            if result.get('id') == request_id:
                if 'error' in result:
                    raise RuntimeError(result['error'])
                return result.get('result', {})

    def evaluate(self, expression):
        result = self.call('Runtime.evaluate', dict(expression=expression, returnByValue=True, awaitPromise=True))
        if 'exceptionDetails' in result:
            raise AssertionError(result['exceptionDetails'])
        return result.get('result', {}).get('value')

    def navigate(self, url):
        self.call('Page.navigate', dict(url=url))
        for _ in range(150):
            time.sleep(.04)
            if self.evaluate('document.readyState === "complete" && !!document.querySelector("#app h1")'):
                return
        raise AssertionError('Page did not render: '+url)

    def click(self, selector):
        self.evaluate('(() => {const el=document.querySelector('+json.dumps(selector)+');if(!el)throw Error("Missing target");el.click();})()')


def main():
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=str(ROOT)))
    thread = threading.Thread(target=server.serve_forever, daemon=True); thread.start()
    with socket.socket() as sock:
        sock.bind(('127.0.0.1', 0)); debug_port = sock.getsockname()[1]
    base = f'http://127.0.0.1:{server.server_port}'
    profile = tempfile.TemporaryDirectory(prefix='workflow-lab-edge-')
    process = subprocess.Popen([str(EDGE), '--headless=new', '--disable-gpu', '--no-first-run',
                                '--no-default-browser-check', '--remote-allow-origins=*',
                                f'--remote-debugging-port={debug_port}', f'--user-data-dir={profile.name}',
                                'about:blank'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    ws = None
    try:
        tabs = None
        for _ in range(150):
            try:
                with urllib.request.urlopen(f'http://127.0.0.1:{debug_port}/json', timeout=1) as response:
                    tabs = json.load(response)
                break
            except Exception:
                time.sleep(.1)
        assert tabs, 'Headless Edge debugging endpoint did not start'
        ws = websocket.create_connection(next(t['webSocketDebuggerUrl'] for t in tabs if t['type']=='page'), timeout=30)
        browser = Browser(ws)
        browser.call('Runtime.enable'); browser.call('Page.enable')
        browser.call('Emulation.setDeviceMetricsOverride', dict(width=1440, height=1100, deviceScaleFactor=1, mobile=False))
        browser.navigate(base+'/index.html')
        assert browser.evaluate('document.title.endsWith(" · Slate")')
        assert browser.evaluate('document.querySelector(".brand").textContent.trim().endsWith("Slate")')
        assert browser.evaluate('getComputedStyle(document.body).backgroundImage') == 'none'
        assert browser.evaluate('document.querySelectorAll(".stage-card").length') == 15
        browser.evaluate('document.querySelector("#search").value="validation";document.querySelector("#search").dispatchEvent(new Event("input"))')
        assert browser.evaluate('document.querySelectorAll(".stage-card").length') == 1
        print('PASS portal renders 15 applications and search works')
        folders = sorted(p for p in ROOT.iterdir() if p.is_dir() and p.name[:2].isdigit())
        approved = 0
        for n, folder in enumerate(folders, 1):
            browser.navigate(base+'/'+folder.name+'/index.html#step-1')
            assert browser.evaluate('!!document.querySelector(".artifact-overview") && !document.querySelector(".artifact-tool")')
            assert browser.evaluate('document.title.endsWith(" · Slate")')
            assert browser.evaluate('getComputedStyle(document.querySelector(".artifact-sheet")).backgroundImage') == 'none'
            assert browser.evaluate('getComputedStyle(document.querySelector(".sidebar")).backgroundImage') == 'none'
            assert 'Georgia' not in browser.evaluate('getComputedStyle(document.querySelector(".final-value")).fontFamily')
            browser.click('.creation-link')
            time.sleep(.08)
            browser.evaluate('window.confirm=()=>true;window.prompt=()=>"Recheck the evidence";window.alert=()=>{}')
            browser.click('[data-action="approve"]')
            assert browser.evaluate('!!document.querySelector("#validation-errors")'), 'Empty approval unexpectedly allowed'
            if n == 1:
                browser.click('[data-action="demo-input"]')
            else:
                assert browser.evaluate('!!document.querySelector("[data-action=accept-handoff]")'), f'No lifecycle handoff for {n}'
                browser.click('[data-action="accept-handoff"]')
            for i in range(1, 8):
                browser.evaluate(f'location.hash="#step-{i}"')
                time.sleep(.06)
                assert browser.evaluate('!!document.querySelector(".artifact-overview") && !document.querySelector("[data-field]")')
                assert browser.evaluate('document.querySelectorAll(".final-sections h3 .field-help").length===WORKFLOW.steps['+str(i-1)+'].fields.length')
                assert browser.evaluate('!!document.querySelector(".sheet-heading .field-help")')
                assert browser.evaluate('document.querySelectorAll(".artifact-sheet th .field-help,.record-schema .field-help").length===WORKFLOW.steps['+str(i-1)+'].columns.length')
                browser.click('.creation-link')
                time.sleep(.06)
                browser.click('[data-action="example"]')
                assert browser.evaluate('document.querySelectorAll("[data-field]").length') >= 1
                assert browser.evaluate('document.querySelector(".artifact-tool").dataset.editorKind===WORKFLOW.steps['+str(i-1)+'].editor.kind')
                assert browser.evaluate('document.querySelector(".execution-workbench").dataset.executionId===WORKFLOW.steps['+str(i-1)+'].execution.id')
                assert browser.evaluate('document.querySelectorAll("[data-input-id]").length===WORKFLOW.steps['+str(i-1)+'].execution.inputs.length')
                assert browser.evaluate('document.querySelectorAll("[data-manual-check]").length===WORKFLOW.steps['+str(i-1)+'].execution.actions.length')
                assert browser.evaluate('document.querySelectorAll(".external-tool").length===WORKFLOW.steps['+str(i-1)+'].execution.tools.length')
                assert browser.evaluate('document.querySelectorAll(".artifact-tool [data-field]").length===[...document.querySelectorAll(".artifact-tool [data-field]")].filter(el=>el.closest("label").querySelector(".field-help")).length')
                assert browser.evaluate('[...document.querySelectorAll(".artifact-tool [data-row][data-col]")].every(el=>el.closest("label").querySelector(".field-help"))')
                if i > 1:
                    assert browser.evaluate('document.querySelector(".artifact-title").textContent.length') > 3
                browser.evaluate('''document.querySelector('#rationale').value='Reviewed fictional records and source guidance.';
                    document.querySelector('#decision').selectedIndex=1;
                    document.querySelector('#review-check').checked=true;''')
                browser.click('[data-action="approve"]')
                failure = browser.evaluate('document.querySelector("#validation-errors")?.textContent || ""')
                assert not failure, f'Stage {n} step {i}: {failure}'
                assert browser.evaluate(f'JSON.parse(localStorage.getItem(WorkflowCore.key(WORKFLOW.slug))).steps[{i-1}].status') == 'approved'
                browser.click('[data-action="view-artifact"]')
                time.sleep(.06)
                assert browser.evaluate('!!document.querySelector(".approval-stamp") && !document.querySelector(".artifact-tool")')
                approved += 1
            browser.evaluate('location.hash="#report"'); time.sleep(.06)
            browser.click('[data-action="publish"]')
            assert browser.evaluate('!!document.querySelector("#publish-result a")'), f'Publish failed for stage {n}'
            browser.navigate(base+'/'+folder.name+'/index.html#overview')
            assert browser.evaluate('JSON.parse(localStorage.getItem(WorkflowCore.key(WORKFLOW.slug))).steps.filter(s=>s.status==="approved").length') == 7
            # Verify chart is valid XML, every Mermaid gate exists, and chart links target real steps.
            ET.parse(folder/'flowchart.svg')
            mermaid = (folder/'flowchart.mmd').read_text(encoding='utf-8')
            for i in range(1,8):
                assert f'G{i}' in mermaid and f'S{i}' in mermaid
            for asset in ['flowchart.svg','flowchart.html','flowchart.mmd','source.md','README.md']:
                with urllib.request.urlopen(base+'/'+folder.name+'/'+asset) as response:
                    assert response.status == 200
            print(f'PASS stage {n:02}: 7 UI approvals, cross-stage handoff, reload persistence, chart assets')
        assert approved == 105
        # Exercise all application tabs, responsive layout, output escaping and stale downstream state.
        first = base+'/'+folders[0].name+'/index.html'
        browser.navigate(first+'#step-1')
        browser.evaluate('window.confirm=()=>true;window.prompt=()=>"Review new constraints"')
        for tab in ['overview','map','report','reference','history']:
            browser.evaluate('location.hash='+json.dumps('#'+tab)); time.sleep(.07)
            assert browser.evaluate('document.querySelector("#view").textContent.length') > 80
        browser.evaluate('location.hash="#step-1/tool"'); time.sleep(.06)
        browser.evaluate('document.querySelector("#working-notes").value="<img src=x onerror=window.XSS=1>"')
        browser.click('[data-action="save"]')
        assert browser.evaluate('window.XSS || 0') == 0
        assert browser.evaluate('JSON.parse(localStorage.getItem(WorkflowCore.key(WORKFLOW.slug))).steps.slice(1).every(s=>s.status==="stale")')
        browser.click('[data-action="add-row"]')
        rows = browser.evaluate("document.querySelectorAll('[data-row][data-col=\"0\"]').length")
        assert rows == 3
        browser.click('[data-tool-action="remove"][data-index="2"]')
        assert browser.evaluate("document.querySelectorAll('[data-row][data-col=\"0\"]').length") == 2
        # Reload preserves revised data and accepting a stale lifecycle source is blocked.
        browser.navigate(first+'#step-1/tool')
        assert '<img' in browser.evaluate('document.querySelector("#working-notes").value')
        second=base+'/'+folders[1].name+'/index.html#step-1/tool'
        browser.navigate(second)
        browser.click('[data-action="approve"]')
        assert 'source changed' in browser.evaluate('document.querySelector("#validation-errors").textContent')
        # Real rework button and history, not only pure state transitions.
        browser.navigate(first+'#step-2/tool')
        browser.evaluate('window.prompt=()=>"Recheck sources";window.confirm=()=>true;document.querySelector("#rationale").value="Recheck sources"')
        browser.click('[data-action="rework"]')
        time.sleep(.08)
        assert browser.evaluate('location.hash') == '#step-1'
        assert browser.evaluate('JSON.parse(localStorage.getItem(WorkflowCore.key(WORKFLOW.slug))).history.some(h=>h.event==="Rework requested")')
        # Non-advancing outreach outcomes visibly stop the sequence.
        browser.navigate(base+'/'+folders[6].name+'/index.html#step-6/tool')
        browser.evaluate('document.querySelector("[data-field=\\"Reply classification\\"]").value="Unsubscribe"')
        browser.click('[data-action="save"]')
        assert 'Sequence status: STOPPED' in browser.evaluate('document.querySelector("#view").textContent')
        # Simulated signatures cannot be approved with a pending signatory.
        browser.navigate(base+'/'+folders[13].name+'/index.html#step-7/tool')
        browser.evaluate('document.querySelector("[data-field=\\"Customer signature\\"]").value="Pending"')
        browser.click('[data-action="approve"]')
        assert 'Both simulated signatures' in browser.evaluate('document.querySelector("#validation-errors").textContent')
        browser.call('Emulation.setDeviceMetricsOverride', dict(width=390,height=844,deviceScaleFactor=1,mobile=True))
        browser.navigate(first+'#step-4')
        assert browser.evaluate('document.documentElement.scrollWidth <= window.innerWidth+1'), 'Mobile document overflows horizontally'
        assert browser.evaluate('!!document.querySelector(".creation-link") && !document.querySelector(".artifact-tool")')
        shots = ROOT/'tests'/'artifacts'; shots.mkdir(exist_ok=True)
        import base64
        (shots/'mobile-workspace.png').write_bytes(base64.b64decode(browser.call('Page.captureScreenshot',dict(format='png',captureBeyondViewport=False))['data']))
        browser.call('Emulation.setDeviceMetricsOverride',dict(width=1440,height=1100,deviceScaleFactor=1,mobile=False))
        browser.navigate(first+'#step-5')
        (shots/'desktop-workspace.png').write_bytes(base64.b64decode(browser.call('Page.captureScreenshot',dict(format='png',captureBeyondViewport=False))['data']))
        browser.navigate(base+'/index.html')
        (shots/'portal.png').write_bytes(base64.b64decode(browser.call('Page.captureScreenshot',dict(format='png',captureBeyondViewport=False))['data']))
        from editor_browser_checks import run as check_editors
        check_editors(browser,base,folders,shots)
        from help_browser_checks import run as check_help
        check_help(browser,base,folders)
        from execution_browser_checks import run as check_execution
        check_execution(browser,base,folders)
        assert not browser.exceptions, browser.exceptions
        print('PASS all views, add/remove rows, upstream invalidation, HTML escaping, 390px mobile layout; no browser runtime exceptions')
        print(f'PASS {approved} step approvals across 15 applications. Screenshots: {shots}')
    finally:
        if ws:
            ws.close()
        process.terminate()
        try:
            process.wait(timeout=10)
        except subprocess.TimeoutExpired:
            process.kill(); process.wait()
        server.shutdown(); server.server_close()
        # Edge can retain profile handles briefly after its main process exits.
        for _ in range(20):
            try:
                profile.cleanup(); break
            except PermissionError:
                time.sleep(.2)


if __name__ == '__main__':
    main()