document.addEventListener('DOMContentLoaded', () => {
  const root = new URL('.', document.querySelector('script[src$="studio.js"]').src)
  const models = [
    ['Qwen Image 2.1 Turbo', 'qwen-turbo/index-direct.html'],
    ['Bonsai', 'studio-scheduler-direct.html'],
    ['DreamLite Mobile', 'dreamlite/index-direct.html']
  ]
  const picker = document.createElement('select')
  picker.setAttribute('aria-label', '模型')
  for (const [name, path] of models) {
    const url = new URL(path, root)
    const active = url.pathname === location.pathname
    picker.add(new Option(name, url.href, active, active))
  }
  const current = picker.selectedIndex
  const nav = document.createElement('nav')
  nav.id = 'studio'
  nav.innerHTML = '<strong>WebGPU ImageGen</strong>'
  nav.append(picker)
  document.body.prepend(nav)
  const title = document.querySelector('h1')
  title.previousElementSibling?.matches('small') && title.previousElementSibling.remove()
  title.textContent = models[current][0]
  const style = document.createElement('style')
  style.textContent = `
    body{width:min(94%,1080px);margin:24px auto;background:#121617;color:#eef3f2;font:16px/1.6 system-ui}
    #studio{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-bottom:1px solid #405050;padding-bottom:16px}
    #studio strong{font-size:21px;color:#a1ebca}
    #studio select{font:inherit;color:white;background:#232c2c;border:1px solid #627774;border-radius:6px;padding:7px 12px}
    #studio select:disabled{opacity:.55}
    body h1{font:600 26px/1.3 system-ui;margin:22px 0 8px}
    main section{min-width:0;border-radius:8px;background:#1d2526;padding:16px}
    main textarea,main button,main select{max-width:100%;border-radius:6px}
    pre{white-space:pre-wrap;overflow-wrap:anywhere}
    @media(max-width:760px){body main{grid-template-columns:minmax(0,1fr)}}
  `
  document.head.append(style)
  const field = document.querySelector('textarea')
  const key = 'imagegen.nextPrompt'
  try {
    const draft = sessionStorage.getItem(key)
    sessionStorage.removeItem(key)
    if (draft !== null) field.value = draft
  } catch {}
  picker.onchange = () => {
    const result = document.querySelector('#png')
    if (!result.hidden && !confirm('切换会关闭当前结果。已保存 PNG 和日志，继续切换？')) {
      picker.selectedIndex = current
      return
    }
    try { sessionStorage.setItem(key, field.value) } catch {}
    location.replace(picker.value)
  }
  // Keep the directory picker in a top-level document with user activation.
  for (const button of document.querySelectorAll('#pick,#go')) {
    button.addEventListener('click', async event => {
      const run = button.onclick
      if (!run || picker.disabled) return
      event.stopImmediatePropagation()
      picker.disabled = true
      try { await run.call(button, event) }
      finally { picker.disabled = false }
    }, true)
  }
})
