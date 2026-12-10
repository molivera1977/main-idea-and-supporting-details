/* Level 5 (reading level 4.0). Version 1 = biography (Margaret Knight), version 2 = history (the ice resurfacer).
   Facts and sources: drafts/level-5-facts.md */
window.FTP_SETS = window.FTP_SETS || {};
window.FTP_SETS[5] = [
  {
    v: 1, kind: 'biography', title: 'A Better Paper Bag', by: 'by Nora Kessler',
    blocks: [
      { h: 'A Girl Who Liked Tools' },
      { p: 'Margaret Knight was born in Maine in 1838. As a girl, she liked tools more than dolls. After her father died, her family moved to New Hampshire. When Margaret was just twelve, she went to work in a cotton mill.' },
      { h: 'Danger at the Mill' },
      { p: 'The mill was full of big weaving machines called looms. One day, a part with a sharp steel tip flew out of a loom and hurt a worker. Margaret came up with a safety device to stop it. Other mills used her idea, but she was never paid for it.' },
      { h: 'A Problem With Paper Bags' },
      { p: 'In 1867, Margaret went to work at a paper bag company in Springfield, Massachusetts. Its machines made bags shaped like flat envelopes. These bags were narrow and weak, and they could not stand up on their own. Strong bags with flat bottoms had to be made one at a time, by hand. It took a lot of time and money. Margaret wanted to invent a machine that could make the better bags.' },
      { h: 'Building the Machine' },
      { p: 'First, Margaret drew careful plans. Then she built a wooden model that could cut, fold, and glue paper into flat-bottomed bags. To get a patent¹, she needed a model made of iron. While it was being built in a machine shop, a man named Charles Annan came to look at it. He copied her idea and got a patent for it before she did.' },
      { h: 'Proving It Was Hers' },
      { p: 'Margaret took her case to court. She showed the drawings and notes she had been keeping for years. Workers from the machine shops told what they had seen. In the end, Margaret won, and in 1871 she got a patent for her invention.' },
      { h: 'Her Idea Today' },
      { p: 'Her machine could fold and glue strong bags quickly. Today, paper grocery bags are still made using her idea. In her life, Margaret got patents for more than 25 inventions.' }
    ],
    footnotes: [ { word: 'patent', means: 'a paper from the government that says an invention belongs to the person who made it' } ],
    credit: 'Written for this practice site.',
    q1: {
      A: { choices: [
        { id: 'a', t: 'Margaret Knight thought of a safety device for mill workers.', trap: 'detail',
          why: ['This is true. But it tells only one part of the passage.', 'The main idea tells about the WHOLE passage.', 'Most of the passage is about bags.'] },
        { id: 'b', t: 'Margaret Knight built a machine for strong bags and proved it was hers.', right: true,
          why: ['Yes! This tells about the whole passage.', 'She built a machine that made strong bags.', 'Then she won in court, so the idea was hers.'] },
        { id: 'c', t: 'Margaret Knight built a bag machine, but a man kept the patent.', trap: 'partly',
          why: ['Part of this is right. She did build a bag machine.', 'But she won in court. The patent was hers.'] },
        { id: 'd', t: 'Margaret Knight became very rich from selling her paper bags.', trap: 'notsaid',
          why: ['The passage never says this.', 'It never tells how much money she made.'] }
      ] },
      B: { choices: [
        { t: 'Margaret came up with a safety device to stop it.', pairs: 'a', trap: 'pair',
          why: ['This is true. The passage says it.', 'But it tells about her idea at the mill.', 'It would prove a different Part A answer.'] },
        { t: 'In the end, Margaret won, and in 1871 she got a patent for her invention.', pairs: 'b', right: true,
          why: ['Yes! This proves she won.', 'She got the patent for her bag machine.', 'So the machine was hers.'] },
        { t: 'He copied her idea and got a patent for it before she did.', pairs: 'c', trap: 'pair',
          why: ['This is true. The passage says it.', 'But it tells what happened before she won.', 'It would prove a different Part A answer.'] },
        { t: 'Today, paper grocery bags are still made using her idea.', pairs: 'd', trap: 'pair',
          why: ['This is true. The passage says it.', 'But it does not tell about money.', 'It would prove a different Part A answer.'] }
      ] }
    },
    q2: {
      A: { choices: [
        { id: 'a', t: 'At the cotton mill, a sharp loom part flew off and hurt a worker.', trap: 'small',
          why: ['This was a trouble. But it was a small one, for one day.', 'The main problem is the big trouble the whole passage is about.'] },
        { id: 'b', t: 'Workers had to shape each sturdy paper sack slowly, one by one, by hand.', right: true,
          why: ['Yes! This is the big trouble.', 'Good bags were made by hand, one at a time.', 'Margaret built her machine to fix it.'] },
        { id: 'c', t: 'After her father died, young Margaret and her family had to move to a new state.', trap: 'small',
          why: ['This was a hard time. But it was only one part of her life.', 'The main problem is the big trouble the whole passage is about.'] },
        { id: 'd', t: 'Margaret had to build a machine that could fold and glue bags.', trap: 'fix',
          why: ['This is the fix, not the problem.', 'The problem comes first. The machine came after.'] }
      ] },
      B: { choices: [
        { t: 'One day, a part with a sharp steel tip flew out of a loom and hurt a worker.', pairs: 'a', trap: 'pair',
          why: ['This is true. The passage says it.', 'But it tells about one bad day at the mill.', 'It would prove a different Part A answer.'] },
        { t: 'Strong bags with flat bottoms had to be made one at a time, by hand.', pairs: 'b', right: true,
          why: ['Yes! This proves the problem.', 'Making each bag by hand took a long time.', 'That is the trouble Margaret worked to fix.'] },
        { t: 'After her father died, her family moved to New Hampshire.', pairs: 'c', trap: 'pair',
          why: ['This is true. The passage says it.', 'But it tells about one sad time when she was a girl.', 'It would prove a different Part A answer.'] },
        { t: 'Then she built a wooden model that could cut, fold, and glue paper into flat-bottomed bags.', pairs: 'd', trap: 'pair',
          why: ['This is true. The passage says it.', 'But it tells about her fix.', 'It would prove a different Part A answer.'] }
      ] }
    },
    q3: { idea: 'Margaret\'s way of making bags has been used for more than one hundred years',
      choices: [
        { t: 'Other mills used her idea, but she was never paid for it.', trap: 'echo',
          why: ['This is true. The passage says it.', 'But it tells about her safety idea at the mill.', 'It does not show that her way of making bags lasted.'] },
        { t: 'In 1867, Margaret went to work at a paper bag company in Springfield, Massachusetts.', trap: 'true',
          why: ['This is true. The passage says it.', 'But it tells when and where she got a job.', 'It does not show that her idea lasted.'] },
        { t: 'Today, paper grocery bags are still made using her idea.', right: true,
          why: ['Yes! She got her patent in 1871.', 'Bags are still made her way today.', 'That is more than one hundred years.'] },
        { t: 'In her life, Margaret got patents for more than 25 inventions.', trap: 'part',
          why: ['This is true. The passage says it.', 'But it tells how many things she made.', 'It does not show that her bag idea lasted.'] }
      ] },
    q4: { claim: 'Margaret Knight cared about keeping other workers safe.',
      choices: [
        { t: 'The mill was full of big weaving machines called looms.', trap: 'true',
          why: ['This is true. The passage says it.', 'But it tells what was in the mill.', 'It does not show that she cared about workers.'] },
        { t: 'One day, a part with a sharp steel tip flew out of a loom and hurt a worker.', trap: 'echo',
          why: ['This is true, and it is about a worker who got hurt.', 'But it tells what happened, not what Margaret did.', 'It does not show that she cared.'] },
        { t: 'Margaret came up with a safety device to stop it.', right: true,
          why: ['Yes! This proves she cared.', 'She saw a worker get hurt.', 'Then she made a way to keep workers safe.'] },
        { t: 'Workers from the machine shops told what they had seen.', trap: 'part',
          why: ['This is true. The passage says it.', 'But these workers helped her in court.', 'It does not show that she kept workers safe.'] }
      ] },
    q5: { idea: 'the bags made by the company\'s old machines were not strong',
      choices: [
        { t: 'In 1867, Margaret went to work at a paper bag company in Springfield, Massachusetts.', trap: 'true',
          why: ['This is true. The passage says it.', 'But it tells where she got a job.', 'It does not say the bags were weak.'] },
        { t: 'Its machines made bags shaped like flat envelopes.', trap: 'close',
          why: ['This is true, and it is about the same bags.', 'But it tells only their shape.', 'It does not say they were weak.'] },
        { t: 'These bags were narrow and weak, and they could not stand up on their own.', right: true,
          why: ['Yes! This proves the bags were not strong.', 'It says they were weak.', 'They could not even stand up.'] },
        { t: 'Her machine could fold and glue strong bags quickly.', trap: 'echo',
          why: ['This is true. The passage says it.', 'But it is about her new machine, not the old ones.', 'Her bags were the strong ones.'] }
      ] },
    q6: { idea: 'Margaret Knight\'s invention changed how bags were made, and she proved it was her own',
      choices: [
        { t: 'The mill was full of big weaving machines called looms.', trap: 'detail',
          why: ['This is true. The passage says it.', 'But it is a small detail about the mill.', 'It does not prove the main idea.'] },
        { t: 'Then she built a wooden model that could cut, fold, and glue paper into flat-bottomed bags.', right: true,
          why: ['Yes! This shows the machine she built.', 'It made bags with flat bottoms.'] },
        { t: 'While it was being built in a machine shop, a man named Charles Annan came to look at it.', trap: 'true',
          why: ['This is true. The passage says it.', 'But it only tells who came to look.', 'It does not prove the main idea.'] },
        { t: 'She showed the drawings and notes she had been keeping for years.', right: true,
          why: ['Yes! This shows how she proved the idea was hers.', 'Her drawings and notes were her proof.'] },
        { t: 'Her machine could fold and glue strong bags quickly.', right: true,
          why: ['Yes! This shows that her machine worked.', 'It made strong bags fast.'] }
      ] }
  },
  {
    v: 2, kind: 'history', title: 'Fresh Ice for Skaters', by: 'by Owen Mercer',
    blocks: [
      { h: 'Rough Ice' },
      { p: 'Fresh ice at a skating rink is smooth and shiny. But as people skate, their sharp blades cut lines into the ice. After a while, the ice becomes rough and covered with snowy bits, so it has to be made smooth again.' },
      { h: 'A Slow Job' },
      { p: 'Frank Zamboni and his brother ran a factory that made big blocks of ice. In 1940, they opened a large ice rink in Paramount, California. Back then, smoothing the ice took a lot of work. First, a tractor pulled a scraper to shave off the rough top layer. Then several workers scooped up the shavings, sprayed the ice with water, and wiped it clean. Finally, they added more water and waited for it to freeze. The whole job took more than an hour, so skaters had to wait.' },
      { h: 'Trying Again and Again' },
      { p: 'In 1942, Frank began building a machine to do the whole job. His first try was a sled pulled behind a tractor, but it did not smooth the ice very well. Another machine slipped on the ice, even with chains on its tires. When one idea failed, Frank tried a new one.' },
      { h: 'The Model A' },
      { p: 'In 1949, after years of experiments, his new machine finally worked. He built it from parts left over from the war, including pieces of a Jeep. With just one driver, it could shave the ice, clean it, and spread fresh water. Now the job took minutes instead of more than an hour.' },
      { h: 'Smooth Ice Everywhere' },
      { p: 'Soon other rinks wanted Frank\'s machine. In 1950, the famous skater Sonja Henie saw the machine and ordered two of them. Today, more than 10,000 Zamboni machines have been sold. They smooth the ice at rinks and hockey games all around the world.' }
    ],
    credit: 'Written for this practice site.',
    q1: { tells: true,
      A: { choices: [
        { id: 'a', t: 'Frank Zamboni built two of his machines for a famous skater.', trap: 'detail',
          why: ['This is true. But it tells only one part of the passage.', 'The main idea tells about the WHOLE passage.'] },
        { id: 'b', t: 'Frank Zamboni spent years building a machine that smooths ice fast.', right: true,
          why: ['Yes! This tells about the whole passage.', 'Frank worked on his machine for years.', 'It made a slow job fast.'] },
        { id: 'c', t: 'Frank Zamboni saw that the old way of smoothing ice was slow.', trap: 'partly',
          why: ['Part of this is right. The old way was slow.', 'But it leaves out the machine Frank built.'] },
        { id: 'd', t: 'Frank Zamboni hired more workers so his rink\'s ice got smooth faster.', trap: 'wrong',
          why: ['The passage does not say this. It says Frank built a machine.', 'With his machine, one person could do the job.'] }
      ] },
      B: { choices: [
        { t: 'In 1950, the famous skater Sonja Henie saw the machine and ordered two of them.', pairs: 'a', trap: 'pair',
          why: ['This is true. The passage says it.', 'But it tells only about one skater.', 'It would prove a different Part A answer.'] },
        { t: 'In 1949, after years of experiments, his new machine finally worked.', pairs: 'b', right: true,
          why: ['Yes! This proves the main idea.', 'Frank worked for years on his machine.', 'At last, it worked.'] },
        { t: 'Back then, smoothing the ice took a lot of work.', pairs: 'c', trap: 'pair',
          why: ['This is true. The passage says it.', 'But it tells only about the old way.', 'It would prove a different Part A answer.'] },
        { t: 'Then several workers scooped up the shavings, sprayed the ice with water, and wiped it clean.', pairs: 'd', trap: 'pair',
          why: ['This is true. The passage says it.', 'But these workers did the old, slow job.', 'It does not say Frank hired more of them.'] }
      ] }
    },
    q2: {
      A: { choices: [
        { id: 'a', t: 'Frank\'s first machine, a sled, did not do a good job of smoothing the ice.', trap: 'small',
          why: ['This was a trouble. But it was a small one, for one try.', 'The main problem is the big trouble the whole passage is about.'] },
        { id: 'b', t: 'Smoothing the ice the old way took several workers over an hour.', right: true,
          why: ['Yes! This is the big trouble.', 'The old way took many workers and a long time.', 'Frank worked for years to fix it.'] },
        { id: 'c', t: 'One of Frank\'s early machines kept sliding around on the ice, even with chains.', trap: 'small',
          why: ['This was a trouble. But it was a small one, for one machine.', 'The main problem is the big trouble the whole passage is about.'] },
        { id: 'd', t: 'The fresh water that workers added to the rink would not freeze into ice.', trap: 'wrong',
          why: ['The passage does not say this. It says they waited for the water to freeze.', 'The real trouble was how long the whole job took.'] }
      ] },
      B: { choices: [
        { t: 'His first try was a sled pulled behind a tractor, but it did not smooth the ice very well.', pairs: 'a', trap: 'pair',
          why: ['This is true. The passage says it.', 'But it tells about one try that did not work.', 'It would prove a different Part A answer.'] },
        { t: 'The whole job took more than an hour, so skaters had to wait.', pairs: 'b', right: true,
          why: ['Yes! This proves the problem.', 'The job took more than an hour.', 'Skaters had to wait the whole time.'] },
        { t: 'Another machine slipped on the ice, even with chains on its tires.', pairs: 'c', trap: 'pair',
          why: ['This is true. The passage says it.', 'But it tells about one machine that slid.', 'It would prove a different Part A answer.'] },
        { t: 'Finally, they added more water and waited for it to freeze.', pairs: 'd', trap: 'pair',
          why: ['This is true. The passage says it.', 'But it does not say the water would not freeze.', 'It would prove a different Part A answer.'] }
      ] }
    },
    q3: { idea: 'Frank already knew a lot about ice before he built his machine',
      choices: [
        { t: 'Fresh ice at a skating rink is smooth and shiny.', trap: 'echo',
          why: ['This is true, and it is about ice.', 'But it tells what fresh ice looks like.', 'It does not show what Frank knew.'] },
        { t: 'Frank Zamboni and his brother ran a factory that made big blocks of ice.', right: true,
          why: ['Yes! Frank had a factory that made ice.', 'So he already worked with ice.', 'He must have known a lot about it.'] },
        { t: 'In 1942, Frank began building a machine to do the whole job.', trap: 'true',
          why: ['This is true. The passage says it.', 'But it tells when he started his machine.', 'It does not show what he knew about ice.'] },
        { t: 'Today, more than 10,000 Zamboni machines have been sold.', trap: 'part',
          why: ['This is true. The passage says it.', 'But it tells how many machines were sold.', 'It does not show what he knew before.'] }
      ] },
    q4: { claim: 'Frank Zamboni could make something new out of old things.',
      choices: [
        { t: 'First, a tractor pulled a scraper to shave off the rough top layer.', trap: 'true',
          why: ['This is true. The passage says it.', 'But it tells about the old way.', 'It does not show what Frank built.'] },
        { t: 'When one idea failed, Frank tried a new one.', trap: 'echo',
          why: ['This is true, and it says Frank tried new things.', 'But it does not tell what he made them from.', 'It does not prove the conclusion.'] },
        { t: 'He built it from parts left over from the war, including pieces of a Jeep.', right: true,
          why: ['Yes! Frank used old parts from the war.', 'He made them into a new machine.', 'So he made something new out of old things.'] },
        { t: 'Soon other rinks wanted Frank\'s machine.', trap: 'part',
          why: ['This is true. The passage says it.', 'But it tells that other rinks wanted it.', 'It does not show what he built it from.'] }
      ] },
    q5: { idea: 'Frank\'s machine did the work far faster than the old way',
      choices: [
        { t: 'The whole job took more than an hour, so skaters had to wait.', trap: 'close',
          why: ['This is true. The passage says it.', 'But it tells only about the old way.', 'It does not show the new way was faster.'] },
        { t: 'With just one driver, it could shave the ice, clean it, and spread fresh water.', trap: 'true',
          why: ['This is true. The passage says it.', 'But it tells what the machine did.', 'It does not say how fast it was.'] },
        { t: 'Now the job took minutes instead of more than an hour.', right: true,
          why: ['Yes! This proves it.', 'The old way took more than an hour.', 'The machine took only minutes.'] },
        { t: 'Today, more than 10,000 Zamboni machines have been sold.', trap: 'part',
          why: ['This is true. The passage says it.', 'But it tells how many were sold.', 'It does not say how fast they are.'] }
      ] },
    q6: { idea: 'one man kept working until he built a machine to smooth ice, and today people use it all over the world',
      choices: [
        { t: 'When one idea failed, Frank tried a new one.', right: true,
          why: ['Yes! This shows how Frank kept working.', 'He kept trying new ideas until one worked.'] },
        { t: 'With just one driver, it could shave the ice, clean it, and spread fresh water.', right: true,
          why: ['Yes! This shows the machine he built.', 'One driver did the job of many workers.'] },
        { t: 'Soon other rinks wanted Frank\'s machine.', trap: 'true',
          why: ['This is true. The passage says it.', 'But it tells only that some rinks wanted it soon after.', 'It does not show people use it all over the world.'] },
        { t: 'In 1950, the famous skater Sonja Henie saw the machine and ordered two of them.', trap: 'true',
          why: ['This is true. The passage says it.', 'But it is a side fact about one skater.', 'It does not prove the main idea.'] },
        { t: 'They smooth the ice at rinks and hockey games all around the world.', right: true,
          why: ['Yes! This shows how far his idea went.', 'Rinks all around the world use it now.'] }
      ] }
  }
];
