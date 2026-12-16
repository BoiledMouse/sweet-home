// Sweet Home — the start view, per kind of device (phone, tablet, computer): where the 3D view opens (floor plan or 3D)
// and, for the 3D view, a saved camera angle. Long press on the view buttons opens this sheet. A choice can be kept by
// this browser only (localStorage, devGet / devSet) or, for admins, saved in the card's config for every device of that
// kind (`default_view`, `default_angle`). This browser's own choice wins.
// Methods of the card (installed on SweetHomeCard.prototype in card.js): `this` is the card.
import { t as tr } from '../i18n.js';
import { devType, devGet, devSet, esc, ic } from '../core.js';

const KIND = { phone: 'phones', tablet: 'tablets', pc: 'computers' };
// a stored angle, checked: { theta, phi, zoom, x, z } (numbers; phi kept between straight down and the horizon)
export const angleOk = a => {
  if (!a || typeof a !== 'object' || !Number.isFinite(a.theta) || !Number.isFinite(a.phi)) return null;
  const n = (v, d) => (Number.isFinite(v) ? v : d);
  return { theta: a.theta, phi: Math.min(1.32, Math.max(0.12, a.phi)), zoom: Math.min(4, Math.max(0.2, n(a.zoom, 1))), x: n(a.x, 0), z: n(a.z, 0) };
};

export class StartViewPanels {
  // the 3D angle the view opens on, on this device: this browser's own, else the one saved for its kind of device
  _startAngle() {
    let own = null; try { own = angleOk(JSON.parse(devGet('angle') || 'null')); } catch (e) { /* bad value: ignored */ }
    return own || angleOk(this._config?.default_angle?.[devType()]);
  }
  _svSheet(head) {
    const d = devType(), kind = tr(KIND[d]), admin = !!this._hass?.user?.is_admin;
    const ownView = devGet('view'), cfgView = this._config?.default_view?.[d], view = this._defView();
    let ownA = null; try { ownA = angleOk(JSON.parse(devGet('angle') || 'null')); } catch (e) { /* ignored */ }
    const cfgA = angleOk(this._config?.default_angle?.[d]), in3d = this._three && this._three.vmode !== 'top' && !this._sel;
    const row = (act, icon, text, sub, on, off) => `<button class="lrow${on ? ' on' : ''}" data-act="sv" data-do="${act}"${off ? ' disabled style="opacity:.45"' : ''}>${ic(icon)}<span>${esc(text)}</span>${sub ? `<b>${esc(sub)}</b>` : ''}</button>`;
    const from = v => (ownView ? tr('this device') : cfgView === v ? tr('all {0}', kind) : tr('Automatic'));
    return head('mdi:camera-outline', tr('Start view'), tr('This device is one of the {0}', kind))
      + `<div class="dsec">${esc(tr('Opens on'))}</div>`
      + row('view:top', 'mdi:floor-plan', tr('Floor plan'), view === 'top' ? from('top') : '', view === 'top')
      + row('view:3d', 'mdi:rotate-3d-variant', tr('3D view'), view === '3d' ? from('3d') : '', view === '3d')
      + (ownView ? row('view:clear', 'mdi:backup-restore', tr('Forget this device’s choice'), '') : '')
      + `<div class="dsec">${esc(tr('3D angle'))}</div>`
      + `<div class="mrow"><span style="white-space:normal">${esc(in3d ? tr('Turn and zoom the 3D view the way you like, then save it. It opens like that from then on.') : tr('Open the 3D view and turn it the way you like first (close any room).'))}</span><b>${esc(ownA ? tr('this device') : cfgA ? tr('all {0}', kind) : tr('Automatic'))}</b></div>`
      + row('angle:own', 'mdi:cellphone-check', tr('Save this angle on this device'), '', false, !in3d)
      + (admin ? row('angle:cfg', 'mdi:content-save-outline', tr('Save this angle for all {0}', kind), '', false, !in3d) : '')
      + (ownA ? row('angle:ownclear', 'mdi:backup-restore', tr('Forget this device’s angle'), '') : '')
      + (admin && cfgA ? row('angle:cfgclear', 'mdi:delete-outline', tr('Forget the angle for all {0}', kind), '') : '');
  }
  async _svAct(t) {
    const [what, how] = (t.dataset.do || '').split(':'), d = devType(), kind = tr(KIND[d]);
    if (what === 'view') {
      devSet('view', how === 'clear' ? null : how);
      if (how !== 'clear') this._three?.view(how === 'top' ? 'top' : 'reset');
      this._toast(how === 'clear' ? tr('Default cleared on this device') : tr('{0} is now the default on this device', how === 'top' ? tr('Floor plan') : tr('3D view')));
    } else if (what === 'angle') {
      if (how === 'own' || how === 'cfg') {
        const A = this._three?.angleNow(); if (!A) { this._toast(tr('Open the 3D view and turn it the way you like first (close any room).'), true); return; }
        if (how === 'own') { devSet('angle', JSON.stringify(A)); this._three.refit(); this._toast(tr('This angle is now the start on this device')); }
        else {
          const cfg = JSON.parse(JSON.stringify(this._config || {})); cfg.default_angle = { ...(cfg.default_angle || {}), [d]: A };
          if (!(await this._applyConfig(cfg))) return;
          this._toast(tr('This angle is now the start on all {0}', kind));
        }
      } else if (how === 'ownclear') { devSet('angle', null); this._three?.refit(); this._toast(tr('Default cleared on this device')); }
      else if (how === 'cfgclear') {
        const cfg = JSON.parse(JSON.stringify(this._config || {})); if (cfg.default_angle) { delete cfg.default_angle[d]; if (!Object.keys(cfg.default_angle).length) delete cfg.default_angle; }
        if (!(await this._applyConfig(cfg))) return;
        this._toast(tr('The angle for all {0} is forgotten', kind));
      }
    }
    this.haptic('success'); this._renderInfo();
  }
}
