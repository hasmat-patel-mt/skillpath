/* English practice pages (/english/). Each page is a real route; this fills it in. */
import { createMeter } from 'botijo/audio';
import {
  START, SKILLS, DAILY, QUESTIONS, SPEAKING_PHRASES, WRITING_TOPICS, DICTATION,
  GRAMMAR, READING, WORDS, ROADMAP, LATER_PHASES, PROMPTS
} from './data.js';
import { SHORT_WRITING } from './answers.js';
import { ANSWERS } from './answers-ahmedabad.js';
import { QUESTION_GROUPS } from './questions.js';
import { ESSAY_SAMPLES } from './essays.js';
import { INDIA_WRITING } from './writing-india.js';
import { CHARTS, CHART_TASKS } from './ielts-charts.js';
import { MORE_WORDS } from './words-more.js';
import { MORE_GRAMMAR } from './grammar-more.js';
import { MORE_READING } from './reading-more.js';
import { TALKS } from './listening-talks.js';
import { IELTS_FORMAT, CUE_CARDS, CUE_SAMPLE, TASK1_ACADEMIC, TASK1_GENERAL, TASK2 } from './ielts.js';
import { COMMUNICATION, COMMUNICATION_TALKS } from './communication.js';
import { LEVELS, INTERVIEW_TOPICS, INTERVIEW_TALKS, INTERVIEW_TIPS } from './interview.js';

WORDS.push(...MORE_WORDS.filter(([w]) => !WORDS.some(x => x[0] === w)));
GRAMMAR.push(...MORE_GRAMMAR);
READING.push(...MORE_READING);

/* ---------- helpers ---------- */
const root = document.getElementById('english-app');
const url = page => (page === 'today' ? '/english/' : '/english/' + page + '/');
const memory = {};
const store = {
  get(key, fallback) {
    try { const raw = localStorage.getItem('roadmap.' + key); if (raw !== null) return JSON.parse(raw); } catch {}
    return key in memory ? memory[key] : fallback;
  },
  set(key, value) {
    memory[key] = value;
    try { localStorage.setItem('roadmap.' + key, JSON.stringify(value)); } catch {}
  }
};

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'value' && tag === 'textarea') node.value = value;
    else if (key in node && typeof value !== 'string') node[key] = value;
    else if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else node.setAttribute(key, value);
  }
  node.append(...children.flat(Infinity).filter(c => c !== null && c !== undefined && c !== false));
  return node;
}
const btn = (text, onclick, cls) => el('button', { type: 'button', class: cls, text, onclick });
const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const niceDate = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
const clockText = s => Math.floor(s / 60) + ':' + pad(s % 60);
const randomInt = n => Math.floor(Math.random() * n);

/* Things to stop when the person leaves a page. */
const onLeave = fn => window.addEventListener('pagehide', fn);

function countdown(seconds, onTick, onEnd) {
  const end = Date.now() + seconds * 1000;
  const tick = () => {
    const left = Math.max(0, Math.round((end - Date.now()) / 1000));
    onTick(left);
    if (left === 0) { clearInterval(id); if (onEnd) onEnd(); }
  };
  const id = setInterval(tick, 250);
  tick();
  const stop = () => clearInterval(id);
  return stop;
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const area = el('textarea', { value: text });
  document.body.append(area);
  area.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch {}
  area.remove();
  return ok;
}
function copyButton(label, getText, cls) {
  const b = btn(label, async () => {
    const text = getText();
    if (!text) return;
    b.textContent = await copyText(text) ? 'Copied. Paste it into Gemini.' : 'Copy did not work in this browser';
    setTimeout(() => { b.textContent = label; }, 2500);
  }, cls);
  return b;
}

/* ---------- shared data ---------- */
function markActive() {
  const days = store.get('activity', []);
  if (!days.includes(dayKey())) store.set('activity', [...days, dayKey()]);
}
function streak() {
  const days = new Set(store.get('activity', []));
  let date = new Date(), count = 0;
  if (!days.has(dayKey(date))) date = addDays(date, -1);
  for (let i = 0; i < 1000; i++, date = addDays(date, -1)) {
    if (days.has(dayKey(date))) count++;
    else if (date.getDay() !== 0) break; // Sunday is allowed to be empty
  }
  return count;
}
const allWeeks = ROADMAP.flatMap(m => m.weeks);
function weekIndex() {
  const days = Math.floor((new Date().setHours(0, 0, 0, 0) - START.getTime()) / 864e5 + 0.5);
  return Math.floor(days / 7);
}
function weekTasks(w, onChange) {
  const ticks = store.get('weeks', {});
  return el('ul', { class: 'lines' }, allWeeks[w].slice(1).map((task, i) => el('li', {}, check(task, !!ticks[w + '-' + i], on => {
    const current = store.get('weeks', {});
    current[w + '-' + i] = on;
    store.set('weeks', current);
    if (on) markActive();
    if (onChange) onChange();
  }))));
}
/* Months 4 to 12: one folded card for each three months. */
function laterPhases() {
  return LATER_PHASES.map(p => el('details', {}, el('summary', { text: p.name + ' (goal: average ' + p.goal + ')' }),
    el('ul', { class: 'lines' }, p.tasks.map(t => el('li', {}, el('span', { text: t }))))));
}
/* The whole 1-year plan. The first 13 weeks are week by week; the current week is open. */
function fullPlan(current, onChange) {
  const results = [
    'You know your most common mistakes and have started to fix them.',
    'You can speak for 2 minutes and write well-organised paragraphs.',
    'You can do every task with a timer and feel ready for the test.'
  ];
  const days = [
    ['Monday to Friday', '2 hours: the six daily tasks. Use them to work on this week’s list.'],
    ['Saturday', '2 hours: finish the week’s list and record a 2-minute talk.'],
    ['Sunday', '1 hour or less: review your mistake list and new words, then rest.']
  ];
  let w = 0;
  return [
    el('h2', { text: 'Your 1-year plan' }),
    el('p', { class: 'soft', text: niceDate(START) + ' to ' + addDays(START, 363).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + ' · 12 months' }),
    el('ul', { class: 'lines' }, days.map(([day, what]) => el('li', {}, el('strong', { text: day }), el('span', { text: what })))),
    ROADMAP.map((month, m) => [
      el('h3', { text: month.name }),
      el('p', { class: 'soft', text: 'Goal: average ' + month.goal + '. By the end: ' + results[m] }),
      month.weeks.map(([title]) => {
        const i = w++;
        return el('details', { open: i === current }, el('summary', { text: 'Week ' + (i + 1) + ': ' + title + ' · from ' + niceDate(addDays(START, i * 7)) }), weekTasks(i, onChange));
      })
    ]),
    el('h3', { text: 'After week 13' }),
    laterPhases()
  ];
}
function check(text, checked, onChange) {
  const box = el('input', { type: 'checkbox', checked });
  box.addEventListener('change', () => onChange(box.checked));
  return el('label', { class: 'en-check' }, box, el('span', { text }));
}
function currentScores() {
  const saved = store.get('scores', {});
  for (let r = 5; r >= 0; r--) {
    const row = saved[r];
    if (row && SKILLS.every((_, i) => typeof row[i] === 'number')) return row;
  }
  return SKILLS.map(s => s.now);
}
function rulers() {
  const scores = currentScores();
  return el('div', {}, SKILLS.map((skill, i) => {
    const fill = el('i'); fill.style.width = scores[i] + '%';
    const mark = el('b'); mark.style.left = skill.goal + '%';
    return el('div', { class: 'ruler' },
      el('span', { text: skill.name }),
      el('div', { class: 'track', 'aria-hidden': 'true' }, fill, mark),
      el('span', { text: scores[i] + ' → ' + skill.goal }));
  }));
}
function addMistake(wrong, right, note) {
  const list = store.get('mistakes', []);
  if (list.some(m => m.wrong === wrong && m.right === right)) return;
  store.set('mistakes', [{ id: Date.now() + '-' + randomInt(1e6), wrong, right, note, date: dayKey() }, ...list]);
}

/* ---------- pages ---------- */
const pages = {};

pages.today = () => {
  const w = weekIndex();
  const shown = Math.min(Math.max(w, 0), allWeeks.length - 1);
  const where = w < 0 ? 'Your plan starts on ' + niceDate(START) + '. You can begin early.'
    : w >= allWeeks.length ? 'The first 13 weeks are finished. Go on with months 4 to 12.'
    : 'Week ' + (w + 1) + ' of ' + allWeeks.length + ': ' + allWeeks[w][0];

  let day = store.get('day', null);
  const today = [new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate()].join('-');
  if (!day || day.date !== today) day = { date: today, done: {} };
  const bar = el('i');
  const summary = el('p', { class: 'soft' });
  const paint = () => {
    const n = DAILY.filter((_, i) => day.done[i]).length;
    bar.style.width = (n / DAILY.length * 100) + '%';
    const s = streak();
    summary.textContent = n + ' of ' + DAILY.length + ' done today · ' + s + (s === 1 ? ' day' : ' days') + ' in a row';
  };
  const list = el('ul', { class: 'lines' }, DAILY.map((item, i) => el('li', {},
    check(item.text + ' (' + item.time + ')', !!day.done[i], on => {
      day.done[i] = on; store.set('day', day);
      if (on) markActive();
      paint();
    }),
    el('a', { href: url(item.page), text: 'Open', 'aria-label': 'Open ' + item.text }))));
  paint();

  return [
    el('h1', { text: 'Today' }),
    el('p', { class: 'soft', text: where }),
    el('div', { class: 'meter', 'aria-hidden': 'true' }, bar),
    summary, list,
    el('h2', { text: 'Now and 1-year goal' }),
    rulers(),
    fullPlan(shown, paint)
  ];
};

pages.speaking = () => {
  let index = store.get('question', 0);
  const prompt = el('p', { class: 'prompt', 'aria-live': 'polite' });
  const number = el('p', { class: 'soft small' });
  const answerText = el('p', { class: 'passage' });
  const sample = el('details', {}, el('summary', { text: 'Show a sample answer' }), answerText);
  const show = i => {
    index = i;
    store.set('question', i);
    prompt.textContent = QUESTIONS[i];
    answerText.textContent = ANSWERS[i];
    sample.open = false;
    number.textContent = 'Question ' + (i + 1) + ' of ' + QUESTIONS.length + (i < 20 ? ' · common topic' : '');
  };
  const random = count => {
    let i;
    do { i = randomInt(count); } while (i === index);
    resetTimer();
    show(i);
  };

  const clock = el('span', { class: 'clock', text: '2:00' });
  const stage = el('span', { class: 'soft', text: '20 seconds to think, then 2 minutes to speak', role: 'status' });
  let stopTimer = null;
  const timerButton = btn('Start timer', () => {
    if (stopTimer) { resetTimer(); return; }
    timerButton.textContent = 'Stop timer';
    stage.textContent = 'Think';
    stopTimer = countdown(20, s => { clock.textContent = clockText(s); }, () => {
      stage.textContent = 'Speak now';
      stopTimer = countdown(120, s => { clock.textContent = clockText(s); }, () => {
        stage.textContent = 'Time is up';
        timerButton.textContent = 'Start timer';
        stopTimer = null;
        markActive();
      });
    });
  });
  function resetTimer() {
    if (stopTimer) stopTimer();
    stopTimer = null;
    clock.textContent = '2:00';
    stage.textContent = '20 seconds to think, then 2 minutes to speak';
    timerButton.textContent = 'Start timer';
  }

  /* recording stays in this browser tab; nothing is uploaded */
  const player = el('div');
  const note = el('p', { class: 'soft small', text: 'Your recording stays on this computer. It is deleted when you leave this page unless you save it.' });
  let recorder = null, stream = null, clip = null, meter = null;
  const setVoiceMeter = (state, level) =>
    document.dispatchEvent(new CustomEvent('botijo:level', { detail: { state, level } }));
  const release = () => {
    if (meter) { meter.stop(); meter = null; }
    setVoiceMeter('speaking', undefined);
    if (stream) stream.getTracks().forEach(t => t.stop());
    stream = null;
  };
  onLeave(() => {
    if (recorder && recorder.state === 'recording') recorder.stop();
    release();
  });
  const recordButton = btn('Record my answer', async () => {
    if (recorder && recorder.state === 'recording') { recorder.stop(); return; }
    recordButton.disabled = true;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      try {
        meter = createMeter(stream);
        setVoiceMeter('listening', meter.level);
      } catch {
        // Keep recording working even if Web Audio metering is unavailable.
      }
      const chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = e => chunks.push(e.data);
      recorder.onstop = () => {
        release();
        if (clip) URL.revokeObjectURL(clip);
        const type = recorder.mimeType || 'audio/webm';
        clip = URL.createObjectURL(new Blob(chunks, { type }));
        const ext = type.includes('mp4') ? 'm4a' : type.includes('ogg') ? 'ogg' : 'webm';
        player.replaceChildren(
          el('audio', { controls: true, src: clip }),
          el('p', {}, el('a', { href: clip, download: 'speaking-' + dayKey() + '-q' + (index + 1) + '.' + ext, text: 'Save this recording' })));
        recordButton.textContent = 'Record again';
        markActive();
      };
      recorder.start();
      recordButton.textContent = 'Stop recording';
      note.textContent = 'Recording… speak now.';
    } catch {
      release();
      note.textContent = 'The microphone did not start. Allow microphone access in your browser, then try again.';
    }
    recordButton.disabled = false;
  }, 'primary');

  show(index);
  return [
    el('h1', { text: 'Speaking' }),
    el('p', { class: 'soft', text: 'Speaking gets the most time in your daily plan. Answer, give a reason, give an example, then finish.' }),
    el('div', { class: 'sheet' }, number, prompt,
      el('div', { class: 'row' }, btn('Another question', () => random(QUESTIONS.length)), btn('Common topics only', () => random(20))),
      el('div', { class: 'row' }, clock, timerButton, stage),
      el('div', { class: 'row' }, recordButton, copyButton('Copy Gemini prompt', () => PROMPTS.speaking(QUESTIONS[index]))),
      player, note, sample),
    el('p', { class: 'soft', text: 'Answer on your own first. Then read the sample, change the [words in brackets] to your own details and say it in your own words. Do not memorise it.' }),
    el('h2', { text: 'Listen to yourself, then check' }),
    el('ul', { class: 'lines' }, [
      'I answered the question that was asked', 'I gave a reason and an example',
      'I had no long silences', 'I used at least two linking words'
    ].map(t => el('li', {}, check(t, false, () => {})))),
    el('h2', { text: 'Phrases to use' }),
    el('ul', { class: 'lines' }, SPEAKING_PHRASES.map(([use, phrases]) => el('li', {}, el('strong', { text: use }), el('span', { text: phrases })))),
    el('h2', { text: 'All questions' }),
    [[0, 20, 'Common topics (1 to 20)'], [20, QUESTIONS.length, 'More topics (21 to ' + QUESTIONS.length + ')']].map(([from, to, title]) =>
      el('details', {}, el('summary', { text: title }),
        el('ol', { start: String(from + 1) }, QUESTIONS.slice(from, to).map((q, i) => el('li', {},
          btn(q, () => { resetTimer(); show(from + i); window.scrollTo(0, 0); }, 'link'),
          el('details', {}, el('summary', { class: 'small', text: 'Sample answer' }), el('p', { text: ANSWERS[from + i] })))))))
  ];
};

pages.questions = () => {
  const item = (group, it) => {
    const options = it.o || group.options;
    const answer = !it.a.length ? 'No answer yet. '
      : (it.sure === 'guess' ? 'Guess: ' : it.sure === 'likely' ? 'Likely: ' : 'Answer: ') + it.a.map(n => n + '. ' + options[n - 1]).join(' + ') + ' · ';
    return el('li', {}, el('p', { text: it.q }), it.means ? el('p', { class: 'soft small', text: 'Meaning: ' + it.means }) : '',
      el('ol', {}, options.map(o => el('li', { text: o }))),
      el('details', {}, el('summary', { class: 'small', text: 'Show answer' }), el('p', { text: answer + it.why })));
  };
  return [
    el('h1', { text: 'Questions' }),
    el('p', { class: 'soft', text: 'Choose your answer first, then open it.' }),
    ...QUESTION_GROUPS.map((group, g) => el('details', { open: g === 0 }, el('summary', { text: group.title + ' (' + group.items.length + ')' }),
      group.note ? el('p', { class: 'soft', text: group.note }) : '',
      el('ol', {}, group.items.map(it => item(group, it))))),
    el('details', {}, el('summary', { text: 'Writing tasks (' + SHORT_WRITING.length + ')' }),
      el('ol', {}, SHORT_WRITING.map(t => {
      const text = el('p', { text: t.sample });
      text.style.whiteSpace = 'pre-line';
      return el('li', {}, el('p', { text: t.task + ' (about ' + t.words + ' words)' }),
        el('details', {}, el('summary', { class: 'small', text: 'Sample answer' }), text));
    })))
  ];
};

/* Turns a <select> into a Select2 dropdown. jQuery and Select2 load only on pages that call this;
   if they fail to load, the normal dropdown still works. */
async function useSelect2(select, holder, onChange) {
  select.addEventListener('change', onChange);
  try {
    const [{ default: $ }, { default: select2 }] = await Promise.all([
      import('jquery'), import('select2'), import('select2/dist/css/select2.min.css')
    ]);
    if (typeof select2 === 'function' && !$.fn.select2) select2(window, $);
    select.removeEventListener('change', onChange);
    $(select).select2({ width: '100%', minimumResultsForSearch: Infinity, dropdownParent: $(holder) }).on('change', onChange);
    holder.querySelector('.select2-selection').setAttribute('aria-labelledby', 'level-label ' + select.id);
    const label = document.getElementById('level-label');
    label.addEventListener('click', e => { e.preventDefault(); $(select).select2('open'); });
  } catch (error) {
    console.error('Select2 did not load', error);
  }
}

pages.interview = () => {
  const level = el('select', { id: 'level' }, ['All levels', ...LEVELS].map((t, i) => el('option', { value: String(i), text: t })));
  const list = el('div');
  const paint = () => {
    const wanted = Number(level.value);
    list.replaceChildren(...INTERVIEW_TOPICS.map(topic => {
      const items = topic.items.filter(([l]) => !wanted || l === wanted).sort((a, b) => a[0] - b[0]);
      if (!items.length) return '';
      return el('details', {}, el('summary', { text: topic.title + ' (' + items.length + ')' }),
        el('ol', {}, items.map(([l, q, a]) => el('li', {}, el('p', { text: q }),
          el('details', {}, el('summary', { class: 'small', text: LEVELS[l - 1] + ' · Show answer' }), el('p', { text: a }))))));
    }));
  };
  paint();
  const picker = el('div', {}, level);
  useSelect2(level, picker, paint);
  return [
    el('h1', { text: 'Client interview' }),
    el('p', { class: 'soft', text: 'Answer aloud first, then open the suggested answer. Change it to match your own true experience.' }),
    el('label', { class: 'field', id: 'level-label', for: 'level', text: 'Level' }), picker,
    list,
    el('h2', { text: 'Sample conversations' }),
    INTERVIEW_TALKS.map(([title, lines]) => el('details', {}, el('summary', { text: title }),
      lines.map(([who, words]) => el('p', {}, el('strong', { text: who + ': ' }), words)))),
    el('h2', { text: 'How to prepare' }),
    INTERVIEW_TIPS.map(([title, tips]) => el('details', {}, el('summary', { text: title }),
      el('ol', {}, tips.map(t => el('li', { text: t })))))
  ];
};

pages.communication = () => {
  const all = COMMUNICATION.flatMap(g => g.items.map(([title, words]) => ({ group: g.title, title, words })));
  const today = all[Math.floor(Date.now() / 864e5) % all.length];
  return [
    el('h1', { text: 'Communication' }),
    el('p', { class: 'soft', text: 'Daily talk at work: your team, leader, manager, CEO, clients and projects. Practise one situation a day, aloud, inside your speaking time.' }),
    el('div', { class: 'sheet' },
      el('p', { class: 'soft small', text: 'Today’s practice · ' + today.group }),
      el('p', { class: 'prompt', text: today.title }),
      el('details', {}, el('summary', { text: 'Show what to say' }), el('p', { text: today.words }))),
    el('h2', { text: 'All situations' }),
    COMMUNICATION.map(g => el('details', {}, el('summary', { text: g.title + ' (' + g.items.length + ')' }),
      g.items.map(([title, words]) => el('details', {}, el('summary', { class: 'small', text: title }), el('p', { text: words }))))),
    el('h2', { text: 'Sample conversations' }),
    COMMUNICATION_TALKS.map(([title, lines]) => el('details', {}, el('summary', { text: title }),
      lines.map(([who, words]) => el('p', {}, el('strong', { text: who + ': ' }), words)))),
    el('p', {}, el('a', { href: url('interview'), text: 'Practise client interview questions' }))
  ];
};

pages.ielts = () => {
  /* one start/stop timer button with its clock */
  const timer = (label, seconds) => {
    const clock = el('span', { class: 'clock', text: clockText(seconds) });
    let stop = null;
    const button = btn(label, () => {
      if (stop) { stop(); stop = null; clock.textContent = clockText(seconds); button.textContent = label; return; }
      button.textContent = 'Stop timer';
      stop = countdown(seconds, s => { clock.textContent = clockText(s); }, () => { button.textContent = 'Time is up. Reset'; });
    });
    return el('div', { class: 'row' }, clock, button);
  };
  const passage = text => { const p = el('p', { class: 'passage', text }); p.style.whiteSpace = 'pre-line'; return p; };
  const tasks = (title, list) => el('details', {}, el('summary', { text: title + ' (' + list.length + ')' }),
    list.map(([name, task, sample]) => el('details', {}, el('summary', { class: 'small', text: name }), el('p', { text: task }),
      sample ? el('details', {}, el('summary', { class: 'small', text: 'Sample answer' }), passage(sample)) : '')));
  return [
    el('h1', { text: 'IELTS practice' }),
    el('p', { class: 'soft', text: 'Practice tasks written for this site, not real exam questions. IELTS gives bands from 0 to 9, so your EF SET score is not an IELTS band.' }),
    el('ul', { class: 'lines' }, IELTS_FORMAT.map(([skill, what]) => el('li', {}, el('strong', { text: skill }), el('span', { text: what })))),
    el('h2', { text: 'Speaking: cue cards' }),
    el('p', { class: 'soft', text: 'Take 1 minute to prepare, then speak for up to 2 minutes.' }),
    timer('Start 1 minute to prepare', 60), timer('Start 2 minutes to speak', 120),
    CUE_CARDS.map(([topic, points, more], i) => el('details', {}, el('summary', { text: (i + 1) + '. ' + topic }),
      el('p', { text: 'You should say:' }), el('ol', {}, points.map(t => el('li', { text: t }))),
      el('p', { text: 'Then discuss:' }), el('ol', {}, more.map(t => el('li', { text: t }))))),
    el('details', {}, el('summary', { text: 'Sample talk: a festival' }), passage(CUE_SAMPLE)),
    el('h2', { text: 'Writing Task 1' }),
    el('p', { class: 'soft', text: 'At least 150 words in about 20 minutes. Choose the type for your test.' }),
    timer('Start 20 minutes', 1200),
    el('details', {}, el('summary', { text: 'Academic: describe data, a process or a map (' + TASK1_ACADEMIC.length + ')' }),
      TASK1_ACADEMIC.map(([name, , sample], i) => {
        const chart = el('div', { class: 'sheet' });
        chart.innerHTML = CHARTS[i]; // our own static drawings
        return el('details', {}, el('summary', { class: 'small', text: name }), el('p', { text: CHART_TASKS[i] }), chart,
          sample ? el('details', {}, el('summary', { class: 'small', text: 'Sample answer' }), passage(sample)) : '');
      })),
    tasks('General Training: letters', TASK1_GENERAL),
    el('h2', { text: 'Writing Task 2' }),
    el('p', { class: 'soft', text: 'At least 250 words in about 40 minutes.' }),
    timer('Start 40 minutes', 2400),
    el('ol', {}, TASK2.map(t => el('li', { text: t }))),
    el('p', {}, el('a', { href: url('writing'), text: 'See sample essays on the Writing page' })),
    el('h2', { text: 'Listening and reading' }),
    el('p', { text: 'Use full official sample tests with the correct timing. This site does not have full IELTS listening or reading tests.' }),
    el('ul', { class: 'lines' }, [['IELTS official website', 'https://ielts.org'], ['British Council: IELTS', 'https://takeielts.britishcouncil.org']]
      .map(([name, href]) => el('li', {}, el('a', { href, target: '_blank', rel: 'noopener', text: name }))))
  ];
};

pages.writing = () => {
  const shortTasks = [...SHORT_WRITING, ...INDIA_WRITING];
  const topics = [...WRITING_TOPICS, ...shortTasks.map(t => t.task)];
  let topic = store.get('topic', 0);
  const sampleText = el('p', { class: 'passage' });
  sampleText.style.whiteSpace = 'pre-line';
  const sample = el('details', { class: 'sheet' }, el('summary', { text: 'Show a sample answer' }), sampleText);
  const showTask = () => {
    const short = shortTasks[topic - WRITING_TOPICS.length];
    area.placeholder = (short ? 'Write about ' + short.words + ' words.' : 'Write 200 to 250 words.') + ' Spelling help is off, as in a test.';
    sample.open = false;
    sampleText.textContent = short ? short.sample : ESSAY_SAMPLES[topic];
  };
  const area = el('textarea', { rows: '14', id: 'essay', spellcheck: false });
  const count = el('p', { class: 'soft', role: 'status' });
  const paint = () => {
    const words = area.value.trim() ? area.value.trim().split(/\s+/).length : 0;
    count.textContent = words + ' words · saved as you type';
  };
  const load = () => { area.value = store.get('drafts', {})[topic] || ''; paint(); };
  area.addEventListener('input', () => {
    const drafts = store.get('drafts', {});
    drafts[topic] = area.value;
    store.set('drafts', drafts);
    markActive();
    paint();
  });
  const select = el('select', { id: 'topic' }, topics.map((t, i) => el('option', { value: String(i), text: (i + 1) + '. ' + t })));
  select.value = String(topic);
  const prompt = el('p', { class: 'prompt', text: topics[topic] });
  select.addEventListener('change', () => {
    topic = Number(select.value);
    store.set('topic', topic);
    prompt.textContent = topics[topic];
    showTask();
    load();
  });

  const clock = el('span', { class: 'clock' });
  let stop = null;
  const minutes = () => (topic < WRITING_TOPICS.length ? 25 : 10); // long tasks get more time
  const timerButton = btn('', () => {
    if (stop) { resetClock(); return; }
    timerButton.textContent = 'Stop timer';
    stop = countdown(minutes() * 60, s => { clock.textContent = clockText(s); }, () => { timerButton.textContent = 'Time is up. Reset'; });
  });
  function resetClock() {
    if (stop) stop();
    stop = null;
    clock.textContent = minutes() + ':00';
    timerButton.textContent = 'Start ' + minutes() + ' minutes';
  }
  select.addEventListener('change', resetClock);
  resetClock();
  showTask();
  load();

  return [
    el('h1', { text: 'Writing' }),
    el('p', { class: 'soft', text: 'Write, get it corrected, then rewrite it yourself. Your daily 30 minutes fits one long task (25 minutes) or two short ones.' }),
    el('label', { class: 'field', for: 'topic', text: 'Choose a task' }), select,
    el('div', { class: 'sheet' }, prompt),
    el('div', { class: 'row' }, clock, timerButton),
    el('label', { class: 'field', for: 'essay', text: 'Your answer' }), area, count,
    el('div', { class: 'row' },
      copyButton('Copy for Gemini to correct', () => {
        if (!area.value.trim()) { count.textContent = 'Write your answer first.'; return ''; }
        return PROMPTS.writing(topics[topic], area.value.trim());
      }, 'primary')),
    sample,
    el('h2', { text: 'Before you send it' }),
    el('ul', { class: 'lines' }, [
      'One main idea in each paragraph', 'Articles checked: a, an, the',
      'Verb tenses checked', 'My opinion is clear at the end'
    ].map(t => el('li', {}, check(t, false, () => {}))))
  ];
};

const wordsOf = s => s.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean);
/* Marks which words of the original appear, in order, in what was typed (longest common subsequence). */
function matched(target, typed) {
  const t = Array.from({ length: target.length + 1 }, () => new Array(typed.length + 1).fill(0));
  for (let i = target.length - 1; i >= 0; i--)
    for (let j = typed.length - 1; j >= 0; j--)
      t[i][j] = target[i] === typed[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const hit = new Array(target.length).fill(false);
  for (let i = 0, j = 0; i < target.length && j < typed.length;) {
    if (target[i] === typed[j]) { hit[i] = true; i++; j++; }
    else if (t[i + 1][j] >= t[i][j + 1]) i++;
    else j++;
  }
  return hit;
}

pages.listening = () => {
  const synth = window.speechSynthesis;
  let index = randomInt(DICTATION.length);
  const result = el('div', { 'aria-live': 'polite' });
  const input = el('textarea', { rows: '3', id: 'heard', spellcheck: false });
  const speed = el('select', { id: 'speed' }, [['0.8', 'Slower'], ['1', 'Normal'], ['1.15', 'Faster']].map(([v, t]) => el('option', { value: v, text: t })));
  speed.value = '1';
  speed.style.width = 'auto';
  const voice = el('select', { id: 'voice' });
  let voices = [];
  const fillVoices = () => {
    voices = synth.getVoices().filter(v => v.lang.toLowerCase().startsWith('en'));
    voice.replaceChildren(...voices.map((v, i) => el('option', { value: String(i), text: v.name })));
  };
  if (synth) {
    fillVoices();
    synth.addEventListener('voiceschanged', fillVoices);
    onLeave(() => synth.cancel());
  }
  const answerText = el('p', { class: 'prompt', text: DICTATION[index] });
  const answer = el('details', { class: 'sheet' }, el('summary', { text: 'Show answer' }), answerText);
  const play = () => {
    if (!synth) { result.textContent = 'This browser cannot read sentences aloud. Try Chrome or Edge.'; return; }
    synth.cancel();
    const speech = new SpeechSynthesisUtterance(DICTATION[index]);
    speech.lang = 'en-GB';
    speech.rate = Number(speed.value);
    if (voices[voice.value]) { speech.voice = voices[voice.value]; speech.lang = speech.voice.lang; }
    synth.speak(speech);
  };
  const reveal = hit => el('p', { class: 'prompt' }, DICTATION[index].split(' ').map(word => {
    const parts = wordsOf(word).length;
    let ok = true;
    for (let k = 0; k < parts; k++) ok = hit.shift() && ok;
    return [el('span', { class: ok ? '' : 'missed', text: word }), ' '];
  }));
  const checkAnswer = () => {
    const target = wordsOf(DICTATION[index]);
    if (!input.value.trim()) { result.textContent = 'Type what you heard first.'; return; }
    const hit = matched(target, wordsOf(input.value));
    const right = hit.filter(Boolean).length;
    markActive();
    result.replaceChildren(
      el('p', { class: right === target.length ? 'good' : 'bad', text: right + ' of ' + target.length + ' words correct' }),
      reveal([...hit]));
  };
  const next = () => {
    index = (index + 1 + randomInt(DICTATION.length - 1)) % DICTATION.length;
    input.value = '';
    result.replaceChildren();
    answer.open = false;
    answerText.textContent = DICTATION[index];
    play();
  };

  return [
    el('h1', { text: 'Listening' }),
    el('p', { class: 'soft', text: 'Dictation: play a sentence, type what you hear, then check. Try not to replay more than twice.' }),
    el('div', { class: 'sheet' },
      el('div', { class: 'row' }, btn('Play sentence', play, 'primary'), el('label', { for: 'speed', text: 'Speed' }), speed),
      el('label', { class: 'field', for: 'voice', text: 'Voice' }), voice,
      el('label', { class: 'field', for: 'heard', text: 'What did you hear?' }), input,
      el('div', { class: 'row' }, btn('Check', checkAnswer), btn('Next sentence', next)),
      result),
    answer,
    el('h2', { text: 'Longer recordings (' + TALKS.length + ')' }),
    el('p', { class: 'soft', text: 'Read the questions first, play once, then check. The computer voice is easier than the real IELTS recordings.' }),
    TALKS.map(talkCard),
    el('h2', { text: 'Listen to real people too' }),
    el('p', { text: 'The computer voice is clear and regular. Real speech is not, so spend most of your listening time on talks and interviews.' }),
    el('ul', { class: 'lines' }, [
      ['BBC Learning English: 6 Minute English', 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english'],
      ['TED Talks', 'https://www.ted.com/talks']
    ].map(([name, href]) => el('li', {}, el('a', { href, target: '_blank', rel: 'noopener', text: name }))))
  ];
};

/* One recording: play it, answer, check, then read the transcript. */
function talkCard(talk, i) {
  const synth = window.speechSynthesis;
  const status = el('p', { class: 'soft small', role: 'status' });
  const play = () => {
    if (!synth) { status.textContent = 'This browser cannot read aloud. Try Chrome or Edge.'; return; }
    synth.cancel();
    const voices = synth.getVoices().filter(v => v.lang.toLowerCase().startsWith('en'));
    const speakers = [...new Set(talk.lines.map(([who]) => who))];
    talk.lines.forEach(([who, words]) => {
      /* short sentences, because some voices stop in the middle of a long one */
      (words.match(/[^.?!]+[.?!]+/g) || [words]).forEach(sentence => {
        const speech = new SpeechSynthesisUtterance(sentence.trim());
        const k = speakers.indexOf(who);
        speech.lang = 'en-GB';
        if (voices.length) { speech.voice = voices[k % voices.length]; speech.lang = speech.voice.lang; }
        speech.pitch = k ? 1.2 : 1;
        speech.rate = 0.95;
        synth.speak(speech);
      });
    });
  };
  const marks = [];
  const fields = talk.questions.map(([question, options], k) => {
    const mark = el('p', { class: 'small' });
    marks.push(mark);
    return el('fieldset', {}, el('legend', { text: (k + 1) + '. ' + question }),
      options.map((o, j) => el('label', {}, el('input', { type: 'radio', name: 't' + i + 'q' + k, value: String(j) }), el('span', { text: o }))), mark);
  });
  const total = el('p', { role: 'status' });
  const form = el('form', {}, fields, el('div', { class: 'row' }, el('button', { type: 'submit', class: 'primary', text: 'Check answers' })), total);
  form.addEventListener('submit', e => {
    e.preventDefault();
    let right = 0;
    talk.questions.forEach(([, options, answer], k) => {
      const picked = form.querySelector('input[name="t' + i + 'q' + k + '"]:checked');
      const ok = picked && Number(picked.value) === answer;
      if (ok) right++;
      marks[k].className = 'small ' + (ok ? 'good' : 'bad');
      marks[k].textContent = ok ? 'Correct' : 'Answer: ' + options[answer];
    });
    total.textContent = right + ' of ' + talk.questions.length + ' correct';
    markActive();
  });
  return el('details', {}, el('summary', { text: 'Part ' + talk.part + ': ' + talk.title }),
    el('div', { class: 'row' }, btn('Play recording', play, 'primary'), btn('Stop', () => synth && synth.cancel())),
    status, form,
    el('details', {}, el('summary', { class: 'small', text: 'Show transcript' }),
      talk.lines.map(([who, words]) => el('p', {}, el('strong', { text: who + ': ' }), words))));
}

pages.grammar = () => {
  const box = el('div');
  const topics = ['All topics', ...new Set(GRAMMAR.map(q => q[0]))];
  const select = el('select', { id: 'gtopic' }, topics.map(t => el('option', { value: t, text: t })));
  let set = [], n = 0, score = 0;
  const start = () => {
    const pool = GRAMMAR.filter(q => select.value === 'All topics' || q[0] === select.value);
    for (let i = pool.length - 1; i > 0; i--) { const j = randomInt(i + 1); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    set = pool.slice(0, 10); n = 0; score = 0;
    ask();
  };
  const ask = () => {
    if (n >= set.length) {
      box.replaceChildren(
        el('p', { class: 'prompt', text: 'You got ' + score + ' of ' + set.length + '.' }),
        el('p', { class: 'soft', text: score === set.length ? 'All correct.' : 'The ones you missed are in your mistake list.' }),
        el('div', { class: 'row' }, btn('Try another set', start, 'primary'), el('a', { href: url('mistakes'), text: 'Open mistake list' })));
      return;
    }
    const [topic, question, options, answer, why] = set[n];
    const feedback = el('div', { 'aria-live': 'polite' });
    const buttons = options.map((option, i) => btn(option, () => {
      buttons.forEach((b, j) => { b.disabled = true; if (j === answer) b.classList.add('right'); });
      const ok = i === answer;
      if (ok) score++;
      else {
        buttons[i].classList.add('wrong');
        const fill = text => question.includes('___') ? question.replace('___', text === '(no word)' ? '' : text).replace(/\s+/g, ' ').trim() : text;
        addMistake(fill(option), fill(options[answer]), topic + ': ' + why);
      }
      markActive();
      const next = btn(n + 1 === set.length ? 'See result' : 'Next question', () => { n++; ask(); }, 'primary');
      feedback.replaceChildren(el('p', { class: ok ? 'good' : 'bad', text: ok ? 'Correct.' : 'Not quite.' }), el('p', { text: why }), next);
      next.focus();
    }));
    box.replaceChildren(
      el('p', { class: 'soft small', text: topic + ' · ' + (n + 1) + ' of ' + set.length }),
      el('p', { class: 'prompt', text: question }),
      el('div', { class: 'options' }, buttons), feedback);
  };
  select.addEventListener('change', start);
  start();
  return [
    el('h1', { text: 'Grammar' }),
    el('p', { class: 'soft', text: 'Ten short questions. Wrong answers go to your mistake list.' }),
    el('label', { class: 'field', for: 'gtopic', text: 'Topic' }), select,
    el('div', { class: 'sheet' }, box)
  ];
};

pages.reading = () => {
  const box = el('div');
  const tabs = READING.map((r, i) => btn((i + 1) + '. ' + r.title, () => open(i)));
  function open(i) {
    store.set('passage', i);
    tabs.forEach((t, j) => { t.className = i === j ? 'primary' : ''; t.setAttribute('aria-pressed', String(i === j)); });
    const passage = READING[i];
    const marks = [];
    const fields = passage.questions.map(([q, options], k) => {
      const mark = el('p', { class: 'small' });
      marks.push(mark);
      return el('fieldset', {}, el('legend', { text: (k + 1) + '. ' + q }),
        options.map((o, j) => el('label', {}, el('input', { type: 'radio', name: 'q' + k, value: String(j) }), el('span', { text: o }))), mark);
    });
    const total = el('p', { role: 'status' });
    const form = el('form', {}, fields, el('div', { class: 'row' }, el('button', { type: 'submit', class: 'primary', text: 'Check answers' })), total);
    form.addEventListener('submit', e => {
      e.preventDefault();
      let right = 0;
      passage.questions.forEach(([, options, answer], k) => {
        const picked = form.querySelector('input[name="q' + k + '"]:checked');
        const ok = picked && Number(picked.value) === answer;
        if (ok) right++;
        marks[k].className = 'small ' + (ok ? 'good' : 'bad');
        marks[k].textContent = ok ? 'Correct' : 'Answer: ' + options[answer];
      });
      total.textContent = right + ' of ' + passage.questions.length + ' correct';
      markActive();
    });
    box.replaceChildren(el('h2', { text: passage.title }), ...passage.text.map(p => el('p', { class: 'passage', text: p })), form);
  }
  open(store.get('passage', 0));
  return [
    el('h1', { text: 'Reading' }),
    el('p', { class: 'soft', text: 'Short daily practice builds speed and new phrases.' }),
    el('details', {}, el('summary', { text: 'Choose a passage (' + READING.length + ')' }), el('div', { class: 'row' }, tabs)), box
  ];
};

pages.words = () => {
  const gaps = [0, 1, 3, 7, 14, 30]; // days until the next review
  const everything = () => [...WORDS, ...store.get('ownWords', [])];
  const card = el('div', { class: 'sheet' });
  const status = el('p', { class: 'soft' });
  let last = null;
  const deal = () => {
    const seen = store.get('words', {});
    const due = everything().filter(([w]) => seen[w] && seen[w].due <= dayKey());
    const fresh = everything().filter(([w]) => !seen[w]);
    const today = store.get('newToday', { date: '', count: 0 });
    const newLeft = today.date === dayKey() ? Math.max(0, 15 - today.count) : 15;
    const queue = [...due, ...fresh.slice(0, newLeft)];
    status.textContent = queue.length + ' to do now · ' + Object.keys(seen).length + ' started of ' + everything().length;
    if (!queue.length) {
      card.replaceChildren(el('p', { class: 'prompt', text: 'Done for today.' }), el('p', { class: 'soft', text: 'Come back tomorrow for your next review.' }));
      return;
    }
    const [word, meaning, example] = queue.length > 1 && queue[0][0] === last ? queue[1] : queue[0];
    last = word;
    const answer = el('div', { 'aria-live': 'polite' });
    const rate = knew => {
      const all = store.get('words', {});
      if (!all[word]) {
        const t = store.get('newToday', { date: '', count: 0 });
        store.set('newToday', { date: dayKey(), count: t.date === dayKey() ? t.count + 1 : 1 });
      }
      const level = knew ? Math.min((all[word]?.level || 0) + 1, gaps.length - 1) : 0;
      all[word] = { level, due: dayKey(addDays(new Date(), gaps[level])) };
      store.set('words', all);
      markActive();
      deal();
    };
    const reveal = btn('Show meaning', () => {
      reveal.hidden = true;
      answer.replaceChildren(
        el('p', {}, el('strong', { text: meaning })),
        el('p', { class: 'passage', text: example }),
        el('p', { class: 'soft small', text: 'Say a sentence of your own with it, then choose.' }),
        el('div', { class: 'row' }, btn('I knew it', () => rate(true), 'primary'), btn('Show it again', () => rate(false))));
    }, 'primary');
    card.replaceChildren(el('p', { class: 'prompt', text: word }), el('div', { class: 'row' }, reveal), answer);
  };

  const fields = [['nw', 'Word or phrase'], ['nm', 'Meaning'], ['ne', 'Example sentence']].map(([id, label]) => [el('label', { class: 'field', for: id, text: label }), el('input', { id, size: '50', autocomplete: 'off' })]);
  const message = el('p', { class: 'small', role: 'status' });
  const form = el('form', {}, fields, el('div', { class: 'row' }, el('button', { type: 'submit', text: 'Add to my words' })), message);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const values = fields.map(([, input]) => input.value.trim());
    if (!values[0] || !values[1]) { message.textContent = 'Enter the word and its meaning.'; return; }
    if (everything().some(([w]) => w.toLowerCase() === values[0].toLowerCase())) { message.textContent = 'That one is already in your list.'; return; }
    store.set('ownWords', [...store.get('ownWords', []), values]);
    form.reset();
    message.textContent = 'Added.';
    deal();
  });
  deal();
  return [
    el('h1', { text: 'Words' }),
    el('p', { class: 'soft', text: 'Up to 15 new phrases a day. Ones you know come back after 1, 3, 7, 14 and 30 days.' }),
    status, card,
    el('h2', { text: 'Add your own' }), form
  ];
};

pages.mistakes = () => {
  const list = el('ul', { class: 'lines' });
  const paint = () => {
    const items = store.get('mistakes', []);
    list.replaceChildren(...(items.length ? items.map(m => el('li', {},
      el('div', {},
        el('div', {}, el('span', { class: 'missed', text: m.wrong })),
        el('div', { class: 'good', text: m.right }),
        el('div', { class: 'soft small', text: [m.note, m.date].filter(Boolean).join(' · ') })),
      btn('Remove', () => { store.set('mistakes', store.get('mistakes', []).filter(x => x.id !== m.id)); paint(); }, 'link')))
      : [el('li', {}, el('span', { class: 'soft', text: 'No mistakes saved yet. Add one above, or try a grammar set.' }))]));
  };
  const fields = [['mw', 'What I said or wrote'], ['mr', 'Correct version'], ['mn', 'Why (optional)']].map(([id, label]) => [el('label', { class: 'field', for: id, text: label }), el('input', { id, size: '60', autocomplete: 'off', spellcheck: false })]);
  const message = el('p', { class: 'small', role: 'status' });
  const form = el('form', {}, fields, el('div', { class: 'row' }, el('button', { type: 'submit', class: 'primary', text: 'Save mistake' })), message);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const [wrong, right, note] = fields.map(([, input]) => input.value.trim());
    if (!wrong || !right) { message.textContent = 'Enter both the mistake and the correct version.'; return; }
    addMistake(wrong, right, note);
    markActive();
    form.reset();
    message.textContent = 'Saved.';
    paint();
  });
  paint();
  return [
    el('h1', { text: 'Mistakes' }),
    el('p', { class: 'soft', text: 'Write down every correction. Review this list on Sunday.' }),
    form,
    el('h2', { text: 'My list' }),
    el('div', { class: 'row' }, copyButton('Copy list for Sunday review', () => {
      const items = store.get('mistakes', []);
      if (!items.length) { message.textContent = 'Your list is empty.'; return ''; }
      return PROMPTS.review(items.map(m => '- ' + m.wrong + ' → ' + m.right).join('\n'));
    })),
    list
  ];
};

pages.progress = () => {
  const scores = store.get('scores', {});
  const chart = el('div', {}, rulers());
  const rows = [...ROADMAP, ...LATER_PHASES].map((month, r) => {
    const test = addDays(START, month.day ?? [27, 55, 90][r]);
    const values = scores[r] || (scores[r] = []);
    const average = el('td');
    const paint = () => {
      const full = SKILLS.every((_, i) => typeof values[i] === 'number');
      const a = full ? values.reduce((x, y) => x + y, 0) / 4 : null;
      average.textContent = full ? Math.round(a * 10) / 10 + (a >= month.goal ? ' ✓' : '') : '—';
    };
    const inputs = SKILLS.map((skill, i) => {
      const input = el('input', { type: 'number', min: '0', max: '100', value: values[i] ?? '', 'aria-label': skill.name + ' score on ' + niceDate(test) });
      input.value = values[i] ?? '';
      input.addEventListener('input', () => {
        const v = input.valueAsNumber;
        values[i] = v >= 0 && v <= 100 ? v : null;
        store.set('scores', scores);
        paint();
        chart.replaceChildren(rulers());
      });
      return el('td', {}, input);
    });
    paint();
    return el('tr', {}, el('td', { text: niceDate(test) }), inputs, average, el('td', { text: String(month.goal) }));
  });

  let w = 0;
  const now = weekIndex();
  const months = ROADMAP.map(month => [
    el('h3', { text: month.name + ' (goal: average ' + month.goal + ')' }),
    month.weeks.map(([title]) => {
      const i = w++;
      const from = addDays(START, i * 7);
      return el('details', { open: i === now }, el('summary', { text: 'Week ' + (i + 1) + ': ' + title + ' · from ' + niceDate(from) }), weekTasks(i));
    })
  ]);

  const message = el('p', { class: 'small', role: 'status' });
  const file = el('input', { type: 'file', accept: '.json,application/json', id: 'restore' });
  file.addEventListener('change', async () => {
    try {
      const data = JSON.parse(await file.files[0].text());
      const entries = Object.entries(data).filter(([k]) => k.startsWith('roadmap.'));
      if (!entries.length) throw new Error('empty');
      entries.forEach(([k, v]) => localStorage.setItem(k, v));
      message.textContent = 'Restored. Open any page to see it.';
      chart.replaceChildren(rulers());
    } catch {
      message.textContent = 'That file is not a backup from this site.';
    }
  });
  const backup = btn('Download my data', () => {
    const data = {};
    try {
      Object.keys(localStorage).filter(k => k.startsWith('roadmap.')).forEach(k => { data[k] = localStorage.getItem(k); });
    } catch {}
    const file = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    el('a', { href: file, download: 'english-backup-' + dayKey() + '.json' }).click();
    setTimeout(() => URL.revokeObjectURL(file), 1000);
  });

  return [
    el('h1', { text: 'Progress' }),
    el('p', { class: 'soft', text: 'The goal is 90 (C2) in one year, with 2 hours a day. This is an estimate, so check your score each month and move the date if you need to.' }),
    chart,
    el('h2', { text: 'Test scores' }),
    el('p', { class: 'soft', text: 'Take the EF SET at the end of each month and enter the result.' }),
    el('div', { class: 'scroll' }, el('table', {},
      el('thead', {}, el('tr', {}, ['Test date', ...SKILLS.map(s => s.name), 'Average', 'Goal'].map(t => el('th', { text: t })))),
      el('tbody', {}, rows))),
    el('h2', { text: '1-year plan' }), months, el('h3', { text: 'After week 13' }), laterPhases(),
    el('h2', { text: 'Backup' }),
    el('p', { class: 'soft', text: 'Everything is saved only in this browser. Download a copy now and then, or to move to another device.' }),
    el('div', { class: 'row' }, backup),
    el('label', { class: 'field', for: 'restore', text: 'Restore from a backup file' }), file, message
  ];
};

/* ---------- start ---------- */
const page = root.dataset.page;
if (Object.hasOwn(pages, page)) root.replaceChildren(...pages[page]().flat(Infinity));
