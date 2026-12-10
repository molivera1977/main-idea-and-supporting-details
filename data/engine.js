/* ═══════════════════════════════════════════════════════
   MAIN IDEA AND SUPPORTING DETAILS — hands the passages to the engine.
   The site runs on Find The Proof's engine (Inference Practice's: sign-in, levels, read aloud, timers, save and
   resume, the Teacher screen, score sending). That engine reads one activity's lesson cards and its levels
   (window.INF_SETS[kind]) and more versions of a level (window.INF_VERSIONS[kind][version][level]).
   This site is ONE activity, 'mainidea', with 7 levels; each level is one passage with six questions,
   version 1 on a first try and version 2 on a retry (data/level-N.js, window.FTP_SETS[N] = [v1, v2]).
   Load after data/ftp.js and data/level-*.js, before script.js.
═══════════════════════════════════════════════════════ */
(function () {
  const S = window.FTP_SETS || {};
  window.INF_LEVELS = window.FTP_LEVELS.map(L => ({ n: L.n, fk: L.fk, words: L.words, test: !!L.test }));
  window.INF_ACTIVITIES = [
    { kind: 'mainidea', letter: 'M', icon: '📖', label: 'Main Idea and Supporting Details', sub: 'What is the WHOLE passage about? What proves it?' }
  ];
  window.INF_SPLIT = window.FTP_SPLIT;
  window.INF_KIND_NOTES = {};

  // the engine's passage: the same object, plus its paragraphs (for the reading timer)
  const passage = P => Object.assign({}, P, {
    genre: 'nonfiction',
    paragraphs: (P.blocks || []).filter(b => typeof b.p === 'string').map(b => b.p)
  });
  const levels = {}, retry = {};
  Object.keys(S).forEach(n => {
    const set = S[n] || [];
    if (set[0]) levels[n] = [passage(set[0])];
    if (set[1]) retry[n] = [passage(set[1])];
  });

  /* The lesson: heard on a student's first try, and in Slide Mode. Grade 2–3 words, in the words the class
     already learned (Inference Practice's Nonfiction cards; R.A.D.). The examples are not from any passage
     on the site. Marcos 12/9 (his picks): one card tells kids the real test's both-parts rule; no score of it. */
  const cards = [
    { title: 'Main Idea', blocks: [
      { term: 'main idea', means: 'what the whole passage is mostly about', ex: 'The main idea tells about the whole passage, not just one part.' },
      { quote: 'Ducks have oily feathers that keep the water off. Their webbed feet push them through the water. Their flat bills scoop up food in ponds.' },
      { ask: 'Which sentence best describes the main idea of the passage?' },
      { good: 'A duck has body parts that help it live on the water.', why: 'This tells about the whole passage.' },
      { bad: 'Ducks have webbed feet.', why: 'This is true. But it is just one detail.' }
    ] },
    { title: 'Is It the WHOLE Passage?', blocks: [
      { rows: [
        ['1', 'Read the whole passage first.'],
        ['2', 'Ask: What is it mostly about?'],
        ['3', 'Look at each part. What does each part add?'],
        ['4', 'Pick the choice that covers ALL the parts.']
      ] },
      { p: 'A choice that tells only one part is too small. A choice the passage never says is wrong, even if it sounds good.' }
    ] },
    { title: 'The Main Problem', blocks: [
      { term: 'problem', means: 'the big trouble in the passage that people work to fix', ex: 'Trash on the beach is a problem. Helpers pick it up.' },
      { p: 'A passage can tell about many small troubles, like a rainy day or a broken tool. The main problem is the BIG one. The whole passage is about it.' },
      { p: 'The fix is not the problem. The problem comes first.' }
    ] },
    { title: 'Part A and Part B', blocks: [
      { rows: [
        ['R', 'Remember R.A.D.'],
        ['A', 'Part A is your Answer.'],
        ['D', 'Part B is your Detail. It proves YOUR Part A.']
      ] },
      { p: 'Get Part A right first. Then find the sentence that proves it. A detail can be true and still not prove your answer.' },
      { p: 'On the real test, you need BOTH parts right to get the point.' }
    ] },
    { title: 'Does THIS Prove THAT?', blocks: [
      { term: 'supporting detail', means: 'a sentence from the passage that proves your answer' },
      { quote: 'Dogs are popular pets. Many dogs like to play fetch. A dog\'s nose can smell things that people cannot smell at all.' },
      { ask: 'Which detail from the passage best supports the idea that dogs have a strong sense of smell?' },
      { good: 'A dog\'s nose can smell things that people cannot smell at all.', why: 'This proves it. It is about smell, and it shows the nose is strong.' },
      { bad: 'Many dogs like to play fetch.', why: 'This is true. But playing does not prove a strong nose.' }
    ] },
    { title: 'Pick Three', blocks: [
      { p: 'The last question asks for three sentences. Each box you pick must help prove the idea in the question.' },
      { rows: [
        ['☐', 'Tap a box to pick a sentence.'],
        ['☑', 'Tap it again to take it back.'],
        ['✔', 'Pick three. Then tap That\'s My Answer!']
      ] }
    ] }
  ];

  window.INF_SETS = { mainidea: { cards, levels } };
  window.INF_VERSIONS = { mainidea: { 2: retry } };
})();
