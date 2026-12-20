import { email } from "./knowledge.js";
import { byScore, keywordScores } from "./search.js";

const DATE = /\s+((Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w*\s+)?20\d\d$/;
const LEAD = {
  Contact: "Here is how to reach Vishal:",
  "Professional Summary": "A little about Vishal:",
  Education: "Here is what Vishal studied:",
  Projects: "Here is one of Vishal's projects:",
  "Technical Skills": "Vishal works with:",
};
const firstLine = (text) => text.split("\n")[0];

/*
  Answers without an AI model, from the best matching facts about Vishal. Used when there is no API key, or the model can't be reached.
*/
export function localAnswer(question) {
  const ranked = keywordScores(question).filter((r) => r.score > 0.5).sort(byScore);
  if (!ranked.length) {
    return `I don't have an answer to that one. Try asking about skills, projects or education, or email ${email}.`;
  }

  const best = ranked[0].score;
  const close = ranked.filter((r) => r.score >= best * 0.8);
  const { section } = close[0].chunk;
  const same = close.filter((r) => r.chunk.section === section);

  // Many project matches: list them by name instead of quoting every one.
  if (section === "Projects" && same.length > 2) {
    // The same app can be in both the resume and the portfolio: match on its live address.
    const seen = new Set();
    const names = same
      .filter(({ chunk }) => {
        const key = chunk.text.match(/Live: https:\/\/([^/\s]+)/)?.[1] ?? firstLine(chunk.text);
        return !seen.has(key) && seen.add(key);
      })
      .map(({ chunk }) => firstLine(chunk.text).replace(DATE, ""));
    return `These projects match:\n${names.map((n) => `• ${n}`).join("\n")}\nAsk about any of them by name.`;
  }
  const limit = section === "Education" ? 3 : 1;
  const facts = same.slice(0, limit).map(({ chunk }) => {
    // The first two lines of the contact details are only his name and title.
    const text = section === "Contact" ? chunk.text.split("\n").slice(2).join("\n") : chunk.text;
    return text.replaceAll(" | ", "\n");
  });
  return [LEAD[section], ...facts].filter(Boolean).join("\n\n");
}
