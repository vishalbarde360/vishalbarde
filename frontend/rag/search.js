import { chunks } from "./knowledge.js";

/* Words people use, including Marathi and Hindi, mapped to words in the resume. */
const ALIASES = {
  education: "education study studies studied college degree degrees qualification qualifications university cgpa marks graduate shikshan shiksha padhai shikla शिक्षण शिक्षा पढ़ाई कॉलेज",
  projects: "project projects work built build portfolio apps applications websites kaam prakalp प्रोजेक्ट प्रोजेक्ट्स प्रकल्प काम",
  skills: "skill skills technology technologies tech stack tools languages kaushalya yete स्किल स्किल्स कौशल्य कौशल तंत्रज्ञान",
  contact: "contact email mail phone number reach hire call address location live lives based city linkedin github sampark rahto संपर्क ईमेल फोन नंबर पत्ता",
  summary: "summary who about introduce introduction background experience kon kaun mahiti कोण कौन माहिती अनुभव",
};

const SECTION_OF = new Map(
  Object.entries(ALIASES).flatMap(([section, words]) => words.split(" ").map((w) => [w, section]))
);

const STOP = new Set(
  "a an and are as at be by can did do does for from has have he her him his how i in is it its me my of on or please should tell that the their them this to vishal barde s was what whats when where which with you your any give show full all know knows use uses used using site link he's what's".split(" ")
);

export const tokenize = (text) =>
  (text.toLowerCase().normalize("NFC").match(/[\p{L}\p{M}\p{N}+#]+/gu) ?? []).filter((t) => !STOP.has(t));

const docs = chunks.map((chunk) => {
  const tokens = tokenize(chunk.text);
  const counts = new Map();
  tokens.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1));
  return { chunk, counts, length: tokens.length, section: chunk.section.toLowerCase() };
});
const averageLength = docs.reduce((sum, d) => sum + d.length, 0) / docs.length;

const idf = (token) => {
  const n = docs.filter((d) => d.counts.has(token)).length;
  return n ? Math.log(1 + (docs.length - n + 0.5) / (n + 0.5)) : 0;
};

/* BM25 keyword score, plus a boost when the question names a whole section. */
export function keywordScores(question) {
  const tokens = [...new Set(tokenize(question))];
  const sections = new Set(tokens.map((t) => SECTION_OF.get(t)).filter(Boolean));

  return docs.map((doc) => {
    let score = 0;
    for (const t of tokens) {
      const tf = doc.counts.get(t);
      if (!tf || SECTION_OF.has(t)) continue;
      score += (idf(t) * tf * 2.2) / (tf + 1.2 * (0.25 + (0.75 * doc.length) / averageLength));
    }
    for (const s of sections) if (doc.section.includes(s)) score += 2;
    return { chunk: doc.chunk, score };
  });
}

export const byScore = (a, b) => b.score - a.score || a.chunk.id - b.chunk.id;
