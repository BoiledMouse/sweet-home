// Sweet Home — My view's stored values, checked (pure; the card's panels/startview.js and the card editor read them)
// a stored angle, checked: { theta, phi, zoom, x, z } (numbers; phi kept between straight down and the horizon)
export const angleOk = a => {
  if (!a || typeof a !== 'object' || !Number.isFinite(a.theta) || !Number.isFinite(a.phi)) return null;
  const n = (v, d) => (Number.isFinite(v) ? v : d);
  return { theta: a.theta, phi: Math.min(1.32, Math.max(0.12, a.phi)), zoom: Math.min(4, Math.max(0.2, n(a.zoom, 1))), x: n(a.x, 0), z: n(a.z, 0) };
};
// the floor plan's own turn, zoom and centre: { theta, zoom, x, z } (the zoom against the plan fitted to the window)
export const planOk = a => {
  if (!a || typeof a !== 'object' || !Number.isFinite(a.theta)) return null;
  const n = (v, d) => (Number.isFinite(v) ? v : d);
  return { theta: a.theta, zoom: Math.min(4, Math.max(0.2, n(a.zoom, 1))), x: n(a.x, 0), z: n(a.z, 0) };
};
// a saved view, checked: { view: 'top' | '3d', floor?: number, angle?: {…}, plan?: {…} } (angle in 3D, plan from above), or null
export const myViewOk = m => {
  if (!m || typeof m !== 'object' || (m.view !== 'top' && m.view !== '3d')) return null;
  const o = { view: m.view };
  if (m.floor != null && m.floor !== '' && Number.isFinite(Number(m.floor))) o.floor = Number(m.floor);
  const a = m.view === '3d' ? angleOk(m.angle) : null; if (a) o.angle = a;
  const pl = m.view === 'top' ? planOk(m.plan) : null; if (pl) o.plan = pl;
  return o;
};
