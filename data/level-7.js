/* Level 7 (the test level: reading level 6.8, like a real Grade 4 state test passage, with headings).
   Version 1 = curb cuts (history), version 2 = Dr. Charles Drew (biography).
   Facts + sources: drafts/level-7-facts.md. */
window.FTP_SETS = window.FTP_SETS || {};
window.FTP_SETS[7] = [
  {
    v: 1, kind: "history", title: "The Slope at the Corner", by: "by Corinne Maddox",
    blocks: [
      { h: "A Ramp You Hardly Notice" },
      { p: "Look closely at a street corner in most American towns, and you will probably see a gentle slope where the sidewalk dips down to meet the street. This small ramp is called a curb cut, and most people walk across it without a second thought. Yet these ramps were not always there, and the people who needed them most had to push for years to get them built." },
      { h: "A Wall at Every Corner" },
      { p: "For a person who uses a wheelchair, a curb that is only about six inches tall can act like a wall. Without a ramp, many wheelchair users could not cross the street alone. Some had to wait for a stranger to lift them down and then up again on the other side. Others rolled far out of their way, searching for a driveway that sloped down to the road." },
      { h: "Ramps for Returning Soldiers" },
      { p: "One of the earliest efforts to solve this problem began in Kalamazoo, Michigan, at the end of World War II. Many soldiers had come home from the war with serious injuries, and Kalamazoo had very tall curbs. A lawyer named Jack Fisher had served in the war himself. He saw how hard it was for injured veterans¹ to get around downtown. In 1945, he asked city leaders to build cement ramps at a few downtown corners, and they agreed. Fisher believed the ramps would help these veterans get to jobs and earn a living." },
      { h: "Activists Take Action" },
      { p: "Even in the early 1970s, getting around most American cities in a wheelchair was still very hard. In Berkeley, California, a group of disability rights activists² grew tired of waiting. Some of them poured cement at a few corners after dark to make rough ramps of their own. One of the activists later said that the police had threatened to arrest them. People still tell stories that the activists smashed curbs with sledgehammers at night. One of them later said those stories were not really true." },
      { h: "From City Rules to a National Law" },
      { p: "The activists also pressed the Berkeley city council to act. Around this time, the city built official curb cuts on Telegraph Avenue. In 1973, the council approved 125 more ramps at corners chosen by people with disabilities. Then in 1990, the United States passed the Americans with Disabilities Act. This law protects the rights of people with disabilities. Under its rules, new streets and streets that are rebuilt or repaved must have curb ramps where sidewalks meet them." },
      { h: "A Ramp for Everyone" },
      { p: "Once curb cuts became common, people noticed something surprising. Parents with strollers began using the ramps. So did workers pushing heavy carts, travelers rolling suitcases, and kids riding bikes. A ramp built for wheelchair users had made the sidewalk easier for nearly everyone. Today, people call this the curb-cut effect. It means that a change made for one group of people often ends up helping many others too." }
    ],
    footnotes: [
      { word: "veterans", means: "people who served in the armed forces, such as soldiers" },
      { word: "activists", means: "people who speak out and take action to change something" }
    ],
    credit: "Written for this practice site.",
    q1: {
      A: { choices: [
        { id: "a", t: "Curb cuts were built in Kalamazoo in 1945 for soldiers hurt in the war.", trap: "detail",
          why: ["This is true. But it tells only one part of the passage.", "The main idea tells about the WHOLE passage."] },
        { id: "b", t: "Curb cuts took people with disabilities years to win, and now they help nearly everyone.", right: true,
          why: ["Yes! This tells about the whole passage.", "It tells how people pushed to get the ramps.", "It also tells who uses them now."] },
        { id: "c", t: "Curb cuts prove that every rule made for one group will help all people.", trap: "notsaid",
          why: ["The passage never says this.", "It says a change for one group OFTEN helps others.", "It does not say EVERY rule helps all people."] },
        { id: "d", t: "Curb cuts were first made when angry activists smashed city curbs with sledgehammers at night.", trap: "wrong",
          why: ["The passage does not say this.", "It says the sledgehammer stories were not really true."] }
      ] },
      B: { choices: [
        { t: "In 1945, he asked city leaders to build cement ramps at a few downtown corners, and they agreed.", pairs: "a", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about one city in one year.", "It would prove a different Part A answer."] },
        { t: "People still tell stories that the activists smashed curbs with sledgehammers at night.", pairs: "d", trap: "pair",
          why: ["This is true. The passage says people tell this story.", "But the next sentence says the stories were not really true.", "It would prove a different Part A answer."] },
        { t: "A ramp built for wheelchair users had made the sidewalk easier for nearly everyone.", pairs: "b", right: true,
          why: ["Yes! This proves the main idea.", "The ramps were made for people in wheelchairs.", "Now they help almost everyone."] },
        { t: "It means that a change made for one group of people often ends up helping many others too.", pairs: "c", trap: "pair",
          why: ["This is true. The passage says it.", "But it says OFTEN, not every time.", "It would prove a different Part A answer."] }
      ] }
    },
    q2: {
      A: { choices: [
        { id: "a", t: "Injured veterans in Kalamazoo had trouble getting to jobs after the war.", trap: "small",
          why: ["This was a trouble. But it was a small one, in one part.", "The main problem is the big trouble the whole passage is about."] },
        { id: "b", t: "Tall curbs kept people in wheelchairs from getting around town on their own.", right: true,
          why: ["Yes! This is the big trouble in the whole passage.", "A tall curb was like a wall.", "People worked to fix it for years."] },
        { id: "c", t: "The police threatened to arrest activists who made their own ramps at night.", trap: "small",
          why: ["This was a trouble. But it was a small one, for a few people.", "The main problem is the big trouble the whole passage is about."] },
        { id: "d", t: "The gentle slopes at street corners made people trip and fall.", trap: "wrong",
          why: ["The passage does not say this.", "It says the tall curbs were the trouble, not the slopes."] }
      ] },
      B: { choices: [
        { t: "Look closely at a street corner in most American towns, and you will probably see a gentle slope where the sidewalk dips down to meet the street.", pairs: "d", trap: "pair",
          why: ["This is true, and it is about the slopes.", "But it does not say the slopes made anyone fall.", "It would prove a different Part A answer."] },
        { t: "Without a ramp, many wheelchair users could not cross the street alone.", pairs: "b", right: true,
          why: ["Yes! This proves the problem.", "With no ramp, they could not cross alone."] },
        { t: "Fisher believed the ramps would help these veterans get to jobs and earn a living.", pairs: "a", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about one small part.", "It would prove a different Part A answer."] },
        { t: "One of the activists later said that the police had threatened to arrest them.", pairs: "c", trap: "pair",
          why: ["This is true. The passage says it.", "But it was a small trouble for a few people.", "It would prove a different Part A answer."] }
      ] }
    },
    q3: {
      idea: "Jack Fisher had something in common with the injured veterans he wanted to help",
      choices: [
        { t: "One of the earliest efforts to solve this problem began in Kalamazoo, Michigan, at the end of World War II.", trap: "true",
          why: ["This is true. It tells where and when.", "But it does not tell about Jack Fisher.", "It does not prove the idea."] },
        { t: "Many soldiers had come home from the war with serious injuries, and Kalamazoo had very tall curbs.", trap: "echo",
          why: ["This is true, and it is about hurt soldiers.", "But it does not tell about Jack Fisher.", "It does not prove what he had in common with them."] },
        { t: "A lawyer named Jack Fisher had served in the war himself.", right: true,
          why: ["Yes! He was in the war, too.", "So he had that in common with the hurt soldiers."] },
        { t: "He saw how hard it was for injured veterans to get around downtown.", trap: "close",
          why: ["This is true. He saw their trouble.", "But seeing a trouble is not the same as sharing it.", "It does not prove the idea."] }
      ]
    },
    q4: {
      claim: "The activists in Berkeley were willing to risk getting in trouble.",
      choices: [
        { t: "In Berkeley, California, a group of disability rights activists grew tired of waiting.", trap: "true",
          why: ["This is true. It tells how they felt.", "But it does not tell about any risk.", "It does not prove the claim."] },
        { t: "One of the activists later said that the police had threatened to arrest them.", right: true,
          why: ["Yes! The police could have taken them to jail.", "That was a risk, and they took it."] },
        { t: "People still tell stories that the activists smashed curbs with sledgehammers at night.", trap: "close",
          why: ["This is true. People tell this story.", "But the passage says the story was not really true.", "So it does not prove the claim."] },
        { t: "Around this time, the city built official curb cuts on Telegraph Avenue.", trap: "part",
          why: ["This is true. It tells what the city did.", "But it was not a risk for the activists.", "It does not prove the claim."] }
      ]
    },
    q5: {
      idea: "people with disabilities had a say in where the new Berkeley ramps went",
      choices: [
        { t: "The activists also pressed the Berkeley city council to act.", trap: "close",
          why: ["This is true. They pushed the city.", "But it does not tell who picked the spots.", "It does not prove the idea."] },
        { t: "Around this time, the city built official curb cuts on Telegraph Avenue.", trap: "true",
          why: ["This is true. It tells where the city built some ramps.", "But it does not tell who picked the spots."] },
        { t: "In 1973, the council approved 125 more ramps at corners chosen by people with disabilities.", right: true,
          why: ["Yes! People with disabilities chose the corners.", "So they had a say in where the ramps went."] },
        { t: "This law protects the rights of people with disabilities.", trap: "echo",
          why: ["This is true, and it is about people with disabilities.", "But it tells about a law for the whole country.", "It does not tell who picked the spots."] }
      ]
    },
    q6: {
      idea: "people pushed hard to get curb cuts built, and today the ramps make getting around easier for all kinds of people",
      choices: [
        { t: "In 1945, he asked city leaders to build cement ramps at a few downtown corners, and they agreed.", right: true,
          why: ["Yes! Jack Fisher asked the city for ramps.", "That shows people pushed to get them."] },
        { t: "Even in the early 1970s, getting around most American cities in a wheelchair was still very hard.", trap: "true",
          why: ["This is true. Getting around was still hard then.", "But it tells about the trouble, not what people did.", "It does not prove the idea."] },
        { t: "Some of them poured cement at a few corners after dark to make rough ramps of their own.", right: true,
          why: ["Yes! The activists made their own ramps.", "That shows people pushed to get them."] },
        { t: "So did workers pushing heavy carts, travelers rolling suitcases, and kids riding bikes.", right: true,
          why: ["Yes! Lots of kinds of people use the ramps now.", "That proves the second part of the idea."] },
        { t: "Today, people call this the curb-cut effect.", trap: "detail",
          why: ["This is true. It tells the name people use.", "But a name does not show who uses the ramps.", "It does not prove the idea."] }
      ]
    }
  },
  {
    v: 2, kind: "biography", title: "Dr. Drew and the Blood Bank", by: "by Harold Ostrander",
    blocks: [
      { h: "A Problem in the Hospital" },
      { p: "When a person loses a lot of blood in an accident or an operation, blood given by someone else can save that person's life. In the 1930s, however, hospitals faced a serious problem. Whole blood went bad fast, even when it was kept cold, so hospitals could not build up a large supply. A young doctor and scientist named Charles Drew set out to change that." },
      { h: "A Doctor Who Studied Blood" },
      { p: "Charles Drew was born in Washington, DC, in 1904. He was a talented athlete in school, but he chose to become a doctor. After medical school, he went to Columbia University in New York City, where he studied blood. There, he helped run a test blood bank and searched for better ways to store blood. In 1940, he became the first African American to earn a doctor of medical science degree from Columbia." },
      { h: "The Power of Plasma" },
      { p: "Drew paid special attention to plasma, the liquid part of blood that has no cells in it. Plasma stays usable much longer than whole blood, and it travels better. Back then, it could also be given to a patient with any blood type. For these reasons, plasma could be collected ahead of time and kept until it was needed." },
      { h: "Blood for Britain" },
      { p: "In 1940, World War II was raging in Europe, and Britain was under attack. Many soldiers and people in British cities were badly hurt, and the country desperately needed blood. Hospitals in New York began collecting blood, separating out the plasma, and shipping it across the ocean. The program was called Blood for Britain, and in September 1940, Drew was put in charge of its medical work. He set up careful steps for collecting blood and testing each batch of plasma to make sure it was clean. By the time the program ended in January 1941, it had collected more than 14,000 blood donations." },
      { h: "Taking the Blood Bank on the Road" },
      { p: "Next, Drew helped lead a new blood bank program for the American Red Cross. Instead of asking every donor¹ to come to a hospital, the program could go to the donors. Drew introduced trucks that could drive to where people were, collect their blood, and keep it cold. These trucks were later called bloodmobiles, and blood drives still use them today." },
      { h: "Speaking Up" },
      { p: "Drew was a Black American, and part of his story is about an unfair rule. At first, the Red Cross program would not take blood from Black donors at all. Later, in 1942, the Red Cross began accepting their blood, but it kept that blood apart from the blood of white donors. Drew spoke out against this rule. He explained that science showed no difference between the blood of people of different races." },
      { h: "A Lasting Gift" },
      { p: "Drew spent the rest of his career at Howard University, where he led the surgery department and trained many young doctors. Today, hospitals keep blood and plasma in blood banks so that it is ready before an emergency happens. Each time a sick or hurt person gets blood that was saved ahead of time, Drew's ideas are at work." }
    ],
    footnotes: [
      { word: "donor", means: "a person who gives something, such as blood, to help others" }
    ],
    credit: "Written for this practice site.",
    q1: {
      tells: true,
      A: { choices: [
        { id: "a", t: "Charles Drew ran the medical work for a wartime program that shipped plasma to Britain.", trap: "detail",
          why: ["This is true. But it tells only one part of the passage.", "The main idea tells about the WHOLE passage."] },
        { id: "b", t: "Charles Drew helped hospitals store and collect blood so it was ready for patients.", right: true,
          why: ["Yes! This tells about the whole passage.", "It tells how he helped keep blood and how he helped get it."] },
        { id: "c", t: "Charles Drew studied blood in school, but he never used what he learned.", trap: "partly",
          why: ["Part of this is right. He did study blood.", "But he used what he learned to help a lot of people."] },
        { id: "d", t: "Charles Drew donated his own blood many times to save people hurt in accidents.", trap: "notsaid",
          why: ["The passage never says this.", "It tells how he helped save and collect blood from others."] }
      ] },
      B: { choices: [
        { t: "After medical school, he went to Columbia University in New York City, where he studied blood.", pairs: "c", trap: "pair",
          why: ["This is true. He did study blood.", "But it does not tell what he did with what he learned.", "It would prove a different Part A answer."] },
        { t: "The program was called Blood for Britain, and in September 1940, Drew was put in charge of its medical work.", pairs: "a", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about just one program.", "It would prove a different Part A answer."] },
        { t: "When a person loses a lot of blood in an accident or an operation, blood given by someone else can save that person's life.", pairs: "d", trap: "pair",
          why: ["This is true, and it is about giving blood.", "But it does not say Drew gave his own blood.", "It would prove a different Part A answer."] },
        { t: "Each time a sick or hurt person gets blood that was saved ahead of time, Drew's ideas are at work.", pairs: "b", right: true,
          why: ["Yes! This proves the main idea.", "Blood is saved ahead of time for patients.", "His ideas helped make that happen."] }
      ] }
    },
    q2: {
      A: { choices: [
        { id: "a", t: "Britain was at war, and many people there were badly hurt.", trap: "small",
          why: ["This was a real trouble. But it is in only one part.", "The main problem is the big trouble the whole passage is about."] },
        { id: "b", t: "Stored blood spoiled quickly, so there was not enough ready for the patients who needed it.", right: true,
          why: ["Yes! This is the big trouble in the whole passage.", "Blood went bad fast.", "So there was not enough when people needed it."] },
        { id: "c", t: "The Red Cross kept blood from Black donors separate from the blood of white donors.", trap: "small",
          why: ["This was a real trouble, and it was not fair.", "But it is in only one part of the passage.", "The main problem is the big trouble the whole passage is about."] },
        { id: "d", t: "Hospitals in the 1930s did not have enough doctors to care for everyone.", trap: "notsaid",
          why: ["The passage never says this.", "It says there was not enough BLOOD, not enough doctors."] }
      ] },
      B: { choices: [
        { t: "In the 1930s, however, hospitals faced a serious problem.", pairs: "d", trap: "pair",
          why: ["This is true. Hospitals had a problem.", "But it does not say what the problem was.", "It would prove a different Part A answer."] },
        { t: "Many soldiers and people in British cities were badly hurt, and the country desperately needed blood.", pairs: "a", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about one part, the war.", "It would prove a different Part A answer."] },
        { t: "Whole blood went bad fast, even when it was kept cold, so hospitals could not build up a large supply.", pairs: "b", right: true,
          why: ["Yes! This proves the problem.", "Blood went bad fast, so there was not enough."] },
        { t: "Later, in 1942, the Red Cross began accepting their blood, but it kept that blood apart from the blood of white donors.", pairs: "c", trap: "pair",
          why: ["This is true. The passage says it.", "But it tells about one part.", "It would prove a different Part A answer."] }
      ] }
    },
    q3: {
      idea: "Drew wanted to make giving blood easier for people",
      choices: [
        { t: "When a person loses a lot of blood in an accident or an operation, blood given by someone else can save that person's life.", trap: "echo",
          why: ["This is true, and it is about giving blood.", "But it does not tell about Drew.", "It does not prove what he wanted."] },
        { t: "By the time the program ended in January 1941, it had collected more than 14,000 blood donations.", trap: "true",
          why: ["This is true. It tells how many gave blood.", "But it does not tell how giving got easier."] },
        { t: "Instead of asking every donor to come to a hospital, the program could go to the donors.", right: true,
          why: ["Yes! Donors did not have to go to a hospital.", "The program came to them.", "That made giving blood easier."] },
        { t: "Drew spent the rest of his career at Howard University, where he led the surgery department and trained many young doctors.", trap: "part",
          why: ["This is true. It tells about his later job.", "But it is about teaching doctors.", "It does not tell about giving blood."] }
      ]
    },
    q4: {
      claim: "Charles Drew worked to keep patients from getting plasma that could make them sick.",
      choices: [
        { t: "Plasma stays usable much longer than whole blood, and it travels better.", trap: "echo",
          why: ["This is true, and it is about plasma.", "But it does not tell about keeping it clean.", "It does not prove the claim."] },
        { t: "The program was called Blood for Britain, and in September 1940, Drew was put in charge of its medical work.", trap: "close",
          why: ["This is true. He was in charge.", "But it does not tell what he did to keep plasma clean."] },
        { t: "He set up careful steps for collecting blood and testing each batch of plasma to make sure it was clean.", right: true,
          why: ["Yes! He tested each batch.", "Clean plasma will not make a patient sick."] },
        { t: "Next, Drew helped lead a new blood bank program for the American Red Cross.", trap: "true",
          why: ["This is true. It tells his next job.", "But it does not tell about clean plasma."] }
      ]
    },
    q5: {
      idea: "Drew knew that blood is the same no matter what race a person is",
      choices: [
        { t: "In 1940, he became the first African American to earn a doctor of medical science degree from Columbia.", trap: "true",
          why: ["This is true. It tells about a degree he earned.", "But it does not tell what he knew about blood and race.", "It does not prove the idea."] },
        { t: "Later, in 1942, the Red Cross began accepting their blood, but it kept that blood apart from the blood of white donors.", trap: "echo",
          why: ["This is true. It tells about the Red Cross rule.", "But it does not tell what Drew knew.", "It does not prove the idea."] },
        { t: "He explained that science showed no difference between the blood of people of different races.", right: true,
          why: ["Yes! Science showed no difference.", "Blood is the same for people of all races."] },
        { t: "Today, hospitals keep blood and plasma in blood banks so that it is ready before an emergency happens.", trap: "part",
          why: ["This is true. It tells about blood banks today.", "But it does not tell about race.", "It does not prove the idea."] }
      ]
    },
    q6: {
      idea: "Drew changed the way blood is saved and gathered so that sick and hurt people can get it",
      choices: [
        { t: "There, he helped run a test blood bank and searched for better ways to store blood.", right: true,
          why: ["Yes! He looked for better ways to store blood.", "That shows he changed how blood is saved."] },
        { t: "In 1940, he became the first African American to earn a doctor of medical science degree from Columbia.", trap: "detail",
          why: ["This is true. It tells about a degree he earned.", "But it does not tell how blood is saved or gathered.", "It does not prove the idea."] },
        { t: "Back then, it could also be given to a patient with any blood type.", trap: "detail",
          why: ["This is true. It tells one more fact about plasma.", "But it does not tell how blood is saved or gathered.", "It does not prove the idea."] },
        { t: "For these reasons, plasma could be collected ahead of time and kept until it was needed.", right: true,
          why: ["Yes! Plasma could be kept until it was needed.", "That came from his work on plasma."] },
        { t: "Drew introduced trucks that could drive to where people were, collect their blood, and keep it cold.", right: true,
          why: ["Yes! His trucks went out to get blood.", "That changed how blood is gathered."] }
      ]
    }
  }
];
