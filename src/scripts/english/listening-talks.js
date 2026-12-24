/* Longer listening practice, read aloud by the browser's voice. Original texts; names and details are invented.
   Lines are "Speaker: words". In each question the FIRST answer written is the right one; the order is mixed below. */

const T = [
  [1, 'Booking a heritage walk', `Guide: Good morning, Old City Walks. How can I help?
Visitor: Hello. I would like to book the heritage walk for this Saturday.
Guide: Certainly. We have two walks, one at half past seven and one at half past four.
Visitor: The morning one, please. There will be three of us.
Guide: Three adults?
Visitor: Two adults and my son. He is nine.
Guide: Adults are three hundred rupees each and children under twelve pay half. So that is seven hundred and fifty rupees.
Visitor: Fine. Where do we meet?
Guide: Outside the temple near the start of the walk, not at our office. Please arrive fifteen minutes early.
Visitor: Should we bring anything?
Guide: Comfortable shoes and water. You will need to remove your shoes at some places, so socks are useful.`,
    [['Which walk does the visitor choose?', '7.30', '4.30', '9.00'], ['How much will the group pay?', '750 rupees', '900 rupees', '600 rupees'], ['Where do they meet?', 'Outside a temple', 'At the office', 'At a bus stop'], ['What does the guide suggest is useful?', 'Socks', 'An umbrella', 'A map']]],
  [1, 'Joining a library', `Librarian: Hello, can I help you?
Student: Yes, I want to become a member. What do I need?
Librarian: One photograph and a proof of address. An electricity bill is fine.
Student: I live in a hostel. Will a letter from the warden do?
Librarian: Yes, if it is signed and dated this month.
Student: How many books can I borrow?
Librarian: Four at a time, for three weeks. You can renew twice unless another member is waiting.
Student: And the fee?
Librarian: Five hundred rupees a year, plus a deposit of one thousand, which you get back when you leave.
Student: Is the reading room open on Sundays?
Librarian: Yes, until two o'clock. On other days it closes at eight, except Monday, when the whole library is shut.`,
    [['What can the student use as proof of address?', 'A letter from the warden', 'A school book', 'A bus pass'], ['How long can books be kept at first?', 'Three weeks', 'Four weeks', 'Two weeks'], ['Which money is returned?', 'The deposit', 'The yearly fee', 'Both amounts'], ['When is the library shut?', 'Monday', 'Sunday', 'Saturday']]],
  [1, 'Reporting an internet fault', `Agent: Broadband support. May I have your account number?
Customer: It is four seven two nine five.
Agent: Thank you. What seems to be the problem?
Customer: The connection drops every evening, usually after seven.
Agent: Have you restarted the router?
Customer: Yes, twice. It works for ten minutes and then stops again.
Agent: What colour is the light when it stops?
Customer: It turns red.
Agent: That suggests a fault on the line rather than in your router. I will send a technician.
Customer: I work from home on Thursday. Can someone come before then?
Agent: We have a visit free on Wednesday between ten and twelve.
Customer: That suits me.
Agent: Your complaint number is B R eight one three. Please keep it.`,
    [['When does the connection fail?', 'In the evening', 'In the morning', 'At midday'], ['What colour does the light turn?', 'Red', 'Green', 'Orange'], ['Where is the fault probably?', 'On the line', 'In the computer', 'In the account'], ['When will the technician come?', 'Wednesday morning', 'Thursday morning', 'Wednesday evening']]],
  [2, 'Welcome to the office', `Manager: Good morning, everyone, and welcome. Before you start, a few practical points. Our working day begins at half past nine, but you may arrive any time before ten, provided you complete eight hours. Your identity card opens the main door and the printer. If you lose it, tell reception the same day. The canteen is on the fourth floor and serves lunch from one to half past two. Please do not take food to your desks in the development area, because we had trouble with ants last monsoon. Meeting rooms are booked through the calendar. If you book a room and no longer need it, cancel it so that others can use it. Finally, every new member gets a buddy for the first month. Your buddy is not your manager. They are there for the small questions that you might feel shy about asking.`,
    [['What is the latest arrival time?', '10.00', '9.30', '10.30'], ['Where is the canteen?', 'On the fourth floor', 'On the ground floor', 'Outside the building'], ['Why is food not allowed at some desks?', 'There were ants.', 'It damages printers.', 'It disturbs meetings.'], ['What is a buddy for?', 'Answering small questions', 'Approving leave', 'Checking salaries']]],
  [2, 'Changes at the city park', `Speaker: Thank you for coming. I want to explain the changes planned for our local park. Work will begin in February, after the kite festival, and should take about four months. The walking track will be widened and given a softer surface, which is kinder to older knees. The children's area will move from beside the main road to the quieter eastern side. We had hoped to build a small pond, but the cost of maintaining it was too high, so there will be a rain garden instead, which collects water during the monsoon. The park will stay partly open throughout. The southern gate will close, so please use the northern one. Lights will be solar powered. If you have suggestions about which trees to plant, write them in the book at the entrance by the fifteenth of January.`,
    [['When will work begin?', 'In February', 'In January', 'In June'], ['Where will the children\'s area go?', 'To the eastern side', 'Beside the main road', 'To the south'], ['Why will there be no pond?', 'It costs too much to maintain.', 'Children dislike ponds.', 'There is no rain.'], ['Which gate should people use?', 'The northern gate', 'The southern gate', 'The eastern gate']]],
  [2, 'A museum audio guide', `Guide: You are now in the textile gallery. The cloth in front of you is a bandhani, made by tying thousands of tiny points with thread before dyeing. Each tied point resists the colour, leaving a small dot. A fine piece may be tied by one family and dyed by another. Look at the red cloth on your left. Its pattern is not printed, and if you stretch it gently you would see the marks left by the knots, though please do not touch the exhibits. The room is kept rather dim. This is not to create atmosphere but to protect the dyes, which fade in strong light. When you are ready, walk through the doorway on your right to see the looms. A weaver gives demonstrations at eleven and at three, except on Fridays.`,
    [['How are the dots made?', 'By tying before dyeing', 'By printing', 'By painting'], ['Why is the room dim?', 'To protect the colours', 'To save money', 'To create a mood'], ['Where are the looms?', 'Through the right-hand doorway', 'Upstairs', 'Behind the red cloth'], ['When is there no demonstration?', 'Friday', 'Monday', 'Sunday']]],
  [3, 'Planning a group project', `Meera: So we need to choose a topic for the presentation. I suggested water use.
Arjun: I like it, but it is very wide. We have only ten minutes.
Meera: We could limit it to our own college.
Arjun: That is better. We can measure something instead of just repeating what we read.
Meera: The office has the water bills.
Arjun: Bills show the total, not where the water goes.
Meera: Then we count leaking taps and ask the hostel how long tanks overflow.
Arjun: Good. I will do the counting. Can you prepare the slides?
Meera: I would rather interview the maintenance staff. I am not good at design.
Arjun: All right, I will ask Kavya to do the slides. When do we meet again?
Meera: Friday is too soon. Let us say next Tuesday, after class.`,
    [['What is Arjun\'s first concern?', 'The topic is too wide.', 'The topic is boring.', 'There is no information.'], ['Why are water bills not enough?', 'They do not show where water goes.', 'They are secret.', 'They are too old.'], ['What will Meera do?', 'Interview staff', 'Make the slides', 'Count taps'], ['When will they meet?', 'Tuesday', 'Friday', 'Monday']]],
  [3, 'Discussing a website redesign', `Lead: I have looked at your new design. The home page is much cleaner.
Developer: Thanks. I removed the large sliding banner.
Lead: The client liked that banner.
Developer: I know, but most visitors use phones, and it took six seconds to appear.
Lead: Then show them the numbers. Do not just say it looks better.
Developer: I can record both versions loading side by side.
Lead: Good idea. What about the menu?
Developer: I have reduced it from nine items to five.
Lead: Where did the contact page go?
Developer: It is now a button at the top.
Lead: Keep it in the footer as well. Some people look there first. And send the recording before Monday's call, so that they have time to think about it.`,
    [['What did the developer remove?', 'A sliding banner', 'The menu', 'The footer'], ['Why was it removed?', 'It was slow on phones.', 'The client disliked it.', 'It was the wrong colour.'], ['What does the lead want the client to see?', 'Evidence of the difference', 'A printed design', 'A list of prices'], ['Where else should contact details be?', 'In the footer', 'On the banner', 'In an email only']]],
  [3, 'Choosing a survey method', `Tutor: How will you collect your data?
Student: An online form. It is quick and I can reach hundreds of people.
Tutor: Who are you studying?
Student: Street vendors.
Tutor: How many of them will open a link from a student they do not know?
Student: Probably not many. I had not thought about that.
Tutor: What could you do instead?
Student: Visit the market and ask the questions myself.
Tutor: That will give you fewer answers but better ones. Go in the afternoon, when they are less busy.
Student: Should I record the conversations?
Tutor: Only if they agree, and tell them why. If someone says no, take notes.
Student: How many vendors do I need?
Tutor: For a small study, twenty careful interviews are enough, as long as you say clearly what the limits are.`,
    [['What did the student first plan to use?', 'An online form', 'Telephone calls', 'Letters'], ['What problem does the tutor point out?', 'Vendors may not open the link.', 'The form is too long.', 'It costs too much.'], ['When should the student visit?', 'In the afternoon', 'Early morning', 'Late at night'], ['How many interviews are enough?', 'Twenty', 'Two hundred', 'Five']]],
  [4, 'Lecture: how cities trap heat', `Lecturer: Today we look at why the centre of a city is often warmer than the fields around it. The first reason is the material. Concrete and asphalt absorb heat during the day and release it slowly after sunset, so the difference is frequently greatest at night. The second is the lack of plants. Vegetation cools the air as water evaporates from its leaves. Remove it, and that cooling disappears. Third, tall buildings on narrow streets can block the wind, although they also give shade, so their effect is mixed. Finally, machines add heat: engines, and air conditioners that cool a room by pushing warmth outside. What can be done? Light-coloured roofs reflect more sunlight. They are cheap and can be applied to existing houses. Trees help too, but they take years to grow and need water, which is precisely what may be scarce in a hot season.`,
    [['When is the temperature difference often greatest?', 'At night', 'At midday', 'At sunrise'], ['How do plants cool the air?', 'Through evaporation from leaves', 'By blocking machines', 'By storing concrete'], ['What is said about tall buildings?', 'Their effect is mixed.', 'They always cool streets.', 'They have no effect.'], ['What is an advantage of light roofs?', 'They are cheap for existing houses.', 'They need much water.', 'They take years.']]],
  [4, 'Lecture: how habits form', `Lecturer: A habit is a behaviour that has become largely automatic. It usually begins with a cue, such as a time, a place or a feeling. The cue is followed by an action, and the action by some reward. After many repetitions, the cue alone starts to bring the action to mind. This explains why willpower is often not enough. A person who decides to stop checking a phone at night, but keeps it beside the pillow, meets the cue every evening. Changing the surroundings is usually easier than fighting the urge. How long does a new habit take? You may have heard twenty-one days. Research suggests there is no single figure: it varies widely between people and behaviours, and is often much longer. The encouraging finding is that missing one occasion does not destroy the progress already made.`,
    [['What usually starts a habit loop?', 'A cue', 'A reward', 'A decision'], ['What does the lecturer recommend?', 'Changing the surroundings', 'Using more willpower', 'Sleeping less'], ['What is said about twenty-one days?', 'There is no single figure.', 'It is always correct.', 'It is too long.'], ['What happens if you miss one occasion?', 'Progress is not destroyed.', 'You must start again.', 'The habit disappears.']]],
  [4, 'Lecture: water in dry regions', `Lecturer: In regions where rain arrives in only a few months, the central problem is storage. Communities in western India developed several answers. Stepwells reached down to groundwater. Household tanks, built under courtyards, collected rain from the roof. Village ponds held water for animals and slowly refilled nearby wells. These systems shared one feature: the people who depended on them also maintained them. When piped supplies arrived, that responsibility passed to distant authorities, and many local structures were abandoned. I am not suggesting that we return to the past. Piped water has brought enormous benefits to health. The argument is rather that a city with several sources is safer than a city with one. Rainwater collection cannot replace a large canal, but it can reduce demand on it and lessen flooding during heavy showers.`,
    [['What is the central problem in such regions?', 'Storing water', 'Heating water', 'Selling water'], ['Where were household tanks built?', 'Under courtyards', 'On roofs', 'Beside canals'], ['What did the old systems share?', 'Users maintained them.', 'They used electricity.', 'They were very large.'], ['What is the lecturer\'s argument?', 'Several sources are safer than one.', 'Pipes should be removed.', 'Canals are useless.']]]
];

export const TALKS = T.map(([part, title, script, questions], n) => ({
  part,
  title,
  lines: script.split('\n').map(line => [line.slice(0, line.indexOf(':')), line.slice(line.indexOf(':') + 2)]),
  questions: questions.map(([q, right, ...others], k) => {
    const at = (n + k) % (others.length + 1);
    return [q, [...others.slice(0, at), right, ...others.slice(at)], at];
  })
}));
