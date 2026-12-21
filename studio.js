document.addEventListener('DOMContentLoaded', () => {
  const root = new URL('.', document.querySelector('script[src$="studio.js"]').src)
  const models = [
    ['Qwen Image 2.1 Turbo', 'qwen-turbo/index-direct.html'],
    ['Bonsai', 'bonsai/index-direct.html'],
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
  const $ = sel => document.querySelector(sel)
  const bonsai = current === 1
  const src = ['qwen-turbo-512','bonsai-gpu-512x512','dreamlite-512'][current]
  const nav = document.createElement('nav')
  nav.innerHTML = '<a href="../index.html" title="返回首页"><strong>WebGPU ImageGen</strong></a><button id="guide">模型指南</button>'
  document.body.prepend(nav)
  nav.querySelector('a').onclick = event => {
    if (picker.disabled || (!$('#png').hidden && !confirm('返回首页前请保存图片和日志，继续？'))) event.preventDefault()
  }
  const title = $('h1')
  title.previousElementSibling.remove()
  title.textContent = '生成模型'
  title.nextElementSibling.remove()
  const form = $('main section')
  const output = $('main section:last-child')
  const field = $('textarea')
  field.removeAttribute('style')
  field.rows = 4
  field.id = 'prompt'
  const license = document.createElement('p')
  license.textContent = ['Q2_K · 仅研究评估，商用需另获授权','4B · 2-bit · Apache 2.0','CC BY-NC 4.0 · 仅非商业用途'][current]
  form.prepend(title,picker,license)
  const presets = document.createElement('div')
  presets.className = 'presets'
  field.after(presets)
  presets.append(...document.querySelectorAll('#beacon,#sign,#zh,#street,#base,#portrait'))
  const lighthouse = '傍晚，悬崖上的一座白色灯塔，暖橙色的天空与深蓝色的大海。油画风格，完整灯塔入画。'
  const preset = document.createElement('button')
  preset.textContent = '灯塔'
  preset.onclick = () => field.value = lighthouse
  if (!$('#beacon')) presets.prepend(preset)
  else $('#beacon').textContent = '灯塔'
  if (current === 2) {
    const english = document.createElement('button')
    english.textContent = '灯塔 EN'
    english.onclick = () => field.value = field.defaultValue
    presets.append(english)
  }
  field.value = lighthouse
  if (bonsai) {
    const favorites = document.createElement('div')
    favorites.className = 'favorites'
    $('#save').before(favorites)
    favorites.append($('#save'),$('#remove'))
    $('#base').textContent = '灯塔 EN'
    $('#size').value = '512'
    $('#size').dispatchEvent(new Event('change'))
    $('#saved').after($('#dims'))
    $('#preview').src = new URL('images/'+src+'.png',root)
    $('#preview').alt = 'Bonsai 灯塔示例'
    output.querySelector('small').remove()
    $('pre').textContent = '请选择模型文件夹'
    $('pre').id = 'status'
    $('#check').hidden = true
    new MutationObserver(()=>$('#status').textContent=$('#check').textContent)
      .observe($('#check'),{childList:true})
  } else {
    $('#pick').nextElementSibling.remove()
    const meta = document.createElement('p')
    meta.id = 'dims'
    meta.textContent = '512 × 512 px · '+(current ? 4 : 8)+' 步 · seed 0'
    presets.after(meta)
    $('#hint').hidden = true
    const img = new Image()
    img.src = new URL('images/'+src+'.png',root)
    img.alt = models[current][0]+' 灯塔示例'
    img.id = 'preview'
    $('#frame').prepend(img)
  }
  const caption = document.createElement('header')
  caption.innerHTML = '<b>图像预览</b><span>灯塔示例 · 512 × 512</span>'
  output.prepend(caption)
  output.append($('#status'))
  $('#status').setAttribute('role','status')
  const pick = $('#pick'), go = $('#go'), stop = $('#stop')
  pick.textContent = '选择模型文件夹'
  go.textContent = '生成一张'
  const actions = document.createElement('div')
  actions.className = 'actions'
  actions.append(go,stop)
  form.querySelector('p:last-child').remove()
  form.append(pick,actions)
  const logs = $('body > details')
  logs.open = false
  const download = document.createElement('button')
  download.textContent = '保存日志'
  download.id = 'download'
  download.onclick = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([logs.querySelector('pre').textContent]))
    a.download = src+'-log.txt'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
  logs.prepend(download)
  logs.prepend(logs.querySelector('summary'))
  $('main').after(logs)
  const guide = document.createElement('dialog')
  guide.innerHTML = '<button id="close" aria-label="关闭" title="关闭"></button><h2>模型目录</h2><p>选择包含以下项目的上级目录</p><code></code><p>权重从本机读取，着色器可能联网。提示词、存档或历史可能保留在浏览器中。</p><p>如出现 GPU 设备丢失或驱动挂起，请保存日志并停止重试。</p><a target="_blank" rel="noopener">模型来源与许可</a>'
  document.body.append(guide)
  guide.querySelector('code').textContent = ['q / qg / te','model_index.json · transformer-packed-mflux · text_encoder-mlx-4bit · vae','model_index.json · unet · text_encoder · vae'][current]
  guide.querySelector('a').href = 'https://huggingface.co/'+['Qwen/Qwen-Image-2.1-Turbo','prism-ml/bonsai-image-ternary-4B-mlx-2bit','carlofkl/DreamLite-mobile'][current]
  $('#guide').onclick = () => guide.showModal()
  $('#close').onclick = () => guide.close()
  if (!navigator.gpu || !window.showDirectoryPicker)
    $('#status').textContent = '当前环境缺少 WebGPU 或目录选择接口，请使用 Windows Edge'
  window.addEventListener('pageshow',()=>picker.selectedIndex=current)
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
      if (!run || picker.disabled || button.dataset.done) return
      event.stopImmediatePropagation()
      picker.disabled = true
      const generating = button === go
      const controls = [...presets.children]
      controls.forEach(el=>el.disabled=true)
      if (generating) {
        go.textContent = '生成中…'
        $('#preview').hidden = true
        caption.lastChild.textContent = '处理中'
      }
      try { await run.call(button, event) }
      finally {
        picker.disabled = false
        controls.forEach(el=>el.disabled=field.disabled)
        if (generating) {
          const success = !$('#png').hidden
          caption.lastChild.textContent = success ? '本次成品' : '未生成'
          if (!field.disabled) {
            go.textContent = '生成一张'
            $('#preview').hidden = false
            caption.lastChild.textContent = '灯塔示例'
          } else {
            go.textContent = '新建一张'
            go.disabled = false
            go.dataset.done = '1'
            go.onclick = () => {
              if (success && !confirm('已保存图片和日志，继续新建？')) return
              try { sessionStorage.setItem(key,field.value) } catch {}
              location.reload()
            }
          }
        }
      }
    }, true)
  }
})
