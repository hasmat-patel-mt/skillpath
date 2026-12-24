/* More grammar questions, added to GRAMMAR in data.js.
   topic|question|option;option;option;option|number of the right option (1 is first)|reason */

const LIST = `Articles|I saw ___ elephant at the zoo.|a;an;the;(no word)|2|Use "an" before a vowel sound.
Articles|She is ___ honest person.|a;an;the;(no word)|2|The h is silent, so use "an".
Articles|He studies at ___ university in Pune.|a;an;the;(no word)|1|"University" starts with a "you" sound.
Articles|___ Sabarmati flows through Ahmedabad.|A;An;The;(no word)|3|Use "the" with rivers.
Articles|We visited ___ Gujarat last year.|a;an;the;(no word)|4|Most states take no article.
Articles|___ sun rises in the east.|A;An;The;(no word)|3|There is only one sun.
Articles|I play ___ cricket on Sundays.|a;an;the;(no word)|4|Sports take no article.
Articles|She plays ___ tabla very well.|a;an;the;(no word)|3|Use "the" with musical instruments.
Articles|He is ___ best player in the team.|a;an;the;(no word)|3|Superlatives take "the".
Articles|I need ___ information about the course.|a;an;some;many|3|"Information" is uncountable.
Articles|We go to work by ___ bus.|a;an;the;(no word)|4|"By" + transport takes no article.
Articles|What ___ lovely day!|a;an;the;(no word)|1|"What a" + singular noun.
Tenses|She ___ tea every morning.|drink;drinks;is drink;drinking|2|Habits use the present simple.
Tenses|Please be quiet. The baby ___.|sleeps;is sleeping;slept;has sleep|2|An action happening now.
Tenses|I ___ my keys. I cannot find them.|lose;have lost;was losing;am lose|2|A past action with a result now.
Tenses|He ___ in Mumbai in 2019.|has lived;lived;lives;is living|2|A finished year needs the past simple.
Tenses|While I ___ dinner, the phone rang.|cooked;was cooking;cook;have cooked|2|A longer action interrupted.
Tenses|By next June we ___ the project.|finish;will have finished;finished;are finishing|2|Complete before a future time.
Tenses|I ___ you tomorrow, I promise.|call;will call;called;am called|2|A promise uses "will".
Tenses|We ___ each other for ten years.|know;have known;are knowing;knew since|2|A state continuing to now.
Tenses|The train ___ at 6 every day.|is leaving;leaves;leave;will leaving|2|Timetables use the present simple.
Tenses|I ___ never ___ to Japan.|did / go;have / been;was / going;am / gone|2|Life experience: present perfect.
Tenses|She ___ since 9, so she needs a break.|works;has been working;is working;worked|2|Continuing activity up to now.
Tenses|After he ___ lunch, he went out.|has eaten;had eaten;eats;is eating|2|Earlier of two past actions.
Prepositions|The meeting is ___ 4 o'clock.|in;on;at;by to|3|"At" with clock times.
Prepositions|My birthday is ___ March.|in;on;at;to|1|"In" with months.
Prepositions|The book is ___ the table.|in;on;at;of|2|"On" for a surface.
Prepositions|He is married ___ a doctor.|with;to;by;from|2|"Married to".
Prepositions|I am afraid ___ dogs.|from;of;by;with|2|"Afraid of".
Prepositions|She apologised ___ being late.|of;for;about;to|2|"Apologise for".
Prepositions|This app is similar ___ that one.|with;to;as;of|2|"Similar to".
Prepositions|We arrived ___ the station early.|to;at;in to;on|2|"Arrive at" a place such as a station.
Prepositions|I prefer tea ___ coffee.|than;to;over than;from|2|"Prefer A to B".
Prepositions|He is responsible ___ testing.|of;for;to do;in|2|"Responsible for".
Prepositions|The shop is open ___ Monday ___ Saturday.|from / to;since / to;of / till;at / to|1|"From ... to" for a period.
Prepositions|I have been waiting ___ two hours.|since;for;from;during|2|"For" with a length of time.
Prepositions|Please reply ___ Friday at the latest.|until;by;till at;in|2|"By" means not later than.
Prepositions|She is capable ___ leading the team.|to;of;for;in|2|"Capable of".
Conditionals|If you heat ice, it ___.|would melt;melts;melted;had melted|2|General truths: present + present.
Conditionals|If I were you, I ___ accept the offer.|will;would;had;am|2|Advice: "If I were you, I would".
Conditionals|If she ___ earlier, she would have caught the bus.|left;had left;leaves;would leave|2|Unreal past: had + past participle.
Conditionals|Call me if you ___ any problem.|will have;have;had had;would have|2|No "will" after "if".
Conditionals|I would travel more if I ___ rich.|am;were;will be;be|2|Unreal present.
Conditionals|Unless we hurry, we ___ late.|are;will be;would been;were|2|A real future result.
Conditionals|Take an umbrella ___ it rains.|in case;unless;so;although|1|"In case" means as a precaution.
Conditionals|I will help you ___ you ask me.|if;unless;despite;whereas|1|A simple condition.
Linking words|I was late ___ the traffic.|because;because of;although;so|2|"Because of" + noun.
Linking words|___ he is rich, he lives simply.|Despite;Although;However;Because of|2|"Although" + clause.
Linking words|She is good at maths, ___ her brother prefers art.|whereas;despite;because;therefore|1|"Whereas" contrasts two facts.
Linking words|The road was closed; ___, we took another route.|however;therefore;although;whereas|2|"Therefore" shows a result.
Linking words|He speaks Hindi ___ Gujarati.|as well as;as well;also that;besides of|1|"As well as" joins two items.
Linking words|Save your work ___ you do not lose it.|so that;because of;despite;even|1|"So that" shows purpose.
Linking words|It was raining. ___, we went for a walk.|Therefore;Nevertheless;Because;Moreover|2|A surprising contrast.
Linking words|___ being tired, she finished the report.|Although;In spite of;Even;However|2|"In spite of" + -ing.
Word choice|I want to ___ a photo.|make;take;do;give|2|"Take a photo".
Word choice|Please ___ your homework.|make;do;take;give|2|"Do homework".
Word choice|She ___ a mistake in the form.|did;made;took;gave|2|"Make a mistake".
Word choice|Can I ___ your pen?|lend;borrow;give;loan you|2|You borrow from someone.
Word choice|He ___ me some money.|borrowed;lent;took to;rented|2|You lend to someone.
Word choice|The news ___ good.|are;is;were;have been|2|"News" is singular.
Word choice|I have ___ friends in Surat.|a few;a little;much;less|1|Countable: "a few".
Word choice|There is very ___ time.|few;little;a few;many|2|Uncountable: "little".
Word choice|Each of the students ___ a laptop.|have;has;are having;were|2|"Each" takes a singular verb.
Word choice|The price has ___.|rose;risen;raised itself;rise|2|"Rise, rose, risen".
Word choice|The company ___ salaries last year.|rose;raised;arose;risen|2|"Raise" takes an object.
Word choice|I ___ in the chair and rested.|laid;lay;lain;lie down of|2|Past of "lie" is "lay".
Gerunds and infinitives|I enjoy ___ old songs.|to hear;hearing;hear;heard|2|"Enjoy" + -ing.
Gerunds and infinitives|She decided ___ a new course.|joining;to join;join;joined|2|"Decide" + to.
Gerunds and infinitives|He avoids ___ at night.|to drive;driving;drive;drove|2|"Avoid" + -ing.
Gerunds and infinitives|We hope ___ you soon.|seeing;to see;see;saw|2|"Hope" + to.
Gerunds and infinitives|Stop ___; the exam has started.|to talk;talking;talk;talked|2|"Stop" + -ing means end the action.
Gerunds and infinitives|He stopped ___ water on the way.|drinking;to drink;drink;drank|2|"Stop to" gives a purpose.
Gerunds and infinitives|My boss made me ___ it again.|to do;do;doing;done|2|"Make someone do".
Gerunds and infinitives|She let us ___ early.|to leave;leave;leaving;left|2|"Let someone do".
Gerunds and infinitives|It is easy ___ this app.|using;to use;use;used|2|Adjective + to.
Gerunds and infinitives|I cannot help ___.|to laugh;laughing;laugh;laughed|2|"Cannot help" + -ing.
Passive|English ___ all over the world.|speaks;is spoken;is speaking;spoke|2|Present passive.
Passive|This temple ___ in the 11th century.|built;was built;has built;is building|2|Past passive.
Passive|The files ___ already ___.|have / sent;have / been sent;are / send;were / sending|2|Present perfect passive.
Passive|You will ___ by email.|inform;be informed;be inform;informed|2|Future passive.
Passive|I had my phone ___.|repair;repaired;to repair;repairing|2|"Have something done".
Relative clauses|The man ___ lives next door is a chef.|which;who;whose;whom is|2|"Who" for people.
Relative clauses|The book ___ I bought is great.|who;that;whose;where|2|"That" for things.
Relative clauses|She is the girl ___ father is a pilot.|who;whose;whom;which|2|"Whose" shows possession.
Relative clauses|This is the city ___ I grew up.|which;where;who;when|2|"Where" for places.
Relative clauses|My car, ___ is old, still runs well.|that;which;who;what|2|Extra information uses "which".
Relative clauses|I remember the day ___ we met.|where;when;who;whose|2|"When" for time.
Questions|You are coming, ___?|are you;aren't you;don't you;isn't it|2|A tag matches the verb.
Questions|She works here, ___?|isn't she;doesn't she;is it;don't she|2|Present simple tag uses "does".
Questions|Do you know where ___?|is the bank;the bank is;does the bank;the bank does is|2|Indirect questions use statement order.
Questions|How long ___ here?|you work;have you worked;are you work;you have worked|2|Duration up to now.
Questions|Who ___ the window?|did break;broke;did broke;has break|2|A subject question needs no "did".
Modals|___ you open the window, please?|Could;Must;Should to;May not|1|"Could" makes a polite request.
Modals|You ___ see a doctor about that cough.|should;may to;ought;would to|1|"Should" gives advice.
Modals|He ___ swim when he was five.|can;could;may;might to|2|Past ability.
Modals|I ___ have locked the door; it is open.|should;would to;must to;can|1|Regret: should have.
Modals|She ___ have left; her car is gone.|must;should to;can;would be|1|A strong guess about the past.
Modals|You ___ park here. There is a sign.|mustn't;don't have to;needn't;might not to|1|Forbidden.
Comparison|This bag is ___ than that one.|more heavy;heavier;heaviest;as heavy|2|Short adjective + -er.
Comparison|My results are ___ than last time.|more good;better;best;gooder|2|"Good, better, best".
Comparison|It is the ___ film I have seen.|more interesting;most interesting;interestingest;very interesting|2|Superlative.
Comparison|He is not as tall ___ his sister.|than;as;like;to|2|"As ... as".
Comparison|The more you practise, ___ you become.|better;the better;the best;more better|2|"The more ..., the better".
Word order|Choose the correct sentence.|He always is late.;He is always late.;Always he late is.;He is late always is.|2|Adverbs follow "be".
Word order|Choose the correct sentence.|I often visit my parents.;I visit often my parents.;Often visit I my parents.;I visit my often parents.|1|Frequency adverbs go before the main verb.
Word order|Choose the correct sentence.|She gave to me the file.;She gave me the file.;She gave the file me.;She me gave the file.|2|"Give someone something".
Word order|Choose the correct question.|What means this word?;What does this word mean?;What this word means?;What does mean this word?|2|Question + does + subject + verb.
Word order|Choose the correct sentence.|I have a red big bag.;I have a big red bag.;I have big a red bag.;I have a bag big red.|2|Size comes before colour.
Indian English|I ___ two years back.|joined;had join;am joined;join|1|Internationally, "two years ago" is clearer than "back".
Indian English|Please ___ your good name.|tell me;say me;speak;tell|1|Say "Please tell me your name".
Indian English|He is ___ office.|in the;at;in an;on|2|Say "at the office" or "at work".
Indian English|She asked me ___.|that where I live;where I lived;where do I live;where did I live|2|No "that" before a question word.
Indian English|I have ___ doubt about this task.|a question;one doubt of;some doubts to ask a;the doubting|1|Use "a question" when you want to ask something.
Indian English|We ___ the function yesterday.|attended;attended to in;did attend of;gave attendance in|1|"Attend" takes a direct object.
Tenses|I ___ him yesterday evening.|saw;have seen;see;had saw|1|A finished time needs the past simple.
Tenses|She ___ in this office since May.|works;has worked;worked;is work|2|"Since" needs the present perfect.
Tenses|What ___ you doing at 8 last night?|are;were;did;have|2|Past continuous at a past time.
Tenses|He ___ to the gym twice a week.|go;goes;going;gone|2|A regular habit.
Tenses|We ___ dinner when the lights went out.|have;were having;has had;are having|2|Past continuous interrupted.
Tenses|The film ___ before we arrived.|started;had started;has start;starts|2|Past perfect for the earlier event.
Articles|She wants to be ___ architect.|a;an;the;(no word)|2|Vowel sound.
Articles|___ Himalayas are in the north.|A;An;The;(no word)|3|Mountain ranges take "the".
Articles|He goes to ___ bed at ten.|a;an;the;(no word)|4|"Go to bed" takes no article.
Articles|Can you play ___ guitar?|a;an;the;(no word)|3|Instruments take "the".
Prepositions|We live ___ Ahmedabad.|at;in;on;to|2|"In" with cities.
Prepositions|The office is ___ the third floor.|in;on;at;over|2|"On" with floors.
Prepositions|She congratulated me ___ my result.|for;on;about;of|2|"Congratulate on".
Prepositions|He insisted ___ paying.|to;on;for;at|2|"Insist on".
Prepositions|I am tired ___ waiting.|from;of;by;with to|2|"Tired of".
Prepositions|They agreed ___ the new date.|to;of;at;into|1|"Agree to" a plan or date.
Conditionals|If he practises daily, he ___ improve.|would;will;had;did|2|Real future result.
Conditionals|If we had a garden, we ___ grow vegetables.|will;would;are;did|2|Unreal present.
Conditionals|I wish you ___ here now.|are;were;will be;have been|2|A wish about the present.
Linking words|I like both; ___, I will choose the cheaper one.|however;because;so that;despite|1|A contrast.
Linking words|Bring a pen ___ a notebook.|and also with;as well as;besides of;plus to|2|"As well as".
Linking words|We stayed in ___ it was too hot.|because;because of;despite;although|1|"Because" + clause.
Word choice|Could you ___ me a favour?|make;do;give to;take|2|"Do a favour".
Word choice|I ___ a shower every morning.|make;take;do;give|2|"Take a shower".
Word choice|She ___ the truth.|said;told;spoke to;talked|2|"Tell the truth".
Word choice|We need ___ more chairs.|much;a few;a little;any of|2|Countable noun.
Passive|The road ___ repaired every year.|is;has;does;was being to|1|Present passive.
Passive|Your application ___ received.|has been;has;is been;have been|1|Present perfect passive.
Gerunds and infinitives|I am looking forward to ___ you.|meet;meeting;met;have met|2|"Look forward to" + -ing.
Gerunds and infinitives|He agreed ___ us.|helping;to help;help;helped|2|"Agree" + to.
Modals|___ I come in?|May;Must;Would to;Should to|1|Asking permission.
Modals|You ___ have told me; I could have helped.|should;must to;can;would to|1|"Should have" shows regret or criticism.
Comparison|Today is ___ than yesterday.|hot;hotter;hottest;more hot|2|Comparative.
Comparison|This is ___ useful of the three.|more;the most;most than;the more|2|Superlative.`;

export const MORE_GRAMMAR = LIST.split('\n').map(line => {
  const [topic, question, options, right, why] = line.split('|');
  return [topic, question, options.split(';'), Number(right) - 1, why];
});
