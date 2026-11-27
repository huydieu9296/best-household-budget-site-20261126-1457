// HomeLedger charts: small SVG charts drawn by hand, no library.
// Both return SVG strings the views drop into the page.
import { money } from './store.js';

function polar(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

export function donutChart(slices, total) {
  const cx = 110;
  const cy = 110;
  const r = 84;
  if (!total || total <= 0) {
    return `<svg viewBox="0 0 220 220" role="img" aria-label="No spending this month"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#eee9dd"/><circle cx="${cx}" cy="${cy}" r="58" fill="#fffdf8"/><text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">$0.00</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-label">no spending yet</text></svg>`;
  }
  let angle = 0;
  const parts = [];
  for (const s of slices) {
    if (s.spent <= 0) continue;
    const sweep = (s.spent / total) * 360;
    const [x1, y1] = polar(cx, cy, r, angle);
    const [x2, y2] = polar(cx, cy, r, angle + sweep);
    const large = sweep > 180 ? 1 : 0;
    parts.push(
      `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${s.color}"><title>${s.label}: ${money(s.spent)}</title></path>`,
    );
    angle += sweep;
  }
  const center = `<circle cx="${cx}" cy="${cy}" r="58" fill="#fffdf8"/><text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">${money(total)}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-label">spent in November</text>`;
  return `<svg viewBox="0 0 220 220" role="img" aria-label="Spending by category donut chart">${parts.join('')}${center}</svg>`;
}

export function barChart(months) {
  const width = 640;
  const height = 220;
  const pad = 34;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent)), 1000);
  const slot = (width - pad * 2) / months.length;
  const barW = Math.min(34, slot * 0.32);
  const y = (v) => height - pad - (v / max) * (height - pad * 2);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Monthly income and spending bar chart">`;
  for (let i = 0; i <= 4; i++) {
    const v = (max / 4) * i;
    const yy = y(v);
    out += `<line x1="${pad}" y1="${yy}" x2="${width - pad}" y2="${yy}" class="grid"/><text x="${pad - 6}" y="${yy + 4}" text-anchor="end" class="axis">$${Math.round(v / 100) * 100}</text>`;
  }
  months.forEach((m, i) => {
    const x = pad + i * slot + slot / 2;
    const label = new Date(m.month + '-01').toLocaleDateString('en-US', { month: 'short' });
    out += `<rect x="${(x - barW - 3).toFixed(1)}" y="${y(m.income).toFixed(1)}" width="${barW}" height="${(height - pad - y(m.income)).toFixed(1)}" fill="#2f6f5e" rx="3"><title>${label} income ${money(m.income)}</title></rect>`;
    out += `<rect x="${(x + 3).toFixed(1)}" y="${y(m.spent).toFixed(1)}" width="${barW}" height="${(height - pad - y(m.spent)).toFixed(1)}" fill="#c65b4e" rx="3"><title>${label} spent ${money(m.spent)}</title></rect>`;
    out += `<text x="${x}" y="${height - 10}" text-anchor="middle" class="axis">${label}</text>`;
  });
  out += '</svg>';
  return out;
}

export function progressBar(pct, over) {
  const clamped = Math.min(pct, 100);
  const cls = over ? 'bar-fill over' : pct >= 85 ? 'bar-fill warn' : 'bar-fill';
  return `<div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div class="${cls}" style="width:${clamped}%"></div></div>`;
}
