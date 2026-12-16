// Sweet Home — My view: how the 3D view opens, saved from what it shows. While the dashboard is being edited, the 📷
// button in the 3D view's header opens the Start view sheet: "Save what I see" keeps the view (floor plan or 3D), the
// floor and, in 3D, the camera's angle and zoom, for this device only (this browser: devGet('myview'), the default) or,
// for admins, for every device of this kind (`my_view.<phone|tablet|pc>` in the card's config; Look → Start on shows it
// as My view). This device's own wins; "Back to automatic" forgets the chosen one. Read by the card's _defView /
// _defFloor and by scene.js through _startAngle (the angle's zoom is against the fitted framing, so it suits any window).
// Methods of the card (installed on SweetHomeCard.prototype in card.js): `this` is the card.
import { t as tr } from '../i18n.js';
import { devType, devGet, devSet, esc, ic, MODEL } from '../core.js';
import { angleOk, myViewOk } from '../myview.js';

const KIND = { phone: 'phones', tablet: 'tablets', pc: 'computers' };
const ONE = { phone: 'this phone', tablet: 'this tablet', pc: 'this computer' };
// what the betas kept in this browser (a start view, floor or 3D angle on its own) reads as a saved view
const legacyOwn = () => {
  let a = null; try { a = angleOk(JSON.parse(devGet('angle') || 'null')); } catch (e) { /* ignored */ }
  const v = devGet('view'), f = devGet('floor');
  if (!a && v !== 'top' && v !== '3d' && (f == null || f === '')) return null;
  return myViewOk({ view: a ? '3d' : v === 'top' ? 'top' : '3d', floor: f, angle: a });
};
const OWN_KEYS = ['myview', 'angle', 'view', 'floor'];

export class StartViewPanels {
  // My view on this device: { view, floor?, angle?, by: 'device' | 'all' }, or null (the Look settings decide)
  _myView() {
    let own = null; try { own = myViewOk(JSON.parse(devGet('myview') || 'null')); } catch (e) { /* bad value: ignored */ }
    own ||= legacyOwn();
    if (own) return { ...own, by: 'device' };
    const d = devType(), C = this._config || {};
    const cfg = myViewOk(C.my_view?.[d]) || (angleOk(C.default_angle?.[d]) ? myViewOk({ view: '3d', floor: C.default_floor?.[d], angle: C.default_angle[d] }) : null);
    return cfg ? { ...cfg, by: 'all' } : null;
  }
  // the 3D angle the view opens on (scene.js), from My view
  _startAngle() { return this._myView()?.angle || null; }
  _startPlan() { const m = this._myView(); return m?.view === 'top' ? m.plan || null : null; } // the floor plan's saved turn and zoom
  // what the 3D view's start depends on: changed → shown again the new way (_startReframe)
  _startSig() { return JSON.stringify([this._config?.fit_view === true, this._myView()]); }
  _startReframe() {
    const L = MODEL?.levels || [{ level: 0 }], f = this._defFloor(L);
    if (!this._focus && !this._sel && f !== this._level) this._setLevel(f);
    if (this._three) { this._three.refit(); this._three.view(this._defView() === 'top' ? 'top' : 'reset'); this._three._fitWas = this._startSig(); }
  }
  // what the 3D view shows now, as a saved view
  _viewNow() {
    const T = this._three; if (!T) return null;
    const top = T.planNow ? T.planNow() : T.vmode === 'top'; // a plan tilted by a drag is saved as the 3D view it shows
    return myViewOk({ view: top ? 'top' : '3d', floor: (MODEL?.levels?.length || 0) > 1 ? this._level : undefined, angle: top ? null : T.angleNow?.(), plan: top ? T.planAngleNow?.() : null });
  }
  // a saved view in words: "3D · Ground floor · your angle and zoom"
  _viewWords(m) {
    if (!m) return tr('Automatic');
    const l = m.floor != null ? (MODEL?.levels || []).find(x => x.level === m.floor) : null;
    const fl = l ? (l.name.startsWith('Floor ') ? tr('Floor {0}', l.level) : tr(l.name)) : null;
    return [m.view === 'top' ? tr('Floor plan') : '3D', fl, m.angle || m.plan ? tr('your angle and zoom') : null].filter(Boolean).join(' · ');
  }
  // the 3D view as a small picture for the sheet ('' when the browser can't)
  _viewShot() {
    const T = this._three; if (!T?.renderer || !T.cv?.width) return '';
    try {
      T.renderer.render(T.scene, T.cam); // read in the same task as drawn: no preserveDrawingBuffer needed
      const c = document.createElement('canvas'), w = 148; c.width = w; c.height = Math.round(w * T.cv.height / T.cv.width);
      c.getContext('2d').drawImage(T.cv, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', 0.7);
    } catch (e) { return ''; }
  }
  _openStartView() { this._svShot = this._viewShot(); this._svScope = 'device'; this._openInfo('startview'); }
  _svSheet(head) {
    const d = devType(), admin = !!this._hass?.user?.is_admin, scope = this._svScope === 'all' && admin ? 'all' : 'device';
    const now = this._viewNow(), mine = this._myView(), shot = this._svShot || '';
    const has = scope === 'device' ? mine?.by === 'device' : !!(myViewOk(this._config?.my_view?.[d]) || angleOk(this._config?.default_angle?.[d]));
    const cur = mine ? `${tr('My view')} (${mine.by === 'device' ? tr(ONE[d]) : tr('all {0}', tr(KIND[d]))}): ${this._viewWords(mine)}` : tr('Automatic');
    const opt = (v, label, off) => `<button role="radio" aria-checked="${scope === v}" class="${scope === v ? 'on' : ''}" data-act="sv" data-do="scope:${v}"${off ? ' disabled' : ''}>${esc(label)}</button>`;
    return head('mdi:camera-outline', tr('Start view'), tr('How the 3D view opens'))
      + `<div class="svshot">${shot ? `<img src="${shot}" alt="">` : `<i>${ic('mdi:image-outline')}</i>`}<div><b>${esc(tr('What you see now'))}</b><span>${esc(this._viewWords(now))}</span></div></div>`
      + `<div class="dsec">${esc(tr('Save it for'))}</div>`
      + `<div class="svseg" role="radiogroup" aria-label="${esc(tr('Save it for'))}">${opt('device', tr('Only {0}', tr(ONE[d])))}${opt('all', tr('All {0}', tr(KIND[d])), !admin)}</div>`
      + `<button class="svsave" data-act="sv" data-do="save"${now ? '' : ' disabled'}>${ic('mdi:check')}<span>${esc(tr('Save what I see'))}</span></button>`
      + `<button class="svback" data-act="sv" data-do="auto"${has ? '' : ' disabled'}>${ic('mdi:backup-restore')}<span>${esc(tr('Back to automatic ({0})', scope === 'device' ? tr(ONE[d]) : tr('all {0}', tr(KIND[d]))))}</span></button>`
      + `<div class="svnow">${esc(tr('Now'))}: ${esc(cur)}</div>`;
  }
  async _svAct(t) {
    const [what, how] = (t.dataset.do || '').split(':'), d = devType(), admin = !!this._hass?.user?.is_admin;
    if (what === 'scope') { this._svScope = how; this._renderInfo(); return; }
    if (what !== 'save' && what !== 'auto') return;
    const scope = this._svScope === 'all' && admin ? 'all' : 'device', m = what === 'save' ? this._viewNow() : null;
    if (what === 'save' && !m) return;
    if (scope === 'device') {
      for (const k of OWN_KEYS) devSet(k, null);
      if (m) devSet('myview', JSON.stringify(m));
      this._startReframe();
    } else {
      const cfg = JSON.parse(JSON.stringify(this._config || {}));
      for (const k of ['my_view', 'default_view', 'default_floor', 'default_angle']) if (cfg[k]) { delete cfg[k][d]; if (!Object.keys(cfg[k]).length) delete cfg[k]; }
      if (m) cfg.my_view = { ...(cfg.my_view || {}), [d]: m };
      if (!(await this._applyConfig(cfg))) return;
    }
    this._closeSheet(); this.haptic('success');
    const who = scope === 'device' ? tr(ONE[d]) : tr('all {0}', tr(KIND[d]));
    this._toast(m ? tr('Saved: {0} will open like this', who) : tr('Back to automatic ({0})', who));
  }
}
