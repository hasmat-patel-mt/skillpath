/**
 * The Forward Deployed Engineering course's cheat sheet. The comment after a console.log is what
 * Node prints, so keep the two together when editing. Names, figures and dates are invented.
 */
import type { Section } from '../cheatsheet';

export const intro =
  'Templates, commands and small programs for customer work, with invented figures. The JavaScript, TypeScript, Git and log examples were run; Linux service commands and Terraform were not, and were compared with the official docs in December 2026.';
export const placeholder = 'Filter: scope, runbook, terraform…';

const govuk = 'https://www.gov.uk/service-manual';

export const sections: Section[] = [
  {
    id: 'role',
    title: 'The job and a first week',
    lesson: ['what-is-fde', 'What an FDE does'],
    source: ['Palantir: a day as an FDE', 'https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1'],
    icon: 'iconoir:user',
    note: 'A forward deployed engineer works closely with one customer and ships working software. Companies use the title differently, so ask what a normal week looks like.',
    table: {
      head: ['Role', 'Main responsibility'],
      rows: [
        ['Product engineer', 'A capability that works for many customers'],
        ['Solutions consultant', 'Advice and design, often before a sale'],
        ['Forward deployed engineer', 'A working result for this customer'],
      ],
    },
    items: [
      {
        label: 'A typical stretch of work',
        lang: 'text',
        code: `1. Sit with the people who have the problem.
2. Agree what a first useful version does.
3. Get access to their data and systems.
4. Build, show, learn, repeat.
5. Put it into real use and hand it over.`,
      },
      {
        label: 'A first week with a new customer',
        lang: 'text',
        code: `Mon   watch two clerks work, and write down the steps
Tue   agree one measure with the manager
Wed   ask IT for a read-only test database
Thu   build one path from input to result
Fri   show it, note the changes, send the update`,
      },
    ],
  },
  {
    id: 'problem',
    title: 'Find the real problem',
    lesson: ['finding-the-problem', 'Finding the real problem'],
    source: ['GOV.UK: the discovery phase', `${govuk}/agile-delivery/how-the-discovery-phase-works`],
    icon: 'iconoir:search',
    note: 'A request such as "we need AI for invoices" is a clue, not a plan. Ask about real events, watch the work, and measure before you build.',
    items: [
      {
        label: 'Questions that work',
        lang: 'text',
        code: `Show me the last time you did this.
What happens before it, and after?
What do you do when it goes wrong?
What have you already tried?

Avoid: "Would you use...?"   (people say yes to be kind)`,
      },
      {
        label: 'A problem statement to read back',
        lang: 'text',
        code: `Claims staff spend about 20 minutes per claim finding the policy wording.
About 60 claims a day. A wrong clause means a payment is reworked.

Then ask: what is wrong with this?`,
      },
      {
        label: 'A starting number from stopwatch times',
        lang: 'js',
        code: `const times = [18, 22, 19, 55, 17, 21, 20].sort((a, b) => a - b); // minutes
const half = Math.floor(times.length / 2);
const median = times.length % 2 ? times[half] : (times[half - 1] + times[half]) / 2;
const average = times.reduce((sum, t) => sum + t, 0) / times.length;

console.log(median);             // 20  (report the middle value)
console.log(average.toFixed(1)); // 24.6  (one slow claim pulls it up)
console.log(times.at(-1));       // 55  (ask what happened here)`,
      },
    ],
  },
  {
    id: 'scope',
    title: 'Scope a first slice',
    lesson: ['scoping-a-first-slice', 'Scoping a first slice'],
    source: ['GOV.UK: the alpha phase', `${govuk}/agile-delivery/how-the-alpha-phase-works`],
    icon: 'iconoir:cut',
    note: 'A first slice is the smallest thing a real user can use for real work. Take one kind of case from input to result, and write down what is out.',
    items: [
      {
        label: 'A one-page scope',
        lang: 'text',
        code: `Problem:       staff spend 20 minutes a claim finding policy wording
First path:    home policies only, two clerks, a person checks each answer
Out of scope:  other policy types, sending letters
Success:       under 10 minutes a claim, checked after four weeks
Risks:         we may not be able to read the old documents
Needed:        50 sample policies and a test login, by Friday week`,
      },
      {
        label: 'Put the biggest risk first',
        lang: 'text',
        code: `Week 1   can we read the old documents at all?
Week 2   one path, from input to result
Week 3   two real users try it
Later    polish the screen`,
      },
      {
        label: 'Answer a new request',
        lang: 'text',
        code: `Yes, and here is what moves:
adding motor policies pushes the pilot back by two weeks.
Which do you want first?`,
      },
    ],
  },
  {
    id: 'data',
    title: 'Their data, systems and rules',
    lesson: ['their-data-and-systems', 'Their data and rules'],
    source: ['OWASP: secrets management', 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html'],
    icon: 'iconoir:lock',
    note: 'You are a guest: ask early for the least access that does the job. Keep their data where their policy says, and never go around a control.',
    items: [
      {
        label: 'An access request',
        lang: 'text',
        code: `System:  order database (test copy)
Level:   read only, orders and products tables
Why:     match incoming orders to product codes
Who:     one named account, mine
Until:   31 March, then disabled by their IT`,
      },
      {
        label: 'Keep a secrets file out of Git',
        lang: 'bash',
        code: `echo ".env" >> .gitignore   # do this before the first commit
echo "ORDERS_DB_URL=postgres://readonly_fde@test-db/orders" > .env
git check-ignore .env        # prints .env, so Git will not add it`,
      },
      {
        label: 'Copy only allowed fields, with a code',
        lang: 'js',
        code: `import { createHmac } from 'node:crypto';

const key = process.env.MASK_KEY ?? 'practice-only'; // keep the real key secret
const code = (v) => createHmac('sha256', key).update(v.toLowerCase()).digest('hex');
const rows = [
  { name: 'Asha', email: 'asha@example.com', amount: 120 },
  { name: 'Asha', email: 'Asha@example.com', amount: 45 },
];
const safe = rows.map((r) => ({ customer: code(r.email).slice(0, 8), amount: r.amount }));

console.log(safe[0].customer === safe[1].customer); // true  (you can still join)
console.log(Object.keys(safe[0]));                  // [ 'customer', 'amount' ]`,
      },
    ],
  },
  {
    id: 'messy',
    title: 'Integrate messy data',
    lesson: ['integrating-messy-data', 'Integrating messy data'],
    source: ['Zod: schemas', 'https://zod.dev/api'],
    icon: 'iconoir:filter',
    note: 'Real data has blanks and odd formats. Count them first, set bad rows aside with a reason, and never drop or invent a record silently.',
    table: {
      head: ['Value', '`z.coerce.date()`', '`z.iso.date()`'],
      rows: [
        ["`'2026-11-02'`", 'A `Date`', 'Accepted, stays text'],
        ['`null`', '1 January 1970', 'Rejected'],
        ["`''`", 'Rejected', 'Rejected'],
        ["`'05/03/2026'`", 'Read as 3 May', 'Rejected'],
      ],
    },
    items: [
      {
        label: 'Count the values of a field',
        lang: 'js',
        code: `const rows = [{ status: 'shipped' }, { status: 'Shipped ' }, { status: 'shipped' }];
const counts = new Map();
for (const row of rows) counts.set(row.status, (counts.get(row.status) ?? 0) + 1);

console.log([...counts]); // [ [ 'shipped', 2 ], [ 'Shipped ', 1 ] ]`,
      },
      {
        label: 'Validate, and set bad rows aside',
        lang: 'ts',
        code: `import { z } from 'zod'; // npm install zod

const Order = z.object({
  id: z.string().min(1),
  quantity: z.coerce.number().int().positive(),
});
const rows = [{ id: 'O-1', quantity: '3' }, { id: 'O-2', quantity: '' }];
const good: z.infer<typeof Order>[] = [];
const rejected: { id: string; field: string }[] = [];

for (const row of rows) {
  const result = Order.safeParse(row);
  if (result.success) good.push(result.data);
  else rejected.push({ id: row.id, field: String(result.error.issues[0].path[0]) });
}
console.log(good);     // [ { id: 'O-1', quantity: 3 } ]
console.log(rejected); // [ { id: 'O-2', field: 'quantity' } ]`,
      },
      {
        label: 'A date that must be there',
        lang: 'js',
        code: `import { z } from 'zod';

console.log(z.coerce.date().parse(null).toISOString());    // 1970-01-01T00:00:00.000Z
console.log(z.iso.date().safeParse(null).success);         // false
console.log(z.iso.date().safeParse('2026-11-02').success); // true`,
      },
      {
        label: 'Read two date formats, refuse the rest',
        lang: 'ts',
        code: `function parseDate(raw: string): string | null {
  const s = raw.trim();
  if (s === '') return null;
  if (/^\\d{4}-\\d{2}-\\d{2}$/.test(s)) return s;
  const m = s.match(/^(\\d{2})\\/(\\d{2})\\/(\\d{4})$/);
  if (m) return \`\${m[3]}-\${m[2]}-\${m[1]}\`; // assumes day first: confirm it!
  throw new Error(\`Unknown date format: \${raw}\`);
}
console.log(parseDate('05/03/2026')); // 2026-03-05
console.log(parseDate(' '));          // null`,
      },
      {
        label: 'Make a job safe to run twice',
        lang: 'js',
        code: `const saved = new Map(); // id -> order
const load = (batch) => batch.forEach((row) => saved.set(row.id, row));

const batch = [{ id: 'O-1', quantity: 3 }, { id: 'O-2', quantity: 1 }];
load(batch);
load(batch); // the job ran again

console.log(saved.size); // 2  (updated by ID, not added again)`,
      },
    ],
  },
  {
    id: 'linux',
    title: "Linux on a customer's server",
    lesson: ['linux-for-the-field', 'Linux on their server'],
    source: ['man7: journalctl', 'https://man7.org/linux/man-pages/man1/journalctl.1.html'],
    icon: 'iconoir:terminal',
    note: 'You may only have a terminal. Look first, read the logs, and get a yes before you change anything.',
    items: [
      {
        label: 'Look, do not touch',
        lang: 'bash',
        code: `ssh you@server          # connect
pwd; ls -la             # where am I, and what is here
df -h                   # is a disk full?
free -h                 # is memory short?
ps aux | grep node      # is the program running?
ss -ltnp                # which ports are listening?
curl -I http://localhost:3000/health`,
      },
      {
        label: 'Read the logs of a service',
        lang: 'bash',
        code: `systemctl status orders.service
journalctl -u orders.service --since "1 hour ago"
tail -f /var/log/orders/app.log                   # follow new lines, Ctrl+C stops
grep -i error /var/log/orders/app.log | tail -20  # the last 20 errors`,
      },
      {
        label: 'Protect secrets, and keep a copy before edits',
        lang: 'bash',
        code: `chmod 600 .env            # only the owner can read and write it
cp app.conf app.conf.bak  # your way back`,
      },
      {
        label: 'Summarise a log without changing it',
        lang: 'bash',
        code: `log=app.log   # lines like: 2026-12-29T09:02:10 ERROR database timeout

grep -c ' ERROR ' "$log"                                  # how many errors
grep ' ERROR ' "$log" | cut -d' ' -f3- | sort | uniq -c | sort -rn  # by message
grep -m1 ' ERROR ' "$log" | cut -d' ' -f1                 # when the first one was`,
      },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud and infrastructure as code',
    lesson: ['cloud-and-infrastructure-as-code', 'Cloud and infrastructure'],
    source: ['Terraform: provisioning', 'https://developer.hashicorp.com/terraform/cli/run'],
    icon: 'iconoir:cloud',
    note: 'Describe the setup in files, so it can be reviewed, repeated and removed. Read the plan before you apply it.',
    items: [
      {
        label: 'A provider and one bucket',
        lang: 'hcl',
        code: `terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region = "ap-south-1"
}

resource "aws_s3_bucket" "uploads" {
  bucket = "acme-orders-uploads-4821" # must be unique across AWS
}`,
      },
      {
        label: 'Label everything, keep the bucket private',
        lang: 'hcl',
        code: `provider "aws" { # this replaces the provider block above
  region = "ap-south-1"

  default_tags {
    tags = { project = "orders", owner = "your-team" }
  }
}

resource "aws_s3_bucket_public_access_block" "uploads" {
  bucket                  = aws_s3_bucket.uploads.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}`,
      },
      {
        label: 'The commands, in order',
        lang: 'bash',
        code: `terraform init      # download the provider
terraform plan      # show what would change
terraform apply     # make the change, after you confirm
terraform destroy   # remove what these files created`,
      },
      {
        label: 'Keep Terraform state out of Git',
        lang: 'text',
        code: `# .gitignore (the state file can hold secrets in plain text)
.terraform/
*.tfstate
*.tfstate.*`,
      },
    ],
  },
  {
    id: 'production',
    title: 'From prototype to production',
    lesson: ['prototype-to-production', 'Prototype to production'],
    source: ['GOV.UK: the beta phase', `${govuk}/agile-delivery/how-the-beta-phase-works`],
    icon: 'iconoir:rocket',
    note: 'A demo shows that an idea can work. Production means it keeps working when you are not in the room.',
    table: {
      head: ['Release step', 'Who relies on it'],
      rows: [
        ['Shadow', 'Nobody: people work as before, you compare'],
        ['Pilot', 'A few users, with a person checking results'],
        ['Widen', 'More users, fewer checks, once numbers hold'],
      ],
    },
    items: [
      {
        label: 'Compare a shadow run',
        lang: 'js',
        code: `const results = [
  { id: 'C-201', person: 'pay', tool: 'pay' },
  { id: 'C-203', person: 'refer', tool: 'pay' },
  { id: 'C-205', person: 'pay', tool: 'refer' },
];
const different = results.filter((r) => r.person !== r.tool);
const wouldPay = different.filter((r) => r.tool === 'pay').map((r) => r.id);

console.log(results.length - different.length, 'agreed'); // 1 agreed
console.log(wouldPay); // [ 'C-203' ]  (the worst kind of error here)`,
      },
      {
        label: 'What the demo left out',
        lang: 'text',
        code: `Errors     what does the user see when a step fails?
Access     who may see which records?
Load       what happens at month end?
Watching   who finds out it broke, and how?
Fallback   how is the work done if it is off?
Cost       what does it cost per day at full use?`,
      },
      {
        label: 'A go-live checklist',
        lang: 'text',
        code: `[ ] errors and slow requests alert a named person
[ ] a daily count of orders processed and rejected
[ ] clerks can switch to manual entry, and have practised once
[ ] access and secrets moved off personal accounts
[ ] pilot: two clerks for two weeks, review on a set date`,
      },
    ],
  },
  {
    id: 'stakeholders',
    title: 'Updates and stakeholders',
    lesson: ['working-with-stakeholders', 'Working with stakeholders'],
    source: ['GOV.UK: agile governance', `${govuk}/agile-delivery/governance-principles-for-agile-service-delivery`],
    icon: 'iconoir:group',
    note: 'Make sure nobody is surprised. Give bad news as soon as you believe it, with the options.',
    items: [
      {
        label: 'A weekly update',
        lang: 'text',
        code: `Status:  pilot moves from 3 to 10 March.
Why:     database access arrived Thursday, not Monday.
Done:    email parsing works on 180 of 200 past orders.
Next:    connect to the test database; review the 20 failures.
Need:    a clerk for one hour on Tuesday.`,
      },
      {
        label: 'Say what you know and what you think',
        lang: 'text',
        code: `I know:        12 of 200 test orders have no date
I think:       they come from the old import
I will check:  with your operations lead on Monday`,
      },
      {
        label: 'Two people want different things',
        lang: 'text',
        code: `Buyer wants:   reporting      cost: two weeks
Users want:    faster entry   cost: one week
Decides:       whoever owns the outcome (not you, and not the code)
Write down:    the decision, the date and the reason`,
      },
    ],
  },
  {
    id: 'roi',
    title: 'Workflows and return on investment',
    lesson: ['business-workflows-and-roi', 'Workflows and ROI'],
    source: ['GOV.UK: measuring success', `${govuk}/measuring-success`],
    icon: 'iconoir:stats-up-square',
    note: 'Customers pay for a change in their work. Map how it is done now, then estimate the saving with your assumptions and a low case.',
    items: [
      {
        label: 'Map the current workflow',
        lang: 'text',
        code: `Step                       Who      Minutes
Read the email order       clerk    1
Type it into the system    clerk    4   <- slowest
Check stock                clerk    1

Also note: approvals, handoffs between teams, and the unusual cases`,
      },
      {
        label: 'The estimate as code',
        lang: 'js',
        code: `function estimate({ perDay, minutesSaved, hourly, running, build, days = 21 }) {
  const hours = (perDay * minutesSaved * days) / 60;
  const net = hours * hourly - running;
  const payback = net > 0 ? \`\${(build / net).toFixed(1)} months\` : 'never';
  return \`\${hours} hours, net \${net} a month, pays back in \${payback}\`;
}
const order = { perDay: 80, hourly: 20, running: 300, build: 8000 };

console.log(estimate({ ...order, minutesSaved: 4 }));
// 112 hours, net 1940 a month, pays back in 4.1 months
console.log(estimate({ ...order, minutesSaved: 0.5 }));
// 14 hours, net -20 a month, pays back in never`,
      },
      {
        label: 'Value that is not time',
        lang: 'text',
        code: `Measure           Today        Check again
Errors a week     record it    the same way, after the pilot
Days to reply     record it    the same way, after the pilot

Count the time people still spend checking the answers.`,
      },
    ],
  },
  {
    id: 'writing',
    title: 'Writing and handover',
    lesson: ['technical-writing', 'Technical writing'],
    source: ['Google: technical writing', 'https://developers.google.com/tech-writing/one'],
    icon: 'iconoir:edit-pencil',
    note: 'Your writing stays after you leave. Put the result first, write down why you decided, and test your instructions on another person.',
    table: {
      head: ['Document', 'The question it answers'],
      rows: [
        ['Scope', 'What are we building, and what are we not?'],
        ['Decision record', 'What did we choose, and why?'],
        ['Runbook', 'What do I do when it breaks?'],
        ['Weekly update', 'What is done, next and stuck?'],
      ],
    },
    items: [
      {
        label: 'Lead with the point',
        lang: 'text',
        code: `Before:  We looked into the sync issues and made some improvements.
         Let us know your thoughts.

After:   Orders now appear within 2 minutes (it was 30). I need a yes by
         Thursday to switch it on for all clerks. Details are below.`,
      },
      {
        label: 'A decision record',
        lang: 'text',
        code: `# Store orders in the customer's Postgres

Date: 2027-02-10
Decision: Write to their existing database, in a new schema.
Why: Their team already backs it up and knows it.
Rejected: A separate database, which nobody would own after handover.
Revisit if: Order volume grows beyond what it can handle.`,
      },
      {
        label: 'A runbook step',
        lang: 'text',
        code: `If orders stop appearing:
1. Run: systemctl status orders.service    Expect: active (running)
2. If not running, read: journalctl -u orders.service -n 50
3. If the log shows a database error, call the on-call contact.`,
      },
      {
        label: 'A README to hand over',
        lang: 'text',
        code: `# Order helper
Does:          drafts a reply to each new order, a clerk approves it
Run:           npm install, then npm start
Settings:      ORDERS_DB_URL, from your secret store
Tests:         npm test
If it stops:   see RUNBOOK.md
Known limits:  orders in two currencies are skipped
Owner:         a named person on your side`,
      },
      {
        label: 'Hand over by practice',
        lang: 'text',
        code: `1. Name an owner on their side early.
2. Build with them in the last weeks, not for them.
3. Break something in a test environment and let them fix it.
4. Remove your access on the agreed date.
Done when their team fixes a fault without you.`,
      },
    ],
  },
  {
    id: 'career',
    title: 'Interviews and leading work',
    lesson: ['coding-and-system-design-interviews', 'Coding and design rounds'],
    source: ['Node.js: test runner', 'https://nodejs.org/api/test.html'],
    icon: 'iconoir:suitcase',
    note: 'In an interview, ask before you code or design. On a long engagement, end every phase with a clear decision.',
    items: [
      {
        label: 'A way through a coding problem',
        lang: 'text',
        code: `1. Restate it and give an example.
2. Ask about empty input, repeats and size.
3. Describe a simple solution first.
4. Improve it if it is too slow.
5. Write it, then walk through your example.`,
      },
      {
        label: 'Two prices that add up to a target',
        lang: 'ts',
        code: `function pairFor(prices: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>(); // price -> position
  for (let i = 0; i < prices.length; i++) {
    const other = seen.get(target - prices[i]);
    if (other !== undefined) return [other, i];
    seen.set(prices[i], i);
  }
  return null;
}
console.log(pairFor([5, 20, 15], 35)); // [ 1, 2 ]
console.log(pairFor([10], 20));        // null  (one price is not used twice)`,
      },
      {
        label: 'Test the edge cases (pair.test.ts)',
        lang: 'ts',
        code: `// put export in front of function pairFor, and save it as pair.ts
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pairFor } from './pair.ts';

test('two equal prices', () => assert.deepEqual(pairFor([10, 10], 20), [0, 1]));
test('an empty list', () => assert.equal(pairFor([], 5), null));
// run it with: node --test`,
      },
      {
        label: 'The order of a system design answer',
        lang: 'text',
        code: `Needs       who uses it, and what must it do?
Numbers     how many users, documents and requests?
Parts       data in, storage, service, screen
Failure     what breaks, and what happens then?
Safety      who may see what?
Trade-offs  what did you choose not to do?`,
      },
      {
        label: 'Answer "use AI to speed up our claims"',
        lang: 'text',
        code: `Ask:      which step is slow, who does it, how often?
Slice:    one policy type, two users, a person checks every answer
Measure:  minutes per claim, before and after
Risk:     can we read the policy documents at all? Test that first.`,
      },
      {
        label: 'A phase decision note',
        lang: 'text',
        code: `Gate:        pilot to rollout
Measured:    20 minutes a claim before, 12 in the pilot, same method
Open:        two policy types not covered
Their team:  one person can restart it and read the logs
Decision:    one more team, review in four weeks`,
      },
      {
        label: 'Evidence for your product team',
        lang: 'text',
        code: `Rebuilt each time              Customers  Days each  Proposal
Importing files with bad dates 4          3          a built-in checker
Sign-in with their provider    3          2          a setting
A special approval rule        1          4          keep it custom`,
      },
    ],
  },
];
