/* mx-lesson.js - guided-lesson engine for the MX Learn interactive track.
   Progressive enhancement over server-rendered content: every step, panel,
   answer, and explanation is present in the served HTML. This engine only
   sequences what is already there - it never injects content. A non-JS
   reader (human or agent) sees the whole lesson in document order.

   Contract with the page (enforced by scripts/checks/check-lesson-compliance.cjs):
   - #lesson wraps .lesson-step sections
   - elements that must be interacted with before Next unlocks carry
     data-gate; the engine marks them .is-done
   - tab groups: .lesson-tabs buttons with data-panel referencing ids of
     sibling .lesson-tabpanel elements (panels carry data-gate)
   - flip pairs: .lesson-pair (carries data-gate)
   - open cards: .lesson-card[data-gate]
   - quiz: .lesson-quiz with .quiz-option buttons (data-correct on the right
     one), a .quiz-answer block (the explanation, visible without JS) and an
     optional .quiz-retry block; the quiz wrapper carries data-gate

   Self-paced progress (Intent CMS courses PRD, phase two): a lesson composed
   from a course carries data-course-id, data-course-version and
   data-module-id on #lesson. Its progress (gates done, quiz answers, the
   current step, completion) is kept in this browser's storage under
   "mx-course:<courseId>@<courseVersion>" and restored on the next visit. Every
   storage read and write is guarded: when the browser refuses storage the
   lesson runs whole and only resumption is lost. Progress never leaves the
   browser on its own; the learner may save it as a file (Export progress),
   which Pal can import. A lesson without a course id keeps nothing. */
(function () {
  'use strict';

  var lesson = document.getElementById('lesson');
  if (!lesson) { return; }

  var steps = Array.prototype.slice.call(lesson.querySelectorAll('.lesson-step'));
  if (steps.length === 0) { return; }

  document.documentElement.classList.add('lesson-enhanced');
  lesson.classList.add('lesson-enhanced');
  document.body.classList.add('lesson-enhanced');

  var current = 0;
  var restoring = false;

  /* ── Progress store (browser-local, guarded) ───────────────────────────── */
  var courseId = lesson.getAttribute('data-course-id');
  var courseVersion = lesson.getAttribute('data-course-version');
  var moduleId = lesson.getAttribute('data-module-id');
  var storeKey = courseId && courseVersion && moduleId ? 'mx-course:' + courseId + '@' + courseVersion : null;
  var gates = Array.prototype.slice.call(lesson.querySelectorAll('[data-gate]'));

  function storage() {
    try { return window.localStorage || null; } catch (e) { return null; }
  }

  function readStore() {
    if (!storeKey) { return null; }
    try {
      var s = storage();
      var raw = s ? s.getItem(storeKey) : null;
      var data = raw ? JSON.parse(raw) : null;
      return data && data.lessons ? data : { format: 'mx-course-progress', version: 1, courseId: courseId, courseVersion: courseVersion, lessons: {} };
    } catch (e) {
      return { format: 'mx-course-progress', version: 1, courseId: courseId, courseVersion: courseVersion, lessons: {} };
    }
  }

  var store = readStore();

  function mine() {
    if (!store) { return null; }
    var own = store.lessons[moduleId];
    if (!own || own.gates !== gates.length) {
      /* A lesson whose gates changed under the same version starts again. */
      own = store.lessons[moduleId] = { gates: gates.length, done: [], quiz: {}, step: 0, completed: false };
    }
    return own;
  }

  function save() {
    if (!store || restoring) { return; }
    var own = mine();
    own.done = gates.map(function (g, i) { return g.classList.contains('is-done') ? i : -1; })
      .filter(function (i) { return i >= 0; });
    own.step = current;
    own.updatedAt = new Date().toISOString();
    try {
      var s = storage();
      if (s) { s.setItem(storeKey, JSON.stringify(store)); }
    } catch (e) { /* storage refused or full: the lesson carries on without resumption */ }
  }

  /* Build the progress bar */
  var progress = lesson.querySelector('.lesson-progress');
  var count = null;
  if (progress) {
    for (var i = 0; i < steps.length; i += 1) {
      var seg = document.createElement('div');
      seg.className = 'seg';
      progress.appendChild(seg);
    }
    count = document.createElement('span');
    count.className = 'count';
    progress.appendChild(count);
  }

  /* Build prev/next controls */
  var nav = lesson.querySelector('.lesson-nav');
  var back = null;
  var next = null;
  if (nav) {
    back = document.createElement('button');
    back.type = 'button';
    back.textContent = '← Back';
    next = document.createElement('button');
    next.type = 'button';
    next.className = 'primary';
    next.textContent = 'Next →';
    nav.appendChild(back);
    nav.appendChild(next);
  }

  function stepComplete(step) {
    var gated = step.querySelectorAll('[data-gate]');
    for (var g = 0; g < gated.length; g += 1) {
      if (!gated[g].classList.contains('is-done')) { return false; }
    }
    return true;
  }

  function render() {
    steps.forEach(function (s, i) { s.classList.toggle('active', i === current); });
    if (progress) {
      var segs = progress.querySelectorAll('.seg');
      segs.forEach(function (s, i) { s.classList.toggle('done', i <= current); });
      count.textContent = (current + 1) + ' / ' + steps.length;
    }
    if (nav) {
      back.disabled = current === 0;
      next.disabled = !stepComplete(steps[current]);
      next.textContent = current === steps.length - 1 ? 'Done ✓' : 'Next →';
    }
  }

  function finish() {
    if (next) { next.textContent = 'Lesson complete ✓'; next.disabled = true; }
    var own = mine();
    if (own) { own.completed = true; save(); }
  }

  if (nav) {
    back.addEventListener('click', function () {
      if (current > 0) { current -= 1; render(); save(); }
    });
    next.addEventListener('click', function () {
      if (current < steps.length - 1) { current += 1; render(); save(); }
      else { finish(); }
    });
  }

  function markDone(el) {
    if (!el.classList.contains('is-done')) {
      el.classList.add('is-done');
      updateHint(el);
      render();
      save();
    }
  }

  /* Optional per-step counters: .lesson-hint[data-counts] shows progress
     through that step's gated items */
  function updateHint(el) {
    var step = el.closest('.lesson-step');
    if (!step) { return; }
    var hint = step.querySelector('.lesson-hint[data-counts]');
    if (!hint) { return; }
    var gated = step.querySelectorAll('[data-gate]');
    var done = step.querySelectorAll('[data-gate].is-done');
    if (done.length >= gated.length) {
      hint.textContent = hint.getAttribute('data-done-text') || 'All done - carry on.';
    } else {
      hint.textContent = 'Completed ' + done.length + ' of ' + gated.length + '.';
    }
  }

  function activate(el, handler) {
    el.addEventListener('click', handler);
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); }
    });
  }

  /* Open-to-reveal cards and flip pairs */
  lesson.querySelectorAll('.lesson-card[data-gate], .lesson-pair[data-gate]').forEach(function (el) {
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    activate(el, function () { markDone(el); });
  });

  /* Tab groups */
  lesson.querySelectorAll('.lesson-tabs').forEach(function (group) {
    var buttons = group.querySelectorAll('button[data-panel]');
    buttons.forEach(function (b, idx) {
      b.addEventListener('click', function () {
        buttons.forEach(function (x) { x.classList.toggle('on', x === b); });
        var scope = group.parentElement;
        scope.querySelectorAll('.lesson-tabpanel').forEach(function (p) {
          p.classList.toggle('on', p.id === b.getAttribute('data-panel'));
        });
        var panel = document.getElementById(b.getAttribute('data-panel'));
        if (panel) { markDone(panel); }
      });
      if (idx === 0) { b.click(); }
    });
  });

  /* Quizzes */
  function recordAnswer(quiz, right) {
    var own = mine();
    var id = quiz.getAttribute('data-item-id');
    if (!own || !id) { return; }
    var entry = own.quiz[id] || (own.quiz[id] = { attempts: 0, correct: false });
    if (!restoring) { entry.attempts += 1; }
    if (right) { entry.correct = true; }
    save();
  }

  function solve(quiz, option) {
    var answer = quiz.querySelector('.quiz-answer');
    var retry = quiz.querySelector('.quiz-retry');
    option.classList.add('correct');
    if (answer) { answer.classList.add('revealed'); }
    if (retry) { retry.classList.remove('revealed'); }
    quiz.querySelectorAll('.quiz-option').forEach(function (x) { x.disabled = true; });
    markDone(quiz);
  }

  lesson.querySelectorAll('.lesson-quiz').forEach(function (quiz) {
    var retry = quiz.querySelector('.quiz-retry');
    quiz.querySelectorAll('.quiz-option').forEach(function (option) {
      option.addEventListener('click', function () {
        if (quiz.classList.contains('is-done')) { return; }
        var right = option.hasAttribute('data-correct');
        if (right) {
          solve(quiz, option);
        } else {
          option.classList.add('wrong');
          if (retry) { retry.classList.add('revealed'); }
        }
        recordAnswer(quiz, right);
      });
    });
  });

  /* ── Restore saved progress, then offer the export ─────────────────────── */
  var saved = store ? mine() : null;
  if (saved) {
    restoring = true;
    saved.done.forEach(function (idx) {
      var el = gates[idx];
      if (!el || el.classList.contains('is-done')) { return; }
      if (el.classList.contains('lesson-quiz')) {
        var right = el.querySelector('.quiz-option[data-correct]');
        if (right) { solve(el, right); }
      } else {
        el.classList.add('is-done');
        updateHint(el);
      }
    });
    current = Math.max(0, Math.min(steps.length - 1, saved.step || 0));
    restoring = false;
  }

  function exportProgress() {
    save();
    var data = store || { format: 'mx-course-progress', version: 1, lessons: {} };
    var file = JSON.stringify({
      format: 'mx-course-progress',
      version: 1,
      courseId: courseId,
      courseVersion: courseVersion,
      exportedAt: new Date().toISOString(),
      lessons: data.lessons,
    }, null, 2);
    try {
      var blob = new Blob([file], { type: 'application/json' });
      var link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = courseId + '-progress.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (e) { /* a browser without Blob downloads keeps the progress in storage */ }
    return file;
  }

  if (storeKey && nav) {
    var exp = document.createElement('button');
    exp.type = 'button';
    exp.className = 'lesson-export';
    exp.textContent = 'Export progress';
    exp.setAttribute('aria-label', 'Save your progress in this course as a file');
    exp.addEventListener('click', exportProgress);
    nav.appendChild(exp);
  }

  render();
  if (saved && saved.completed && current === steps.length - 1 && next) {
    next.textContent = 'Lesson complete ✓';
    next.disabled = true;
  }
}());
