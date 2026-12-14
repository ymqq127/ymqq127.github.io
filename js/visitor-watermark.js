/**
 * 访客水印 — 在文章正文浅色平铺当前访客标识，用于截图外传时追溯来源
 *
 * 说明：
 * - 本站没有登录系统，"访客标识"是 localStorage 里随机生成的匿名 ID，
 *   同一浏览器稳定、换设备或清缓存会变；它不是真实身份，也追不到具体的人。
 * - 水印只做视觉标记，可被裁剪/抹除，作用在于溯源而非阻止盗用。
 * - 覆盖层 pointer-events:none，不挡点击、不挡选中、不挡图片灯箱。
 * - 兼容 pjax（切换文章重新挂载）和深浅主题切换（重新着色）。
 */
;(function () {
  var KEY = 'wb_visitor_uid'
  var OVERLAY_ID = 'visitor-watermark'
  var uid = null

  function getUid () {
    if (uid) return uid
    try { uid = localStorage.getItem(KEY) } catch (e) {}
    if (!uid) {
      uid = 'UID-' + Math.random().toString(16).slice(2, 10).toUpperCase()
      try { localStorage.setItem(KEY, uid) } catch (e) {}
    }
    return uid
  }

  function esc (s) {
    return String(s).replace(/[<>&]/g, function (c) {
      return { '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]
    })
  }

  function injectStyle () {
    if (document.getElementById('visitor-watermark-style')) return
    var st = document.createElement('style')
    st.id = 'visitor-watermark-style'
    st.textContent = '#' + OVERLAY_ID +
      '{position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;' +
      'z-index:5;background-repeat:repeat;user-select:none;-webkit-user-select:none;' +
      '-webkit-touch-callout:none}'
    document.head.appendChild(st)
  }

  function bg (dark) {
    var color = dark ? '#d8d8d8' : '#e59bb4'
    var op = dark ? '0.08' : '0.10'
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="170">' +
      '<g transform="rotate(-24 150 85)">' +
      '<text x="150" y="85" text-anchor="middle" fill="' + color +
      '" fill-opacity="' + op + '" font-size="14" font-family="monospace">' +
      esc(getUid()) + '</text></g></svg>'
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'
  }

  function paint (ov) {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark'
    ov.style.backgroundImage = bg(dark)
  }

  function mount () {
    var host = document.getElementById('article-container')
    if (!host) return
    var ov = document.getElementById(OVERLAY_ID)
    if (!ov) {
      ov = document.createElement('div')
      ov.id = OVERLAY_ID
      ov.setAttribute('aria-hidden', 'true')
      host.appendChild(ov)
    }
    if (window.getComputedStyle(host).position === 'static') host.style.position = 'relative'
    paint(ov)
  }

  function init () {
    injectStyle()
    mount()
    document.addEventListener('pjax:complete', mount)
    if (window.MutationObserver) {
      var mo = new MutationObserver(function () {
        var ov = document.getElementById(OVERLAY_ID)
        if (ov) paint(ov)
      })
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
