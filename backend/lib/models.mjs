// Google retired the model on the left on December 1, 2026 and answers its requests with the one on the right.
// The site asks for that one by name, so the model it reports is the model that answers, even where an old name
// is still configured (control NC-PR-20, AI model change management).
const SUCCESSOR = { "gemini-2.5-flash": "gemini-3.5-flash-lite" };
export function currentModels(list) {
  return [...new Set(String(list || "").split(",").map(m => m.trim()).filter(Boolean).map(m => SUCCESSOR[m] || m))];
}
