/* Level 3 (reading level 3.0). Version 1 = the yellow school bus (history), version 2 = the nēnē (science).
   Facts and sources: drafts/level-3-facts.md. */
window.FTP_SETS = window.FTP_SETS || {};
window.FTP_SETS[3] = [
  {
    v: 1, kind: "history", title: "How the School Bus Turned Yellow", by: "by Harriet Ostrander",
    blocks: [
      { h: "Buses of Every Kind" },
      { p: "Long ago, school buses did not all look the same. One town in New York had small purple buses. In Kansas, some children rode in wagons pulled by horses. The first buses could go only about 20 miles an hour." },
      { h: "No Rules to Share" },
      { p: "The big trouble was that each state had its own rules, so buses were not built the same way. A door that fit one state's rules could be too narrow for the next. Some colors are easier to see in fog or at dusk than others." },
      { h: "A Big Meeting" },
      { p: "Frank Cyr taught at a college in New York City. He studied how children got to school, and he saw the trouble. In April 1939, he called a big meeting there. People came from all 48 states, and bus makers came too. For seven days, they talked about how to make buses safe. They agreed on 44 rules, such as how wide the aisle should be." },
      { h: "Picking a Color" },
      { p: "One rule was about color. The group hung strips of paint on a wall, from lemon yellow to deep orange-red. They chose yellow with black letters, because it was the easiest to see at dawn and dusk." },
      { h: "Buses Since Then" },
      { p: "That one meeting changed school buses all over the country. State after state began to use the new rules. Minnesota was the last state to switch to yellow, in 1974. Today, buses also have flashing red lights and stop arms to keep children safe." }
    ],
    credit: "Written for this practice site.",
    q1: {
      A: { choices: [
        { id: "a", t: "School buses in one New York town were small and painted purple.", trap: "detail",
          why: ["This is true. But it tells only one part of the passage.", "The main idea tells about the WHOLE passage."] },
        { id: "b", t: "School buses were not alike until a 1939 meeting set rules.", right: true,
          why: ["Yes! This tells about the whole passage.", "First, buses were built in many ways.", "Then a big meeting made rules for all of them."] },
        { id: "c", t: "School buses first got flashing red lights at a big meeting in 1939.", trap: "notsaid",
          why: ["The passage never says this.", "It says buses have flashing lights today.", "It does not say the meeting gave them lights."] },
        { id: "d", t: "School buses all turned yellow when Minnesota picked that color in 1974.", trap: "wrong",
          why: ["The passage does not say this.", "It says the 1939 meeting picked yellow for buses."] }
      ] },
      B: { choices: [
        { t: "One town in New York had small purple buses.", pairs: "a", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about the buses in one town.", "It would prove a different Part A answer."] },
        { t: "That one meeting changed school buses all over the country.", pairs: "b", right: true,
          why: ["Yes! This proves the meeting changed buses everywhere.", "Before it, buses were built in many ways.", "After it, they had the same rules."] },
        { t: "Today, buses also have flashing red lights and stop arms to keep children safe.", pairs: "c", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells what buses have now.", "It does not say the meeting gave them lights."] },
        { t: "Minnesota was the last state to switch to yellow, in 1974.", pairs: "d", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells that Minnesota was the last state.", "It would prove a different Part A answer."] }
      ] }
    },
    q2: {
      A: { choices: [
        { id: "a", t: "Some children in Kansas had to ride to school in horse wagons.", trap: "small",
          why: ["This was a trouble. But it was a small one, in one place.", "The main problem is the big trouble the whole passage is about."] },
        { id: "b", t: "The early buses were slow and went only about 20 miles an hour.", trap: "small",
          why: ["This was a trouble. But it was a small one.", "The main problem is the big trouble the whole passage is about."] },
        { id: "c", t: "Each state made its own rules, so buses were built in different ways.", right: true,
          why: ["Yes! This is the big trouble the whole passage is about.", "Each state had different rules.", "So no two states made buses alike."] },
        { id: "d", t: "After the 1939 meeting, bus makers had to follow 44 new rules for buses.", trap: "fix",
          why: ["This is the fix, not the problem.", "The problem comes first."] }
      ] },
      B: { choices: [
        { t: "In Kansas, some children rode in wagons pulled by horses.", pairs: "a", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about children in one state.", "It would prove a different Part A answer."] },
        { t: "The first buses could go only about 20 miles an hour.", pairs: "b", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells how slow the first buses were.", "It does not prove the big trouble."] },
        { t: "The big trouble was that each state had its own rules, so buses were not built the same way.", pairs: "c", right: true,
          why: ["Yes! This proves each state made its own rules.", "Because of that, buses were not alike."] },
        { t: "They agreed on 44 rules, such as how wide the aisle should be.", pairs: "d", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about the fix.", "It does not prove the problem."] }
      ] }
    },
    q3: {
      idea: "some states kept using other bus colors for many years after the meeting",
      choices: [
        { t: "In April 1939, he called a big meeting there.", trap: "true",
          why: ["This is true. The passage says it.", "But it tells when the meeting was.", "It does not show states waiting to use yellow."] },
        { t: "The first buses could go only about 20 miles an hour.", trap: "part",
          why: ["This is true. The passage says it.", "But it tells how fast the first buses went.", "It does not show states waiting for years."] },
        { t: "State after state began to use the new rules.", trap: "echo",
          why: ["This is true. It is about states and the rules.", "But it tells that states began to use them.", "It does not show a state waiting for years."] },
        { t: "Minnesota was the last state to switch to yellow, in 1974.", right: true,
          why: ["Yes! The meeting was in 1939.", "Minnesota did not switch until 1974.", "So its buses were a different color for 35 years."] }
      ]
    },
    q4: {
      claim: "Frank Cyr looked closely at a problem before he tried to fix it.",
      choices: [
        { t: "Frank Cyr taught at a college in New York City.", trap: "true",
          why: ["This is true. The passage says it.", "But it tells where he worked.", "It does not show him looking at the problem."] },
        { t: "He studied how children got to school, and he saw the trouble.", right: true,
          why: ["Yes! He studied the trouble first.", "Then he called a big meeting to fix it."] },
        { t: "The group hung strips of paint on a wall, from lemon yellow to deep orange-red.", trap: "echo",
          why: ["This is true. The group looked at lots of colors.", "But it tells how they picked a color.", "It does not show him studying the problem first."] },
        { t: "Today, buses also have flashing red lights and stop arms to keep children safe.", trap: "part",
          why: ["This is true. The passage says it.", "But it tells about buses today.", "It does not tell what Frank Cyr did."] }
      ]
    },
    q5: {
      idea: "people from every part of the country helped make the bus rules",
      choices: [
        { t: "State after state began to use the new rules.", trap: "echo",
          why: ["This is true. It is about states and rules.", "But it tells about using the rules later.", "It does not show who made them."] },
        { t: "People came from all 48 states, and bus makers came too.", right: true,
          why: ["Yes! Back then, there were 48 states.", "People came from all of them.", "So the rules came from every part of the country."] },
        { t: "In April 1939, he called a big meeting there.", trap: "true",
          why: ["This is true. The passage says it.", "But it tells when the meeting was.", "It does not tell who came to it."] },
        { t: "A door that fit one state's rules could be too narrow for the next.", trap: "part",
          why: ["This is true. The passage says it.", "But it tells about the trouble with doors.", "It does not show who made the new rules."] }
      ]
    },
    q6: {
      idea: "one meeting in 1939 made buses across the country safer and more alike",
      choices: [
        { t: "One town in New York had small purple buses.", trap: "detail",
          why: ["This is true. The passage says it.", "But it tells about one town before the meeting.", "It is only one small detail."] },
        { t: "They agreed on 44 rules, such as how wide the aisle should be.", right: true,
          why: ["Yes! This proves the meeting made rules for every bus.", "The same rules made buses more alike."] },
        { t: "The group hung strips of paint on a wall, from lemon yellow to deep orange-red.", trap: "true",
          why: ["This is true. The passage says it.", "But it tells how they looked at colors.", "It does not show buses getting safer or alike."] },
        { t: "They chose yellow with black letters, because it was the easiest to see at dawn and dusk.", right: true,
          why: ["Yes! This proves the meeting made buses safer.", "A bus that is easy to see is safer."] },
        { t: "State after state began to use the new rules.", right: true,
          why: ["Yes! This proves the rules spread to many states.", "So buses all over the country became more alike."] }
      ]
    }
  },
  {
    v: 2, kind: "science", title: "The Goose That Came Back", by: "by Corinne Babcock",
    blocks: [
      { p: "In Hawaii, you might spot a goose called the nēnē, which is the state bird. Its feet have less webbing than other geese, so it can walk on rough lava. Each year, grown nēnē cannot fly for a few weeks while new feathers grow. Long ago, about 25,000 nēnē lived on the Big Island alone." },
      { p: "When people came to the islands, they hunted the geese for food. They also brought new animals, such as rats, cats, dogs, and pigs. Later, mongooses were brought in to catch rats in sugarcane fields. Hunters and these new animals killed more and more nēnē. Nēnē build their nests on the ground. By the 1950s, only about 30 nēnē were left in the wild." },
      { p: "In 1949, a program to raise nēnē in pens began. Two geese were also sent to a wildlife center in England. At first there was a problem, because both turned out to be female! Later, a male arrived, and chicks hatched. Over the years, nearly 3,000 nēnē raised by people were set free." },
      { p: "People also worked to protect the geese in the wild. They built fences to keep out pigs, goats, and dogs, and they trapped mongooses near nests. Hunting nēnē is now against the law." },
      { p: "Thanks to all this work, the state bird has made a comeback. Today there are more than 4,000 nēnē. Even so, some of the geese still get hit by cars on busy roads." }
    ],
    credit: "Written for this practice site.",
    q1: {
      tells: true,
      A: { choices: [
        { id: "a", t: "The nēnē has special feet for walking on rough lava.", trap: "detail",
          why: ["This is true. But it tells only one part of the passage.", "The main idea tells about the WHOLE passage."] },
        { id: "b", t: "The nēnē came back once people brought mongooses to Hawaii.", trap: "wrong",
          why: ["The passage does not say this. It says mongooses were part of the trouble.", "People trapped mongooses to keep the geese safe."] },
        { id: "c", t: "The nēnē was hunted, but people raised the geese and kept them safe.", right: true,
          why: ["Yes! This tells about the whole passage.", "It tells what went wrong: the geese were hunted.", "It tells the fix: people raised the geese and kept them safe."] },
        { id: "d", t: "The nēnē was hunted by people and animals until few were left.", trap: "partly",
          why: ["Part of this is right. Hunters and animals did kill many geese.", "But it leaves out how people helped the geese come back."] }
      ] },
      B: { choices: [
        { t: "Its feet have less webbing than other geese, so it can walk on rough lava.", pairs: "a", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about the goose's feet.", "It would prove a different Part A answer."] },
        { t: "Later, mongooses were brought in to catch rats in sugarcane fields.", pairs: "b", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells why mongooses came to Hawaii.", "It does not show how the geese came back."] },
        { t: "Thanks to all this work, the state bird has made a comeback.", pairs: "c", right: true,
          why: ["Yes! This proves the geese came back.", "All this work means raising the geese and keeping them safe."] },
        { t: "By the 1950s, only about 30 nēnē were left in the wild.", pairs: "d", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells only about the trouble.", "It does not tell how the geese came back."] }
      ] }
    },
    q2: {
      A: { choices: [
        { id: "a", t: "Every year, the grown geese are not able to fly for several weeks.", trap: "small",
          why: ["This was a trouble. But it was a small one, for a few weeks.", "The main problem is the big trouble the whole passage is about."] },
        { id: "b", t: "The first two geese sent to England were both female.", trap: "small",
          why: ["This was a trouble. But it was a small one, in one place.", "The main problem is the big trouble the whole passage is about."] },
        { id: "c", t: "People and the creatures they brought both hunted the geese.", right: true,
          why: ["Yes! This is the big trouble the whole passage is about.", "People hunted the geese.", "The new animals hunted them too."] },
        { id: "d", t: "Even today, some of the geese are still being hit by cars on busy roads.", trap: "fix",
          why: ["This trouble is happening now, after the fix.", "The problem comes first."] }
      ] },
      B: { choices: [
        { t: "Each year, grown nēnē cannot fly for a few weeks while new feathers grow.", pairs: "a", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about a small trouble each year.", "It would prove a different Part A answer."] },
        { t: "At first there was a problem, because both turned out to be female!", pairs: "b", trap: "pair",
          why: ["This is true. The passage says it.", "But it was a small trouble at the wildlife center.", "It does not prove the big trouble."] },
        { t: "Hunters and these new animals killed more and more nēnē.", pairs: "c", right: true,
          why: ["Yes! This proves hunters and new animals killed the geese.", "That is the big trouble."] },
        { t: "Even so, some of the geese still get hit by cars on busy roads.", pairs: "d", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about a trouble today.", "It does not prove the big trouble."] }
      ] }
    },
    q3: {
      idea: "animals that run on the ground could easily reach nēnē eggs",
      choices: [
        { t: "Today there are more than 4,000 nēnē.", trap: "true",
          why: ["This is true. The passage says it.", "But it tells how many geese there are now.", "It does not tell about eggs."] },
        { t: "They also brought new animals, such as rats, cats, dogs, and pigs.", trap: "echo",
          why: ["This is true. It is about the new animals.", "But it does not tell where the nests were.", "It does not show the animals could get to the eggs."] },
        { t: "Nēnē build their nests on the ground.", right: true,
          why: ["Yes! The nests are on the ground.", "Rats, cats, and mongooses run on the ground.", "So they could get to the eggs."] },
        { t: "Over the years, nearly 3,000 nēnē raised by people were set free.", trap: "part",
          why: ["This is true. The passage says it.", "But it tells about geese that were set free.", "It does not tell about nests or eggs."] }
      ]
    },
    q4: {
      claim: "The nēnē's body is a good fit for the land where it lives.",
      choices: [
        { t: "In Hawaii, you might spot a goose called the nēnē, which is the state bird.", trap: "echo",
          why: ["This is true. The passage says it.", "But it tells where you can see the goose.", "It does not tell about its body."] },
        { t: "Its feet have less webbing than other geese, so it can walk on rough lava.", right: true,
          why: ["Yes! Its feet are made for walking on rough lava.", "So its body fits the land where it lives."] },
        { t: "Each year, grown nēnē cannot fly for a few weeks while new feathers grow.", trap: "true",
          why: ["This is true. It is about the goose's body.", "But it tells about new feathers.", "It does not show how the body fits the land."] },
        { t: "They built fences to keep out pigs, goats, and dogs, and they trapped mongooses near nests.", trap: "part",
          why: ["This is true. The passage says it.", "But it tells how people kept the geese safe.", "It does not tell about the goose's body."] }
      ]
    },
    q5: {
      idea: "people are no longer allowed to hunt the geese",
      choices: [
        { t: "When people came to the islands, they hunted the geese for food.", trap: "echo",
          why: ["This is true. It is about hunting the geese.", "But it tells about hunting long ago.", "It does not tell about the law today."] },
        { t: "They built fences to keep out pigs, goats, and dogs, and they trapped mongooses near nests.", trap: "part",
          why: ["This is true. The passage says it.", "But it tells how people kept animals away.", "It does not tell about hunters or the law."] },
        { t: "Hunting nēnē is now against the law.", right: true,
          why: ["Yes! Against the law means it is not allowed.", "So the law keeps hunters away from the geese."] },
        { t: "Today there are more than 4,000 nēnē.", trap: "true",
          why: ["This is true. The passage says it.", "But it tells how many geese there are.", "It does not tell about the law."] }
      ]
    },
    q6: {
      idea: "people brought Hawaii's state bird back by raising and guarding it",
      choices: [
        { t: "Its feet have less webbing than other geese, so it can walk on rough lava.", trap: "detail",
          why: ["This is true. The passage says it.", "But it tells about the goose's feet.", "It is only one small detail."] },
        { t: "Over the years, nearly 3,000 nēnē raised by people were set free.", right: true,
          why: ["Yes! This proves people raised the geese.", "Then they set them free."] },
        { t: "People also worked to protect the geese in the wild.", right: true,
          why: ["Yes! This proves people guarded the geese.", "They kept the geese safe in the wild."] },
        { t: "Today there are more than 4,000 nēnē.", right: true,
          why: ["Yes! This proves the state bird is back.", "Once there were only about 30 in the wild.", "Now there are more than 4,000."] },
        { t: "Even so, some of the geese still get hit by cars on busy roads.", trap: "true",
          why: ["This is true. The passage says it.", "But it tells about a trouble today.", "It does not show how people brought the geese back."] }
      ]
    }
  }
];
