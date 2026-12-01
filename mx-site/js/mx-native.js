/**
 * @file intent-cms/hooks/mx-native.js
 * @description The native hooks for pages the one page path composes (one page path
 *   migration plan, M3b): the behaviour the legacy app.js gives the site, keyed on
 *   chunk identity and ARIA state instead of class names, so the native theme (M3c)
 *   can style state through attributes and nothing here writes a style.
 *
 *   - The menu: each site header's button with aria-controls toggles its
 *     aria-expanded state and label; choosing a link closes the menu.
 *   - The scrolled header: the site header carries data-mx-scrolled once the page
 *     has scrolled past it, for the theme to style.
 *   - Copying code: each pre > code gets a Copy button when the clipboard is
 *     available in a secure context.
 *
 *   - The post-list tag filter (M3c, replacing the blog index's blog-filter.js): in a
 *     post-list with a filter, a tag button toggles aria-pressed, a post stays shown only
 *     when it carries every pressed tag (the others take the hidden attribute), the status
 *     line says how many match, the clear button shows while any tag is pressed, and a
 *     #tags=a,b or #tag=a hash on load arrives with those tags pressed.
 *
 *   Smooth scrolling is the theme's scroll-behavior, not script. Served at
 *   /js/mx-native.js, which the Ready writer places (M3d); a profile names it in its
 *   scripts.
 *
 * @author Tom Cranstoun
 * @mx:category intent-cms
 * @mx:status active
 * @mx:contentType script
 * @mx:tags intent-cms, one-page-path, hooks, native
 * @mx:partOf mx-os
 */

(function mxNativeHooks(win) {
  'use strict';

  var doc = win.document;
  var SCROLL_AT = 50;
  var OPEN = '✕';
  var CLOSED = '☰';

  function initMenu(header) {
    var button = header.querySelector('button[aria-controls]');
    var nav = button && doc.getElementById(button.getAttribute('aria-controls'));
    if (!button || !nav) return;
    function set(open) {
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      button.textContent = open ? OPEN : CLOSED;
    }
    button.addEventListener('click', function onToggle() {
      set(button.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function onChoose(e) {
      if (e.target && e.target.closest && e.target.closest('a')) set(false);
    });
  }

  function initScrolled(header) {
    function update() {
      if (win.scrollY > SCROLL_AT) header.setAttribute('data-mx-scrolled', '');
      else header.removeAttribute('data-mx-scrolled');
    }
    win.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initCodeCopy() {
    var clipboard = win.navigator && win.navigator.clipboard;
    if (!clipboard || !win.isSecureContext) return;
    doc.querySelectorAll('pre > code').forEach(function addCopy(code) {
      var pre = code.parentElement;
      if (pre.querySelector('button[data-mx-copy]')) return;
      var button = doc.createElement('button');
      button.type = 'button';
      button.setAttribute('data-mx-copy', '');
      button.textContent = 'Copy';
      button.addEventListener('click', function onCopy() {
        clipboard.writeText(code.textContent).then(function copied() {
          button.textContent = 'Copied';
        }, function failed() {
          button.textContent = 'Copy failed';
        });
      });
      pre.appendChild(button);
    });
  }

  function hashTags() {
    var params = {};
    (win.location.hash || '').replace(/^#/, '').split('&').forEach(function eachPair(pair) {
      var at = pair.indexOf('=');
      if (at > -1) params[pair.slice(0, at)] = pair.slice(at + 1);
    });
    var raw = params.tags || params.tag;
    if (!raw) return [];
    return decodeURIComponent(raw).split(',').map(function trim(t) { return t.trim(); }).filter(Boolean);
  }

  function initPostList(list) {
    var filter = list.querySelector('[data-tag-status]') && list.querySelector('[role="group"]');
    if (!filter) return;
    var chips = [].slice.call(filter.querySelectorAll('button[data-tag]'));
    var clear = filter.querySelector('[data-tag-clear]');
    var status = filter.querySelector('[data-tag-status]');
    var items = [].slice.call(list.querySelectorAll('li[data-tags]'));
    function pressed() {
      return chips.filter(function isOn(c) { return c.getAttribute('aria-pressed') === 'true'; })
        .map(function key(c) { return c.getAttribute('data-tag'); });
    }
    function apply() {
      var keys = pressed();
      var visible = 0;
      items.forEach(function eachItem(item) {
        var have = (item.getAttribute('data-tags') || '').split(',');
        var match = keys.every(function has(k) { return have.indexOf(k) !== -1; });
        if (match) { item.removeAttribute('hidden'); visible += 1; } else item.setAttribute('hidden', '');
      });
      status.textContent = keys.length ? visible + ' post' + (visible === 1 ? '' : 's') + ' match ' + keys.join(' AND ') + '.' : '';
      if (clear) { if (keys.length) clear.removeAttribute('hidden'); else clear.setAttribute('hidden', ''); }
    }
    chips.forEach(function wire(chip) {
      chip.addEventListener('click', function onChip() {
        chip.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        apply();
      });
    });
    if (clear) {
      clear.addEventListener('click', function onClear() {
        chips.forEach(function off(c) { c.setAttribute('aria-pressed', 'false'); });
        if (win.history && win.history.replaceState) win.history.replaceState(null, '', win.location.pathname + win.location.search);
        apply();
      });
    }
    var wanted = hashTags();
    chips.forEach(function fromHash(c) { if (wanted.indexOf(c.getAttribute('data-tag')) !== -1) c.setAttribute('aria-pressed', 'true'); });
    if (pressed().length) apply();
  }

  function init() {
    doc.querySelectorAll('[data-mx-chunk="site-header"]').forEach(function eachHeader(header) {
      initMenu(header);
      initScrolled(header);
    });
    doc.querySelectorAll('[data-mx-chunk="post-list"]').forEach(initPostList);
    initCodeCopy();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
}(window));
