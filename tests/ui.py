"""Browser smoke tests with simulated file handles. No GPU workload."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.set_default_timeout(4000)
    page.goto((root / "index.html").as_uri())
    for width in [1280, 375]:
        page.set_viewport_size({"width":width,"height":840})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.screenshot(path=f"/tmp/home-{width}.png",full_page=True)
    for folder in ["bonsai","dreamlite","qwen-turbo"]:
        page.click(f'a[href="{folder}/index-direct.html"]')
        page.wait_for_selector("nav a")
        if folder == "bonsai":
            assert page.evaluate("removeButton => document.querySelector('#remove').getBoundingClientRect().left - document.querySelector('#save').getBoundingClientRect().right >= 16")
        if folder != "qwen-turbo":
            page.click("nav a")
    for i, name in enumerate(["qwen", "bonsai", "dreamlite"]):
        if i:
            with page.expect_navigation():
                page.select_option("main section > select", index=i)
            assert page.input_value("textarea") == "春日茶馆"
        page.wait_for_selector("#preview")
        assert page.eval_on_selector("#preview", "el => el.naturalWidth") == 512
        for width in [1280, 375]:
            page.set_viewport_size({"width": width, "height": 840})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.screenshot(path=f"/tmp/{name}-{width}.png", full_page=True)
        page.click("#guide")
        page.click("#close")
        page.fill("textarea", "春日茶馆")
        assert page.locator(".presets button").count() == 6
        if not i:
            page.click("#save")
        assert page.inner_text("#saved button") == "春日茶馆"
        assert page.is_disabled("#go")
        sizes = json.loads((root / (name+".json")).read_text())
        page.evaluate("""sizes=>{
          function dir(prefix) {
            return {
              getDirectoryHandle: async f=>dir(prefix+f+'/'),
              getFileHandle: async f=>({getFile:async()=>({
                size:sizes[prefix+f],
                text:async()=>JSON.stringify({_class_name:prefix?'QwenImage21Pipeline':'DreamLiteMobilePipeline',sample_sigmas:Array(8)})
              })})
            }
          }
          window.showDirectoryPicker=async()=>dir('')
        }""", sizes)
        page.click("#pick")
        print(name, page.inner_text("#status"), flush=True)
        assert page.is_enabled("#go") and page.is_disabled("#stop")
        page.evaluate("()=>{window.showDirectoryPicker=async()=>{throw new DOMException('cancel','AbortError')}}")
        page.click("#pick")
        assert page.is_disabled("#go")
        page.evaluate("""()=>{document.querySelector('#go').disabled=false
          document.querySelector('#go').onclick=()=>new Promise(resolve=>window.finish=resolve)}""")
        assert page.locator("#modes input:checked").count() == 0
        assert not page.is_visible("#eco")
        page.click("#modes summary")
        for mode in ["eco","resume"]:
            help_button = page.locator(f'[aria-controls="{mode}-help"]')
            help_button.click()
            assert page.is_visible(f"#{mode}-help") and not page.is_checked(f"#{mode}")
            page.locator("#modes").screenshot(path=f"/tmp/{name}-{mode}.png")
            help_button.press("Enter")
            assert not page.is_visible(f"#{mode}-help")
        page.check("#eco")
        page.check("#resume")
        page.click("#go")
        assert page.evaluate("globalThis.eco")
        assert page.is_disabled("#eco") and page.is_disabled("#resume")
        assert page.is_disabled("main section > select")
        page.evaluate("""async()=>{
          const canvas=document.createElement('canvas')
          const blob=await new Promise(done=>canvas.toBlob(done))
          const a=document.querySelector('#png')
          a.imageBlob=blob
          a.querySelector('img').src=a.href=URL.createObjectURL(blob)
          a.hidden=false
          finish()
        }""")
        page.wait_for_selector("main section > select:enabled")
        assert page.locator("#gallery a").count() == i+1
        assert ["Qwen","Bonsai","DreamLite"][i] in page.inner_text("#gallery a:first-child")
        page.fill("textarea","test")
        page.locator("#gallery button").first.click()
        assert page.input_value("textarea")=="春日茶馆"
        page.evaluate("document.querySelector('#png').hidden=true")
        assert page.is_enabled("main section > select")
    assert not errors, errors
    browser.close()
