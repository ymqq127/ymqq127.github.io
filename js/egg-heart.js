/*! 角落的彩蛋心 — 点一下会去一个不该被发现的地方 */
(function () {
  'use strict';

  if (location.pathname.indexOf('/egg') === 0) return;

  var PATH = 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';

  function mount() {
    if (!document.body || document.getElementById('egg-heart')) return;

    var style = document.createElement('style');
    style.textContent =
      '#egg-heart{position:fixed;left:1px;top:1px;z-index:99999;display:block;' +
      'width:16px;height:16px;line-height:0;opacity:.92;' +
      'transform-origin:top left;transition:transform .28s cubic-bezier(.34,1.56,.64,1),opacity .28s ease;' +
      'animation:eggHeartBreathe 6s ease-in-out infinite}' +
      '#egg-heart:hover,#egg-heart:focus-visible{transform:scale(1.45);opacity:1;outline:none}' +
      '#egg-heart:focus-visible{box-shadow:0 0 0 2px rgba(255,133,162,.45);border-radius:50%}' +
      '@keyframes eggHeartBreathe{0%,88%,100%{opacity:.9}94%{opacity:1}}' +
      '@media (prefers-reduced-motion:reduce){#egg-heart{animation:none}}';
    document.head.appendChild(style);

    var a = document.createElement('a');
    a.id = 'egg-heart';
    a.href = '/egg/';
    a.setAttribute('aria-label', '角落里的彩蛋');
    a.innerHTML =
      '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">' +
      '<path fill="#FF85A2" d="' + PATH + '"/></svg>';

    // 绕过 PJAX：整页跳转，彩蛋页是独立页面
    a.addEventListener('click', function (e) {
      e.preventDefault();
      window.location.assign('/egg/');
    });

    document.body.appendChild(a);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();