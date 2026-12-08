/* mx-course-submit.js - the course submit WebMCP tools (Intent CMS courses PRD, phase six).
   Loaded only on a lesson the build found covered by a passing security review of the
   course path: the build writes data-course-submit-tools on #lesson, naming the tools the
   review covers, and adds this script to that page. With no review the attribute is absent,
   this script is not on the page, and no submit tool is registered.
   submitAnswer answers one quiz item through the lesson engine's own quiz path (a click on
   the option); recordCompletion finishes the lesson through the engine's own Done button.
   Neither makes a network call: the engine keeps the progress in this browser, as it does
   when the learner clicks. Pal sends each call through its approval gate. */
(function () {
  'use strict';

  var lesson = document.getElementById('lesson');
  var named = lesson && lesson.getAttribute('data-course-submit-tools');
  if (!lesson || !named || !lesson.getAttribute('data-course-id')) { return; }

  function reply(value) {
    return { content: [{ type: 'text', text: JSON.stringify(value) }] };
  }

  function quizFor(itemId) {
    var quizzes = Array.prototype.slice.call(lesson.querySelectorAll('.lesson-quiz'));
    return quizzes.filter(function (q) { return q.getAttribute('data-item-id') === itemId; })[0] || null;
  }

  function submitAnswer(args) {
    var quiz = quizFor(String(args && args.itemId));
    if (!quiz) { return { recorded: false, reason: 'no such quiz item' }; }
    if (quiz.classList.contains('is-done')) { return { recorded: false, reason: 'already answered' }; }
    var option = quiz.querySelectorAll('.quiz-option')[args.optionIndex];
    if (!option) { return { recorded: false, reason: 'no such option' }; }
    option.click();
    return { recorded: true, itemId: args.itemId, optionIndex: args.optionIndex, correct: option.hasAttribute('data-correct') };
  }

  function recordCompletion() {
    var next = lesson.querySelector('.lesson-nav .primary');
    if (!next || next.disabled || !/^Done/.test(next.textContent)) { return { recorded: false, reason: 'the lesson is not at its last step with every gate done' }; }
    next.click();
    return { recorded: true, completed: /complete/i.test(next.textContent) };
  }

  var TOOLS = {
    submitAnswer: {
      description: 'Answer one quiz item on this lesson, as the learner clicking that option. Records the answer in the lesson progress in this browser; nothing is sent anywhere. Needs the learner\'s approval in Pal. (course submit tools 1)',
      inputSchema: {
        type: 'object',
        properties: { itemId: { type: 'string' }, optionIndex: { type: 'integer' } },
        required: ['itemId', 'optionIndex'],
        additionalProperties: false
      },
      run: submitAnswer
    },
    recordCompletion: {
      description: 'Mark this lesson complete in the lesson progress in this browser, as the learner pressing Done. Nothing is sent anywhere. Needs the learner\'s approval in Pal. (course submit tools 1)',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      run: recordCompletion
    }
  };

  var api = document.modelContext || (navigator && navigator.modelContext);
  if (!api || typeof api.registerTool !== 'function') { return; }

  named.split(/\s+/).forEach(function (name) {
    var t = TOOLS[name];
    if (!t) { return; }
    try {
      api.registerTool({
        name: name,
        description: t.description,
        inputSchema: t.inputSchema,
        annotations: { readOnlyHint: false },
        execute: function (args) { return Promise.resolve(reply(t.run(args || {}))); }
      });
    } catch (e) { /* a duplicate or refused registration leaves the page as it was */ }
  });
}());
