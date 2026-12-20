import { email } from "./knowledge.js";
import { byScore, keywordScores } from "./search.js";

const DATE = /\s+((Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w*\s+)?20\d\d$/;
const firstLine = (text) => text.split("\n")[0];

/*
  Answers without an AI model, by quoting the best matching parts of the
  resume. Used when there is no API key, or the model can't be reached.
*/
export function localAnswer(question) {
  const ranked = keywordScores(question).filter((r) => r.score > 0.5).sort(byScore);
  if (!ranked.length) {
    return `I couldn't find that in the resume. Try asking about skills, projects or education, or email ${email}.`;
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
  return same.slice(0, limit).map((r) => r.chunk.text.replaceAll(" | ", "\n")).join("\n\n");
}
