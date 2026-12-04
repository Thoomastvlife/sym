// 全站共用：捲動後 Header 加上半透明底色
(function () {
  var header = document.querySelector('header');
  if (!header) return;
  function update() { header.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
// 手機版漢堡選單（≤820px 由 CSS 顯示按鈕）
(function () {
  var header = document.querySelector('header');
  var nav = header && header.querySelector('nav');
  var list = nav && nav.querySelector('ul');
  if (!list) return;
  list.id = 'nav-list';
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-toggle';
  btn.setAttribute('aria-controls', 'nav-list');
  btn.innerHTML = '<span></span><span></span><span></span>';
  nav.insertBefore(btn, list);
  function set(open) {
    header.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
  }
  set(false);
  btn.addEventListener('click', function () { set(!header.classList.contains('nav-open')); });
  list.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 820) set(false); });
})();
