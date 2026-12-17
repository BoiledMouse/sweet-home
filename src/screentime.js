// Sweet Home — Screen time: how long was watched today, the day's limit, and what the Media card says about it. Pure
// (no DOM, no Home Assistant calls): the Media card (src/panels/media.js) hands it entity states, and the unit tests
// (test/model.test.mjs) hand it made-up ones.
//
// A time can come from:
// - a time of day or a timer: "1:32:00", "01:32" (H:MM:SS or H:MM; an input_datetime, input_text or template sensor)
// - a duration sensor: a number with its unit (h, min, s, d), as History Stats (state "1.53", unit "h") or any sensor
//   with device_class duration gives
// - a number helper (input_number / number) or a number with no unit: minutes
// - a limit picker's option, read as words: "1 hour", "1.5 hours", "90 min", "2h 30m", "1:30"

const UNIT = { s: 1, sec: 1, second: 1, seconds: 1, min: 60, m: 60, minute: 60, minutes: 60, h: 3600, hr: 3600, hour: 3600, hours: 3600, d: 86400, day: 86400, days: 86400 };

// a state object ({state, attributes}) → seconds, or null when it holds no time
export function durSec(st) {
  if (!st) return null;
  const v = String(st.state ?? '').trim(); if (!v || /^(unknown|unavailable|none)$/i.test(v)) return null;
  const hms = /^(\d+):(\d{1,2})(?::(\d{1,2}))?$/.exec(v);
  if (hms) return +hms[1] * 3600 + +hms[2] * 60 + +(hms[3] || 0);
  const n = Number(v); if (!isFinite(n)) return null;
  const u = String(st.attributes?.unit_of_measurement || '').trim().toLowerCase();
  return Math.max(0, Math.round(n * (UNIT[u] || 60)));
}

// a limit picker's option ("1 hour", "1.5 hours", "90 min", "2h 30m", "1:30") → seconds, or null ("Unlimited", "Off"…)
export function textSec(text) {
  const v = String(text ?? '').trim().toLowerCase(); if (!v) return null;
  const hm = /^(\d+):(\d{2})(?::(\d{2}))?$/.exec(v); if (hm) return +hm[1] * 3600 + +hm[2] * 60 + +(hm[3] || 0);
  let sec = 0, any = false;
  for (const m of v.matchAll(/(\d+(?:[.,]\d+)?)\s*(hours?|hrs?|h|minutes?|mins?|m|seconds?|secs?|s)\b/g)) {
    const u = m[2].startsWith('h') ? 3600 : m[2].startsWith('m') ? 60 : 1;
    sec += parseFloat(m[1].replace(',', '.')) * u; any = true;
  }
  return any ? Math.round(sec) : null;
}

// seconds → "1 h 32 min", "55 min", "2 h", "0 min" (t: the card's translate function)
export function fmtDur(sec, t = (s, ...a) => a.reduce((x, v, i) => x.replace(`{${i}}`, v), s)) {
  const m = Math.max(0, Math.round((sec || 0) / 60)), h = Math.floor(m / 60), r = m % 60;
  if (!h) return t('{0} min', r);
  return r ? `${t('{0} h', h)} ${t('{0} min', r)}` : t('{0} h', h);
}

// what a screen time's row says: used (s), lim (s or null), blocked (its Block switch is on), allowed (Force Unblock on).
// → {kind, left (s or null), pct (0–100, 0 with no limit)}; kind: blocked, allowed, over (no time left), low (10 minutes
// or less left), some (30 minutes or less), ok, or none (no limit known)
export function stStatus({ used, lim, blocked = false, allowed = false }) {
  const pct = used != null && lim ? Math.max(0, Math.min(100, used / lim * 100)) : 0;
  const left = used != null && lim ? Math.max(0, lim - used) : null;
  const kind = blocked ? 'blocked' : allowed ? 'allowed' : left == null ? 'none' : left <= 0 ? 'over' : left <= 600 ? 'low' : left <= 1800 ? 'some' : 'ok';
  return { kind, left, pct };
}
