const { test } = require("node:test");
const assert = require("node:assert/strict");
const { displayText } = require("../src/utils/display-text.ts");

test("decodes literal Unicode escapes in checklist descriptions", () => {
  assert.equal(displayText(String.raw`Op-Co\u2019s \u201cSection\u201d \u2013 done\u2026`), "Op-Co’s “Section” – done…");
  assert.equal(displayText(String.raw`\uD83D\uDE00`), "😀");
});

test("decodes escaped slashes in choices and descriptions", () => {
  assert.equal(displayText(String.raw`N\/A`), "N/A");
});

test("preserves normal text, newlines, file paths, and invalid escapes", () => {
  const text = "Already decoded: ’\nDocuments\\General\\Utility Information\\Cost Causing Information";
  assert.equal(displayText(text), text);
  assert.equal(displayText(String.raw`\uXYZ1`), String.raw`\uXYZ1`);
});
