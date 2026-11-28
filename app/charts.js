// HomeCents charts — small pure SVG builders. No library, no canvas:
// every chart is inline SVG the page renders from the ledger itself.
const NS = 'http://www.w3.org/2000/svg';

export function el(tag, attrs, children) {
  const s = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) s.setAttribute(k, v);
  if (children) for (const c of children) s.append(c);
  return s;
}

function text(x, y, str, attrs) {
  const t = el('text', { x, y, ...(attrs || {}) });
  t.textContent = str;
  return t;
}

export function money(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export function money2(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function pct(n, d = 1) {
  return (n * 100).toFixed(d) + '%';
}

// Donut of category spending. size in px; center shows the total.
export function donut(parts, size, centerTop, centerBottom) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  const svg = el('svg', { viewBox: `0 0 ${size} ${size}`, width: size, height: size, role: 'img', 'aria-label': 'Spending by category' });
  const cx = size / 2, cy = size / 2, r = size / 2 - 8, inner = r * 0.62;
  let a0 = -Math.PI / 2;
  for (const p of parts) {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    const d = `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} L ${xi1} ${yi1} A ${inner} ${inner} 0 ${large} 0 ${xi0} ${yi0} Z`;
    svg.append(el('path', { d, fill: p.color }));
    a0 = a1;
  }
  svg.append(text(cx, cy - 4, centerTop, { 'text-anchor': 'middle', 'font-size': size * 0.115, 'font-weight': 700, fill: '#221c15' }));
  svg.append(text(cx, cy + size * 0.09, centerBottom, { 'text-anchor': 'middle', 'font-size': size * 0.062, fill: '#6b6156' }));
  return svg;
}

// Vertical bars for the 11 months. width/height in px.
export function monthBars(months, width, height) {
  const svg = el('svg', { viewBox: `0 0 ${width} ${height}`, width, height, role: 'img', 'aria-label': 'Monthly spending, January to November' });
  const max = Math.max(...months.map((m) => m.spent));
  const padB = 16, padT = 18, bw = (width - 8) / months.length;
  months.forEach((m, i) => {
    const h = ((height - padB - padT) * m.spent) / max;
    const x = 4 + i * bw + bw * 0.18, y = height - padB - h;
    const isNov = i === months.length - 1;
    svg.append(el('rect', { x: x.toFixed(1), y: y.toFixed(1), width: (bw * 0.64).toFixed(1), height: h.toFixed(1), rx: 3, fill: isNov ? '#d9480f' : '#5b21b6' }));
    svg.append(text(x + bw * 0.32, y - 4, money(m.spent), { 'text-anchor': 'middle', 'font-size': 9, fill: '#221c15', 'font-weight': isNov ? 700 : 400 }));
    svg.append(text(x + bw * 0.32, height - 4, m.m, { 'text-anchor': 'middle', 'font-size': 9, fill: '#6b6156' }));
  });
  return svg;
}

// Line chart of the monthly savings rate. width/height in px.
export function rateLine(months, width, height) {
  const svg = el('svg', { viewBox: `0 0 ${width} ${height}`, width, height, role: 'img', 'aria-label': 'Savings rate by month' });
  const rates = months.map((m) => (m.income - m.spent) / m.income);
  const padL = 30, padB = 16, padT = 10, padR = 6;
  const yFor = (r) => padT + (1 - (r - 0.1) / 0.3) * (height - padT - padB);
  const xFor = (i) => padL + (i * (width - padL - padR)) / (months.length - 1);
  // 20% target line
  const y20 = yFor(0.2);
  svg.append(el('line', { x1: padL, y1: y20, x2: width - padR, y2: y20, stroke: '#d9480f', 'stroke-dasharray': '4 3', 'stroke-width': 1.5 }));
  svg.append(text(width - padR, y20 - 4, '20% target', { 'text-anchor': 'end', 'font-size': 9, fill: '#d9480f' }));
  const pts = rates.map((r, i) => `${xFor(i).toFixed(1)},${yFor(r).toFixed(1)}`).join(' ');
  svg.append(el('polyline', { points: pts, fill: 'none', stroke: '#0f766e', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
  rates.forEach((r, i) => {
    svg.append(el('circle', { cx: xFor(i), cy: yFor(r), r: 3.5, fill: '#0f766e', stroke: '#f8f4ec', 'stroke-width': 1.5 }));
  });
  months.forEach((m, i) => svg.append(text(xFor(i), height - 4, m.m, { 'text-anchor': 'middle', 'font-size': 9, fill: '#6b6156' })));
  svg.append(text(4, yFor(0.4) + 3, '40%', { 'font-size': 9, fill: '#6b6156' }));
  svg.append(text(4, yFor(0.1) + 3, '10%', { 'font-size': 9, fill: '#6b6156' }));
  return svg;
}

// Money river (Sankey-style): income on the left, four buckets in the
// middle, destinations on the right. Flow widths are proportional to $.
export function moneyRiver(flows, width, height) {
  // flows: [{from, to, value, color}] with node columns:
  // col 0: income; col 1: buckets; col 2: destinations (only when a flow
  // has col 1). A node's height is the larger of its inflow and outflow —
  // a middle bucket's inflow equals its outflow and must not be counted
  // twice.
  const svg = el('svg', { viewBox: `0 0 ${width} ${height}`, width, height, role: 'img', 'aria-label': 'Where November income flows' });
  const nCols = flows.some((f) => f.col === 1) ? 3 : 2;
  const colW = 150, gap = nCols > 1 ? (width - colW * nCols) / (nCols - 1) : 0;
  const nodeX = [0, colW + gap, colW * 2 + gap * 2];
  const cols = [[], [], []];
  function nodeAt(ci, name, color) {
    let n = cols[ci].find((x) => x.name === name);
    if (!n) { n = { name, color, in: 0, out: 0 }; cols[ci].push(n); }
    return n;
  }
  for (const f of flows) {
    nodeAt(f.col, f.from, f.color).out += f.value;
    nodeAt(f.col + 1, f.to, f.color).in += f.value;
  }
  const total = cols[0].reduce((s, n) => s + n.out, 0);
  // scale leaves room for the tallest column's gaps, so no column overflows
  const maxGaps = Math.max(0, ...cols.slice(0, nCols).map((nodes) => nodes.length - 1));
  const scale = (height - 30 - maxGaps * 6) / total;
  // lay out nodes top-down per column
  const layout = cols.slice(0, nCols).map((nodes) => {
    const totalH = nodes.reduce((s, n) => s + Math.max(n.in, n.out), 0) * scale + (nodes.length - 1) * 6;
    let y = (height - totalH) / 2;
    return nodes.map((n) => {
      const h = Math.max(Math.max(n.in, n.out) * scale, 2);
      const node = { ...n, y, h, value: Math.max(n.in, n.out) };
      y += h + 6;
      return node;
    });
  });
  // flows first (under the nodes); bands track separately per column AND
  // per side — a bucket's inflow cursor ('in') must not be reused as its
  // outflow cursor ('out'), or every outflow starts at the node's bottom
  const edgeY = new Map();
  for (const f of flows) {
    const fromNode = layout[f.col].find((n) => n.name === f.from);
    const toNode = layout[f.col + 1].find((n) => n.name === f.to);
    const fy0 = edgeY.get('out:' + f.col + ':' + f.from) ?? fromNode.y;
    const fy1 = edgeY.get('in:' + (f.col + 1) + ':' + f.to) ?? toNode.y;
    const fh = Math.max(f.value * scale, 1.5);
    edgeY.set('out:' + f.col + ':' + f.from, fy0 + fh);
    edgeY.set('in:' + (f.col + 1) + ':' + f.to, fy1 + fh);
    const xA = nodeX[f.col] + colW, xB = nodeX[f.col + 1];
    const mx = (xA + xB) / 2;
    const d = `M ${xA} ${fy0} C ${mx} ${fy0}, ${mx} ${fy1}, ${xB} ${fy1} L ${xB} ${fy1 + fh} C ${mx} ${fy1 + fh}, ${mx} ${fy0 + fh}, ${xA} ${fy0 + fh} Z`;
    svg.append(el('path', { d, fill: f.color, opacity: 0.45 }));
  }
  // nodes + labels
  layout.forEach((nodes, ci) => {
    for (const n of nodes) {
      svg.append(el('rect', { x: nodeX[ci], y: n.y, width: colW, height: n.h, rx: 4, fill: n.color }));
      if (n.h >= 24) {
        svg.append(text(nodeX[ci] + colW / 2, n.y + n.h / 2 - 1, n.name, { 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#fff' }));
        svg.append(text(nodeX[ci] + colW / 2, n.y + n.h / 2 + 12, money(n.value), { 'text-anchor': 'middle', 'font-size': 10, fill: '#fff' }));
      } else if (n.h >= 12) {
        // thin node: name only, one line, centred — the value lives in the
        // table or note beside the river
        svg.append(text(nodeX[ci] + colW / 2, n.y + n.h / 2 + 3.5, n.name, { 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 700, fill: '#fff' }));
      }
    }
  });
  return svg;
}
