const { test } = require("node:test");
const assert = require("node:assert/strict");
const { taskReducer, hasMissingRequiredAnswers } = require("../src/services/task-state.ts");

function initialState(fields = {
  question: { FormFieldID: "question", SortOrder: "1", label: "Question", type: "button_select", required: 1 },
}) {
  return {
    tasks: [
      { TaskID: "task", CompletedDate: null, taskChecklist: { formFields: fields } },
      { TaskID: "other", CompletedDate: null, taskChecklist: { formFields: [] } },
    ],
    answers: {},
  };
}
const submit = { type: "submit", taskId: "task", completedDate: "2026-12-13T12:00:00.000Z" };
const answer = (value) => ({ type: "answer", taskId: "task", fieldId: "question", value });

test("required questions block submission until answered, including blank text", () => {
  const state = initialState();
  assert.equal(taskReducer(state, submit), state);
  const blank = taskReducer(state, answer("  "));
  assert.equal(taskReducer(blank, submit), blank);
});

test("No and N/A values count as answers; completion preserves answers and other tasks", () => {
  for (const value of ["0", "2", "3", "No", "N/A"]) {
    const state = taskReducer(initialState(), answer(value));
    const completed = taskReducer(state, submit);
    assert.equal(completed.tasks[0].CompletedDate, submit.completedDate);
    assert.equal(completed.answers.task.question, value);
    assert.equal(completed.tasks[1], state.tasks[1]);
    assert.equal(state.tasks[0].CompletedDate, null);
  }
});

test("completed tasks reject edits and duplicate submissions", () => {
  const completed = taskReducer(taskReducer(initialState(), answer("1")), submit);
  assert.equal(taskReducer(completed, answer("3")), completed);
  assert.equal(taskReducer(completed, { ...submit, completedDate: "later" }), completed);
});

test("optional questions and tasks with no checklist can be submitted", () => {
  for (const fields of [[], { optional: { FormFieldID: "optional", required: 0 } }]) {
    assert.equal(taskReducer(initialState(fields), submit).tasks[0].CompletedDate, submit.completedDate);
  }
});

test("supports the existing uppercase Required flag", () => {
  const state = initialState({ question: { FormFieldID: "question", Required: "1" } });
  assert.equal(hasMissingRequiredAnswers(state.tasks[0], {}), true);
  assert.equal(hasMissingRequiredAnswers(state.tasks[0], { question: "3" }), false);
});

test("unknown tasks and fields are ignored", () => {
  const state = initialState();
  assert.equal(taskReducer(state, { ...submit, taskId: "missing" }), state);
  assert.equal(taskReducer(state, { ...answer("1"), fieldId: "missing" }), state);
});
