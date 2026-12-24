// Solid navigation bar once the page scrolls past the top of the hero.
(function () {
  var nav = document.querySelector('nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


// Dark/light switch. Follows the system setting until the visitor picks one; the choice is remembered.
(function () {
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;
  var root = document.documentElement, media = window.matchMedia('(prefers-color-scheme: dark)');
  try { var saved = localStorage.getItem('theme'); if (saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved); } catch (e) {}
  function isDark() {
    var t = root.getAttribute('data-theme');
    return t ? t === 'dark' : media.matches;
  }
  function sync() {
    var dark = isDark();
    btn.classList.toggle('is-dark', dark);
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  btn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    sync();
  });
  if (media.addEventListener) media.addEventListener('change', sync);
  sync();
})();

// Older news is hidden until the visitor asks for it.
(function () {
  var btn = document.getElementById('news-toggle'), older = document.getElementById('older-news');
  if (!btn || !older) return;
  btn.addEventListener('click', function () {
    var open = older.hidden;
    older.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Show less' : 'Show older news';
  });
})();

// Each "bib" button shows or hides its BibTeX entry, which has a copy button in its corner.
(function () {
  var COPY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h13v15H8V2zm2 2v11h9V4h-9zM3 7h3v2H5v11h9v-1h2v3H3V7z"/></svg>';
  var DONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 18.6 3.4 12.5l1.9-1.9 4.2 4.2 9.2-9.2 1.9 1.9z"/></svg>';
  function selectText(pre) {
    var range = document.createRange(), sel = window.getSelection();
    range.selectNodeContents(pre); sel.removeAllRanges(); sel.addRange(range);
    return sel;
  }
  // browsers without the clipboard API (or that block it) copy from a selection instead
  function copyBySelection(pre) {
    var sel = selectText(pre), ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    if (ok) sel.removeAllRanges(); // otherwise the text stays selected for a manual copy
    return ok;
  }
  document.querySelectorAll('.actions .bib').forEach(function (btn) {
    var pre = btn.nextElementSibling, box = document.createElement('div'), copy = document.createElement('button'), timer;
    box.className = 'bib-box'; box.hidden = true;
    copy.type = 'button'; copy.className = 'bib-copy';
    function label(icon, text) { copy.innerHTML = icon + '<span aria-live="polite">' + text + '</span>'; }
    function show(ok) {
      label(ok ? DONE : COPY, ok ? 'copied' : 'press Ctrl/Cmd+C');
      clearTimeout(timer); timer = setTimeout(function () { label(COPY, 'copy'); }, 1800);
    }
    label(COPY, 'copy');
    pre.parentNode.insertBefore(box, pre);
    box.appendChild(pre); box.appendChild(copy);
    pre.hidden = false;
    btn.addEventListener('click', function () {
      var open = box.hidden;
      box.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
    });
    copy.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(pre.textContent).then(function () { show(true); }, function () { show(copyBySelection(pre)); });
      } else show(copyBySelection(pre));
    });
  });
})();
