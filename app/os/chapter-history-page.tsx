"use client";

import type { savedChapterAnswers } from "./chapter-history.js";

export function SavedChapterAnswers({ answers }: { answers: ReturnType<typeof savedChapterAnswers> }) {
  return answers.length ? answers.map(answer => <section key={answer.id}>
    <h3>{answer.question}</h3><p>{answer.text || "No answer recorded."}</p>
  </section>) : <p>No answers saved.</p>;
}
