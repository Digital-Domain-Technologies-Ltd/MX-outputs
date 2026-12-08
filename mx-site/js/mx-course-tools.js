/* mx-course-tools.js - the read-only WebMCP course tools (Intent CMS courses PRD, phase three).
   A composed course lesson registers four tools, each marked readOnlyHint:
   getCourseOutline, getLesson, getQuizItems and getFlashCards. Each returns content
   already on the page (the served lesson, and the course outline the lesson profile
   writes on #lesson as data-course-outline) and nothing else: no network call, no
   storage, no write. getQuizItems never names the correct option; the answer comes
   back only through the explanation the page shows after an answer is given.
   There is no submit or completion tool here: those stay unregistered until the
   security review of the consequential course path records a pass.
   Feature-detected as the vendored tour script does: no WebMCP API, nothing happens. */
(function () {
  'use strict';

  var VERSION = 'course tools 1';
  var MAX_TEXT = 60000;
  var lesson = document.getElementById('lesson');
  if (!lesson || !lesson.getAttribute('data-course-id')) { return; }

  function squash(text) {
    return String(text || '').replace(/\s+/g, ' ').trim();
  }

  function textOf(el) {
    return el ? squash(el.textContent) : '';
  }

  function list(selector, root) {
    return Array.prototype.slice.call((root || lesson).querySelectorAll(selector));
  }

  function reply(value) {
    var text = JSON.stringify(value);
    if (text.length > MAX_TEXT) { text = JSON.stringify({ truncated: true, text: text.slice(0, MAX_TEXT) }); }
    return { content: [{ type: 'text', text: text }] };
  }

  function identity() {
    return {
      courseId: lesson.getAttribute('data-course-id'),
      courseVersion: lesson.getAttribute('data-course-version'),
      moduleId: lesson.getAttribute('data-module-id')
    };
  }

  function outline() {
    var out = { current: identity().moduleId };
    var raw = lesson.getAttribute('data-course-outline');
    try { out.course = raw ? JSON.parse(raw) : null; } catch (e) { out.course = null; }
    if (!out.course) { out.course = { courseId: identity().courseId, courseVersion: identity().courseVersion }; }
    return out;
  }

  /* A step's prose as its blocks, in order, with the quizzes and flash cards (and their answers) left out: those have their own tools. */
  function stepBlocks(step) {
    return Array.prototype.slice.call(step.children).filter(function (el) {
      return el.tagName !== 'H2' && !el.matches('.lesson-quiz, .lesson-pair');
    }).map(textOf).filter(Boolean);
  }

  function lessonContent() {
    var steps = list('.lesson-step').map(function (step) {
      return {
        heading: textOf(step.querySelector('h2')),
        blocks: stepBlocks(step),
        quizItemIds: list('.lesson-quiz', step).map(function (q) { return q.getAttribute('data-item-id'); }).filter(Boolean),
        flashCards: list('.lesson-pair', step).length
      };
    });
    var notes = list('.lesson-aside').map(textOf).filter(Boolean);
    return {
      course: identity(),
      title: textOf(lesson.querySelector('h1')),
      eyebrow: textOf(lesson.querySelector('.lesson-eyebrow')),
      lede: textOf(lesson.querySelector('.lesson-lede')),
      steps: steps,
      notes: notes
    };
  }

  /* The question and its options as shown; the correct option and the explanation are never read. */
  function quizItems() {
    return list('.lesson-quiz').map(function (quiz) {
      return {
        itemId: quiz.getAttribute('data-item-id'),
        question: textOf(quiz.querySelector('p')),
        options: list('.quiz-option', quiz).map(function (o, i) { return { index: i, text: textOf(o) }; }),
        answered: quiz.classList.contains('is-done')
      };
    });
  }

  function flashCards() {
    return list('.lesson-pair').map(function (pair, i) {
      return { index: i, prompt: textOf(pair.querySelector('.pair-old')), answer: textOf(pair.querySelector('.pair-new')) };
    });
  }

  var TOOLS = [
    ['getCourseOutline', 'The course this lesson belongs to: its modules in order, with titles and addresses, and which module this page is. Read-only. (' + VERSION + ')', outline],
    ['getLesson', 'This lesson as text: its title, lede and each step as blocks of text, without its quizzes and flash cards. Read-only. (' + VERSION + ')', lessonContent],
    ['getQuizItems', 'The quiz questions and options on this lesson, with their item ids. The correct option is not given: it is shown on the page after an answer. Read-only. (' + VERSION + ')', quizItems],
    ['getFlashCards', 'The flash cards on this lesson: each prompt and its answer. Read-only. (' + VERSION + ')', flashCards]
  ];

  var api = document.modelContext || (navigator && navigator.modelContext);
  if (!api || typeof api.registerTool !== 'function') { return; }

  TOOLS.forEach(function (t) {
    var read = t[2];
    try {
      api.registerTool({
        name: t[0],
        description: t[1],
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        annotations: { readOnlyHint: true },
        execute: function () { return Promise.resolve(reply(read())); }
      });
    } catch (e) { /* a duplicate or refused registration leaves the page as it was */ }
  });
}());
