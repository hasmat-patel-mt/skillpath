// Turn the lesson body from Sanity (Portable Text) back into Markdown, so it goes
// through Astro's normal Markdown pipeline: Shiki highlighting, heading ids and the
// "On this page" list all keep working exactly as before.
//
// One convention: a code block placed directly after a numbered list item belongs to that
// step (it is indented inside it), which is how step-by-step instructions are written.
// After a bullet list, a code block stands on its own.

interface Span { _type: 'span'; text: string; marks?: string[] }
interface MarkDef { _key: string; _type: string; href?: string }
interface Block {
  _type: 'block';
  style?: string;
  listItem?: 'bullet' | 'number';
  level?: number;
  markDefs?: MarkDef[];
  children: Span[];
}
interface CodeBlock { _type: 'code'; language?: string; code?: string }
interface TableBlock { _type: 'dataTable'; rows?: { cells?: string[] }[] }
/** An image block; src/srcset/width/height are filled in by the loader. */
interface ImageBlock { _type: 'image'; alt?: string; caption?: string; src?: string; srcset?: string; width?: number; height?: number }
type Node = Block | CodeBlock | TableBlock | ImageBlock | { _type: string };

const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Raw HTML inside the Markdown: a figure with a responsive image and an optional caption.
function figure(img: ImageBlock) {
  if (!img.src) return '';
  const caption = img.caption?.trim();
  return [
    '<figure class="lesson-figure">',
    `<img src="${attr(img.src)}" srcset="${attr(img.srcset ?? '')}" sizes="(min-width: 1100px) 760px, 100vw" width="${img.width ?? ''}" height="${img.height ?? ''}" alt="${attr(img.alt ?? '')}" loading="lazy" decoding="async" />`,
    caption ? `<figcaption>${attr(caption)}</figcaption>` : '',
    '</figure>',
  ].filter(Boolean).join('\n');
}

// Characters that would otherwise start Markdown or HTML syntax inside plain text.
const escapeText = (s: string) => s.replace(/[\\`*_[\]<]/g, (c) => '\\' + c);

function inlineCode(s: string) {
  const longest = Math.max(0, ...(s.match(/`+/g) ?? []).map((m) => m.length));
  const fence = '`'.repeat(longest + 1);
  const pad = s.startsWith('`') || s.endsWith('`') ? ' ' : '';
  return fence + pad + s + pad + fence;
}

/** Inline text of a block. Marks open and close across neighbouring spans, outermost first: link, bold, italic. */
function blockText(block: Block) {
  const links = new Map((block.markDefs ?? []).filter((d) => d._type === 'link').map((d) => [d._key, d.href ?? '']));
  const rank = (m: string) => (links.has(m) ? 0 : m === 'strong' ? 1 : 2);
  const open = (m: string) => (links.has(m) ? '[' : m === 'strong' ? '**' : '*');
  const close = (m: string) => (links.has(m) ? `](${links.get(m)})` : m === 'strong' ? '**' : '*');

  let out = '';
  let stack: string[] = [];
  for (const span of block.children ?? []) {
    const marks = span.marks ?? [];
    const want = marks.filter((m) => m !== 'code' && (links.has(m) || m === 'strong' || m === 'em')).sort((a, b) => rank(a) - rank(b));
    let keep = 0;
    while (keep < stack.length && keep < want.length && stack[keep] === want[keep]) keep++;
    for (let i = stack.length - 1; i >= keep; i--) out += close(stack[i]);
    for (let i = keep; i < want.length; i++) out += open(want[i]);
    stack = want;
    out += marks.includes('code') ? inlineCode(span.text) : escapeText(span.text).replace(/\n/g, '  \n');
  }
  for (let i = stack.length - 1; i >= 0; i--) out += close(stack[i]);
  return out;
}

function codeFence(c: CodeBlock) {
  const code = c.code ?? '';
  const fence = '`'.repeat(Math.max(3, ...(code.match(/`{3,}/g) ?? []).map((m) => m.length + 1)));
  return `${fence}${c.language || 'text'}\n${code}\n${fence}`;
}

const cell = (s: string) => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');
const indent = (text: string, pad: string) => text.split('\n').map((l) => (l ? pad + l : l)).join('\n');

export function portableTextToMarkdown(nodes: Node[]): string {
  const parts: string[] = [];

  // The list being collected: its items, and whether any item holds a code block (then it is a "loose" list).
  let items: string[] = [];
  let loose = false;
  let pads: string[] = []; // content indent for each level, from the item markers above it
  // Step-by-step instructions (a numbered list with code inside) keep counting after an
  // explanatory paragraph, until the next heading.
  let steps = 0; // top-level numbered items in the current list
  let resume = 0; // where the next numbered list carries on from
  const flush = () => {
    if (items.length) {
      parts.push(items.join(loose ? '\n\n' : '\n'));
      resume = loose && steps ? resume + steps : 0;
    }
    steps = 0;
    items = [];
    loose = false;
    pads = [];
  };

  let prev: Node | undefined;
  for (const node of nodes ?? []) {
    const b = node as Block;
    if (node._type === 'block' && b.listItem) {
      const level = Math.max(1, b.level ?? 1);
      const base = pads[level - 2] ?? '';
      const top = b.listItem === 'number' && level === 1;
      const marker = b.listItem === 'number' ? `${top && !steps ? resume + 1 : 1}.` : '-';
      if (top) steps++;
      pads[level - 1] = base + ' '.repeat(marker.length + 1);
      pads.length = level;
      items.push(`${base}${marker} ${blockText(b)}`);
    } else if (node._type === 'code' && prev?._type === 'block' && (prev as Block).listItem === 'number') {
      // A code block right after a numbered step lives inside that step.
      items[items.length - 1] += '\n\n' + indent(codeFence(node as CodeBlock), pads[pads.length - 1]);
      loose = true;
    } else {
      flush();
      if (/^h\d$/.test(b.style ?? '')) resume = 0;
      if (node._type === 'block') {
        const text = blockText(b);
        const style = b.style ?? 'normal';
        if (style === 'h2') parts.push(`## ${text}`);
        else if (style === 'h3') parts.push(`### ${text}`);
        else if (style === 'blockquote') parts.push(`> ${text}`);
        else if (text.trim()) parts.push(text);
      } else if (node._type === 'code') {
        parts.push(codeFence(node as CodeBlock));
      } else if (node._type === 'image') {
        const html = figure(node as ImageBlock);
        if (html) parts.push(html);
      } else if (node._type === 'dataTable') {
        const rows = ((node as TableBlock).rows ?? []).map((r) => r.cells ?? []);
        if (rows.length) {
          const width = Math.max(...rows.map((r) => r.length));
          const line = (r: string[]) => `| ${Array.from({ length: width }, (_, k) => cell(r[k] ?? '')).join(' | ')} |`;
          parts.push([line(rows[0]), `| ${Array(width).fill('---').join(' | ')} |`, ...rows.slice(1).map(line)].join('\n'));
        }
      }
    }
    // A code block inside an item keeps the list open for the next item.
    if (!(node._type === 'code' && items.length)) prev = node;
  }
  flush();
  return parts.join('\n\n') + '\n';
}
