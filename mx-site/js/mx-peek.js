/* Link peek (intent-cms/lib/peek.cjs): shows a small cached preview picture of a same-site page or
   document when its link is pointed at or focused. The link works fully without this script.
   Plain script, no inline code and no network beyond the picture a link names, so it runs under a
   strict content security policy. Does nothing on touch screens or where the Popover API is missing.
   The picture meets WCAG 2.2 SC 1.4.13: Escape dismisses it, the pointer may move onto it, and it stays
   until the pointer or focus leaves or Escape is pressed. */
(() => {
  'use strict';
  const links = [...document.querySelectorAll('a[data-peek]')].filter((a) => a.dataset.peek && a.dataset.peek !== 'off');
  if (!links.length || !('showPopover' in HTMLElement.prototype)) return;
  // Nothing on touch: a pointer that cannot hover has no peek to ask for.
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const SHOW_AFTER = 350; // ms: a pass-over is not a request
  const HIDE_AFTER = 250; // ms: time to move from the link onto the picture
  const GAP = 6; // px between the link and the picture

  // A title that only repeats the link's words would show a second tooltip over the picture.
  for (const a of links) {
    const t = a.getAttribute('title');
    if (t && t.trim().toLowerCase() === a.textContent.trim().toLowerCase()) a.removeAttribute('title');
  }

  const box = document.createElement('div');
  box.className = 'mx-peek';
  box.id = 'mx-peek';
  box.setAttribute('popover', 'manual');
  box.setAttribute('role', 'tooltip');
  const img = document.createElement('img');
  img.width = 480;
  img.height = 300;
  img.decoding = 'async';
  box.append(img);
  document.body.append(box);

  let current = null; // the link whose picture is open
  let dismissed = null; // the link Escape closed: it stays closed until pointer or focus comes back
  let timer = 0;
  let overBox = false;
  const failed = new Set(); // links whose picture would not load: never offered again

  const clear = () => { clearTimeout(timer); timer = 0; };

  function place(a) {
    const r = a.getBoundingClientRect();
    const w = box.offsetWidth;
    const h = box.offsetHeight;
    const left = Math.max(8, Math.min(r.left, innerWidth - w - 8));
    const below = r.bottom + GAP;
    const top = below + h > innerHeight - 8 && r.top - GAP - h > 8 ? r.top - GAP - h : below;
    box.style.left = `${Math.round(left)}px`;
    box.style.top = `${Math.round(Math.max(8, top))}px`;
  }

  function show(a) {
    if (a === dismissed || failed.has(a)) return;
    clear();
    if (current && current !== a) current.removeAttribute('aria-describedby');
    current = a;
    img.alt = a.dataset.peekAlt || '';
    img.src = a.dataset.peek;
    a.setAttribute('aria-describedby', box.id);
    if (!box.matches(':popover-open')) box.showPopover();
    place(a);
  }

  function hide() {
    clear();
    if (current) current.removeAttribute('aria-describedby');
    current = null;
    if (box.matches(':popover-open')) box.hidePopover();
  }

  const later = (fn, ms) => { clear(); timer = setTimeout(fn, ms); };

  for (const a of links) {
    a.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      if (a !== dismissed) later(() => show(a), SHOW_AFTER);
    });
    a.addEventListener('pointerleave', () => {
      if (dismissed === a) dismissed = null;
      later(() => { if (!overBox && current === a) hide(); }, HIDE_AFTER);
    });
    a.addEventListener('focus', () => { if (a.matches(':focus-visible')) later(() => show(a), 120); });
    a.addEventListener('blur', () => {
      if (dismissed === a) dismissed = null;
      if (current === a || timer) hide();
    });
  }

  // A picture that will not load is never shown as an empty box: close, and do not offer it again for that link.
  img.addEventListener('error', () => {
    if (!current) return;
    failed.add(current);
    current.removeAttribute('data-peek');
    hide();
  });

  box.addEventListener('pointerenter', () => { overBox = true; clear(); });
  box.addEventListener('pointerleave', () => { overBox = false; later(hide, HIDE_AFTER); });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !current) return;
    dismissed = current;
    hide();
  });
  addEventListener('scroll', () => { if (current) place(current); }, { passive: true });
  addEventListener('resize', () => { if (current) place(current); });
})();
