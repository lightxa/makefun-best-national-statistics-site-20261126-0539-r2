// Angka Indonesia — charts drawn with plain SVG, no library.
// Every chart is built from the data arrays in data.js. Colours follow
// the site palette: navy ink, terracotta accent, warm paper gridlines.
const NS = 'http://www.w3.org/2000/svg';
const INK = '#12263f';
const ACCENT = '#c2410c';
const ACCENT_SOFT = '#e07840';
const TEAL = '#17635c';
const SAND = '#e7ddcb';
const MUTED = '#5d6b78';

function el(tag, attrs, text) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, String(v));
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

export function fmt(n, digits = 1) {
  return Number(n).toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function gridlines(svg, padL, padR, width, padT, innerH, min, max, unit, digits) {
  for (const frac of [0, 0.5, 1]) {
    const y = padT + innerH * (1 - frac);
    svg.appendChild(el('line', { x1: padL, y1: y, x2: width - padR, y2: y, stroke: SAND, 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', 'font-size': 11, fill: MUTED }, fmt(min + (max - min) * frac, digits) + unit));
  }
}

// Vertical bar chart. series: [{year, value}]
export function barChart(series, { width = 560, height = 280, unit = '', negative = false, digits = 2 } = {}) {
  const padL = 48, padR = 12, padT = 28, padB = 32;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const svg = el('svg', { class: 'chart', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Diagram batang' });
  const max = Math.max(...series.map((s) => Math.abs(s.value))) * 1.08;
  const min = negative ? -max : 0;
  const zeroY = padT + innerH * (1 - (0 - min) / (max - min));
  gridlines(svg, padL, padR, width, padT, innerH, min, max, unit, 0);
  svg.appendChild(el('line', { x1: padL, y1: zeroY, x2: width - padR, y2: zeroY, stroke: MUTED, 'stroke-width': 1 }));
  const slot = innerW / series.length;
  const bw = Math.min(46, slot * 0.6);
  series.forEach((s, i) => {
    const cx = padL + slot * i + slot / 2;
    const yTop = padT + innerH * (1 - (s.value - min) / (max - min));
    const y = s.value >= 0 ? yTop : zeroY;
    const h = Math.abs(yTop - zeroY);
    const fill = s.value < 0 ? '#a33b2e' : (i === series.length - 1 ? ACCENT : TEAL);
    svg.appendChild(el('rect', { x: cx - bw / 2, y, width: bw, height: Math.max(h, 1), rx: 3, fill }));
    svg.appendChild(el('text', { x: cx, y: (s.value >= 0 ? yTop - 7 : zeroY + h + 15), 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 600, fill: INK }, fmt(s.value, digits) + unit));
    svg.appendChild(el('text', { x: cx, y: height - 10, 'text-anchor': 'middle', 'font-size': 11, fill: MUTED }, String(s.year)));
  });
  return svg;
}

// Grouped bar chart: two series side by side. series: [{year, a, b}]
export function groupedBarChart(series, { width = 560, height = 280, unit = '', labelA = 'A', labelB = 'B', digits = 1 } = {}) {
  const padL = 48, padR = 12, padT = 30, padB = 32;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const svg = el('svg', { class: 'chart', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Diagram batang berkelompok' });
  const max = Math.max(...series.flatMap((s) => [s.a, s.b])) * 1.1;
  gridlines(svg, padL, padR, width, padT, innerH, 0, max, unit, 0);
  const slot = innerW / series.length;
  const bw = Math.min(30, slot * 0.32);
  series.forEach((s, i) => {
    const cx = padL + slot * i + slot / 2;
    const hA = innerH * (s.a / max);
    const hB = innerH * (s.b / max);
    svg.appendChild(el('rect', { x: cx - bw - 2, y: padT + innerH - hA, width: bw, height: hA, rx: 3, fill: TEAL }));
    svg.appendChild(el('rect', { x: cx + 2, y: padT + innerH - hB, width: bw, height: hB, rx: 3, fill: ACCENT_SOFT }));
    svg.appendChild(el('text', { x: cx - bw / 2 - 1, y: padT + innerH - hA - 6, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: INK }, fmt(s.a, digits)));
    svg.appendChild(el('text', { x: cx + bw / 2 + 1, y: padT + innerH - hB - 6, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: INK }, fmt(s.b, digits)));
    svg.appendChild(el('text', { x: cx, y: height - 10, 'text-anchor': 'middle', 'font-size': 11, fill: MUTED }, String(s.year)));
  });
  const legend = el('g', { 'font-size': 12, fill: INK });
  legend.appendChild(el('rect', { x: padL, y: 4, width: 12, height: 12, rx: 2, fill: TEAL }));
  legend.appendChild(el('text', { x: padL + 17, y: 14 }, labelA));
  legend.appendChild(el('rect', { x: padL + 120, y: 4, width: 12, height: 12, rx: 2, fill: ACCENT_SOFT }));
  legend.appendChild(el('text', { x: padL + 137, y: 14 }, labelB));
  svg.appendChild(legend);
  return svg;
}

// Line chart with dots and value labels. series: [{year, value}]
export function lineChart(series, { width = 560, height = 280, unit = '', digits = 2 } = {}) {
  const padL = 48, padR = 18, padT = 28, padB = 32;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const svg = el('svg', { class: 'chart', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Diagram garis' });
  const vals = series.map((s) => s.value);
  const lo = Math.min(...vals), hi = Math.max(...vals);
  const span = (hi - lo) || 1;
  const min = lo - span * 0.18, max = hi + span * 0.18;
  const x = (i) => padL + innerW * (i / (series.length - 1));
  const y = (v) => padT + innerH * (1 - (v - min) / (max - min));
  gridlines(svg, padL, padR, width, padT, innerH, min, max, unit, 0);
  svg.appendChild(el('polyline', { points: series.map((s, i) => `${x(i)},${y(s.value)}`).join(' '), fill: 'none', stroke: INK, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
  series.forEach((s, i) => {
    svg.appendChild(el('circle', { cx: x(i), cy: y(s.value), r: 4.5, fill: ACCENT, stroke: '#fff', 'stroke-width': 1.5 }));
    svg.appendChild(el('text', { x: x(i), y: y(s.value) - 10, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 600, fill: INK }, fmt(s.value, digits) + unit));
    svg.appendChild(el('text', { x: x(i), y: height - 10, 'text-anchor': 'middle', 'font-size': 11, fill: MUTED }, String(s.year)));
  });
  return svg;
}

// Donut chart with a legend list beside it. slices: [{name, share}]
export function donutChart(slices, { size = 280, center = '' } = {}) {
  const colors = [INK, ACCENT, TEAL, ACCENT_SOFT, '#7a9e8f', '#c9b458', '#8a6d4b'];
  const wrap = document.createElement('div');
  wrap.className = 'donut-wrap';
  const svg = el('svg', { class: 'chart donut', viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': 'Diagram donat' });
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.58;
  let angle = -Math.PI / 2;
  slices.forEach((s, i) => {
    const frac = s.share / 100;
    const a2 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    const path = `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${cx + inner * Math.cos(a2)} ${cy + inner * Math.sin(a2)} A ${inner} ${inner} 0 ${large} 0 ${cx + inner * Math.cos(angle)} ${cy + inner * Math.sin(angle)} Z`;
    svg.appendChild(el('path', { d: path, fill: colors[i % colors.length] }));
    angle = a2;
  });
  if (center) {
    svg.appendChild(el('text', { x: cx, y: cy - 2, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: INK }, center));
    svg.appendChild(el('text', { x: cx, y: cy + 16, 'text-anchor': 'middle', 'font-size': 11, fill: MUTED }, 'total 100%'));
  }
  wrap.appendChild(svg);
  const legend = document.createElement('ul');
  legend.className = 'legend';
  slices.forEach((s, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="swatch" style="background:${colors[i % colors.length]}"></span>${s.name} <strong>${fmt(s.share, 1)}%</strong>`;
    legend.appendChild(li);
  });
  wrap.appendChild(legend);
  return wrap;
}

// Horizontal bar chart for ranked lists. rows: [{name, value}]
export function hbarChart(rows, { width = 560, unit = '', digits = 1 } = {}) {
  const rowH = 34, padL = 170, padR = 70, padT = 8;
  const height = padT + rows.length * rowH + 8;
  const svg = el('svg', { class: 'chart', viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Diagram batang horizontal' });
  const max = Math.max(...rows.map((r) => r.value));
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const w = (width - padL - padR) * (r.value / max);
    svg.appendChild(el('text', { x: padL - 8, y: y + 19, 'text-anchor': 'end', 'font-size': 12, fill: INK }, r.name));
    svg.appendChild(el('rect', { x: padL, y: y + 5, width: Math.max(w, 2), height: 20, rx: 3, fill: i === 0 ? ACCENT : TEAL }));
    svg.appendChild(el('text', { x: padL + w + 7, y: y + 20, 'font-size': 12, 'font-weight': 600, fill: INK }, fmt(r.value, digits) + unit));
  });
  return svg;
}
