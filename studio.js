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
  const options = [
  [
    "beacon",
    "灯塔",
    "傍晚，悬崖上的一座白色灯塔，暖橙色的天空与深蓝色的大海。油画风格，完整灯塔入画。"
  ],
  [
    "sign",
    "中文招牌",
    "正面平视拍摄一家现代中式茶馆的门头，画面中央是一块横向深绿色招牌，占画面宽度的四分之三。招牌上只有四个清晰的金色简体汉字“春日茶馆”，从左到右排列，端正楷体，字距均匀。白天自然光，浅色墙面，木质门框，写实摄影，画面中没有其他文字。"
  ],
  [
    "zh",
    "都市街拍",
    "白天，繁华都市街头，一位25岁的亚洲女生站在斑马线旁。全身街拍，镜头位于膝盖高度，28毫米广角向上仰拍。她自信地低头看向镜头，嘴角微扬，双手插在外套口袋里，一只脚略向前。嘻哈风格，宽松红色棒球夹克、白色T恤、深蓝色阔腿牛仔裤、厚底白球鞋、银色耳环。微风吹动黑色高马尾。身后是穿行的人群和黄色出租车，玻璃高楼向蓝天延伸。阳光勾勒发丝，脸部光线柔和，真实皮肤质感，人物清晰，背景行人轻微动态模糊，写实潮流杂志摄影。"
  ],
  [
    "street",
    "街拍 EN",
    "Low-angle full-body street fashion photograph of a 25-year-old Asian woman standing on a bustling downtown street corner in bright daylight. Camera at knee height, tilted upward, 28mm wide-angle lens. She looks down into the lens with a confident half-smile, one sneaker slightly forward, hands in her jacket pockets. Hip-hop streetwear: oversized red varsity jacket over a white tee, baggy dark denim jeans, chunky white sneakers, silver hoop earrings. A breeze lifts her black ponytail. Pedestrians cross behind her, a yellow taxi passes, glass skyscrapers rise toward a clear blue sky. Sunlight rims her hair, soft reflected light on her face, natural skin texture, sharp focus on her, subtle motion blur in the crowd."
  ],
  [
    "base",
    "灯塔 EN",
    "A lighthouse on a cliff at dusk, oil painting, warm orange sky and deep blue ocean"
  ],
  [
    "portrait",
    "窗边人像",
    "Photorealistic candid editorial photograph of a 35-year-old East Asian woman with short dark hair and loose strands, wearing a forest green ribbed sweater, seated at a wooden table in a sunlit apartment. Waist-up portrait at eye level. She looks toward the camera with a relaxed smile. Her right hand holds the handle of a white ceramic mug, her left hand rests on an open book, both hands visible. Soft daylight from a large window on the left, natural skin texture, fine pores, subtle catchlights, realistic shadows. Clearly visible wooden bookshelves, a brass reading lamp and a leafy plant behind her. 35mm lens, f/5.6, moderate depth of field, neutral colors, unretouched photography."
  ]
]
  for(const [id,label,value] of options){
    const button=document.createElement('button')
    button.id=id
    button.textContent=label
    button.onclick=()=>field.value=value
    presets.append(button)
  }
  field.value=options[0][2]
  presets.insertAdjacentHTML('afterend','<div class="favorites"><button id="save">收藏提示词</button><button id="remove">移除当前收藏</button></div><div id="saved"></div>')
  if (bonsai) {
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
    $('#saved').after(meta)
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
  if (!$('#notice')) output.insertAdjacentHTML('beforeend','<p id="notice" role="status"></p>')
  logs.insertAdjacentHTML('afterend','<h2>最近作品</h2><p>三个模型共保留最近 12 张，点击图片下载。</p><div id="gallery"></div>')
  const resume = $('#resume')
  const eco = $('#eco') || document.createElement('input')
  eco.type = 'checkbox'
  eco.id = 'eco'
  const modes = document.createElement('details')
  modes.id = 'modes'
  const summary = document.createElement('summary')
  modes.append(summary)
  const updateModes = () => {
    summary.textContent = ['高级选项', eco.checked && '低负载', resume.checked && '仅解码'].filter(Boolean).join(' · ')
  }
  for (const [input, label, explanation] of [
    [eco, '低负载', '电脑发热或风扇较响时可以尝试。开启后画面长边固定为 512 像素，GPU 每批计算后暂停 45 毫秒。生成可能更慢，降温和降噪效果因设备而异。需要用 Bonsai 生成更大画面时请关闭。'],
    [resume, '仅解码', '仅在日志确认已保存去噪结果、但图片未生成时使用。用同一浏览器配置打开原页面，选择相同模型和尺寸，保持提示词完全一致。仍需加载模型，但会跳过去噪，直接把存档转成图片。没有匹配存档或想生成新图时请关闭。若显卡挂起或设备丢失，请先保存日志并停止重试。']
  ]) {
    const row = document.createElement('div')
    const name = input.closest('label') || document.createElement('label')
    name.replaceChildren(input, ' '+label)
    const help = document.createElement('button')
    const info = document.createElement('p')
    info.id = input.id+'-help'
    info.textContent = explanation
    info.hidden = true
    help.type = 'button'
    help.title = label+'说明'
    help.setAttribute('aria-label', help.title)
    help.setAttribute('aria-controls', info.id)
    help.setAttribute('aria-expanded','false')
    help.onclick = () => {
      info.hidden = !info.hidden
      help.setAttribute('aria-expanded', String(!info.hidden))
    }
    input.addEventListener('change',updateModes)
    row.append(name,help)
    modes.append(row,info)
  }
  updateModes()
  pick.before(modes)
  function favorites(action){
   try{
   const store='localmuse-fav-v1',value=field.value.trim()
   let list=JSON.parse(localStorage.getItem(store)||'[]')
   if(action&&value){
   list=list.filter(x=>x!==value)
   if(action==='add')list.unshift(value)
   localStorage.setItem(store,JSON.stringify(list))
   }
   $('#saved').replaceChildren()
   for(const x of list){
   const button=document.createElement('button')
   button.textContent=x;button.title=x;button.onclick=()=>{if(!field.disabled)field.value=x}
   $('#saved').append(button)
   }
   }catch{$('#notice').textContent='收藏不可用，请检查浏览器存储权限'}
  }
  $('#save').onclick=()=>favorites('add')
  $('#remove').onclick=()=>favorites('remove')
  favorites()
  let urls=[]
  async function historySave(entry){
   const db=await new Promise((resolve,reject)=>{
   const req=indexedDB.open('localmuse-gallery-v1',1)
   req.onupgradeneeded=()=>req.result.createObjectStore('images',{keyPath:'time'})
   req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)
   })
   try{
   const rows=await new Promise((resolve,reject)=>{
   const tx=db.transaction('images','readwrite'),store=tx.objectStore('images')
   if(entry)store.put(entry)
   const req=store.getAll()
   req.onsuccess=()=>{for(const row of req.result.slice(0,-12))store.delete(row.time)}
   tx.oncomplete=()=>resolve(req.result.slice(-12).reverse())
   tx.onabort=()=>reject(tx.error)
   })
   urls.forEach(u=>URL.revokeObjectURL(u));urls=[]
   $('#gallery').replaceChildren()
   for(const r of rows){
   const a=document.createElement('a'),img=document.createElement('img')
   img.src=a.href=URL.createObjectURL(r.blob);urls.push(a.href)
   a.title=r.key;a.download='imagegen-'+r.time+'.png'
   const model=r.model||'Bonsai'
   img.alt=model+' · 下载 PNG'
   const item=document.createElement('div'),reuse=document.createElement('button')
   a.append(img,model)
   reuse.textContent='复用提示词'
   reuse.onclick=()=>{if(picker.disabled)return;if(field.disabled){if(!confirm('已保存图片和日志，复用此提示词？'))return;try{sessionStorage.setItem(key,r.key)}catch{return}location.reload()}else{field.value=r.key;field.focus()}}
   const info=document.createElement('p')
   info.textContent=r.width+' × '+r.height+' · '+r.seconds+' 秒'
   item.append(a,info,reuse)
   $('#gallery').append(item)
   }
   }finally{db.close()}
  }
  historySave().catch(()=>$('#notice').textContent='无法打开历史记录')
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
      const controls = [...presets.children, eco, resume]
      if (generating) globalThis.eco = eco.checked
      controls.forEach(el=>el.disabled=true)
      const started = performance.now()
      const elapsed = () => ((performance.now()-started)/1000).toFixed(1)
      const timer = generating && setInterval(()=>caption.lastChild.textContent='处理中 · '+elapsed()+' 秒',500)
      if (generating) {
        go.textContent = '生成中…'
        $('#preview').hidden = true
        caption.lastChild.textContent = '处理中'
      }
      try { await run.call(button, event) }
      finally {
        clearInterval(timer)
        if (generating && !$('#png').hidden) {
          try {
            const image = $('#png img')
            const seconds = elapsed()
            await image.decode()
            const blob = $('#png').imageBlob
            await historySave({blob,seconds,key:field.value.trim(),model:models[current][0],
              width:image.naturalWidth,height:image.naturalHeight,time:Date.now()})
          } catch { $('#notice').textContent='历史保存失败，请直接下载 PNG' }
        }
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
