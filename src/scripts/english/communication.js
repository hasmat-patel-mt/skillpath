/* Daily workplace communication for IT, shown on /english/communication/.
   Each situation is [title, what to say]. Replace the [words in brackets]. */

export const COMMUNICATION = [
  {
    title: 'With your team',
    items: [
      ['Daily stand-up', 'Yesterday I finished [task]. Today I am working on [task]. I have one blocker: [problem].'],
      ['Asking for help', 'Do you have ten minutes? I am stuck on [problem]. I have already tried [steps].'],
      ['Offering help', 'I have some free time this afternoon. Can I take something from your list?'],
      ['Disagreeing politely', 'I see your point. My concern is [risk]. Could we try [other option]?'],
      ['Asking for a code review', 'My change for [feature] is ready. Could you review it by [time]? The part I am least sure about is [part].'],
      ['When you did not understand', 'Sorry, I did not follow the last part. Could you explain it with an example?']
    ]
  },
  {
    title: 'With your team leader',
    items: [
      ['Confirming a task', 'Just to confirm: you need [result] by [day], and [task] can wait. Is that right?'],
      ['Reporting a delay early', '[Task] may be one day late because [reason]. I can deliver [part] today and the rest tomorrow.'],
      ['Too many tasks', 'I have [task A] and [task B] due on the same day. Which one should I finish first?'],
      ['Asking for feedback', 'Is there one thing I could do better on this task next time?'],
      ['Admitting a mistake', 'I made a mistake in [area]. I have fixed it, and I have added a check so it does not happen again.']
    ]
  },
  {
    title: 'With your manager',
    items: [
      ['Weekly update', 'This week we completed [work]. Next week we plan [work]. The main risk is [risk], and I suggest [action].'],
      ['Asking for leave', 'I would like leave from [date] to [date]. I will finish [task] first, and [name] can cover urgent work.'],
      ['Asking to learn something', 'I would like to learn [skill]. It would help our [project]. Could I spend two hours a week on it?'],
      ['Talking about growth', 'I would like to take more responsibility. What do I need to show in the next six months?'],
      ['Saying you cannot take more work', 'I want to do this well. If I take it now, [current task] will move to [day]. Is that acceptable?']
    ]
  },
  {
    title: 'With the CEO or senior leaders',
    items: [
      ['A 30-second introduction', 'Good morning. I am [name] from the [team] team. I am working on [project], which helps [users] to [benefit].'],
      ['Giving a short status', 'The project is on track for [date]. One decision is needed: [decision]. I recommend [option].'],
      ['Sharing an idea', 'I noticed [problem]. A small change, [idea], could save [time or money]. May I try it for two weeks?'],
      ['Answering when you are unsure', 'I do not have the exact figure now. I will send it to you by [time].'],
      ['Thanking someone', 'Thank you for your time. I will send a short summary today.']
    ]
  },
  {
    title: 'With clients',
    items: [
      ['Starting a call', 'Good to speak with you. Today I would like to cover [two or three points]. Is there anything you want to add?'],
      ['Checking understanding', 'Let me repeat that to be sure: you want [requirement] so that users can [goal].'],
      ['Saying no to a date', 'We cannot do all of it well by [date]. We can deliver [part] then and [rest] by [date].'],
      ['A change outside the scope', 'We can add that. It is not in the current plan, so I will send you the extra time and cost first.'],
      ['Following up', 'Thank you for today. We agreed on [points]. I will share [item] by [day]. Please correct anything I missed.']
    ]
  },
  {
    title: 'Handling a project, step by step',
    items: [
      ['1. Start: agree on the goal', 'What problem are we solving, who will use it, and how will we know it works?'],
      ['2. Plan: agree on the scope', 'The first version includes [features]. It does not include [features].'],
      ['3. Assign the work', '[Name], could you take [task]? We need it by [day]. Tell me early if something blocks you.'],
      ['4. Track progress', 'What is done, what is next, and what is blocked?'],
      ['5. Raise a risk', 'There is a risk that [event]. The effect would be [effect]. Our plan is [action].'],
      ['6. Release', 'We have tested [main flows]. We will release on [date], and we can roll back if needed.'],
      ['7. Close and learn', 'What went well, what was difficult, and what will we change next time?']
    ]
  }
];

/* [title, lines of [speaker, words]] */
export const COMMUNICATION_TALKS = [
  ['Telling your lead about a delay', [
    ['You', 'Do you have five minutes? The payment page will be a day late.'],
    ['Lead', 'What happened?'],
    ['You', 'The gateway test account started working only today. I can finish the page tomorrow and test it by evening.'],
    ['Lead', 'All right. Please tell the client.'],
    ['You', 'Sure. I will send the new date in the next hour and copy you.']
  ]],
  ['Meeting the CEO unexpectedly', [
    ['CEO', 'What are you working on these days?'],
    ['You', 'I am building the ordering site for our textile client. It will let shops order on their phones.'],
    ['CEO', 'Is it going well?'],
    ['You', 'Yes, we are on track. The first demo is next Friday.']
  ]]
];
