/* Level 1 (reading level 2.0). Version 1 = the Band-Aid (history). Version 2 = Mr. Trash Wheel (science).
   Facts and sources: drafts/level-1-facts.md */
window.FTP_SETS = window.FTP_SETS || {};
window.FTP_SETS[1] = [
  {
    v: 1, kind: "history", title: "How the Band-Aid Began", by: "by Lydia Farrow",
    blocks: [
      { p: "Earle Dickson and his wife, Josephine, lived in New Jersey. Josephine often cut her fingers when she cooked. Back then, people put gauze¹ and tape on cuts. These big bandages were hard to put on alone. The pad would not stay on her busy fingers." },
      { p: "Earle worked for a company that made tape and gauze. In 1920, he put small pads of gauze on a long strip of tape. He laid cloth on top so the tape would not stick to itself. Now Josephine could cut off a piece and put it on by herself." },
      { p: "Earle showed it to his bosses. At first, they did not think much of the new bandage. Then Earle put one on with no help. The bosses liked that. Stores began to sell Band-Aids in 1921." },
      { p: "Sales were slow at first. Each Band-Aid was a long strip that you had to cut. So the company gave free Band-Aids to Boy Scouts, and more families tried them. By 1924, machines made small ones that were ready to use. Since then, more than 100 billion Band-Aids have been made. Earle later became a boss at the company." }
    ],
    footnotes: [ { word: "gauze", means: "a thin, soft cloth" } ],
    credit: "Written for this practice site.",

    q1: {
      A: { choices: [
        { id: "a", t: "Earle Dickson became one of the bosses at the company where he worked.", trap: "detail",
          why: ["This is true. But it tells only one part of the passage.", "The main idea tells about the WHOLE passage."] },
        { id: "b", t: "Earle Dickson made his wife an easy bandage that the world uses.", right: true,
          why: ["Yes! This tells about the whole passage.", "Earle made a bandage his wife could put on alone.", "Then lots of people all over began to use it."] },
        { id: "c", t: "Earle Dickson made a bandage for his wife, but nobody else wanted it.", trap: "partly",
          why: ["Part of this is right. Earle made his wife a bandage.", "But later, lots of families tried it.", "So people did want it."] },
        { id: "d", t: "Earle Dickson made special bandages for all the cooks in New Jersey.", trap: "notsaid",
          why: ["The passage never says this.", "It says Earle made a bandage for his wife.", "It never says he made them for all the cooks."] }
      ] },
      B: { choices: [
        { t: "Earle Dickson and his wife, Josephine, lived in New Jersey.", pairs: "d", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells only where they lived.", "It would prove a different Part A answer."] },
        { t: "Sales were slow at first.", pairs: "c", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells only how sales STARTED.", "It would prove a different Part A answer."] },
        { t: "Since then, more than 100 billion Band-Aids have been made.", pairs: "b", right: true,
          why: ["Yes! This proves the world uses his bandage.", "100 billion is a huge number.", "His idea for his wife grew very big."] },
        { t: "Earle later became a boss at the company.", pairs: "a", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells only about Earle's job.", "It would prove a different Part A answer."] }
      ] }
    },

    q2: {
      A: { choices: [
        { id: "a", t: "The sticky tape could stick to itself when it was rolled back up.", trap: "small",
          why: ["This was a trouble. But it was a small one.", "Earle fixed it with a piece of cloth.", "The main problem is the big trouble the whole passage is about."] },
        { id: "b", t: "Earle's bosses did not think much of his idea when they first saw it.", trap: "small",
          why: ["This was a trouble. But it was a small one, for a short time.", "The main problem is the big trouble the whole passage is about."] },
        { id: "c", t: "Josephine could not easily wrap her own cuts with the large bandages.", right: true,
          why: ["Yes! This is the big trouble.", "Josephine got cuts a lot.", "It was hard for her to put the big bandages on alone."] },
        { id: "d", t: "Earle kept cutting his fingers when he cooked.", trap: "wrong",
          why: ["The passage does not say this.", "It says Josephine cut her fingers.", "It does not say Earle did."] }
      ] },
      B: { choices: [
        { t: "Josephine often cut her fingers when she cooked.", pairs: "d", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells that JOSEPHINE got cuts.", "It would prove a different Part A answer."] },
        { t: "He laid cloth on top so the tape would not stick to itself.", pairs: "a", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells one small step in making the bandage.", "It would prove a different Part A answer."] },
        { t: "At first, they did not think much of the new bandage.", pairs: "b", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells how the bosses felt for a short time.", "It would prove a different Part A answer."] },
        { t: "These big bandages were hard to put on alone.", pairs: "c", right: true,
          why: ["Yes! This proves the main problem.", "The bandages were big.", "They were hard for one person to put on."] }
      ] }
    },

    q3: { idea: "Earle already knew a lot about tape and gauze",
      choices: [
        { t: "Back then, people put gauze and tape on cuts.", trap: "echo",
          why: ["This is true, and it is about gauze and tape.", "But it tells what most people did for a cut.", "It does not show what Earle knew."] },
        { t: "Earle worked for a company that made tape and gauze.", right: true,
          why: ["Yes! His company made tape and gauze.", "He was around them at his job.", "So he knew a lot about them."] },
        { t: "Earle showed it to his bosses.", trap: "true",
          why: ["This is true. The passage says it.", "But it tells who Earle showed his bandage to.", "It does not show what he knew."] },
        { t: "By 1924, machines made small ones that were ready to use.", trap: "part",
          why: ["This is true. The passage says it.", "But it tells about machines in 1924.", "It does not show what Earle knew."] }
      ] },

    q4: { claim: "Shoppers had to do extra work to use the first Band-Aids in stores.",
      choices: [
        { t: "In 1920, he put small pads of gauze on a long strip of tape.", trap: "echo",
          why: ["This is true, and it tells about a long strip.", "But it tells how Earle made his own bandage.", "It does not tell about the ones in stores."] },
        { t: "Stores began to sell Band-Aids in 1921.", trap: "true",
          why: ["This is true. The passage says it.", "But it tells WHEN stores began to sell them.", "It does not show shoppers had extra work."] },
        { t: "Each Band-Aid was a long strip that you had to cut.", right: true,
          why: ["Yes! Each one was a long strip.", "You had to cut it first.", "That was extra work for shoppers."] },
        { t: "Earle later became a boss at the company.", trap: "part",
          why: ["This is true. The passage says it.", "But it tells about Earle's job.", "It does not tell about the store Band-Aids."] }
      ] },

    q5: { idea: "the old kind of bandage slipped off when Josephine used her hands",
      choices: [
        { t: "Josephine often cut her fingers when she cooked.", trap: "echo",
          why: ["This is true, and it is about her fingers.", "But it tells that she got cuts.", "It does not say the bandage slipped off."] },
        { t: "The pad would not stay on her busy fingers.", right: true,
          why: ["Yes! The pad would not stay on.", "Her fingers were busy, so it slipped off."] },
        { t: "Back then, people put gauze and tape on cuts.", trap: "true",
          why: ["This is true, and it is about the old bandage.", "But it tells what the old bandage was made of.", "It does not say it slipped off."] },
        { t: "The bosses liked that.", trap: "part",
          why: ["This is true. The passage says it.", "But it tells how the bosses felt.", "It does not tell about the old bandage."] }
      ] },

    q6: { idea: "a bandage Earle made for his wife became something people everywhere use",
      choices: [
        { t: "Earle Dickson and his wife, Josephine, lived in New Jersey.", trap: "true",
          why: ["This is true. The passage says it.", "But it only tells where they lived.", "It does not show the bandage spread."] },
        { t: "Now Josephine could cut off a piece and put it on by herself.", right: true,
          why: ["Yes! Earle made the bandage for his wife.", "This is how the idea began."] },
        { t: "Stores began to sell Band-Aids in 1921.", right: true,
          why: ["Yes! Stores began to sell the bandage.", "Now other people could buy it too."] },
        { t: "Sales were slow at first.", trap: "detail",
          why: ["This is true. The passage says it.", "But it tells one small part, about slow sales.", "It does not prove the main idea."] },
        { t: "So the company gave free Band-Aids to Boy Scouts, and more families tried them.", right: true,
          why: ["Yes! More and more families tried the bandage.", "It was not just for his wife now."] }
      ] }
  },

  {
    v: 2, kind: "science", title: "A Wheel in the Harbor", by: "by Gregory Lund",
    blocks: [
      { p: "Baltimore is a city with a big harbor¹. For years, trash was a big problem there. When it rained, water washed trash off the streets. The trash went down drains and into a stream called the Jones Falls. The stream took cups, bags, and bottles to the harbor." },
      { p: "A man named John Kellett walked by the harbor each day on his way to work. He saw trash float on the water. Tourists who came to see the harbor said it was gross. John wanted to stop the trash before it got to the harbor." },
      { p: "In 2014, his water wheel went in where the stream meets the harbor. The stream turns the big wheel. The wheel's belt lifts the trash into a dumpster. The belt can even lift tires and trees. When the stream is slow, the sun's power helps the wheel turn. When the dumpster is full, workers trade it for an empty one." },
      { p: "Later, people gave it googly eyes and a name, Mr. Trash Wheel. Since then, three more trash wheels have joined him. In all, the wheels have pulled more than 2,000 tons of trash from the water." }
    ],
    footnotes: [ { word: "harbor", means: "a place by the shore where boats stay" } ],
    credit: "Written for this practice site.",

    q1: { tells: true,
      A: { choices: [
        { id: "a", t: "Mr. Trash Wheel got googly eyes and a name after it went in.", trap: "detail",
          why: ["This is true. But it tells only one part of the passage.", "The main idea tells about the WHOLE passage."] },
        { id: "b", t: "Mr. Trash Wheel catches the city trash that rain washes toward the harbor.", right: true,
          why: ["Yes! This tells about the whole passage.", "Rain washed trash toward the harbor.", "Now the wheel catches it."] },
        { id: "c", t: "Mr. Trash Wheel was built by tourists who said the harbor was gross.", trap: "wrong",
          why: ["The passage does not say this.", "It says John Kellett made the wheel.", "The tourists only said the harbor was gross."] },
        { id: "d", t: "Mr. Trash Wheel was built to stop trash, but it never worked.", trap: "partly",
          why: ["Part of this is right. It was built to stop trash.", "But it does work.", "The wheels have pulled out lots of trash."] }
      ] },
      B: { choices: [
        { t: "Later, people gave it googly eyes and a name, Mr. Trash Wheel.", pairs: "a", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells only about the eyes and the name.", "It would prove a different Part A answer."] },
        { t: "The wheel's belt lifts the trash into a dumpster.", pairs: "b", right: true,
          why: ["Yes! This proves the wheel catches trash.", "The belt lifts the trash out of the water."] },
        { t: "Tourists who came to see the harbor said it was gross.", pairs: "c", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells what tourists SAID.", "It does not show they built the wheel."] },
        { t: "The stream took cups, bags, and bottles to the harbor.", pairs: "d", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about the trash BEFORE the wheel went in.", "It does not show the wheel failed."] }
      ] }
    },

    q2: {
      A: { choices: [
        { id: "a", t: "On some days, the stream was too slow to turn the wheel by itself.", trap: "small",
          why: ["This was a trouble. But it was a small one, on slow days.", "The main problem is the big trouble the whole passage is about."] },
        { id: "b", t: "The wheel's dumpster got full and had to be traded for an empty one.", trap: "small",
          why: ["This was a trouble. But it was a small one.", "Workers fix it with an empty dumpster.", "The main problem is the big trouble the whole passage is about."] },
        { id: "c", t: "Rainstorms carried city garbage down a stream into the harbor.", right: true,
          why: ["Yes! This is the big trouble.", "Rain washed trash off the streets.", "The stream took it to the harbor."] },
        { id: "d", t: "Trash sat in the harbor for years because no one cared.", trap: "wrong",
          why: ["The passage does not say this.", "It says John wanted to stop the trash.", "It does not say no one cared."] }
      ] },
      B: { choices: [
        { t: "When the stream is slow, the sun's power helps the wheel turn.", pairs: "a", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about slow days only.", "It would prove a different Part A answer."] },
        { t: "When the dumpster is full, workers trade it for an empty one.", pairs: "b", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about one small job.", "It would prove a different Part A answer."] },
        { t: "When it rained, water washed trash off the streets.", pairs: "c", right: true,
          why: ["Yes! This proves the main problem.", "Rain washed the trash off the streets.", "Then it went to the harbor."] },
        { t: "For years, trash was a big problem there.", pairs: "d", trap: "pair",
          why: ["This is true. The passage says it.", "But it does not say WHY the trash came.", "It would prove a different Part A answer."] }
      ] }
    },

    q3: { idea: "John Kellett was not the only person upset about the trash",
      choices: [
        { t: "A man named John Kellett walked by the harbor each day on his way to work.", trap: "true",
          why: ["This is true. The passage says it.", "But it tells where John walked.", "It does not show other people were upset."] },
        { t: "He saw trash float on the water.", trap: "echo",
          why: ["This is true, and it is about the trash.", "But it tells what John saw.", "It does not show OTHER people were upset."] },
        { t: "Tourists who came to see the harbor said it was gross.", right: true,
          why: ["Yes! Tourists said the harbor was gross.", "So they were upset about the trash too."] },
        { t: "When the stream is slow, the sun's power helps the wheel turn.", trap: "part",
          why: ["This is true. The passage says it.", "But it tells how the wheel keeps turning.", "It does not show other people were upset."] }
      ] },

    q4: { claim: "Mr. Trash Wheel is a very strong machine.",
      choices: [
        { t: "In 2014, his water wheel went in where the stream meets the harbor.", trap: "true",
          why: ["This is true. The passage says it.", "But it tells when and where the wheel went in.", "It does not show the wheel is strong."] },
        { t: "The stream turns the big wheel.", trap: "echo",
          why: ["This is true, and it is about the wheel.", "But it tells what makes the wheel turn.", "It does not show the wheel is strong."] },
        { t: "The belt can even lift tires and trees.", right: true,
          why: ["Yes! The belt can lift tires and trees.", "Tires and trees are heavy.", "So the machine is very strong."] },
        { t: "Later, people gave it googly eyes and a name, Mr. Trash Wheel.", trap: "part",
          why: ["This is true. The passage says it.", "But it tells about its eyes and name.", "It does not show the wheel is strong."] }
      ] },

    q5: { idea: "the trash got into the stream through drains",
      choices: [
        { t: "Baltimore is a city with a big harbor.", trap: "true",
          why: ["This is true. The passage says it.", "But it tells about the city.", "It does not tell how trash got into the stream."] },
        { t: "The trash went down drains and into a stream called the Jones Falls.", right: true,
          why: ["Yes! The trash went down drains.", "Then it went into the stream."] },
        { t: "The stream took cups, bags, and bottles to the harbor.", trap: "echo",
          why: ["This is true, and it is about the stream.", "But it tells where the stream took the trash.", "It does not tell how trash got INTO the stream."] },
        { t: "When the dumpster is full, workers trade it for an empty one.", trap: "part",
          why: ["This is true. The passage says it.", "But it tells about the full dumpster.", "It does not tell how trash got into the stream."] }
      ] },

    q6: { idea: "people found a way to keep stream trash out of Baltimore's harbor",
      choices: [
        { t: "Baltimore is a city with a big harbor.", trap: "true",
          why: ["This is true. The passage says it.", "But it only tells about the city.", "It does not show how people stopped the trash."] },
        { t: "John wanted to stop the trash before it got to the harbor.", right: true,
          why: ["Yes! John wanted to stop the trash.", "He wanted to keep it out of the harbor."] },
        { t: "In 2014, his water wheel went in where the stream meets the harbor.", right: true,
          why: ["Yes! The wheel went in right where the stream meets the harbor.", "There it can catch the trash."] },
        { t: "Later, people gave it googly eyes and a name, Mr. Trash Wheel.", trap: "detail",
          why: ["This is true. The passage says it.", "But it is a small, fun fact about the wheel.", "It does not prove the main idea."] },
        { t: "In all, the wheels have pulled more than 2,000 tons of trash from the water.", right: true,
          why: ["Yes! The wheels pulled out over 2,000 tons of trash.", "That trash did not stay in the water."] }
      ] }
  }
];
