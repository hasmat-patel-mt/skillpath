/* Charts and maps for the IELTS Academic Task 1 practice, in the same order as TASK1_ACADEMIC in ielts.js.
   All figures are invented. Colours follow the site theme. */

const BLUE = 'var(--brand)';
const GREY = 'var(--ink-faint)';
const box = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${fill}" ${extra}/>`;
const text = (x, y, words, anchor = 'middle', size = 12) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" style="fill:var(--ink)">${words}</text>`;
const line = (x1, y1, x2, y2, stroke = 'var(--line-input)', width = 1) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${stroke};stroke-width:${width}"/>`;
const frame = 'style="fill:none;stroke:var(--line-input)"';
const svg = (height, label, body) => `<svg viewBox="0 0 600 ${height}" role="img" aria-label="${label}" style="width:100%;height:auto;display:block">${body}</svg>`;

/* two series of bars side by side */
function bars(title, groups, first, second, names) {
  const max = Math.ceil(Math.max(...first, ...second) / 10) * 10;
  const y = v => 250 - (v / max) * 200;
  const step = 540 / groups.length;
  let body = text(300, 16, title, 'middle', 13);
  for (let v = 0; v <= max; v += 10) body += line(40, y(v), 590, y(v)) + text(34, y(v) + 4, v, 'end', 11);
  groups.forEach((group, i) => {
    const x = 45 + i * step + step / 2 - 30;
    body += box(x, y(first[i]), 28, 250 - y(first[i]), BLUE) + box(x + 30, y(second[i]), 28, 250 - y(second[i]), GREY)
      + text(x + 14, y(first[i]) - 4, first[i], 'middle', 11) + text(x + 44, y(second[i]) - 4, second[i], 'middle', 11)
      + text(x + 29, 268, group);
  });
  body += box(210, 282, 12, 12, BLUE) + text(228, 292, names[0], 'start') + box(330, 282, 12, 12, GREY) + text(348, 292, names[1], 'start');
  return svg(300, `${title}. ${groups.map((g, i) => `${g}: ${first[i]} in ${names[0]}, ${second[i]} in ${names[1]}`).join('; ')}`, body);
}

function trend(title, years, values) {
  const x = i => 60 + i * 125;
  const y = v => 240 - v * 2;
  let body = text(300, 16, title, 'middle', 13);
  for (let v = 0; v <= 100; v += 20) body += line(40, y(v), 590, y(v)) + text(34, y(v) + 4, v, 'end', 11);
  body += `<polyline points="${values.map((v, i) => `${x(i)},${y(v)}`).join(' ')}" style="fill:none;stroke:${BLUE};stroke-width:3"/>`;
  values.forEach((v, i) => { body += `<circle cx="${x(i)}" cy="${y(v)}" r="4" style="fill:${BLUE}"/>` + text(x(i), y(v) - 10, v) + text(x(i), 260, years[i]); });
  return svg(275, `${title}. ${years.map((yr, i) => `${yr}: ${values[i]}`).join(', ')}`, body);
}

function process(title, steps) {
  let body = text(300, 16, title, 'middle', 13);
  steps.forEach((step, i) => {
    const row = Math.floor(i / 4);
    const col = row % 2 ? 3 - (i % 4) : i % 4;
    const x = 10 + col * 150, y = 35 + row * 100;
    body += box(x, y, 120, 55, 'var(--bg-soft)', 'rx="8" stroke="var(--brand)"') + text(x + 60, y + 22, `${i + 1}.`) + text(x + 60, y + 40, step);
    if (i === steps.length - 1) return;
    if (i % 4 === 3) body += text(x + 60, y + 82, '↓', 'middle', 22);
    else body += text(row % 2 ? x - 15 : x + 135, y + 33, row % 2 ? '←' : '→', 'middle', 20);
  });
  return svg(200, `${title}: ${steps.join(', then ')}`, body);
}

const road = (x1, y1, x2, y2) => line(x1, y1, x2, y2, GREY, 8);
const area = (x, y, w, h, name) => box(x, y, w, h, 'var(--bg-soft)', 'rx="6" stroke="var(--line-input)"') + text(x + w / 2, y + h / 2 + 4, name);

const before = svg(250, 'Ten years ago: farmland in the north, a small market in the centre and one road from west to east',
  text(300, 16, 'Ten years ago (north at the top)', 'middle', 13) + box(5, 25, 590, 220, 'none', frame)
  + area(30, 40, 540, 70, 'Farmland') + road(5, 135, 595, 135) + text(60, 126, 'Road', 'middle', 11) + area(240, 155, 130, 55, 'Small market'));
const after = svg(250, 'Today: flats in the north, a mall where the market was, two main roads, a metro station and a small park',
  text(300, 16, 'Today', 'middle', 13) + box(5, 25, 590, 220, 'none', frame)
  + area(30, 40, 160, 70, 'Flats') + area(215, 40, 160, 70, 'Flats') + area(440, 40, 130, 70, 'Flats')
  + road(5, 135, 595, 135) + road(410, 25, 410, 245) + text(60, 126, 'Main road', 'middle', 11) + text(448, 232, 'Main road', 'middle', 11)
  + area(240, 155, 130, 55, 'Mall') + area(440, 155, 130, 40, 'Metro station') + area(40, 165, 150, 60, 'Small park'));

export const CHARTS = [
  bars('How office workers travelled to work (%)', ['Two-wheeler', 'Car', 'Bus', 'Metro', 'Walk'], [52, 18, 25, 0, 5], [44, 24, 14, 14, 4], ['2015', '2025']),
  trend('Households with home broadband (%)', ['2018', '2020', '2022', '2024', '2026'], [20, 35, 55, 70, 76]),
  bars('Average household spending (%)', ['Food', 'Housing', 'Education', 'Transport', 'Other'], [40, 20, 10, 12, 18], [31, 27, 15, 13, 14], ['2010', '2025']),
  bars('Water use in two cities (%)', ['Homes', 'Industry', 'Parks', 'Leaks'], [45, 30, 15, 10], [60, 15, 5, 20], ['City A', 'City B']),
  process('How khakhra is made in a small unit', ['Mix', 'Knead', 'Divide', 'Roll thin', 'Roast and press', 'Cool', 'Pack']),
  before + after
];

/* Task wording that goes with each chart. */
export const CHART_TASKS = [
  'The chart shows how office workers in one city travelled to work in 2015 and 2025.',
  'The graph shows the percentage of households with home broadband in one town.',
  'The chart shows average household spending in 2010 and 2025.',
  'The chart compares how water is used in two cities.',
  'The diagram shows how khakhra is made in a small unit.',
  'The two maps show how a neighbourhood has changed in ten years.'
].map(intro => intro + ' Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.');
