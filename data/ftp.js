/* Main Idea and Supporting Details — the site's settings.
   This site runs on Find The Proof's engine, which runs on Inference Practice's; the engine's names (FTP_*, INF_*)
   are kept so the shared engine and its tests work unchanged.
   The checker (tools/check.js) loads this same file, so the levels, the question words and the
   sentence split it checks are exactly the ones the site uses. Passages: data/level-N.js. */
window.FTP_TITLE = 'Main Idea and Supporting Details';

/* Reading level (Flesch-Kincaid) of each level's passages; 70% opens the next level.
   Level 7 is the test level: the real test's reading level. */
window.FTP_LEVELS = [
  { n: 1, fk: 2.0, tol: 0.3, words: [140, 190], sentences: 14 },
  { n: 2, fk: 2.5, tol: 0.3, words: [160, 210], sentences: 14 },
  { n: 3, fk: 3.0, tol: 0.3, words: [180, 240], sentences: 15 },
  { n: 4, fk: 3.5, tol: 0.3, words: [210, 270], sentences: 16 },
  { n: 5, fk: 4.0, tol: 0.3, words: [240, 310], sentences: 17 },
  { n: 6, fk: 4.5, tol: 0.3, words: [270, 340], sentences: 18 },
  { n: 7, fk: 6.8, tol: 0.4, words: [380, 520], sentences: 22, test: true }
];
window.FTP_PASS_PCT = 70;

window.FTP_KINDS = { biography: 'Biography', science: 'Science article', history: 'History of a thing' };

/* The six questions, in the real tests' words (**word** = bold, as the tests bold it).
   1 and 2 are two-part questions (2 points each), 3–6 one point each = 8 points.
   pick = how many to choose; inOrder = the choices stay in passage order (pick three).
   Question 1's Part A says "describes" (real FIAB #4); a passage marked q1.tells says "tells" (real FIAB #2/#9). */
window.FTP_QUESTIONS = [
  { key: 'q1', name: 'Main idea', two: true,
    A: { pick: 1, ask: q => `Which sentence **best** ${q.tells ? 'tells' : 'describes'} the main idea of the passage?` },
    B: { pick: 1, proof: true, ask: () => 'Which **detail** from the passage **best** supports your answer in part A?' } },
  { key: 'q2', name: 'Main problem', two: true,
    A: { pick: 1, ask: () => 'Which sentence **best** describes the main problem in the passage?' },
    B: { pick: 1, proof: true, ask: () => 'Which **detail** from the passage **best** supports your answer in part A?' } },
  { key: 'q3', name: 'Detail for an inference', pick: 1,
    ask: q => `The reader can infer that ${q.idea}. Which **detail** from the passage **best** supports this inference?` },
  { key: 'q4', name: 'Detail for a conclusion', pick: 1,
    ask: q => `${q.claim} Which **detail** from the passage **best** supports this conclusion?` },
  { key: 'q5', name: 'Detail for an idea', pick: 1,
    ask: q => `Which sentence from the passage **best** supports the idea that ${q.idea}?` },
  { key: 'q6', name: 'Pick three', pick: 3, inOrder: true,
    ask: q => `Select **three** sentences from the passage that **best** support the idea that ${q.idea}.` }
];
window.FTP_TWO_PART_INTRO = 'The following question has two parts. First, answer part A. Then, answer part B.';

/* Footnote marks in a passage: graphite¹ */
window.FTP_MARKS = /[¹²³⁴⁵]/g;

/* One paragraph → its sentences (the same rule as Inference Practice's INF_SPLIT).
   A sentence ends at . ! ? (with a closing quote after it, if any) when the next word starts with
   a capital letter, a number or an opening quote. Mr. Mrs. Ms. Dr. St. never end a sentence.
   The site and the checker both use this, so a sentence the checker approves is a sentence the
   site can light up in the passage. Footnote marks are left out — unless keepMarks (the passage on the
   screen shows them): a mark sits right after its word, so the split is the same with or without them. */
window.FTP_SPLIT = function (para, keepMarks) {
  const text = (keepMarks ? String(para) : String(para).replace(window.FTP_MARKS, '')).replace(/\s+/g, ' ').trim();
  const out = [];
  let start = 0;
  const re = /[.!?]["”’]?[¹²³⁴⁵]?(?=\s+["“‘A-Z0-9])/g;
  let m;
  while ((m = re.exec(text))) {
    const end = m.index + m[0].length;
    const before = text.slice(start, end);
    if (/\b(?:Mr|Mrs|Ms|Dr|St)\.$/.test(before)) continue;
    out.push(before.trim());
    start = end;
  }
  const rest = text.slice(start).trim();
  if (rest) out.push(rest);
  return out;
};
