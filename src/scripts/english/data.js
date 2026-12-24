/* All practice content. Edit this file to add your own questions, words or exercises. */

export const START = new Date(2026, 11, 28);

export const SKILLS = [
  { name: 'Speaking', now: 0, goal: 81 },
  { name: 'Listening', now: 0, goal: 90 },
  { name: 'Writing', now: 0, goal: 89 },
  { name: 'Reading', now: 0, goal: 100 }
];

export const DAILY = [
  { text: 'Speaking with Gemini Live', time: '30 min', page: 'speaking' },
  { text: 'Speaking: record, listen, repeat', time: '20 min', page: 'speaking' },
  { text: 'Writing: timed task and rewrite', time: '30 min', page: 'writing' },
  { text: 'Listening: a real talk, then dictation', time: '20 min', page: 'listening' },
  { text: 'Reading and new phrases', time: '10 min', page: 'reading' },
  {"text":"Words: review yesterday’s and learn new ones","time":"10 min","page":"words"}
];

/* The first 20 are the most common topics. */
export const QUESTIONS = [
  'Tell me about yourself.',
  'Describe your hometown. What do you like about it?',
  'What is your job, and what do you do in a normal day?',
  'Describe your daily routine.',
  'What do you like to do in your free time?',
  'Tell me about your family.',
  'Who is a person you admire, and why?',
  'What is your favourite food, and how is it made?',
  'Describe a trip you enjoyed.',
  'Tell me about a happy memory.',
  'Describe a problem you solved at work or school.',
  'What are your goals for the next five years?',
  'Is working from home better than working in an office? Why?',
  'How has technology changed your life?',
  'What are the good and bad sides of social media?',
  'Why are you learning English?',
  'Describe a film or book you liked.',
  'Would you prefer to live in a city or a village? Why?',
  'How do you stay healthy?',
  'What did you do last weekend?',
  'Describe a difficult decision you made.',
  'Tell me about a skill you would like to learn.',
  'Describe a time when you made a mistake. What did you learn?',
  'What makes a good manager?',
  'Do you prefer working alone or in a team? Why?',
  'How do you deal with stress?',
  'Should students have homework? Why or why not?',
  'Is university necessary for success?',
  'What would you change about your education?',
  'How will artificial intelligence change jobs?',
  'Should children use smartphones?',
  'Is online shopping better than visiting shops?',
  'What can people do to protect the environment?',
  'Should public transport be free?',
  'How can cities reduce traffic?',
  'Does money make people happy?',
  'Is it better to save money or spend it on experiences?',
  'How does tourism affect a local community?',
  'Should companies offer a four-day work week?',
  'What are the effects of advertising on people?',
  'Do celebrities have a duty to be good role models?',
  'Is it important to keep old traditions? Why?',
  'How has communication between families changed?',
  'If you could live in another country, which would you choose?',
  'If you started a business, what would it be?',
  'What would you do with one extra hour every day?',
  'Should governments control the internet?',
  'Is failure important for success?',
  'What will life be like in 30 years?',
  'What is one rule in your society that you would change, and why?',
  'Tell me about your home.',
  'Tell me about your city.',
  'Do you think people spend too much time on their mobile phones?',
  'How are people your age different from the older generation? Why?'
];

export const SPEAKING_PHRASES = [
  ['Give your opinion', 'In my view, … / I would argue that …'],
  ['Give a reason', 'The main reason is that … / This is largely because …'],
  ['Give an example', 'A good example of this is … / To illustrate, …'],
  ['Show the other side', 'Having said that, … / Admittedly, …'],
  ['Get time to think', 'That is an interesting question. Let me think for a moment.'],
  ['Finish', 'So, on balance, … / All things considered, …']
];

export const WRITING_TOPICS = [
  'Some people think working from home is better than working in an office. Discuss both views and give your opinion.',
  'Social media does more harm than good. To what extent do you agree?',
  'Should companies introduce a four-day work week? Give reasons and examples.',
  'Is a university degree still necessary for a good career?',
  'What are the advantages and disadvantages of living in a large city?',
  'Artificial intelligence will remove more jobs than it creates. Do you agree?',
  'Who should be responsible for protecting the environment: governments, companies or individuals?',
  'Write an email to your manager asking for a change to your working hours. Explain why and suggest a solution.',
  'Write an email to a company about a service that did not work. Say what you expect them to do.',
  'Describe a change in your workplace or town and explain its effects.',
  'Children should not have smartphones before the age of 14. Discuss.',
  'Is it better to have one career for life or to change several times?'
];

export const DICTATION = [
  'The meeting has been moved to Thursday afternoon.',
  'Could you send me the latest version of the report?',
  'I would have called you if I had known you were free.',
  'Although the price has risen, demand remains surprisingly strong.',
  'She has been working on this project since last March.',
  'We ought to have checked the figures before sending them.',
  'The number of people who work from home has increased sharply.',
  'There is little evidence to support that particular claim.',
  'Not only did he apologise, but he also offered a refund.',
  'The results were far better than any of us had expected.',
  'It is worth mentioning that the survey was carried out online.',
  'Had we left earlier, we would not have missed the train.',
  'Most of the information they gave us turned out to be wrong.',
  'The company is likely to announce its decision next week.',
  'I am not used to getting up this early in the morning.',
  'Unless something changes, the deadline will not be met.',
  'What surprised me most was how quickly everyone adapted.',
  'The government has come under pressure to reduce fuel taxes.',
  'You had better book your tickets before they sell out.',
  'Despite the heavy rain, thousands of people attended the event.',
  'The new system is supposed to save us several hours a week.',
  'He suggested that we should postpone the launch until spring.',
  'As far as I know, nobody has raised any objections.',
  'The research highlights the importance of getting enough sleep.',
  'I would rather you did not mention this to anyone yet.',
  'Prices are expected to level off towards the end of the year.',
  'Whichever option we choose, there will be some drawbacks.',
  'She managed to persuade the board to approve the budget.',
  'The instructions were so unclear that I gave up halfway.',
  'By this time next year, I will have finished the course.'
];

/* [topic, question, options, index of the right answer, why] */
export const GRAMMAR = [
  ['Articles', 'She works as ___ engineer.', ['a', 'an', 'the', '(no word)'], 1, 'Use "an" before a vowel sound, and use a/an with jobs.'],
  ['Articles', 'I usually have ___ breakfast at eight.', ['a', 'an', 'the', '(no word)'], 3, 'Meals in general take no article.'],
  ['Articles', '___ internet has changed how we work.', ['A', 'An', 'The', '(no word)'], 2, 'There is only one internet, so use "the".'],
  ['Articles', 'He gave me ___ useful advice.', ['a', 'an', 'some', 'many'], 2, '"Advice" is uncountable: some advice, a piece of advice.'],
  ['Articles', 'Can you turn down ___ radio in this room?', ['a', 'an', 'the', '(no word)'], 2, 'Both people know which radio it is.'],
  ['Articles', '___ honesty is important in any team.', ['A', 'An', 'The', '(no word)'], 3, 'Abstract ideas in general take no article.'],
  ['Tenses', 'I ___ here since 2021.', ['work', 'am working', 'have worked', 'worked'], 2, '"Since" links the past to now: present perfect.'],
  ['Tenses', 'We ___ the client yesterday.', ['have met', 'met', 'meet', 'had been meeting'], 1, 'A finished time (yesterday) needs the past simple.'],
  ['Tenses', 'When I arrived, they ___.', ['have already left', 'had already left', 'already leave', 'did already leave'], 1, 'An action before another past action: past perfect.'],
  ['Tenses', 'This time tomorrow I ___ to Delhi.', ['will fly', 'will be flying', 'fly', 'have flown'], 1, 'An action in progress at a future moment.'],
  ['Tenses', 'Look at those clouds. It ___ rain.', ['will', 'is going to', 'shall', 'would'], 1, 'Use "going to" when you can see evidence now.'],
  ['Tenses', 'I ___ for two hours when the power went off.', ['had been working', 'have worked', 'am working', 'work'], 0, 'Duration up to a past moment: past perfect continuous.'],
  ['Prepositions', 'I am interested ___ design.', ['on', 'in', 'at', 'for'], 1, 'Say "interested in".'],
  ['Prepositions', 'The report is due ___ Friday.', ['in', 'at', 'on', 'to'], 2, 'Use "on" with days.'],
  ['Prepositions', 'It depends ___ the budget.', ['of', 'from', 'on', 'at'], 2, 'Say "depend on".'],
  ['Prepositions', 'She is very good ___ explaining things.', ['in', 'at', 'on', 'with'], 1, 'Say "good at".'],
  ['Prepositions', 'We discussed ___ the plan.', ['about', 'on', '(no word)', 'of'], 2, '"Discuss" takes a direct object.'],
  ['Prepositions', 'I look forward ___ from you.', ['to hear', 'to hearing', 'for hearing', 'hearing'], 1, '"Look forward to" is followed by -ing.'],
  ['Conditionals', 'If it rains, we ___ indoors.', ['would stay', 'will stay', 'stayed', 'had stayed'], 1, 'A real future possibility: if + present, will + verb.'],
  ['Conditionals', 'If I ___ more time, I would learn French.', ['have', 'had', 'will have', 'would have'], 1, 'An unreal present: if + past, would + verb.'],
  ['Conditionals', 'If you had told me, I ___ helped.', ['would have', 'would', 'will have', 'had'], 0, 'An unreal past: would have + past participle.'],
  ['Conditionals', 'I wish I ___ how to drive.', ['know', 'knew', 'will know', 'am knowing'], 1, '"Wish" about the present takes the past form.'],
  ['Conditionals', 'You will not pass ___ you study.', ['if', 'unless', 'in case', 'so that'], 1, '"Unless" means "if ... not".'],
  ['Linking words', '___ the rain, the match continued.', ['Although', 'Despite', 'However', 'Even'], 1, '"Despite" is followed by a noun.'],
  ['Linking words', 'Sales fell. ___, profits rose.', ['However', 'Because', 'Whereas', 'Despite'], 0, '"However" contrasts two sentences.'],
  ['Linking words', 'He was tired, ___ he went to bed.', ['so', 'because', 'although', 'despite'], 0, '"So" introduces a result.'],
  ['Linking words', 'The plan is cheap. ___, it is easy to start.', ['Moreover', 'Nevertheless', 'Otherwise', 'Instead'], 0, '"Moreover" adds a point in the same direction.'],
  ['Word choice', 'I need to ___ a decision today.', ['do', 'make', 'give', 'put'], 1, 'Say "make a decision".'],
  ['Word choice', 'Can you ___ me how to use this?', ['say', 'tell', 'speak', 'talk'], 1, 'You tell someone how to do something.'],
  ['Word choice', 'The number of users ___ growing.', ['is', 'are', 'were', 'have'], 0, '"The number of" takes a singular verb.'],
  ['Word choice', 'There are ___ people here than yesterday.', ['less', 'fewer', 'little', 'lesser'], 1, 'Use "fewer" with countable nouns.'],
  ['Word choice', 'I am used to ___ early.', ['wake up', 'waking up', 'woke up', 'be waking'], 1, '"Be used to" is followed by -ing.'],
  ['Word choice', 'She suggested ___ the meeting.', ['to move', 'moving', 'move to', 'us to move'], 1, '"Suggest" is followed by -ing.'],
  ['Word choice', 'He has worked here ___ three years.', ['since', 'for', 'from', 'during'], 1, 'Use "for" with a length of time.'],
  ['Word order', 'Choose the correct question.', ['Where you are going?', 'Where are you going?', 'Where you going are?', 'You are going where is?'], 1, 'In questions, "be" comes before the subject.'],
  ['Word order', 'Choose the correct sentence.', ['I like very much this city.', 'I very much like this city.', 'I like this very much city.', 'Very much I this city like.'], 1, 'Do not put words between a verb and its object.'],
  ["Indian English","Choose the correct sentence.",["I am agree with you.","I agree with you.","I am agreeing with you.","I agreed with you now."],1,"\"Agree\" is a verb, so do not add \"am\"."],
  ["Indian English","Let us ___ the budget.",["discuss about","discuss on","discuss","discuss over"],2,"\"Discuss\" needs no preposition."],
  ["Indian English","I ___ from Ahmedabad.",["am belonging","belong","am belong","belonging"],1,"Say \"I belong to\" or \"I am from\"."],
  ["Indian English","She ___ here since morning.",["is","has been","was being","is being"],1,"Use the present perfect with \"since\"."],
  ["Indian English","Could you please ___?",["revert back","reply","revert me back","reply back again"],1,"\"Reply\" already means answer. \"Revert back\" is not standard."],
  ["Indian English","My ___ is in Surat.",["cousin brother","cousin","brother cousin","cousin of brother"],1,"International English uses \"cousin\"."],
  ["Indian English","He did not ___ the form.",["filled","fill in","filling","fills"],1,"After \"did not\", use the base form."],
  ["Indian English","Can we move the meeting earlier? Say: \"Can we ___ the meeting?\"",["prepone","bring forward","pre-shift","advance on"],1,"\"Prepone\" is common in India; \"bring forward\" is understood everywhere."],
  ["Passive","The report ___ yesterday.",["was sent","sent","has send","is sending"],0,"Passive past: was + past participle."],
  ["Passive","The site ___ right now.",["is testing","is being tested","has tested","was test"],1,"Passive continuous: is being + past participle."],
  ["Passive","The bug ___ before the release.",["must fix","must be fixed","must fixed","must be fix"],1,"Modal passive: must be + past participle."],
  ["Passive","A new metro line ___ next year.",["will be opened","will open by","will opened","is open by"],0,"Future passive: will be + past participle."],
  ["Reported speech","He said, \"I am busy.\" He said he ___ busy.",["is being","was","has","will"],1,"The tense moves back in reported speech."],
  ["Reported speech","She asked me where ___.",["did I live","I lived","do I live","lived I"],1,"Reported questions use statement word order."],
  ["Reported speech","The manager told us ___ late.",["not to be","to not being","do not be","not being"],0,"\"Tell someone not to\" + verb."],
  ["Modals","You ___ wear a helmet; it is the law.",["might","must","could","would"],1,"\"Must\" shows obligation."],
  ["Modals","You ___ bring food. Lunch is provided.",["must not","do not need to","cannot","should not to"],1,"No necessity: \"do not need to\"."],
  ["Modals","He is not answering. He ___ in a meeting.",["might be","must to be","can to be","would to be"],0,"\"Might be\" shows possibility."]
];

export const READING = [
  {
    title: 'The quiet cost of interruptions',
    text: [
      'Most office workers accept interruptions as part of the job. A colleague asks a quick question, a message appears on the screen, and the task in hand is put aside for what seems like only a moment. The difficulty is that attention does not return as quickly as it leaves. After an interruption, people often need several minutes to remember exactly where they were and what they intended to do next.',
      'Some teams have responded by agreeing on quiet hours, during which nobody is expected to reply to messages. Supporters say that difficult work gets finished sooner. Critics point out that urgent problems do not wait for a convenient time, and that new employees may feel unable to ask for help. The most successful arrangements tend to be flexible: quiet periods are short, and everyone knows how to reach someone in a genuine emergency.'
    ],
    questions: [
      ['What is the main problem with interruptions?', ['They make colleagues angry.', 'It takes time to regain concentration.', 'They always last a long time.'], 1],
      ['What are quiet hours?', ['Periods when replies are not expected.', 'Times when the office is closed.', 'Breaks for new employees.'], 0],
      ['What concern do critics raise?', ['Quiet hours cost money.', 'New staff may hesitate to ask for help.', 'Difficult work takes longer.'], 1],
      ['"Genuine" is closest in meaning to:', ['small', 'planned', 'real'], 2]
    ]
  },
  {
    title: 'Why some towns are planting more trees',
    text: [
      'On a hot afternoon, a street lined with trees can feel noticeably cooler than a bare one nearby. Leaves block sunlight before it reaches the pavement, and the water they release cools the surrounding air. For this reason, a number of local authorities now treat trees as a form of infrastructure rather than decoration.',
      'Planting, however, is the easy part. Young trees need regular watering for their first few years, and a large share can die if nobody is responsible for them. Roots may also damage pipes when the wrong species is chosen. Planners therefore argue that a smaller number of well-maintained trees is worth more than an ambitious target that exists mainly on paper.'
    ],
    questions: [
      ['How do trees cool a street?', ['By blocking the wind.', 'By shading surfaces and releasing water.', 'By storing heat underground.'], 1],
      ['What does "treat trees as infrastructure" suggest?', ['Trees are seen as useful public systems.', 'Trees are only for beauty.', 'Trees replace roads.'], 0],
      ['Why can young trees die?', ['They block pipes.', 'Nobody looks after them.', 'The air is too cool.'], 1],
      ['What do planners prefer?', ['The highest possible target.', 'Fewer trees that are cared for.', 'Only one species.'], 1]
    ]
  },
  {
    title: 'Learning from mistakes, or repeating them?',
    text: [
      'It is often said that we learn from our mistakes, yet the claim deserves some caution. Making an error teaches little by itself. A student who writes "I am agree" a hundred times, without anyone pointing it out, is not improving; if anything, the habit is becoming harder to break.',
      'What helps is the step that follows. When learners notice an error, understand the reason for it and then try again, they have a chance to replace one habit with another. This is slower and less comfortable than simply carrying on. It does, however, explain why two people can study for the same number of hours and end up at very different levels.'
    ],
    questions: [
      ['What is the writer\'s main point?', ['Mistakes should be avoided.', 'Mistakes help only when we act on them.', 'Studying longer is always best.'], 1],
      ['The example "I am agree" shows that:', ['repeated errors can become fixed habits.', 'students never notice grammar.', 'writing is harder than speaking.'], 0],
      ['"If anything" here means:', ['in case of anything', 'the opposite may even be true', 'if it is possible'], 1],
      ['Why do equal study hours give different results?', ['Some people are lucky.', 'Errors are handled differently.', 'Tests are unfair.'], 1]
    ]
  },
  {"title":"The stepwells of Gujarat","text":["Long before water came through pipes, many settlements in western India depended on stepwells. These were deep structures with long flights of steps that led down to the water, however low it had fallen during the dry months. Their design was practical, but many were also richly carved, and the shaded levels offered travellers a cool place to rest.","As piped water arrived, a large number of stepwells were neglected. Some filled with rubbish, and others collapsed. In recent years, a few towns have begun to clean and repair them. Restoration can help to recharge groundwater and attract visitors, but it is not a simple matter. A well that is repaired once and then ignored soon returns to its earlier state, so someone has to be responsible for it."],"questions":[["Why were stepwells built with steps?",["For decoration only.","To reach water as its level changed.","To stop travellers entering."],1],["What happened when piped water arrived?",["Many stepwells were neglected.","All stepwells were restored.","Stepwells became deeper."],0],["What does the writer say about restoration?",["It is easy.","It needs continuing care.","It is not useful."],1],["\"Neglected\" is closest in meaning to:",["not looked after","newly built","carefully measured"],0]]},
  {"title":"Small shops and digital payments","text":["A few years ago, buying vegetables from a street stall meant searching for small notes and coins. Today, many sellers display a printed code, and the customer pays with a phone in seconds. For the seller, this removes the problem of finding change and reduces the risk of carrying cash.","The change brings new difficulties as well. A weak network can leave both sides waiting to see whether a payment has arrived. Fraudsters sometimes show false confirmation screens, and older traders may rely on relatives to manage their accounts. Digital payment works best, therefore, when sellers can confirm each amount for themselves and know whom to contact when something goes wrong."],"questions":[["What is one advantage for sellers?",["They no longer need change.","They can raise prices.","They do not need a phone."],0],["What can a weak network cause?",["Lower prices.","Doubt about whether money arrived.","More cash sales for ever."],1],["What do some fraudsters do?",["Show false confirmations.","Repair phones.","Print vegetables."],0],["What is the writer's conclusion?",["Cash should be banned.","Sellers need to check payments and get help.","Older people cannot trade."],1]]},
  {"title":"Working in the heat","text":["In cities where summer temperatures regularly pass forty degrees, heat is more than a matter of comfort. People who work outdoors, such as builders, delivery riders and street sellers, are especially exposed. Heat can reduce concentration long before it causes obvious illness.","Several measures can lower the risk: moving heavy work to the early morning, providing drinking water and shade, and allowing regular breaks. None of these is complicated. The difficulty is that workers who are paid by the job may feel they cannot afford to stop. Advice alone is therefore of limited use unless payment and schedules also make rest possible."],"questions":[["Who is especially exposed to heat?",["Outdoor workers.","Only children.","Night staff."],0],["What may happen before illness is obvious?",["Concentration may fall.","Pay may rise.","Work may become easier."],0],["Why might some workers not rest?",["They dislike shade.","They are paid by the job.","Breaks are illegal."],1],["What is the writer's main point?",["Advice is enough.","Practical conditions must allow rest.","Heat is only about comfort."],1]]}
];

/* [phrase, meaning, example] */
export const WORDS = [
  ['on balance', 'after considering everything', 'On balance, I think remote work suits me.'],
  ['to some extent', 'partly', 'I agree with you to some extent.'],
  ['a key factor', 'an important reason', 'Cost was a key factor in our choice.'],
  ['widely regarded as', 'considered by many to be', 'She is widely regarded as an expert.'],
  ['take into account', 'include in your decision', 'We need to take travel time into account.'],
  ['bear in mind', 'remember', 'Bear in mind that prices may change.'],
  ['come up with', 'think of (an idea)', 'He came up with a simple solution.'],
  ['run into', 'meet (a problem)', 'We ran into difficulties last week.'],
  ['carry out', 'do (a task or study)', 'They carried out a survey.'],
  ['put off', 'delay', 'Stop putting off that phone call.'],
  ['keep up with', 'stay at the same speed as', 'It is hard to keep up with new tools.'],
  ['point out', 'mention or show', 'She pointed out a mistake in the figures.'],
  ['turn out', 'be found to be in the end', 'The rumour turned out to be false.'],
  ['rule out', 'say something is not possible', 'We cannot rule out another delay.'],
  ['narrow down', 'reduce the choices', 'Let us narrow down the list to three.'],
  ['drawback', 'a disadvantage', 'The main drawback is the price.'],
  ['trade-off', 'losing something to gain something', 'There is a trade-off between speed and quality.'],
  ['incentive', 'a reason that encourages action', 'A bonus is a strong incentive.'],
  ['consensus', 'general agreement', 'There is no consensus on this issue.'],
  ['setback', 'a problem that slows progress', 'The team suffered a major setback.'],
  ['insight', 'a clear understanding', 'The interview gave me an insight into the job.'],
  ['workload', 'the amount of work', 'My workload doubled in March.'],
  ['shortfall', 'an amount that is missing', 'There is a shortfall in the budget.'],
  ['turnover', 'the rate at which staff leave; or total sales', 'High staff turnover is expensive.'],
  ['feasible', 'possible to do', 'Is that deadline feasible?'],
  ['reluctant', 'not willing', 'He was reluctant to speak first.'],
  ['thorough', 'careful and complete', 'She did a thorough check.'],
  ['subtle', 'small and not obvious', 'There is a subtle difference in tone.'],
  ['compelling', 'very convincing', 'You make a compelling case.'],
  ['sustainable', 'able to continue for a long time', 'That pace is not sustainable.'],
  ['inevitable', 'certain to happen', 'Some change is inevitable.'],
  ['ambiguous', 'having more than one meaning', 'The wording is ambiguous.'],
  ['versatile', 'able to do many things', 'It is a versatile tool.'],
  ['mitigate', 'make less harmful', 'We took steps to mitigate the risk.'],
  ['undermine', 'weaken', 'Late replies undermine trust.'],
  ['foster', 'help something grow', 'Good leaders foster cooperation.'],
  ['streamline', 'make simpler and faster', 'We streamlined the approval process.'],
  ['advocate', 'publicly support', 'I advocate flexible hours.'],
  ['convey', 'communicate', 'The photo conveys a sense of calm.'],
  ['acknowledge', 'accept or admit', 'He acknowledged the error.'],
  ["agenda","list of topics for a meeting","Please send the agenda before the call."],
  ["deadline","the latest time to finish","We met the deadline."],
  ["milestone","an important stage","The first demo is a milestone."],
  ["deliverable","something you must hand over","The report is our main deliverable."],
  ["scope","what a project includes","That feature is outside the scope."],
  ["estimate","a careful guess","Can you give me an estimate?"],
  ["priority","what comes first","Security is our top priority."],
  ["stakeholder","someone affected by a project","We informed every stakeholder."],
  ["requirement","something that is needed","Let us confirm the requirements."],
  ["follow up","contact again","I will follow up on Friday."],
  ["hand over","give responsibility to another","I will hand over my tasks."],
  ["sort out","solve","We sorted out the login problem."],
  ["look into","investigate","I will look into the error."],
  ["set up","prepare or arrange","Let us set up a meeting."],
  ["back up","keep a copy; support","Back up the files first."],
  ["roll out","release gradually","We will roll out the update."],
  ["catch up","get the latest news","Can we catch up tomorrow?"],
  ["push back","delay, or disagree","They pushed back the launch."],
  ["fill in","give missing information","Could you fill me in?"],
  ["wrap up","finish","Let us wrap up the meeting."],
  ["clarify","make clear","Could you clarify that point?"],
  ["escalate","take to a senior person","We had to escalate the issue."],
  ["allocate","give for a purpose","Allocate two days for testing."],
  ["anticipate","expect in advance","We anticipate more traffic."],
  ["collaborate","work together","Our teams collaborate well."],
  ["implement","put into action","We implemented the change."],
  ["overlook","fail to notice","I overlooked one detail."],
  ["prioritise","decide what is first","Prioritise the payment bug."],
  ["reassure","make less worried","I reassured the client."],
  ["resolve","solve completely","The issue is resolved."],
  ["accurate","correct in detail","We need accurate figures."],
  ["adequate","good enough","Is the storage adequate?"],
  ["ambitious","needing great effort","It is an ambitious plan."],
  ["approximately","about","It takes approximately an hour."],
  ["consistent","always the same","Keep the design consistent."],
  ["crucial","extremely important","Testing is crucial."],
  ["efficient","working without waste","This method is more efficient."],
  ["flexible","able to change","Our hours are flexible."],
  ["gradual","happening slowly","There was a gradual rise."],
  ["initial","first","The initial results are good."],
  ["relevant","connected to the subject","Give a relevant example."],
  ["reliable","able to be trusted","We need a reliable server."],
  ["significant","large or important","There was a significant change."],
  ["slight","small","There is a slight delay."],
  ["thriving","doing very well","The city has a thriving market."],
  ["commute","travel to work","My commute takes an hour."],
  ["congestion","too much traffic","Congestion is worse at six."],
  ["pollution","dirty air or water","Pollution affects health."],
  ["heritage","things passed down from the past","The old city has a rich heritage."],
  ["urban","of a city","Urban life is busy."],
  ["rural","of the countryside","My family has rural roots."],
  ["livelihood","a way of earning a living","Farming is their livelihood."],
  ["affordable","not too expensive","We need affordable housing."],
  ["shortage","not enough of something","There is a water shortage."],
  ["benefit","a good effect","One benefit is lower cost."],
  ["consequence","a result","Think about the consequences."],
  ["trend","a general change","Online shopping is a growing trend."],
  ["proportion","a part of the whole","A large proportion walk to work."],
  ["fluctuate","keep rising and falling","Prices fluctuate every month."],
  ["decline","go down","Bus use declined."],
  ["surge","a sudden rise","There was a surge in orders."],
  ["peak","reach the highest point","Demand peaks in October."],
  ["remain","stay","The figure remained stable."],
  ["account for","make up a part","Cars account for 24 per cent."],
  ["in contrast","showing a difference","In contrast, walking fell."],
  ["whereas","but on the other hand","He drives, whereas I cycle."],
  ["furthermore","also","Furthermore, it saves money."],
  ["nevertheless","despite that","It rained; nevertheless, we went."],
  ["consequently","as a result","Consequently, sales rose."],
  ["for instance","for example","For instance, take Ahmedabad."],
  ["in my experience","from what I have seen","In my experience, early testing helps."]
];

export const ROADMAP = [
  { name: 'Month 1: fix your mistakes', goal: 63, weeks: [
    ['Find your level', 'Record a 2-minute talk and keep it for later', 'Write one essay and start your mistake list', 'Choose a speaking partner or tutor'],
    ['Tenses', 'Practise past simple and present perfect', 'Tell 5 stories about your work or life', 'Write summaries of 3 short talks'],
    ['Articles and prepositions', 'Correct a, an, the in your own writing', 'Shadow short clips for 15 minutes a day', 'Learn 30 new phrases and review them'],
    ['Pronunciation and first check', 'Practise the sounds you often get wrong', 'Answer questions for 1 minute without long pauses', 'Take the EF SET and enter your scores']
  ] },
  { name: 'Month 2: speak and write longer', goal: 67, weeks: [
    ['Structure', 'Use answer, reason, example, conclusion', 'Write 2 essays with one idea per paragraph', 'Listen to interviews at normal speed'],
    ['Linking ideas', 'Use however, therefore, although, as a result', 'Give 2-minute talks on 6 topics', 'Rewrite your 3 weakest essays'],
    ['Natural phrases', 'Learn common verb and noun pairs', 'Listen to British and American speakers', 'Summarise one long article aloud each day'],
    ['Second check', 'Review your whole mistake list', 'Have a 15-minute conversation in English only', 'Take the EF SET and enter your scores']
  ] },
  { name: 'Month 3: test practice', goal: 70, weeks: [
    ['Opinions', 'Give both sides, then your own view', 'Write essays with a strong counter-argument', 'Listen to debates and note each opinion'],
    ['Complex topics', 'Speak about technology, work and society', 'Practise formal and informal styles', 'Read opinion articles and explain them aloud'],
    ['Timed practice', 'Do every speaking task with a timer', 'Write under time limits without a dictionary', 'Listen once only, then answer questions'],
    ['Mock test', 'Do a full practice test in a quiet room', 'Work on your weakest skill', 'Compare a new recording with your first one'],
    ['Final test', 'Review notes and frequent mistakes', 'Test your headset, microphone and internet', 'Sleep well, take the EF SET and enter your scores']
  ] }
];

export const PROMPTS = {
  speaking: q => 'Be my English speaking examiner. My level is B1 in speaking and I want to reach C2. Ask me this question: "' + q + '" Let me finish speaking. Then tell me my 3 biggest mistakes, give me a better version of my answer, and ask me to try again.',
  writing: (topic, text) => 'Correct my English writing. My level is B2. List my mistakes, explain each one in simple English, and ask me to rewrite it. Show your own C1-C2 version only after my rewrite.\n\nTask: ' + topic + '\n\nMy answer:\n' + text,
  review: list => 'Here is my mistake list. Find my 5 most repeated mistakes, give me exercises for them, and make a plan for next week.\n\n' + list
};

/* Months 4 to 12, after the 13 weeks. The goal for the year is an average of 90 (Speaking 81, Listening 90, Writing 89, Reading 100).
   day = days after START for the test at the end of the phase. */
export const LATER_PHASES = [
  { name: 'Months 4 to 6: fluency', goal: 75, day: 181, tasks: ['Speak for 3 minutes on a new topic without notes', 'Write two long pieces a week and rewrite one', 'Listen to podcasts and interviews at normal speed', 'Read two long articles a week and summarise them'] },
  { name: 'Months 7 to 9: accuracy and range', goal: 83, day: 272, tasks: ['Fix your five most repeated mistakes', 'Learn idioms and precise words from your reading', 'Give one 5-minute presentation a week', 'Listen to fast talk and debates with different accents'] },
  { name: 'Months 10 to 12: C2 test practice', goal: 90, day: 363, tasks: ['Do every task with a timer', 'Take a full practice test each month', 'Discuss complex topics and defend your view', 'Read opinion, science and business writing'] }
];
