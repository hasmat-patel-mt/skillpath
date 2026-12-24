/* Client interview practice, shown on /english/interview/.
   Each question is [level, question, suggested answer]. Levels: 1 basic, 2 intermediate, 3 advanced.
   Replace the [words in brackets]. Use only experience you really have. */

export const LEVELS = ['Basic', 'Intermediate', 'Advanced'];

export const INTERVIEW_TOPICS = [
  {
    title: 'Introduction and common questions',
    items: [
      [1, 'Can you introduce yourself?', 'I am [name], a [role] based in Ahmedabad with [number] years of experience. I mainly work with [technologies]. Recently I built [project], where I was responsible for [your part]. I like to understand the business goal first and then build.'],
      [1, 'What is your role in your current team?', 'I work as a [role] in a team of [number]. I build features, review code and share progress with the client every week. When a requirement is unclear, I ask early so that we avoid rework.'],
      [1, 'Why should we work with you?', 'I have built similar work before, I communicate clearly and I tell you about risks early. You will get regular updates and working demos, so you can check progress instead of waiting until the end.'],
      [1, 'What are your strengths?', 'I am careful with details and calm with deadlines. For example, on [project] I made a short test checklist, which helped us catch problems before the client saw them.'],
      [2, 'What is one weakness you are working on?', 'I used to spend too long making something perfect. Now I agree on what "done" means first, share an early version and improve it after feedback. It has made my work faster.'],
      [1, 'Are you comfortable working in our time zone?', 'Yes. I can overlap with your team for [number] hours each day from Ahmedabad. Outside those hours, I will leave a clear written update so that you have it when your day starts.']
    ]
  },
  {
    title: 'Technical skills and project experience',
    items: [
      [1, 'Which technologies do you know best?', 'My strongest skills are [technology 1] and [technology 2]. I have used them in real projects. I also know the basics of [technology 3] and am improving it. I prefer to be honest about my level.'],
      [2, 'Tell me about a recent project.', 'The project was [type of product] for [type of client]. The problem was [problem]. My part was [your work]. We released it in [time], and the result was [real result, for example fewer support calls].'],
      [2, 'What was the hardest technical problem you solved?', 'On [project], one page became very slow. I measured it first and found that large images and repeated requests were the cause. I compressed the images and cached the data, and the page loaded much faster.'],
      [2, 'How do you make sure your code is good quality?', 'I keep functions small, use clear names and write tests for important logic. Before merging, a teammate reviews the change. I also test on a real phone, because many users in India browse on mobile.'],
      [3, 'How would you choose the technology for our project?', 'I would first ask about users, traffic, budget, deadline and who will maintain it. Then I would suggest the simplest option that meets those needs and explain the trade-offs, instead of choosing what is newest.'],
      [3, 'How do you handle security and personal data?', 'I check all input on the server, keep passwords and keys out of the code, give people only the access they need and update libraries. For users in India, we should also consider the Digital Personal Data Protection Act with your legal team.'],
      [3, 'Our website may get ten times more traffic during a festival sale. What would you do?', 'I would test with the expected load before the sale, use caching and a content delivery network, and watch the database. I would also prepare monitoring, a rollback plan and a person on call.']
    ]
  },
  {
    title: 'Real project scenarios and problem-solving',
    items: [
      [2, 'The website goes down on the morning of Diwali sales. What do you do first?', 'First I confirm the problem and tell the client that we are working on it. Then I check recent changes and logs, and roll back if a release caused it. After it is fixed, I share the cause and how we will prevent it.'],
      [2, 'A textile trader in Ahmedabad wants to sell online but has no product photos or data. How do you start?', 'I would start small: choose the best-selling twenty products, take clear photos and record price, size and stock in a simple sheet. We can launch with WhatsApp orders and UPI, then add a full cart later.'],
      [2, 'A payment is taken from the customer, but the order does not appear. How do you solve it?', 'I would check the payment gateway record and our logs, then confirm the order or refund the money quickly. To prevent it, the server should verify payments through the gateway notification, not only the customer\'s browser.'],
      [2, 'Your app is slow for users in villages with weak internet. What would you change?', 'I would reduce page size, compress images, load only what is needed and save useful data on the phone. I would also test on a slow connection and offer Gujarati or Hindi where it helps users.'],
      [3, 'You join a project with old code and no documents. What is your plan?', 'I would run it first, note how the main flows work and ask the people who know it. I would add tests around risky parts before changing them, and document as I learn. I would not rewrite everything at once.'],
      [2, 'Two team members disagree about the solution. How do you decide?', 'I ask each person to explain the benefits and risks against the client\'s goal. If needed, we build a small test. Then we decide, write down the reason and move forward together.'],
      [3, 'The client wants a feature that may harm users or break the law. What do you say?', 'I would explain the risk calmly, with an example, and suggest a safer way to reach the same goal. If it is clearly illegal or harmful, I would not build it and would raise it with my manager.']
    ]
  },
  {
    title: 'Requirement gathering and communication',
    items: [
      [1, 'What questions do you ask at the start of a project?', 'Who are the users? What problem are we solving? What must be in the first version? When do you need it, what is the budget, and how will we know it has succeeded?'],
      [2, 'The client says, "Just make it like that other website." What do you do?', 'I ask which parts they like: the design, the speed or a feature. Then I ask about their own users. We can learn from that site, but the content and design should be original.'],
      [2, 'How do you confirm that you understood a requirement?', 'After the meeting I send a short summary: what we will build, what we will not build, open questions and next steps. I ask the client to confirm or correct it.'],
      [1, 'How often will you update us?', 'I suggest a short written update twice a week and a demo every one or two weeks. If something blocks the work or changes the date, I will tell you the same day.'],
      [1, 'What do you do if you do not understand the client\'s English or accent?', 'I politely ask them to repeat or say it another way: "Could you give me an example, please?" Then I repeat it in my own words to check. It is better to ask than to guess.'],
      [3, 'Two people on the client side give you opposite instructions. How do you handle it?', 'I do not choose secretly. I write both requests with their effect on time and cost, and ask them to agree, or ask who makes the final decision.']
    ]
  },
  {
    title: 'Feedback, revisions and surprises',
    items: [
      [1, 'How do you react to negative feedback?', 'I listen without arguing and ask for a specific example. I thank the client, explain what I will change and give a date. Feedback is about the work, not about me.'],
      [2, 'The client says, "I don\'t like the design," but gives no reason.', 'I ask which part feels wrong: colours, layout, text or mood. I may show two or three examples so they can point to what they want. Then I change one direction and confirm it.'],
      [2, 'The client keeps asking for more changes. What do you do?', 'I list each request and compare it with the agreed scope. Small fixes are included. For new work, I explain the extra time and cost and let the client decide before I start.'],
      [2, 'You made a mistake that affected the client. What will you say?', 'I would say: "We made a mistake in [area]. We have fixed it, or will by [time]. This is how we will prevent it." I give facts and do not blame others.'],
      [3, 'A key developer leaves in the middle of the project. How do you manage?', 'I tell the client early, share the handover plan and point to our documents and code reviews. I check which dates are at risk and suggest what to deliver first.'],
      [2, 'Heavy rain causes a power cut and you cannot join the meeting. What do you do?', 'I send a quick message from my phone, join by mobile data if possible or ask a teammate to lead. For important days, I keep a power backup and a second internet connection ready.']
    ]
  },
  {
    title: 'Explaining technology simply',
    items: [
      [1, 'Explain what an API is to a shop owner.', 'An API is like a waiter. Your website asks for something, the waiter takes the request to the kitchen, which is another system, and brings back the answer. For example, it asks a payment service whether money arrived.'],
      [1, 'Explain cloud hosting without technical words.', 'It is like renting a shop instead of building one. Your website runs on another company\'s computers, you pay for what you use and you can get more space during busy seasons.'],
      [2, 'Why do we need testing? It costs extra.', 'Testing is like checking a sari before delivery. Finding a fault early is cheap. If a customer finds it during payment, you may lose the sale and their trust.'],
      [2, 'Why is a responsive website important?', 'Most people will open your site on a phone. A responsive site fits every screen, so customers can read, choose and pay without zooming in.'],
      [3, 'Explain technical debt to a business owner.', 'It is like a quick repair in a building. It saves time today, but if we never fix it properly, later changes become slower and costlier. We should plan some time to repair it.']
    ]
  },
  {
    title: 'Planning, deadlines and priorities',
    items: [
      [1, 'How do you estimate a task?', 'I break it into small parts, estimate each one and add time for testing and feedback. If something is new to me, I give a range and confirm it after a short trial.'],
      [2, 'We need it in two weeks, but it looks like a month of work.', 'I would be honest. Then I would propose what we can deliver well in two weeks and what comes in the next release. The client can choose what matters most.'],
      [2, 'How do you decide which task to do first?', 'I look at impact and urgency. A broken payment page comes before a new banner. I also do tasks early when other people are waiting for them.'],
      [2, 'How do you plan around Indian holidays?', 'At the start I share a holiday calendar, including Uttarayan, Navratri and Diwali, and ask for yours. We fix release dates around both and arrange a backup person.'],
      [2, 'How do you hand over a project when it is finished?', 'I share the code, access details through a secure method and a short guide. We do a walkthrough together, agree on a support period and confirm who to contact if something breaks.'],
      [3, 'How do you manage a project risk?', 'I keep a short list: the risk, how likely it is, its effect, the owner and the action. We review it in the weekly call, so problems do not arrive as surprises.']
    ]
  },
  {
    title: 'Confidence, presentation and situations',
    items: [
      [1, 'What do you say when you do not know the answer?', '"That is a good question. I am not sure yet, and I do not want to guess. I will check and send you an answer by tomorrow." Then I make sure I send it.'],
      [2, 'How do you present a demo to a client?', 'I begin with the goal, show the main user journey, explain what is finished and what is not, and ask for feedback. I prepare sample data and a recording in case the internet fails.'],
      [2, 'What do you do if you feel nervous during the interview?', 'I pause, breathe and ask for a moment: "Let me think about that." I speak slowly in short sentences and use an example from my own work.'],
      [2, 'The client interrupts you often. How do you respond?', 'I let them finish, note their point and answer it. Then I say: "May I add one more thing about the earlier point?" I stay friendly and calm.'],
      [3, 'The client is angry about a delay. What do you do?', 'I let them explain, accept the impact and apologise for our part. Then I give the current status, a realistic new date and daily updates until we recover.'],
      [3, 'A competitor in Ahmedabad offered a much lower price. Why choose you?', 'Compare what is included: testing, support, security and ownership of the code. I will not criticise others. I can offer a smaller first stage so you can judge our work before spending more.'],
      [1, 'Do you have any questions for us?', 'Yes. Who are your main users? What would make this project a success in six months? Who will give feedback, and how often can we meet?']
    ]
  }
];

/* [title, lines of [speaker, words]] */
export const INTERVIEW_TALKS = [
  ['Introducing a project', [
    ['Client', 'Can you tell me about something similar you have built?'],
    ['You', 'Yes. I worked on an ordering website for a [type of business]. My part was the product and checkout pages.'],
    ['Client', 'What was difficult about it?'],
    ['You', 'Many customers used slow mobile internet, so we reduced the page size. Would that also matter for your users?']
  ]],
  ['Gathering requirements from an Ahmedabad business', [
    ['Client', 'We sell kurtis from our shop near Law Garden. We want an app.'],
    ['You', 'Great. Before we choose an app, may I ask who your customers are and how they order now?'],
    ['Client', 'Mostly on WhatsApp. Navratri is our busiest time.'],
    ['You', 'Then we could start with a mobile website linked to WhatsApp and UPI, and have it ready well before Navratri. An app can come later if customers need it.']
  ]],
  ['A request outside the scope', [
    ['Client', 'Can you also add a loyalty points system? It should be easy.'],
    ['You', 'We can add it. It is not in the current plan, so I will check the extra time and cost.'],
    ['Client', 'I need the site this month.'],
    ['You', 'In that case, I suggest we launch on the agreed date and add points in the next release. I will send both options in writing today.']
  ]]
];

/* [title, tips] */
export const INTERVIEW_TIPS = [
  ['Before the interview', ['Read about the client, their product and their users.', 'Prepare a 60-second introduction and two project stories.', 'For each story, note the problem, your action and the result.', 'Test your camera, microphone, internet and screen sharing.']],
  ['During the interview', ['Listen to the whole question before you answer.', 'Ask one question back when the requirement is unclear.', 'Use "I" for your own work and "we" for team work.', 'Never invent experience or share another client\'s private information.']],
  ['After the interview', ['Send a short thank-you message with any answers you promised.', 'Write down the questions that were hard and practise them.', 'Add your English mistakes to the Mistakes page.']]
];
