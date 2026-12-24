/* Practice questions collected on 23 December 2026, shown on /english/questions/.
   q = question, o = options, a = numbers of the right options (1 is the first), why = short reason.
   sure = 'likely' or 'guess' marks an answer that is not certain. */

export const QUESTION_GROUPS = [
  {
    title: '20 practice questions for beginners',
    note: 'Read the question, check what it means, choose an answer, then open the explanation.',
    items: [
      {"q":"She ___ to work every day.","means":"The sentence is about a daily habit.","o":["go","goes","going","gone"],"a":[2],"why":"Use the present simple for habits. With he, she or it, add -s or -es: goes."},
      {"q":"I ___ a movie last night.","means":"You are talking about something finished in the past.","o":["watch","watching","watched","watches"],"a":[3],"why":"\"Last night\" shows past time, so use the past form: watched."},
      {"q":"There are ___ apples in the basket.","means":"You are talking about a small number of apples.","o":["much","a little","any","some"],"a":[4],"why":"Apples can be counted. \"Some\" works in a positive sentence. \"Much\" and \"a little\" are for things you cannot count."},
      {"q":"He is ___ than his brother.","means":"Two people are being compared.","o":["taller","tall","tallest","more tall"],"a":[1],"why":"To compare two people with a short word, add -er and use \"than\"."},
      {"q":"We will meet ___ Monday.","means":"You are saying which day you will meet.","o":["in","on","at","by"],"a":[2],"why":"Use \"on\" with days, \"in\" with months and years, and \"at\" with clock times."},
      {"q":"If it rains, we ___ at home.","means":"This is a possible situation in the future and its result.","o":["stayed","would stayed","will stay","staying"],"a":[3],"why":"After \"if\" use the present (rains). In the result use \"will\" + verb."},
      {"q":"I have lived here ___ 2020.","means":"You started living here in 2020 and still live here.","o":["for","from","during","since"],"a":[4],"why":"Use \"since\" with a starting point and \"for\" with a length of time (for three years)."},
      {"q":"Could you ___ the light, please? It is dark.","means":"You are politely asking someone to make the light work.","o":["turn on","turn off","turn down","turn up"],"a":[1],"why":"\"Turn on\" means start a light or machine. It is dark, so you need light."},
      {"q":"The opposite of \"expensive\" is ___.","means":"You need a word with the opposite meaning.","o":["rich","cheap","heavy","poor"],"a":[2],"why":"\"Expensive\" means it costs a lot. \"Cheap\" means it costs little."},
      {"q":"The film was so ___ that I fell asleep.","means":"The film did not hold your interest.","o":["exciting","funny","boring","interested"],"a":[3],"why":"You fall asleep when something is boring, which means not interesting."},
      {"q":"Please ___ your shoes before you enter.","means":"You are asked not to wear shoes inside.","o":["take out","put on","give up","take off"],"a":[4],"why":"\"Take off\" means remove clothes or shoes."},
      {"q":"She was tired, ___ she went to bed early.","means":"The first part is the reason and the second part is the result.","o":["so","but","because","although"],"a":[1],"why":"\"So\" introduces a result. \"Because\" introduces a reason."},
      {"q":"I am interested ___ learning English.","means":"You are saying what you like to learn about.","o":["on","in","at","for"],"a":[2],"why":"The fixed pair is \"interested in\"."},
      {"q":"You ___ smoke here. It is not allowed.","means":"There is a rule against smoking.","o":["don't have to","might","mustn't","needn't"],"a":[3],"why":"\"Mustn't\" means it is forbidden. \"Don't have to\" only means it is not necessary."},
      {"q":"The new bridge ___ last year.","means":"The bridge was made by someone. The bridge did not do the action.","o":["built","has build","is building","was built"],"a":[4],"why":"Use the passive: was/were + past participle. \"Last year\" needs \"was\"."},
      {"q":"Read: \"The shop opens at 9 and closes at 6. It is closed on Sundays.\" Can you shop on Sunday at 10?","means":"Use only the information in the text.","o":["No","Yes","Only after 6","The text does not say"],"a":[1],"why":"The text says it is closed on Sundays, so the opening time does not matter."},
      {"q":"Read: \"Tom missed the bus, so he walked to school and arrived late.\" Why was Tom late?","means":"You need the cause.","o":["He woke up late","He did not take the bus and had to walk","School started early","He was ill"],"a":[2],"why":"He missed the bus, walked, and that took longer. The other reasons are not in the text."},
      {"q":"Read: \"Many people like working from home, but some feel lonely.\" What is a problem mentioned?","means":"You need the bad side.","o":["The cost","The traffic","Feeling lonely","The long hours"],"a":[3],"why":"\"But\" often introduces the other side. Here it is loneliness."},
      {"q":"Someone says \"Thank you for your help.\" What is the best reply?","means":"You need a polite answer to thanks.","o":["Yes, I am.","Never.","Good night to help.","You're welcome."],"a":[4],"why":"\"You're welcome\" is the usual polite reply to \"Thank you\"."},
      {"q":"Someone says \"How about going for coffee?\" What is the best reply?","means":"The person is inviting you.","o":["That sounds great!","I am coffee.","Yes, I went.","It is Monday."],"a":[1],"why":"\"How about ...?\" makes a suggestion. A good reply accepts or politely refuses it."}
    ]
  },
  {
    title: 'Vocabulary: fill the gap',
    items: [
      { q: 'She is a ______ student who always has the best grades of her class.', o: ['suitable', 'stunning', 'marvelous', 'miraculous'], a: [3], why: '"Marvelous" means excellent.' },
      { q: 'Corrina could not pretend she was really ______ about the prospect of another trip to the museum (her fourth this month), but she politely agreed to go with her roommate who is majoring in art history.', o: ['dismayed', 'doubtful', 'enthusiastic', 'confident'], a: [3], why: 'People pretend to have a positive feeling to be polite.' },
      { q: 'The main challenge on the tour was that some of the most interesting artifacts were not easily ______.', o: ['useable', 'comprehensible', 'documented', 'accessible'], a: [4], why: '"Accessible" means easy to reach or see.' },
      { q: 'People were terrified of her dog because his fluffy coat made him look enormous, but he was really just enthusiastic rather than ______.', o: ['assertive', 'aggressive', 'sullen', 'surly'], a: [2], why: '"Aggressive" explains why people were afraid.' },
      { q: 'Often regarded as sober and earnest because of her solemn demeanor, Cristina was actually quite a ______ companion, greeting every experience with good humor.', o: ['comforting', 'tranquil', 'dynamic', 'cheerful'], a: [4], why: '"Cheerful" matches "good humor".' },
      { q: 'His father stressed that he needed to pass the exam if he was to ______ the university he wanted.', o: ['come into', 'take part at', 'get into', 'start up in'], a: [3], why: '"Get into" a university means to be accepted.' },
      { q: 'Anxiety made the actor\'s voice ______ when he first emerged onto the stage, but he quickly displayed his characteristically resonant speech.', o: ['surge', 'reverberate', 'tremble', 'resound'], a: [3], why: '"But" shows a contrast with a strong voice.' },
      { q: 'Juan was a very competent manager, but he ______ with time-keeping.', o: ['interfered', 'struggled', 'collided', 'clashed'], a: [2], why: '"Struggle with" means to find something difficult.' },
      { q: 'Most people find that it is better to have a ______ for a long journey, even if you have to change it.', o: ['schedule', 'plan', 'scheme', 'proposal'], a: [2], why: '"Have a plan" is the natural word pair.' },
      { q: 'His graduation from medical school fulfilled his parents\' great ______ for him.', o: ['purpose', 'drive', 'motivation', 'ambition'], a: [4], why: 'You can fulfill an ambition for someone.' },
      { q: 'You cannot always trust an individual\'s ______ of his or her own appearance. Barbara, for example, whom everyone agrees is the most beautiful girl in our class, has always thought herself homely.', o: ['sensitivity', 'ignorance', 'control', 'perception'], a: [4], why: '"Perception" is the way you see something.' },
      { q: 'The director let people know he approved of what they were doing by telling them to "______."', o: ['Carry on', 'Break off', 'Hurry up', 'Get going'], a: [1], why: '"Carry on" means continue.' }
    ]
  },
  {
    title: 'Reading: saving money',
    note: 'Pauline and Michael had a baby and one of them stopped working. They paid their debts, saved for a year, sold their car, shop second-hand and go to free events. They did not move in with Michael\'s parents, because Pauline\'s friends tried this and it went badly. (This is a summary of the article.)',
    items: [
      { q: 'What is the article mainly about?', o: ['Ways of saving money when having a child', 'Ways of saving money when only one parent is working', 'Ways of saving money when moving back in with the parents', 'Ways of saving money when selling an expensive item'], a: [2], why: 'All the ideas come from living on one salary.' },
      { q: 'What did Pauline and Michael do to save money?', o: ['They stopped eating at restaurants.', 'They sold Michael\'s expensive bicycle.', 'They moved back in with Michael\'s parents.', 'They stopped going to museums and galleries.'], a: [1], why: 'They gave up dinners out.' },
      { q: 'What are the benefits of Michael running to work?', o: ['He can run past his gym on the way home.', 'His wife can use the car.', 'It keeps him fit, and he can do more exercises in the gym.', 'He does not spend any money on petrol for the car.'], a: [4], why: 'It costs him less.' },
      { q: 'Which statement describes Pauline and Michael best?', o: ['They are careful shoppers except when they buy things for the baby.', 'They are organized and have good ideas for solutions to problems.', 'They are quite responsible but still like spending a lot of money.', 'They are stingy, tight-fisted and do not like to spend money at all.'], a: [2], why: 'They prepared well.' },
      { q: 'When did the couple start saving money?', o: ['1 month ago', '9 months ago', '12 months ago', '13 months ago'], a: [3], why: '"A year ago" is 12 months.' },
      { q: 'What is one way the couple prepared for their new financial status?', o: ['They paid off all debts.', 'They moved to a less expensive apartment.', 'They decided to rent instead of buy a home.', 'They did research on how to live on one income.'], a: [1], why: 'They paid all the money they owed.' },
      { q: 'Why did Pauline and Michael decide NOT to live with Michael\'s parents?', o: ['They could not find someone to rent their apartment.', 'Michael was reluctant to move back home.', 'Pauline had heard some negative reports from a friend.', 'Michael\'s parents did not have enough space.'], a: [3], why: 'Her friends\' experience did not work out well.' },
      { q: 'Which statement about adult parents and adult children would the article support?', o: ['They sometimes find it hard to live together in the same home.', 'Older adults have difficulty coping with the demands of a baby.', 'Parents of a newborn baby often appreciate help from their parents.', 'It is very common for them to live together for financial reasons.'], a: [1], why: 'It was hard for four adults to share a space.' }
    ]
  },
  {
    title: 'Reading: two passages about drug ads',
    note: 'Passage A supports ads for prescription drugs: they give useful information and companies are unfairly criticised. Passage B is against them: untrained patients may push doctors into prescriptions they do not need. (This is a summary of the passages.)',
    options: ['Passage A', 'Passage B', 'Both passages', 'Neither passage'],
    items: [
      { q: 'The author believes ads for prescription drugs may be harmful.', a: [2], why: 'B says the ads lead to an unhealthy society.' },
      { q: 'The passage mentions examples of places where advertisements for prescription drugs appear.', a: [3], why: 'A names television and magazines; B names billboards, newspapers and television.' },
      { q: 'The author talks about the relative effectiveness of prescription drugs.', a: [4], why: 'Neither compares how well drugs work.' },
      { q: 'The author thinks that information in prescription drug ads is useful.', a: [1], why: 'A says the ads give extensive information.' },
      { q: 'The author believes that medical professionals should decide which drugs people need.', a: [2], why: 'B asks if untrained amateurs should be the ones suggesting drugs.' },
      { q: 'The author believes that critics have not been fair to drug companies.', a: [1], why: 'A says the companies are "unjustly accused".' }
    ]
  },
  {
    title: 'Reading: chief learning officers',
    note: 'Companies say learning and development (L&D) is critical, but only 17% have a chief learning officer (CLO). High-impact learning organisations (HILOs) study the full abilities each key job needs instead of giving only skills training. (This is a summary of the article.)',
    items: [
      { q: 'Which sentence accurately restates one finding from the St. Gallen research study?', o: ['Companies that employ CLOs outperform their competitors.', 'Most senior executives believe that L&D is critical to business success.', 'A CLO must oversee an organization\'s training as a strategic imperative.', 'External providers of professional development must be managed by a CLO.'], a: [2], why: 'Senior managers rank L&D among the most critical factors.' },
      { q: 'Which statement about CLOs is NOT supported by the article?', o: ['Hiring a CLO signals commitment to learning for all employees.', 'Many companies hire CLOs, according to the research.', 'CLOs often manage a company\'s training and professional development.', 'An effective CLO has the authority to create innovative learning programs.'], a: [2], why: 'Only 17% have one.' },
      { q: 'Why does the article mention simulation and gaming in paragraph 3?', o: ['To demonstrate how training by gaming can improve employee performance', 'To point out the importance of strategic thinking in effective sales staff', 'To indicate how complete competencies for a position can be developed', 'To illustrate the kinds of external providers a CLO might manage'], a: [3], why: 'It is an example of building complete competencies.' },
      { q: 'A distinctive approach taken by HILOs to L&D is to', o: ['go beyond skills training in developing staff.', 'task the CLO with management of professional development.', 'focus attention primarily on sales staff.', 'employ outside consultants to manage training.'], a: [1], why: 'They do much more than skills training.' }
    ]
  },
  {
    title: 'Listening: best response to each speaker',
    note: 'The recording was very quiet and could only be partly transcribed, so check the marked answers against the audio.',
    items: [
      { q: 'Speaker 1', o: ['How much did you earn?', 'That\'s great news!', 'Have you spoken to your boss?', 'What else would you like?'], a: [3], why: 'The speaker seems to talk about no pay increase.', sure: 'likely' },
      { q: 'Speaker 2', o: ['Which one do you mean?', 'How many people are registered?', 'I gave a presentation.', 'Yes, it was really good.'], a: [], why: 'The audio was not clear, so there is no answer.' },
      { q: 'Speaker 3', o: ['Where is it going?', 'Have you read it?', 'No, sorry, the printer\'s broken.', 'Yes, I do.'], a: [3], why: 'The speaker seems to ask for something to be printed.', sure: 'likely' },
      { q: 'Speaker 4', o: ['I will find out for you.', 'I\'ve been following their success.', 'Sorry, I couldn\'t tell you.', 'I bet that means many redundancies.'], a: [], why: 'The audio was not clear, so there is no answer.' },
      { q: 'Speaker 5', o: ['That\'s twice this week.', 'You could have come earlier.', 'I\'ll get the bus.', 'Traffic was very slow today.'], a: [1], why: 'The speaker seems to say the train was late.', sure: 'likely' },
      { q: 'Speaker 6', o: ['Who paid it?', 'Who\'s it from?', 'It\'s £3,960.', 'I\'d have to check.'], a: [4], why: 'The speaker seems to ask if something was paid.', sure: 'likely' },
      { q: 'Speaker 7', o: ['I\'ll make the changes tomorrow.', 'I\'ll see who can help.', 'I don\'t know where it is.', 'I\'d be glad to look at it.'], a: [4], why: 'Only a few words were clear.', sure: 'guess' },
      { q: 'Speaker 8', o: ['I will find it in my email archive.', 'I am in that department.', 'I have seen the focus group data.', 'I\'ll get it to you by the end of the day.'], a: [4], why: 'The speaker seems to ask for a report.', sure: 'likely' },
      { q: 'Speaker 9', o: ['Don\'t you like him?', 'He doesn\'t seem to spend much money, does he?', 'Well, why is he always so stingy then?', 'Did he get the new position?'], a: [3], why: '"Rolling in money" means very rich.', sure: 'likely' },
      { q: 'Speaker 10', o: ['Did it imply that they wanted to implement market survey research?', 'What were the advanced credentials they value most?', 'Could they be recruiting from their major competitors?', 'Did it give any detail about the application of the skills in the job?'], a: [4], why: 'It seems to be about skills a job needs.', sure: 'likely' }
    ]
  },
  {
    title: 'Listening: a career change',
    note: 'A woman talks about leaving her old job, taking a course at Makers Academy and finding work. The recording could only be partly transcribed.',
    items: [
      { q: 'Which TWO statements best describe her view of her former job after 10 years?', o: ['She felt she could not be creative in that job.', 'She was really bored and never had much to do.', 'She was fed up only booking discounts on flights and hotels.', 'She was frustrated by stiff competition from the Internet.', 'She was annoyed that she worked hard for poor pay and benefits.'], a: [1, 4], why: 'Option 3 may also be right if you heard it.', sure: 'guess' },
      { q: 'Which TWO reasons for not running a mobile coffee cart does she mention?', o: ['The commuters', 'The neighbors', 'The pay', 'The temperature', 'The competition'], a: [4, 5], why: 'Competition and standing outside were heard.', sure: 'likely' },
      { q: 'Which TWO are true about her 10-week course at Makers Academy?', o: ['It was good value for money.', 'It was not really what she expected.', 'It used some of the skills she had developed before.', 'It was very intensive.', 'It was not very difficult.'], a: [1, 4], why: 'Option 4 is likely; option 1 is a guess.', sure: 'guess' },
      { q: 'Which TWO things does she mention about getting a new job after the course?', o: ['It took her six months to find a new job.', 'She started an internship first.', 'She heard of a junior coder position at a job fair.', 'At first she did not get any job interviews.', 'She continued studying while looking for a job.'], a: [2, 5], why: 'Based on a partly clear recording.', sure: 'likely' },
      { q: 'Which TWO statements are probably true about the speaker?', o: ['She is mainly interested in a high-paying job.', 'She is a determined person.', 'She is easily bored.', 'She relies on her family.', 'She has confidence in her own abilities.'], a: [2, 5], why: 'She changed career although friends doubted it.', sure: 'likely' },
      { q: 'What is the ONE main topic the speaker talks about?', o: ['How difficult her old job was', 'How complicated it was to find a new job', 'How she managed to finance her career change', 'How she went about changing her career', 'How tricky her career change was'], a: [4], why: 'The whole talk follows the steps of her change.', sure: 'likely' }
    ]
  }
];
