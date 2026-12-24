/* IELTS practice, shown on /english/ielts/. All tasks are original practice tasks, not real exam questions.
   The figures in the chart tasks are invented. */

export const IELTS_FORMAT = [
  ['Listening', '4 parts, 40 questions, about 30 minutes. You hear each recording once.'],
  ['Reading', '40 questions, 60 minutes. Academic and General Training use different texts.'],
  ['Writing', 'Two tasks, 60 minutes. Task 1: at least 150 words. Task 2: at least 250 words and counts for more.'],
  ['Speaking', '3 parts, 11 to 14 minutes: short questions, a talk from a card, then a discussion.']
];

/* [topic, four points on the card, Part 3 follow-up questions] */
export const CUE_CARDS = [
  ['Describe a festival you enjoy.', ['what it is', 'when it happens', 'what people do', 'why you enjoy it'], ['Are festivals changing in your country?', 'Why do communities need celebrations?']],
  ['Describe a person who taught you something useful.', ['who the person is', 'what they taught you', 'how they taught it', 'why it was useful'], ['What makes a good teacher?', 'Can everything be learnt online?']],
  ['Describe a place in your city that you like.', ['where it is', 'how often you go', 'what you do there', 'why you like it'], ['Do cities have enough public spaces?', 'How could your city improve?']],
  ['Describe a piece of technology you use every day.', ['what it is', 'how you use it', 'what problem it solves', 'how life would be without it'], ['Do people depend too much on technology?', 'Which jobs will technology change most?']],
  ['Describe a journey that you remember well.', ['where you went', 'who you went with', 'what happened', 'why you remember it'], ['Why do people like to travel?', 'What are the effects of tourism?']],
  ['Describe a skill you would like to learn.', ['what the skill is', 'why you want it', 'how you would learn it', 'how it would help you'], ['Which skills should schools teach?', 'Is it harder to learn as an adult?']],
  ['Describe a time you helped someone.', ['who you helped', 'what the problem was', 'what you did', 'how you felt'], ['Do neighbours help each other less today?', 'Should volunteering be part of school?']],
  ['Describe a book or film that made you think.', ['what it was', 'what it was about', 'what it made you think', 'whether you recommend it'], ['Do films influence society?', 'Will people stop reading books?']],
  ['Describe a goal you want to achieve.', ['what the goal is', 'why it matters', 'what you are doing now', 'when you hope to reach it'], ['Is it important to set goals?', 'What stops people reaching them?']],
  ['Describe a meal you enjoyed with others.', ['what you ate', 'where you were', 'who was there', 'why it was special'], ['Are eating habits changing?', 'Is home food always healthier?']]
];

export const CUE_SAMPLE = `The festival I enjoy most is Uttarayan, which we celebrate in Ahmedabad in the middle of January. What makes it special is that the whole city seems to move up to the rooftops. From early morning, the sky is crowded with kites of every colour, and you can hear people shouting whenever a kite is cut. My family usually gathers on our terrace. My father is the expert, so he does the flying while I hold the firki and offer advice that nobody needs. At lunchtime we share undhiyu and jalebi, and in the evening lanterns appear in the sky. The main reason I enjoy it is that, for once, nobody is in a hurry or staring at a screen. Relatives I rarely see come over, and we simply spend the day together. Admittedly, the strings can injure birds, so I think we all need to celebrate more carefully.`;

/* [title, task, sample] */
export const TASK1_ACADEMIC = [
  ['Table: how people travel to work', 'The table shows how office workers in one city travelled to work, in per cent. 2015: two-wheeler 52, car 18, bus 25, metro 0, walk 5. 2025: two-wheeler 44, car 24, bus 14, metro 14, walk 4. Summarise the main features and make comparisons. Write at least 150 words.', `The table compares the ways office workers in one city travelled to work in 2015 and 2025.

Overall, two-wheelers remained by far the most popular choice in both years, although their share fell. The most striking changes were the arrival of the metro and a sharp decline in bus travel.

In 2015, just over half of workers (52 per cent) used a two-wheeler. A quarter travelled by bus, while 18 per cent went by car and only 5 per cent walked. No one used the metro at that time.

Ten years later, the proportion riding two-wheelers had dropped by eight points to 44 per cent. Bus use fell even more, from 25 to 14 per cent. By contrast, the metro accounted for 14 per cent of journeys, equal to the figure for buses. Car travel also became more common, rising from 18 to 24 per cent. Walking was the least popular option in 2025, at 4 per cent, almost unchanged from the earlier figure.`],
  ['Line trend: internet use', 'The figures show the percentage of households with home broadband in a town. 2018: 20. 2020: 35. 2022: 55. 2024: 70. 2026: 76. Summarise the information. Write at least 150 words.', ''],
  ['Table: monthly spending', 'The table shows average household spending in two years, in per cent. 2010: food 40, housing 20, education 10, transport 12, other 18. 2025: food 31, housing 27, education 15, transport 13, other 14. Summarise the main features. Write at least 150 words.', ''],
  ['Comparison: water use', 'A city used water as follows. Homes 45 per cent, industry 30, parks and public places 15, leaks 10. A second city: homes 60, industry 15, parks 5, leaks 20. Compare the two cities. Write at least 150 words.', ''],
  ['Process: making khakhra', 'The stages of making khakhra in a small unit are: mix flour, oil and spices; knead the dough; divide into balls; roll thin; roast on a hot griddle while pressing; cool; pack. Describe the process. Write at least 150 words.', ''],
  ['Map change: a neighbourhood', 'Ten years ago an area had farmland in the north, a small market in the centre and one road. Today it has flats in the north, a mall where the market was, two main roads, a metro station and a small park. Describe the changes. Write at least 150 words.', '']
];

export const TASK1_GENERAL = [
  ['Letter: a problem with a flat', 'The water supply in your rented flat has been irregular. Write to the landlord. Explain the problem, say how it affects you and ask for action. Write at least 150 words.', `Dear Mr Desai,

I am writing about the water supply in flat 302, which I have been renting from you since June.

For the past ten days, water has arrived for only about twenty minutes each morning, and on two days there was none at all. I have spoken to our neighbours, and they are not facing the same difficulty, so the fault appears to be in the pipe or valve serving my flat.

This is making daily life very difficult. I often have to store water in buckets the night before, and I was late for work twice last week. My parents are due to stay with me next month, which makes the matter more urgent.

Could you please send a plumber to inspect the system before the end of this week? I am at home after seven in the evening and all day on Saturday. If the repair needs longer, I would be grateful if you could let me know the expected date.

I look forward to hearing from you.

Yours sincerely,
Neha Shah`],
  ['Letter: thanking a friend', 'You stayed with a friend in another city. Write to thank them, say what you enjoyed and invite them to visit you. Write at least 150 words.', ''],
  ['Letter: a course enquiry', 'You want to join an evening course. Write to the institute. Say which course, explain why and ask two questions. Write at least 150 words.', ''],
  ['Letter: missing an event', 'You cannot attend a colleague’s farewell. Write to apologise, explain why and suggest another way to meet. Write at least 150 words.', ''],
  ['Letter: a suggestion to the council', 'Write to your municipal corporation suggesting an improvement to a public park. Describe the current problem, your idea and who would benefit. Write at least 150 words.', ''],
  ['Letter: lost item', 'You left a bag on a train. Write to the railway office. Describe the bag, say when and where you travelled and ask what to do. Write at least 150 words.', '']
];

export const TASK2 = [
  'Some people think public money should be spent on public transport rather than new roads. To what extent do you agree?',
  'In many countries, young people move to cities for work. What problems does this cause, and what solutions can you suggest?',
  'Some believe that children should learn a second language at primary school. Discuss both views and give your opinion.',
  'More people are choosing to work for themselves. Do the advantages outweigh the disadvantages?',
  'Many people now read news on social media. Is this a positive or negative development?',
  'Some people say success depends on hard work; others say it depends on luck. Discuss both views and give your opinion.',
  'Old buildings are often demolished to make space for new ones. Why does this happen, and should they be protected?',
  'People are living longer. What challenges does this create, and how can society deal with them?'
];
