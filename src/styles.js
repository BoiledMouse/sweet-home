// Sweet Home — the card's styles (one stylesheet in the card's shadow root)
export const CSS = `
:host{display:block;--ink:255,255,255;--s1:8,12,24;--s2:10,15,30;--s3:13,19,36;--hi:#fff;--sheet:#0f172a;--bg:#060a14;--panel:rgba(17,24,43,.58);--panel2:rgba(var(--ink),.04);--line:rgba(var(--ink),.08);--tx:#e7ecf6;--mu:#8b97b2;--teal:#2dd4bf;--amber:#fbbf24;--rose:#fb7185;--violet:#a78bfa;--blue:#60a5fa;--green:#34d399;
  font-family:Inter,'Segoe UI',Roboto,system-ui,sans-serif;color:var(--tx);-webkit-font-smoothing:antialiased}
*{box-sizing:border-box}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0}
ha-icon{--mdc-icon-size:20px;display:inline-flex}
small{font-size:.62em;font-weight:500;opacity:.7;margin-left:2px}
.app{position:relative;min-height:100vh;background:radial-gradient(1200px 700px at 15% -10%,#17305e 0%,transparent 60%),radial-gradient(900px 600px at 100% 10%,#3b1b52 0%,transparent 55%),radial-gradient(900px 700px at 50% 120%,#0d3b44 0%,transparent 60%),var(--bg);overflow:clip;padding:22px 26px 10px}
.aurora{position:absolute;border-radius:50%;filter:blur(90px);opacity:.35;pointer-events:none;animation:drift 26s ease-in-out infinite alternate}
.a1{width:520px;height:520px;background:#2563eb;top:-160px;left:20%}
.a2{width:420px;height:420px;background:#9333ea;top:30%;right:-140px;animation-delay:-8s}
.a3{width:460px;height:460px;background:#0d9488;bottom:-200px;left:-120px;animation-delay:-16s}
@keyframes drift{to{transform:translate(80px,60px) scale(1.15)}}
@media (hover:none){.tile:active,.ibtn:active,.pick:active,.opt:active,.gl:active,.tb:active,.abtn:active{filter:brightness(1.3)}}
/* phones: no grey rectangle from the browser on a tap (it ignores rounded corners); the card's own press effect shows instead */
:host{-webkit-tap-highlight-color:transparent}
@media (hover:none){:host([look=light]) :is(.tile,.ibtn,.pick,.opt,.gl,.tb,.abtn):active{filter:brightness(.93)}:is(.tile,.abtn,.lrow,.mrow,.valve,.dev,.go):active{transform:scale(.97);transition:transform .1s}}
@media (pointer:coarse){.aurora{animation:none}.fl.act{animation-timing-function:steps(8)}.pulse,.valve.on .drops{animation-timing-function:steps(6)}.np.playing .eq i{animation-timing-function:steps(4)}.car.charging .cbarf{animation-timing-function:steps(12)}} /* battery: a drifting backdrop makes every card's backdrop blur recompute each frame, forever */
.top{position:relative;display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:18px;flex-wrap:wrap}
.greet{font-size:15px;color:var(--mu);font-weight:500;letter-spacing:.2px}
.clock{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}
.clock #time{font-size:52px;font-weight:700;letter-spacing:-2px;line-height:1.05;background:linear-gradient(120deg,#fff 30%,#a5b4fc 70%,#5eead4);-webkit-background-clip:text;background-clip:text;color:transparent}
.clock .date{font-size:16px;color:var(--mu);font-weight:500}
/* the gradient is painted inside the clock's box only: room below the line for letters that go under it (Arabic "ص" / "م"), taken back with a negative margin so nothing moves */
.clock #time{padding-bottom:.2em;margin-bottom:-.2em}
.hdr-right{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:flex-end}
.chip{display:flex;align-items:center;gap:8px;height:42px;box-sizing:border-box;padding:0 14px 0 7px;padding-inline:7px 14px;border-radius:999px;background:var(--panel);border:1px solid var(--line);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);font-size:13px;font-weight:500;cursor:pointer;white-space:nowrap}
.chip>ha-icon{--mdc-icon-size:16px;width:28px;height:28px;flex:none;border-radius:50%;display:grid;place-items:center;color:var(--c,var(--mu));background:color-mix(in srgb,var(--c,#94a3b8) 18%,transparent)}
.chip.big{padding:0 15px 0 7px;padding-inline:7px 15px;gap:8px}.chip.big>ha-icon{--mdc-icon-size:20px;--c:#fde68a}.chip.big div{display:flex;flex-direction:column;line-height:1.05}.chip.big b{font-size:14.5px}.chip.big span{font-size:10.5px;color:var(--mu);text-transform:capitalize}
.chip.warn{--c:var(--rose);border-color:rgba(251,113,133,.45);background:rgba(244,63,94,.14)}
.chip.good{--c:var(--green)}
.amber{color:var(--amber)!important}.green{color:var(--green)!important}.blue{color:var(--blue)!important}
.persons{display:flex;gap:-6px;margin-left:4px}
.person{position:relative;width:42px;height:42px;box-sizing:border-box;border-radius:50%;background:linear-gradient(135deg,#6366f1,#14b8a6);display:grid;place-items:center;font-weight:700;border:2px solid #0b1222;cursor:pointer;margin-left:-6px}
.person img{width:100%;height:100%;border-radius:50%;object-fit:cover}
.person i{position:absolute;right:-1px;bottom:-1px;width:12px;height:12px;border-radius:50%;border:2px solid #0b1222;background:#64748b}
.person.home i{background:var(--green);box-shadow:0 0 8px var(--green)}
.person.away{filter:grayscale(.7);opacity:.75}

.app{container:app/inline-size}
/* tabs */
.tabs{position:sticky;top:8px;z-index:6;display:flex;gap:6px;padding:6px;margin:0 0 18px;border-radius:20px;background:rgba(var(--s3),.72);border:1px solid var(--line);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);overflow-x:auto;scrollbar-width:none;box-shadow:0 12px 30px -16px rgba(0,0,0,.7)}
.tabs::-webkit-scrollbar{display:none}
.tb{position:relative;display:flex;align-items:center;gap:8px;padding:10px 16px;border-radius:14px;font-size:13px;font-weight:600;color:var(--mu);white-space:nowrap;transition:background .25s,color .25s;flex:none}
.tb ha-icon{--mdc-icon-size:19px}
@media (hover:hover){.tb:hover{color:var(--tx);background:rgba(var(--ink),.05)}}
.tb.on{color:var(--hi);background:linear-gradient(135deg,rgba(99,102,241,.42),rgba(20,184,166,.3));box-shadow:inset 0 0 0 1px rgba(var(--ink),.13),inset 0 1px 0 rgba(var(--ink),.1),0 2px 9px -4px rgba(99,102,241,.75)}
/* the tab's icon carries its signals: a counter on its corner (needs attention; the opposite corner in Arabic, with a
   cut-out ring in the bar's colour) or a soft glow in the tab's colour (something running) */
.tb .ti{position:relative;display:grid;place-items:center;line-height:0}
.tb .bd{position:absolute;top:-8px;inset-inline-end:-10px;font-style:normal;min-width:17px;height:17px;padding:0 4px;box-sizing:border-box;border-radius:9px;display:grid;place-items:center;font-size:10px;line-height:1;font-weight:700;font-variant-numeric:tabular-nums;color:#0b1222;background:#cbd5e1;box-shadow:0 0 0 2px rgb(var(--s3));pointer-events:none}
:host([tabbadge=bottom]) .tb .bd{top:auto;bottom:-8px}
.tb.glow .ti ha-icon{color:var(--g);filter:drop-shadow(0 0 4px color-mix(in srgb,var(--g) 45%,transparent))}
.tb.glow:not(.on) .tl{color:color-mix(in srgb,var(--g) 70%,var(--mu))}
:host([look=light]) .tb.glow .ti ha-icon{filter:none}
.bd.warn{background:var(--rose);color:#fff}.bd.info{background:var(--blue)}.bd.good{background:var(--green)}.bd.pink{background:#f472b6}
.tab{display:none;animation:tabin .35s ease}
.tab.on{display:block}
@keyframes tabin{from{opacity:0;transform:translateY(8px)}}
.tab.from-next{animation:tabnext .3s ease}.tab.from-prev{animation:tabprev .3s ease}
[dir=rtl] .tab.from-next{animation-name:tabprev}[dir=rtl] .tab.from-prev{animation-name:tabnext} /* right to left: the next tab slides in from the left */
@keyframes tabnext{from{opacity:0;transform:translateX(40px)}}@keyframes tabprev{from{opacity:0;transform:translateX(-40px)}}
main{scroll-margin-top:84px}
.home-grid{display:grid;gap:18px;grid-template-columns:minmax(0,1fr) 340px;align-items:start}
.tgrid{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));align-items:start}
.alerts{grid-column:1/-1}.alerts:empty{display:none}
.acard .ch>ha-icon{color:var(--rose)}.acard .mrow{cursor:pointer}
.alsec{display:flex;align-items:center;gap:6px}.alsec:first-of-type{margin-top:4px}.alsec ha-icon{--mdc-icon-size:14px}.alsec i{font-style:normal;margin-left:auto;font-size:10.5px;padding:1px 7px;border-radius:999px;background:rgba(244,63,94,.18);color:#fecdd3;letter-spacing:0}
.almore{width:100%;padding:7px;border-radius:10px;font-size:11.5px;color:var(--teal);background:var(--panel2);border:1px dashed var(--line);margin-bottom:6px}
.wrow .rbtn,.swr .rbtn{display:flex;align-items:center;gap:4px;margin-left:6px;padding:5px 9px;border-radius:9px;font-size:11px;font-weight:600;background:rgba(244,63,94,.18);border:1px solid rgba(244,63,94,.45);color:#fecdd3}
.wrow .rbtn ha-icon,.swr .rbtn ha-icon{--mdc-icon-size:14px;color:#fecdd3}
.wrow .ubtn{background:rgba(45,212,191,.16);border-color:rgba(45,212,191,.45);color:#99f6e4}.wrow .ubtn ha-icon{color:#99f6e4}.wrow .rbtn.confirm,.swr .rbtn.confirm{position:relative}
.tgrid.sec{grid-template-columns:minmax(300px,380px) minmax(0,1fr)}
.tgrid.wide1{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)}
/* glance */
.glance{display:grid;grid-template-columns:1fr 1fr;gap:8px}
/* Calendar: the header badge (lit in the event's colour while something is due), the At a glance tile and the event rows */
.chip.calchip>span{display:block;max-width:260px;overflow:hidden;text-overflow:ellipsis}
.chip.calchip.due{border-color:color-mix(in srgb,var(--c) 55%,transparent);background:color-mix(in srgb,var(--c) 14%,transparent)}
.gl.due{border-color:color-mix(in srgb,var(--c) 45%,transparent);background:color-mix(in srgb,var(--c) 8%,transparent)}.gl.due em{color:var(--c)}
.calrow .cali{font-style:normal;width:30px;height:30px;flex:none;border-radius:10px;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 16%,transparent)}.calrow .cali ha-icon{--mdc-icon-size:17px;color:var(--c)}
.calrow.due{border-color:color-mix(in srgb,var(--c) 50%,transparent);background:color-mix(in srgb,var(--c) 9%,transparent)}.calrow.due b{color:var(--c)}
:host([look=light]) :is(.calrow.due b,.gl.due em,.calrow .cali ha-icon,.chip.calchip>ha-icon,#calendar .ch .pill){color:color-mix(in srgb,var(--c) 60%,#000)}
/* the Calendar tab: the Calendar card (wider) beside the To-do card; one of them alone takes the whole width */
.calg{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-start}
.calg>#calendar{flex:2 1 560px;container:cw/inline-size}.calg>#todo{flex:1 1 320px}
/* ‹ › Today · the month / week / day · Month | Week | Day · + */
.cwbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}
.cwnav{display:flex;align-items:center;gap:6px}.cwnav .ibtn{width:34px;height:34px}[dir=rtl] .cwnav ha-icon{transform:scaleX(-1)}
.cwtoday{height:34px;padding:0 12px;border-radius:12px;border:1px solid var(--line);background:var(--panel2);font-size:12.5px;font-weight:600}
.cwtitle{flex:1;margin:0;font-size:16px;font-weight:700;min-width:140px;display:flex;align-items:center;gap:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cwtitle .spin{--mdc-icon-size:16px;color:var(--mu);animation:spin 1s linear infinite}
.seg.cwseg button{padding:6px 10px}.seg.cwseg button ha-icon{--mdc-icon-size:16px}
.cwadd{background:color-mix(in srgb,var(--teal) 18%,transparent);border-color:color-mix(in srgb,var(--teal) 45%,transparent);color:var(--teal)}
@container cw (max-width:560px){.cwtitle{order:-1;flex-basis:100%;font-size:15px}.cwbar{gap:8px}.seg.cwseg{margin-inline-start:auto}.seg.cwseg button span{display:none}}
/* the calendars, each shown / hidden with its chip (also the calendar picked in the New event form, and the to-do lists) */
.cwcals{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
.cwcal{display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 11px;border-radius:999px;border:1px solid var(--line);background:var(--panel2);font-size:12px;color:var(--mu);max-width:100%}
.cwcal span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cwcal i{width:10px;height:10px;border-radius:50%;flex:none;border:2px solid var(--c);box-sizing:border-box}
.cwcal.on{color:var(--tx);border-color:color-mix(in srgb,var(--c) 55%,transparent);background:color-mix(in srgb,var(--c) 13%,transparent)}.cwcal.on i{background:var(--c)}
.cwcal b{font-size:11px;padding:0 6px;border-radius:999px;background:rgba(var(--ink),.08);font-variant-numeric:tabular-nums}
/* the month: 7 columns, a few events per day (dots on narrow cards), the day picked and today marked */
.cwmonth{border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--panel2)}
.cwwd,.cwwk{display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}
.cwwd span{padding:8px 6px;font-size:10.5px;text-transform:uppercase;letter-spacing:.8px;color:var(--mu);text-align:center;border-bottom:1px solid var(--line)}
.cwwk+.cwwk{border-top:1px solid var(--line)}
.cwd{position:relative;display:flex;flex-direction:column;align-items:stretch;gap:2px;min-height:88px;padding:5px 4px 6px;text-align:start;min-width:0;transition:background .15s}
.cwd+.cwd{border-inline-start:1px solid var(--line)}
@media (hover:hover){.cwd:hover{background:rgba(var(--ink),.04)}}
.cwd>b{align-self:flex-start;min-width:24px;height:24px;padding:0 5px;border-radius:12px;display:grid;place-items:center;font-size:12px;font-weight:600;font-variant-numeric:tabular-nums}
.cwd.out>b,.cwd.out .cwevs{opacity:.4}
.cwd.today>b{background:var(--teal);color:#04342c}
.cwd.chosen{background:color-mix(in srgb,var(--teal) 9%,transparent);box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--teal) 55%,transparent)}
.cwevs{display:flex;flex-direction:column;gap:2px;min-width:0}
.cwe{display:block;font-style:normal;font-size:10.5px;line-height:1.35;padding:1px 5px;border-radius:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--tx);min-width:0;text-align:start}
.cwe em{font-style:normal;color:var(--c);font-weight:600}
.cwe:not(.ad){padding-inline-start:12px;position:relative}.cwe:not(.ad)::before{content:'';position:absolute;inset-inline-start:4px;top:50%;width:5px;height:5px;margin-top:-2.5px;border-radius:50%;background:var(--c)}
.cwe.ad{background:color-mix(in srgb,var(--c) 26%,transparent);border-inline-start:3px solid var(--c)}
.cwmore{font-style:normal;font-size:10px;color:var(--mu);padding:0 5px}
@container cw (max-width:560px){
  .cwd{min-height:58px;align-items:center;padding:4px 2px}.cwd>b{align-self:center}
  .cwevs{flex-direction:row;flex-wrap:wrap;justify-content:center;gap:3px}
  .cwevs .cwe{width:6px;height:6px;padding:0;border:0;border-radius:50%;font-size:0;background:var(--c)}.cwevs .cwe::before{display:none}
  .cwmore{font-size:9px;padding:0}
}
.cwsel{margin-top:14px}
.cwdesc{white-space:pre-wrap;font-size:12.5px;line-height:1.5;padding:10px 12px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);margin-bottom:6px;overflow-wrap:anywhere}
.cwdel{color:var(--rose);margin-top:8px;justify-content:center}.cwdel ha-icon{color:var(--rose)}.cwdel span{flex:none}
/* the week / day: an hour grid that scrolls, all-day events on top, today's column and the time now marked */
.cwtg{border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--panel2)}
.cwrow{display:grid;grid-template-columns:46px repeat(var(--n),minmax(0,1fr))}
.cwth{border-bottom:1px solid var(--line)}
.cwhd{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;min-width:0}.cwhd span{font-size:10.5px;color:var(--mu);text-transform:uppercase;letter-spacing:.6px}
.cwhd b{min-width:26px;height:26px;border-radius:13px;display:grid;place-items:center;font-size:13px;font-variant-numeric:tabular-nums}.cwhd.today b{background:var(--teal);color:#04342c}
.cwad{border-bottom:1px solid var(--line)}.cwgut{font-size:9.5px;color:var(--mu);padding:6px 4px;text-align:center;line-height:1.2}
.cwadc{display:flex;flex-direction:column;gap:2px;padding:4px 2px;min-width:0;border-inline-start:1px solid var(--line)}
.cwscroll{max-height:540px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
.cwgrid{position:relative;height:calc(24 * var(--hr));background-image:repeating-linear-gradient(to bottom,transparent 0 calc(var(--hr) - 1px),var(--line) calc(var(--hr) - 1px) var(--hr))}
.cwhours{position:relative}.cwhours span{position:absolute;inset-inline-end:6px;transform:translateY(-50%);font-size:10px;color:var(--mu);white-space:nowrap;font-variant-numeric:tabular-nums}
.cwcol{position:relative;border-inline-start:1px solid var(--line);min-width:0}.cwcol.today{background:color-mix(in srgb,var(--teal) 5%,transparent)}
.cwev{position:absolute;cursor:pointer;inset-inline-start:calc(var(--l) * 100% + 1px);width:calc(var(--w) * 100% - 3px);display:flex;flex-direction:column;gap:1px;padding:3px 5px;border-radius:7px;overflow:hidden;text-align:start;
  background:color-mix(in srgb,var(--c) 28%,var(--sheet));border-inline-start:3px solid var(--c);font-size:11px;line-height:1.25;z-index:1}
.cwev b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cwev span{font-size:10px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cwtg .cwev.short{padding-block:0;justify-content:center}
@media (hover:hover){.cwev:hover{filter:brightness(1.15);z-index:2}}
.cwnow{position:absolute;left:0;right:0;height:2px;background:var(--rose);z-index:3;pointer-events:none}.cwnow::before{content:'';position:absolute;inset-inline-start:-4px;top:-3px;width:8px;height:8px;border-radius:50%;background:var(--rose)}
.cwtg.one .cwev{font-size:12.5px;padding:5px 9px}.cwtg.one .cwev span{font-size:11.5px}
@media (max-width:860px){.cwscroll{max-height:62vh}}
/* the New event form */
.cfl{display:flex;flex-direction:column;gap:5px;margin-bottom:10px;font-size:11.5px;color:var(--mu)}
.cfl input,.cfrow input{width:100%;min-width:0;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--panel2);color:var(--hi);font:inherit;font-size:14px;color-scheme:dark}
:host([look=light]) :is(.cfl,.cfrow,.tdadd) input{color-scheme:light}
.cfl input:focus,.cfrow input:focus,.tdadd input:focus{outline:2px solid color-mix(in srgb,var(--teal) 55%,transparent);outline-offset:0}
.cfcals{margin-bottom:10px}
.cftog{margin-bottom:10px}.cftog.on{background:color-mix(in srgb,var(--teal) 12%,transparent);border-color:color-mix(in srgb,var(--teal) 45%,transparent)}.cftog ha-icon{--mdc-icon-size:26px;color:var(--mu)}.cftog.on ha-icon{color:var(--teal);filter:none}
.cfrow{display:grid;grid-template-columns:64px minmax(0,1.3fr) minmax(0,1fr);align-items:center;gap:8px;margin-bottom:10px}.cfrow>span{font-size:11.5px;color:var(--mu)}
.cfrow input:only-of-type{grid-column:2 / -1}
/* the To-do card */
.tdadd{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.tdadd>input[data-todof=text]{flex:1 1 180px}.tdwhen{display:flex;gap:8px;flex:1 1 230px;min-width:0}
.tdadd input{flex:1;min-width:0;padding:9px 12px;border-radius:12px;border:1px solid var(--line);background:var(--panel2);color:var(--hi);font:inherit;font-size:13.5px;color-scheme:dark}
.tdadd input[type=date]{flex:1 1 140px}.tdadd input[type=time]{flex:1 1 96px}.tdadd .ibtn{flex:none;background:color-mix(in srgb,var(--teal) 18%,transparent);border-color:color-mix(in srgb,var(--teal) 45%,transparent);color:var(--teal)}
.tdrow{display:flex;align-items:center;gap:10px;padding:8px 10px 8px 6px;padding-inline:6px 10px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);margin-bottom:6px;font-size:13px}
.tdrow .m2{flex:1;min-width:0;overflow-wrap:anywhere}.tdrow .m2 small{display:flex;align-items:center;gap:4px;font-size:11px;color:var(--mu);margin:2px 0 0;opacity:1}.tdrow .m2 small ha-icon{--mdc-icon-size:13px}
.tdck{width:34px;height:34px;flex:none;border-radius:50%;display:grid;place-items:center;color:var(--c)}.tdck ha-icon{--mdc-icon-size:24px}.tdck[disabled]{opacity:.4;cursor:default}
.tdrow.late{border-color:color-mix(in srgb,var(--rose) 45%,transparent);background:color-mix(in srgb,var(--rose) 7%,transparent)}.tdrow.late .m2 small{color:var(--rose)}
.tdrow.today .m2 small{color:var(--amber)}
.tdrow.done .m2{color:var(--mu);text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--mu) 60%,transparent)}.tdrow.done .tdck{color:var(--green)}
.tddel{position:relative;width:32px;height:32px;flex:none;border-radius:10px;display:grid;place-items:center;color:var(--mu);opacity:.7;transition:opacity .2s,color .2s}.tddel ha-icon{--mdc-icon-size:18px}
@media (hover:hover){.tddel{opacity:0}.tdrow:hover .tddel,.tddel:focus-visible{opacity:.8}.tddel:hover{color:var(--rose);opacity:1}}
.tddel.confirm{opacity:1;color:var(--rose);background:rgba(244,63,94,.15)}.tddel.confirm::after{left:auto;right:0;transform:none}
/* the Today & tomorrow card (Home tab) and the event pop-up's note where Home Assistant can't delete */
#agenda .aglink{display:flex;align-items:center;gap:10px;flex:1;min-width:0;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}#agenda .aglink>ha-icon{--mdc-icon-size:20px;color:var(--teal);background:rgba(45,212,191,.12);padding:7px;border-radius:12px;flex:none}#agenda .aglink:focus-visible{outline:2px solid color-mix(in srgb,var(--teal) 55%,transparent);outline-offset:3px;border-radius:12px}#agenda .ch .agfold{width:32px;height:32px;flex:none}#agenda .ch:last-child{margin-bottom:0}#agenda .agcount{--c:var(--teal)}
.cwloc{cursor:pointer}.cwloc .cwgo{--mdc-icon-size:16px;color:var(--mu);flex:none}#agenda .dsec:first-of-type{margin-top:0}
#agenda .tdrow,#agenda .calrow{margin-bottom:6px}
#agenda .calrow.done{opacity:.5}#agenda .calrow.done .cali{filter:grayscale(1)}
.cwnodel{display:flex;align-items:flex-start;gap:8px;margin-top:10px;font-size:12px;line-height:1.4;color:var(--mu)}.cwnodel ha-icon{--mdc-icon-size:16px;flex:none;margin-top:1px}
.tddh{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:12px 0 6px}
.tddone,.tdclear{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--mu);padding:4px 6px;border-radius:10px}.tddone ha-icon,.tdclear ha-icon{--mdc-icon-size:17px}[dir=rtl] .tddone ha-icon[icon$=right]{transform:scaleX(-1)}
.tdclear{position:relative;border:1px solid var(--line);background:var(--panel2);padding:4px 10px}
:host([look=light]) :is(.cwe em,.cwcal.on,.tdck){color:color-mix(in srgb,var(--c) 60%,#000)}:host([look=light]) .cwcal.on span{color:var(--tx)}
:host([look=light]) .cwev{background:color-mix(in srgb,var(--c) 22%,#fff)}:host([look=light]) .cwd.today>b,:host([look=light]) .cwhd.today b{color:#fff}
.gl{display:flex;align-items:center;gap:10px;padding:11px;border-radius:16px;background:var(--panel2);border:1px solid var(--line);text-align:start;min-width:0;transition:transform .2s,border-color .2s,background .2s}
@media (hover:hover){.gl:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--c) 45%,transparent);background:color-mix(in srgb,var(--c) 8%,transparent)}}
.gl .gi{width:34px;height:34px;flex:none;border-radius:11px;display:grid;place-items:center;color:var(--c);background:color-mix(in srgb,var(--c) 16%,transparent)}
.gl .gi ha-icon{--mdc-icon-size:18px}
.gl div{display:flex;flex-direction:column;min-width:0;line-height:1.2}
.gl span{font-size:10.5px;color:var(--mu)}.gl b{font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gl em{font-style:normal;font-size:10.5px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* option chips + picker sheet */
.picks{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.picks.col{flex-direction:column;align-items:stretch;margin:8px 0;gap:8px} /* v1.21.7: the layout class .col (gap 18px) was leaking in */
.picks:empty{display:none}
.pick{display:flex;align-items:center;gap:8px;padding:8px 10px 8px 11px;padding-inline:11px 10px;border-radius:12px;background:rgba(var(--ink),.05);border:1px solid var(--line);font-size:12px;color:var(--mu);transition:border-color .2s,background .2s;min-width:0}
@media (hover:hover){.pick:hover{border-color:rgba(45,212,191,.45);background:rgba(45,212,191,.08)}}
.pick ha-icon{--mdc-icon-size:16px}.pick b{color:var(--hi);font-weight:600;margin-left:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pick .chev{opacity:.6}
.picks:not(.col) .pick b{margin-left:2px}
.sheet-bg{position:fixed;inset:0;overscroll-behavior:contain;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,.55);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}
.sheet-bg.open{display:flex;animation:shbg .2s ease-out}@keyframes shbg{from{background-color:rgba(2,6,23,0)}}
.sheet{width:min(420px,calc(100% - 32px));max-height:72vh;overflow:auto;padding:16px;border-radius:22px;background:var(--sheet);border:1px solid rgba(var(--ink),.12);box-shadow:0 30px 80px -20px rgba(0,0,0,.8);overscroll-behavior:contain;animation:pop .22s cubic-bezier(.2,.8,.2,1)}
@keyframes pop{from{opacity:0;transform:scale(.96) translateY(10px)}}
.sh-h{display:flex;align-items:center;gap:10px;margin-bottom:12px}.sh-h div{flex:1;display:flex;flex-direction:column}.sh-h b{font-size:16px}.sh-h span{font-size:12px;color:var(--mu)}
.opts{display:flex;flex-direction:column;gap:6px}
[data-act],[data-lp]{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation}
[data-act].lp,[data-lp].lp{transform:scale(.97);transition:transform .12s}[data-lp] img{pointer-events:none}
.phbtns{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-top:12px}
.phbtn{display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:14px;background:rgba(45,212,191,.12);border:1px solid rgba(45,212,191,.4);color:var(--tx);font-size:13px;font-weight:600;cursor:pointer}
.phbtn ha-icon{color:var(--teal);--mdc-icon-size:18px}.phbtn:active{transform:scale(.97)}
.sh-h img{width:34px;height:34px;border-radius:50%;object-fit:cover}
.sh-h>ha-icon{color:var(--teal)}.sheet .dsec:first-of-type{margin-top:4px}
.trow em{font-style:normal;font-size:11.5px;color:var(--mu)}.trow b{font-size:13px;min-width:44px;text-align:right}.trow ha-icon.ac{color:var(--blue);--mdc-icon-size:15px}
.opt{display:flex;align-items:center;gap:10px;width:100%;padding:13px 14px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);font-size:14px;text-align:start;transition:background .15s}
@media (hover:hover){.opt:hover{background:rgba(var(--ink),.08)}}.opt span{flex:1}
.opt.on{border-color:var(--teal);background:rgba(45,212,191,.14)}.opt.on ha-icon{color:var(--teal)}
/* alarm keypad + toast */
.keypad{width:min(340px,calc(100% - 32px))}
.pin-dots{height:34px;display:flex;align-items:center;justify-content:center;gap:12px;margin:6px 0 2px}
.pin-dots i{width:14px;height:14px;border-radius:50%;background:var(--teal);box-shadow:0 0 10px var(--teal)}
.pin-dots span{letter-spacing:6px;color:rgba(var(--ink),.15);font-size:22px}
.pin-dots.shake{animation:shake .4s}
@keyframes shake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
.pin-msg{min-height:18px;text-align:center;font-size:12px;color:var(--mu);margin-bottom:8px}.pin-msg.bad{color:var(--rose)}
.pad{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.key{height:58px;border-radius:18px;font-size:22px;font-weight:600;background:var(--panel2);border:1px solid var(--line);transition:background .15s,transform .1s}
@media (hover:hover){.key:hover{background:rgba(var(--ink),.09)}}.key:active{transform:scale(.95)}
.key ha-icon{--mdc-icon-size:22px}
.key.k-ok{background:linear-gradient(135deg,#14b8a6,#6366f1);border:0}.key.k-del{color:var(--mu)}
.toast{position:fixed;left:50%;bottom:28px;z-index:70;width:max-content;max-width:min(440px,calc(100vw - 32px));box-sizing:border-box;text-align:center;line-height:1.4;transform:translate(-50%,20px);opacity:0;pointer-events:none;padding:11px 18px;border-radius:14px;font-size:13px;font-weight:600;background:#0f172a;border:1px solid rgba(45,212,191,.5);color:#fff;box-shadow:0 16px 40px -10px rgba(0,0,0,.7);transition:opacity .25s,transform .25s}
.toast.show{opacity:1;transform:translate(-50%,0)}.toast.bad{border-color:rgba(251,113,133,.6)}
.lbl ha-icon.chg{color:var(--green)}.lbl ha-icon.lkd{color:var(--green)}.lbl ha-icon.unl{color:var(--rose)}
.lockrow.good ha-icon,.lockrow.good b{color:var(--green)}
.lockrow.bad{border-color:rgba(251,113,133,.5);background:rgba(244,63,94,.12)}.lockrow.bad ha-icon,.lockrow.bad b{color:var(--rose)}
.mrow.open{border-color:rgba(251,113,133,.5);background:rgba(244,63,94,.12)}.mrow.open ha-icon,.mrow.open b{color:var(--rose)}
/* sliders */
.slrow{display:flex;align-items:center;gap:10px;padding:4px 12px 8px}
.slrow ha-icon{--mdc-icon-size:16px;color:var(--mu)}.slrow em{font-style:normal;font-size:11.5px;font-weight:600;width:36px;text-align:right;color:var(--tx)}
.sl{-webkit-appearance:none;appearance:none;flex:1;height:6px;border-radius:3px;outline:none;background:linear-gradient(90deg,var(--c) var(--p),rgba(var(--ink),.1) var(--p));cursor:pointer}
[dir=rtl] .sl{background:linear-gradient(270deg,var(--c) var(--p),rgba(var(--ink),.1) var(--p))} /* right to left: the slider's thumb starts on the right, so its fill does too */
.sl::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:#fff;border:3px solid var(--c);box-shadow:0 2px 8px rgba(0,0,0,.4)}
.sl::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#fff;border:3px solid var(--c)}
.sl:focus-visible{box-shadow:0 0 0 3px rgba(45,212,191,.4)}
.lwrap{border-radius:12px;margin-bottom:6px}.lwrap .lrow{margin-bottom:0}
.lwrap.on{background:rgba(251,191,36,.06)}
.lwrap.posw.on{background:rgba(45,212,191,.06)}.slrow .posstop{flex:none;width:30px;height:30px}.slrow .posstop ha-icon{--mdc-icon-size:18px;color:var(--tx)}.slrow .posstop.on ha-icon{color:#f43f5e}.slrow.posonly{justify-content:flex-end}
.swrow{display:flex;align-items:center;gap:10px;padding:2px 12px 10px}.swrow>ha-icon{--mdc-icon-size:16px;color:var(--mu);flex:none}
.sws{display:flex;flex-wrap:wrap;gap:7px}
.sw{position:relative;width:26px;height:26px;border-radius:50%;border:2px solid rgba(var(--ink),.18);background:var(--sw);cursor:pointer;padding:0;flex:none;transition:transform .15s}
@media (hover:hover){.sw:hover{transform:scale(1.1)}}.sw.swcur{border-color:#fff;box-shadow:0 0 0 2px var(--sw),0 0 10px var(--sw)}
.sw.cust{display:grid;place-items:center;background:conic-gradient(red,#ff0,lime,cyan,blue,#f0f,red)}
.sw.cust ha-icon{--mdc-icon-size:14px;color:#fff;filter:drop-shadow(0 0 2px #000)}
.sw.cust input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;border:0;padding:0}
.lwrap .picks.col,.lwrap>.pick{margin:0 10px 8px}
.echo{margin-bottom:6px;border-radius:12px;background:var(--panel2)}
/* AC extras */
.xsw{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.xs{display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;font-size:11.5px;color:var(--mu);background:rgba(var(--ink),.05);border:1px solid var(--line)}
.xs ha-icon{--mdc-icon-size:15px}.xs b{font-weight:600}
.xs.on{color:var(--hi);border-color:rgba(45,212,191,.5);background:rgba(45,212,191,.15)}.xs.on ha-icon{color:var(--teal)}
.rtemps{display:flex;gap:8px;overflow-x:auto;margin-bottom:14px;padding-bottom:4px;scrollbar-width:thin}
.rtemp{flex:none;display:flex;align-items:center;gap:7px;padding:9px 12px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);font-size:12px}
.rtemp ha-icon{--mdc-icon-size:16px;color:var(--c)}.rtemp b{color:var(--c);font-size:14px}.rtemp em{font-style:normal;color:var(--blue);font-size:11px}
.fc{display:flex;align-items:center;gap:10px;padding:10px 12px;margin-bottom:8px;border-radius:14px;cursor:pointer;background:linear-gradient(110deg,rgba(251,191,36,.14),transparent);border:1px solid rgba(251,191,36,.25)}
.fc>ha-icon{color:var(--amber)}.fc div{display:flex;flex-direction:column}.fc span{font-size:10.5px;color:var(--mu)}.fc b{font-size:13px}.fc em{font-style:normal;font-size:10.5px;color:var(--mu)}
.col{display:flex;flex-direction:column;gap:18px;min-width:0}
.card.flash{animation:cflash 1.5s ease-out}@keyframes cflash{0%,30%{box-shadow:0 0 0 2px var(--teal),0 0 28px -4px rgba(45,212,191,.6)}100%{box-shadow:0 0 0 0 transparent}}
.tv.pend b,.dac-l span.pend{color:var(--teal);animation:pendp 1s ease-in-out infinite}@keyframes pendp{50%{opacity:.55}}
.card{position:relative;background:var(--panel);border:1px solid var(--line);border-radius:24px;padding:18px;backdrop-filter:blur(22px) saturate(140%);-webkit-backdrop-filter:blur(22px) saturate(140%);box-shadow:0 20px 50px -20px rgba(0,0,0,.6),inset 0 1px 0 rgba(var(--ink),.05);min-width:0}
.ch{display:flex;align-items:center;gap:10px;margin-bottom:14px}
.ch>ha-icon{--mdc-icon-size:20px;color:var(--teal);background:rgba(45,212,191,.12);padding:7px;border-radius:12px}
.ch h3{margin:0;font-size:15px;font-weight:600;flex:1;letter-spacing:.2px}
.pill{font-size:11px;font-weight:600;padding:4px 10px;border-radius:999px;color:var(--c,#cbd5e1);background:color-mix(in srgb,var(--c,#94a3b8) 16%,transparent);border:1px solid color-mix(in srgb,var(--c,#94a3b8) 35%,transparent);white-space:nowrap;max-width:60%;overflow:hidden;text-overflow:ellipsis}
.ibtn{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;background:var(--panel2);border:1px solid var(--line);transition:.2s}
@media (hover:hover){.ibtn:hover{background:rgba(var(--ink),.1)}}.ibtn.on{background:rgba(45,212,191,.2);border-color:rgba(45,212,191,.5);color:var(--teal)}
.ibtn.big{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#ec4899,#8b5cf6);border:0}

/* security */
.alarm{display:flex;align-items:center;gap:14px;padding:12px;border-radius:18px;background:linear-gradient(135deg,color-mix(in srgb,var(--c) 18%,transparent),transparent);border:1px solid color-mix(in srgb,var(--c) 30%,transparent);margin-bottom:12px}
.shield{width:58px;height:58px;border-radius:18px;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 22%,transparent);color:var(--c);cursor:pointer;flex:none;box-shadow:0 0 30px -6px var(--c)}
.shield ha-icon{--mdc-icon-size:32px}.blink{animation:blink .6s infinite}
@keyframes blink{50%{opacity:.3}}
.abtns{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;flex:1}
.abtn{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 0;border-radius:12px;background:var(--panel2);border:1px solid var(--line);font-size:10.5px;color:var(--mu);transition:.2s}
.abtn ha-icon{--mdc-icon-size:18px}@media (hover:hover){.abtn:hover{color:var(--tx)}}
.abtn.on{background:color-mix(in srgb,var(--c) 25%,transparent);color:var(--hi);border-color:var(--c)}
.locks{display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:8px;margin-bottom:12px}
.lock{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 4px;border-radius:16px;background:var(--panel2);border:1px solid var(--line);transition:.2s}
.lk-ic{position:relative;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;margin-bottom:4px}
.lk-b{position:absolute;right:-4px;bottom:-4px;width:18px;height:18px;border-radius:50%;display:grid;place-items:center;background:var(--panel2,#1e293b);border:1.5px solid currentColor;font-style:normal}.lk-b ha-icon{--mdc-icon-size:11px}
.lock b{font-size:12px;font-weight:600}.lock span{font-size:11px;color:var(--mu);text-transform:capitalize}
.lock.good .lk-ic{background:rgba(52,211,153,.15);color:var(--green)}
.lock.bad{border-color:rgba(251,113,133,.5);background:rgba(244,63,94,.1)}.lock.bad .lk-ic{background:rgba(244,63,94,.2);color:var(--rose);box-shadow:0 0 18px -4px var(--rose)}
.lock.warn .lk-ic{background:rgba(251,191,36,.18);color:var(--amber)}
.na{opacity:.45}
.confirm{outline:2px solid var(--amber);animation:blink .8s infinite}.tile.confirm{position:relative} /* anchor the tip to the tile, not the card */
.confirm::after{content:attr(data-tip);position:absolute;left:50%;top:-30px;transform:translateX(-50%);background:#fbbf24;color:#111;font-size:11px;font-weight:700;padding:4px 8px;border-radius:8px;white-space:nowrap;z-index:5}
.doors{display:flex;flex-wrap:wrap;gap:6px}
.door{display:flex;align-items:center;gap:5px;padding:6px 10px 6px 7px;padding-inline:7px 10px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);font-size:11.5px;color:var(--mu);cursor:pointer}
.door ha-icon{--mdc-icon-size:16px;color:var(--green)}
.door.open{color:var(--hi);background:rgba(244,63,94,.18);border-color:rgba(251,113,133,.5)}.door.open ha-icon{color:var(--rose)}
/* the list of openings (a sheet) */
.dlog{display:flex;align-items:center;gap:9px;padding:8px 2px;border-bottom:1px solid var(--line);font-size:13px}.dlog:last-child{border-bottom:0}
.dlog-ic{width:28px;height:28px;flex:none;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--green) 16%,transparent);color:var(--green)}.dlog-ic ha-icon{--mdc-icon-size:16px}
.dlog b{font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dlog .dlog-n{--mdc-icon-size:14px;color:var(--amber);flex:none}
.dlog-t{margin-inline-start:auto;font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap}.dlog-d{min-width:78px;text-align:end;color:var(--mu);font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}
.dlog.open .dlog-ic{background:color-mix(in srgb,var(--rose) 18%,transparent);color:var(--rose)}.dlog.open .dlog-d{color:var(--rose);font-weight:600}
/* Doors: one set of rows. Timeline: name, 24-hour bar, time. Show details (.det) opens a second line in each row,
   turns the rows into cards and shows the group titles, all with transitions on the same elements */
.dv{display:flex;flex-direction:column;--dease:cubic-bezier(.2,.8,.2,1);--ddur:.42s}
.dhead{margin:12px 0 8px}
.dmore{width:100%;margin-top:10px;padding:10px}.dmore:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
.dmore ha-icon{transition:transform var(--ddur) var(--dease)}.dv.det .dmore ha-icon{transform:rotate(180deg)}
.dsum{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
.dsum>*{font-size:11px;padding:3px 9px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);color:var(--mu)}.dsum b{color:var(--hi);font-weight:600}
.dsum button{font-family:inherit;line-height:inherit;cursor:pointer;transition:border-color .2s,background .2s}.dsum button:hover{border-color:var(--teal)}.dsum button:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
.dsum .bad{color:var(--rose);border-color:rgba(251,113,133,.45);background:rgba(244,63,94,.12)}.dsum .bad b{color:var(--rose)}
.dsum .warn{color:var(--amber);border-color:rgba(251,191,36,.4)}.dsum .warn b{color:var(--amber)}
/* fill: each bar runs from its door's name to its time. aligned: every row shares the columns (one scale, hour labels) */
.dtls{display:flex;flex-direction:column}
.dv.aligned .dtls{display:grid;grid-template-columns:fit-content(42%) minmax(0,1fr) max-content;column-gap:10px}
.dtl{display:grid;grid-template-columns:minmax(0,max-content) minmax(48px,1fr) max-content;column-gap:10px;align-items:center;position:relative;cursor:pointer;
  margin-block:4px;padding:2px 0;border:1px solid transparent;border-radius:14px;
  transition:background-color var(--ddur) var(--dease),border-color var(--ddur) var(--dease),padding var(--ddur) var(--dease),margin var(--ddur) var(--dease)}
.dv.aligned .dtl,.dv.aligned .daxis,.dv.aligned .dgrp{grid-column:1/-1}
.dv.aligned .dtl,.dv.aligned .daxis{grid-template-columns:subgrid}
@supports not (grid-template-columns:subgrid){.dv.aligned .dtl,.dv.aligned .daxis{grid-template-columns:minmax(0,118px) minmax(0,1fr) 82px}}
.dv.det .dtl{padding:9px 11px;margin-block:3px;background:var(--panel2);border-color:var(--line)}
.dv.det .dtl.open{background:rgba(244,63,94,.1);border-color:rgba(251,113,133,.45)}
.dnm{display:flex;align-items:center;gap:6px;min-width:0;font-size:12px;color:var(--hi);transition:font-size var(--ddur) var(--dease)}
.dnm span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dv.det .dnm{font-size:13px}
.dnm ha-icon{--mdc-icon-size:16px;color:var(--green);flex:none}.dtl.open .dnm ha-icon{color:var(--rose)}
.dbadge{font-style:normal;font-size:9.5px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;border-radius:6px;background:var(--rose);color:#fff;white-space:nowrap;flex:none;
  overflow:hidden;max-width:0;opacity:0;padding:1px 0;transition:max-width var(--ddur) var(--dease),opacity var(--ddur) var(--dease),padding var(--ddur) var(--dease)}
.dv.det .dbadge{max-width:64px;opacity:1;padding:1px 6px}
.dtl .dtrack{cursor:pointer}
.dtrack{position:relative;height:16px;border-radius:5px;background:var(--card-bg,var(--panel2));border:1px solid var(--line);overflow:hidden;box-sizing:border-box}
.dtrack i{position:absolute;top:2px;bottom:2px;min-width:3px;border-radius:2px;background:var(--teal);opacity:.85}
.dtrack i.now{background:var(--rose);opacity:1}
.dtrack i.hit{box-shadow:0 0 0 2px color-mix(in srgb,var(--teal) 45%,transparent);filter:brightness(1.25)}
.dago{font-size:11px;color:var(--mu);text-align:end;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dtl.open .dago{color:var(--rose);font-weight:600}
/* what opens: a second line in each row, and the group titles (0fr → 1fr) */
.dext,.dgrp{grid-column:1/-1;display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows var(--ddur) var(--dease),opacity .3s ease}
.dext>div,.dgrp>div{overflow:hidden;min-height:0}
.dext>div{display:flex;justify-content:space-between;gap:10px;font-size:11px;color:var(--mu);white-space:nowrap}
.dext>div>span:first-child{overflow:hidden;text-overflow:ellipsis}.dext>div>span:last-child{font-variant-numeric:tabular-nums}
.dgrp>div{font-size:10.5px;letter-spacing:1px;text-transform:uppercase;color:var(--mu)}
.dv.det .dext,.dv.det .dgrp{grid-template-rows:1fr;opacity:1;transition:grid-template-rows var(--ddur) var(--dease),opacity .3s ease .08s}
.dv.det .dext>div{padding-top:5px}.dv.det .dgrp>div{padding:8px 0 3px}.dv.det .dtls>.dgrp:first-child>div{padding-top:0}
.daxis{font-size:9.5px;color:var(--mu);margin-top:2px;display:grid;column-gap:10px}.daxis div{display:flex;justify-content:space-between}
.dv.fill .daxis{display:none}
@media (prefers-reduced-motion:reduce){.dv,.dv *{transition:none!important}}
.dtip{position:absolute;top:-30px;z-index:3;padding:4px 9px;border-radius:8px;background:rgba(15,23,42,.94);color:#fff;font-size:11px;font-weight:500;white-space:nowrap;pointer-events:none;font-variant-numeric:tabular-nums;box-shadow:0 4px 14px rgba(0,0,0,.25);animation:dtip .18s ease-out}
@keyframes dtip{from{opacity:0;transform:translateY(3px)}}
.dtip::after{content:'';position:absolute;left:var(--ax,50%);top:100%;margin-left:-5px;border:5px solid transparent;border-top-color:rgba(15,23,42,.94)}
.dtrack.sel{border-color:var(--teal);box-shadow:0 0 0 2px color-mix(in srgb,var(--teal) 30%,transparent)}


/* climate */
.acs{display:flex;flex-direction:column;gap:8px}
.acs.full{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:12px;align-items:start}
.ac{border-radius:16px;background:var(--panel2);border:1px solid var(--line);transition:.25s;overflow:hidden}
.ac.on{border-color:color-mix(in srgb,var(--c) 45%,transparent);background:linear-gradient(100deg,color-mix(in srgb,var(--c) 16%,transparent),transparent 70%)}
.acrow{display:flex;align-items:center;gap:10px;padding:10px 10px 10px 10px;cursor:pointer}
.acic{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;background:rgba(var(--ink),.05);color:var(--c);flex:none}
.ac.on .acic{background:color-mix(in srgb,var(--c) 22%,transparent)}
.spin-fan_only ha-icon,.spin-cool ha-icon{animation:spin 4s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.acn{flex:1;min-width:0;display:flex;flex-direction:column}.acn b{font-size:13px;font-weight:600}.acn span{font-size:11px;color:var(--mu);text-transform:capitalize;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.act{display:flex;flex-direction:column;align-items:flex-end;line-height:1.15}.act b{font-size:16px;font-weight:700}.act span{font-size:11px;color:var(--mu);display:flex;align-items:center}.act span ha-icon{--mdc-icon-size:12px;color:var(--blue)}
.pow{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:rgba(var(--ink),.06);color:var(--mu);flex:none;transition:.2s}
.pow ha-icon{--mdc-icon-size:17px}.pow.on{background:var(--c,var(--teal));color:#0b1222;box-shadow:0 0 16px -2px var(--c,var(--teal))}
.acctl{padding:4px 12px 12px;display:flex;flex-direction:column;gap:10px;animation:fade .25s}
@keyframes fade{from{opacity:0;transform:translateY(-4px)}}
.tgt{display:flex;align-items:center;justify-content:center;gap:16px}.tv{display:flex;flex-direction:column;align-items:center;min-width:70px}.tv b{font-size:30px;font-weight:700;letter-spacing:-1px}.tv span{font-size:10px;color:var(--mu);text-transform:uppercase;letter-spacing:1px}
.tgt.sm{gap:6px}
.modes{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.mbtn{min-width:52px;padding:6px 6px 5px;border-radius:12px;display:flex;flex-direction:column;align-items:center;gap:2px;background:var(--panel2);border:1px solid var(--line);color:var(--mu)}
.mbtn ha-icon{--mdc-icon-size:18px}.mbtn em{font-style:normal;font-size:9.5px;white-space:nowrap}
.mbtn.on{background:color-mix(in srgb,var(--c) 25%,transparent);border-color:var(--c);color:var(--c)}
.fans{display:flex;gap:5px;justify-content:center;flex-wrap:wrap}.fbtn{font-size:11px;padding:5px 10px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);color:var(--mu);text-transform:capitalize}.fbtn.on{color:var(--hi);border-color:var(--c);background:color-mix(in srgb,var(--c) 22%,transparent)}

/* weather sheet */
.wxnow{display:flex;align-items:center;gap:14px;padding:16px;border-radius:18px;border:1px solid var(--line);background:linear-gradient(135deg,rgba(251,191,36,.18),rgba(96,165,250,.08));cursor:pointer}
.wxnow.night{background:linear-gradient(135deg,rgba(99,102,241,.25),rgba(15,23,42,.2))}.wxnow.cloud{background:linear-gradient(135deg,rgba(148,163,184,.22),rgba(96,165,250,.08))}
.wxnow.rain{background:linear-gradient(135deg,rgba(59,130,246,.28),rgba(30,58,138,.15))}.wxnow.snow{background:linear-gradient(135deg,rgba(226,232,240,.22),rgba(147,197,253,.1))}
.wxnow .wxbig{--mdc-icon-size:54px;color:#fbbf24;filter:drop-shadow(0 0 14px rgba(251,191,36,.45))}
.wxnow.night .wxbig{color:#c7d2fe;filter:drop-shadow(0 0 12px rgba(165,180,252,.4))}.wxnow.cloud .wxbig,.wxnow.snow .wxbig{color:#e2e8f0;filter:none}.wxnow.rain .wxbig{color:#93c5fd;filter:none}
.wxt{flex:1;display:flex;flex-direction:column}.wxt b{font-size:34px;font-weight:700;line-height:1.05}.wxt span{font-size:13px;color:var(--mu)}
.wxhl{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600}.wxhl span{display:flex;align-items:center;gap:2px}.wxhl ha-icon{--mdc-icon-size:15px;color:var(--mu)}
.wxstats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.wxs{position:relative;display:flex;flex-direction:column;gap:2px;padding:10px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);min-width:0}
.wxs ha-icon{--mdc-icon-size:17px;color:var(--teal)}.wxs span{font-size:10.5px;color:var(--mu);text-transform:uppercase;letter-spacing:.6px}
.wxs b{font-size:16px}.wxs b small{font-size:10px;color:var(--mu);margin-left:2px;font-weight:600}.wxs>small{font-size:10.5px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wxarrow{position:absolute;top:9px;right:9px;font-style:normal;display:flex}.wxarrow ha-icon{--mdc-icon-size:16px;color:#93c5fd}
.wxh{overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px;overscroll-behavior-x:contain}.wxh::-webkit-scrollbar{display:none}
.wxhin{position:relative;display:flex;padding-top:4px}
.wxcurve{position:absolute;left:0;top:68px;pointer-events:none}
.wxhc{flex:none;width:54px;display:flex;flex-direction:column;align-items:center;gap:4px}
.wxhc span{font-size:11px;color:var(--mu);white-space:nowrap}.wxhc ha-icon{--mdc-icon-size:22px;color:#e2e8f0}
.wxhc b{font-size:13px;margin-bottom:36px}.wxhc em{font-style:normal;font-size:10.5px;color:#60a5fa;min-height:14px}.wxhc em small{font-size:9px}
.wxdays{display:flex;flex-direction:column;gap:6px}
.wxd{display:grid;grid-template-columns:44px 24px 46px 34px 1fr 34px;align-items:center;gap:8px;padding:9px 12px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);font-size:13px}
.wxd>span{font-weight:600}.wxd>ha-icon{--mdc-icon-size:21px;color:#e2e8f0}
.wxd em{font-style:normal;font-size:11px;color:#60a5fa;display:flex;align-items:center;white-space:nowrap}.wxd em ha-icon{--mdc-icon-size:12px}.wxd em small{font-size:9px;margin-left:1px}
.wxd b{text-align:right}.wxd b.lo{color:var(--mu);font-weight:500}
.wxbar{position:relative;height:6px;border-radius:3px;background:rgba(var(--ink),.07)}.wxbar i{position:absolute;top:0;bottom:0;border-radius:3px}
.wxbar .wxnowdot{width:10px;height:10px;top:-2px;margin-left:-5px;border-radius:50%;background:#fff;border:2px solid #0f172a;box-shadow:0 0 6px rgba(var(--ink),.6)}
.wxwait{padding:20px;text-align:center;color:var(--mu);font-size:12px}
.wxfoot{margin-top:12px;font-size:10.5px;color:var(--mu);text-align:center;opacity:.7}

/* power sheet */
.pwbig{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.pwb{display:flex;flex-direction:column;gap:2px;padding:12px 10px;border-radius:16px;cursor:pointer;min-width:0;border:1px solid color-mix(in srgb,var(--c) 35%,transparent);background:linear-gradient(160deg,color-mix(in srgb,var(--c) 16%,transparent),transparent)}
.pwb ha-icon{--mdc-icon-size:20px;color:var(--c)}.pwb span{font-size:10.5px;color:var(--mu);text-transform:uppercase;letter-spacing:.6px;margin-top:4px}
.pwb b{font-size:20px;font-weight:700}.pwb b small{font-size:11px;color:var(--mu);margin-left:2px}.pwb small{font-size:10.5px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pwmix{display:flex;height:8px;border-radius:4px;overflow:hidden;margin-top:12px;background:rgba(var(--ink),.06)}.pwmix i{display:block;height:100%}
.pwmixl{display:flex;justify-content:space-between;margin-top:6px;font-size:11px;color:var(--mu)}.pwmixl span{display:flex;align-items:center;gap:5px}.pwmixl i{width:8px;height:8px;border-radius:50%}
.spark.pwspark{margin:18px 0 10px}
.pwgo{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:14px;padding:11px;border-radius:14px;background:rgba(45,212,191,.12);border:1px solid rgba(45,212,191,.4);color:#99f6e4;font-size:13px;font-weight:600}
.pwgo ha-icon{--mdc-icon-size:17px}

/* media server card */
.jfs{display:flex;gap:12px;padding:10px;border-radius:16px;background:linear-gradient(120deg,rgba(167,139,250,.16),rgba(96,165,250,.08));border:1px solid var(--line);cursor:pointer;margin-bottom:8px}
.jfp{flex:none;width:58px;height:84px;border-radius:10px;overflow:hidden;background:rgba(var(--ink),.06);display:grid;place-items:center}.jfp img{width:100%;height:100%;object-fit:cover}.jfp ha-icon{--mdc-icon-size:26px;color:var(--mu)}
.jfi{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;justify-content:center}
.jfi b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.jfi span{font-size:12px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.jfi em{font-style:normal;font-size:11px;color:#c4b5fd;display:flex;align-items:center;gap:3px}.jfi em ha-icon{--mdc-icon-size:13px}
.m2 .upbar{display:block;height:4px;margin-top:6px;border-radius:2px;background:rgba(var(--ink),.1);overflow:hidden}
.m2 .upbar>i{display:block;height:100%;border-radius:2px;background:linear-gradient(90deg,var(--teal),var(--blue));transition:width .6s}
.m2 .upbar.ind>i{animation:upind 1.4s ease-in-out infinite} /* no percentage: a moving bar */
@keyframes upind{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}
[dir=rtl] .m2 .upbar.ind>i{animation-direction:reverse}
.wrow .uppct{font-size:13px;font-weight:700;color:var(--teal)}
/* Online / Offline timeline (System tab): offline on the left, back online on the right, a line down the middle */
.tlsub{font-size:12px;color:var(--mu);margin:-4px 0 10px;display:flex;align-items:center;gap:4px;flex-wrap:wrap}
.tlk{display:inline-flex;align-items:center;gap:4px}.tlk::before{content:'';width:8px;height:8px;border-radius:50%;background:currentColor}.tlk.off{color:#f87171}.tlk.on{color:#4ade80;margin-inline-start:6px}
.tlclr{color:var(--teal);font-weight:600;font-size:12px;padding:0}
.tlempty{display:flex;align-items:center;gap:8px;padding:14px 4px;color:var(--mu);font-size:13px}.tlempty.ok ha-icon{color:var(--green)}
.tlline{position:relative;display:flex;flex-direction:column;gap:6px;padding:2px 0}
.tlline.split::before{content:'';position:absolute;top:0;bottom:0;left:50%;width:2px;margin-left:-1px;background:rgba(var(--ink),.1)}
.tlline.list::before{content:'';position:absolute;top:0;bottom:0;left:13px;width:2px;background:rgba(var(--ink),.1)}[dir=rtl] .tlline.list::before{left:auto;right:13px}
.tlr{position:relative;display:grid;align-items:center;transition:opacity .25s,filter .25s}.tlline.split .tlr{grid-template-columns:1fr 30px 1fr}.tlline.list .tlr{grid-template-columns:28px 1fr;gap:6px}
.tlr.dim{opacity:.28;filter:blur(1.5px)}
.tld{position:relative;z-index:1;justify-self:center;display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;border:2px solid var(--sheet)}
.tld ha-icon{--mdc-icon-size:13px;color:#fff}.tlr.off .tld{background:#ef4444}.tlr.on .tld{background:#22c55e}
.tlc{display:flex;flex-direction:column;gap:1px;min-width:0;padding:7px 10px;border-radius:12px;text-align:start;cursor:pointer;color:var(--tx);font:inherit}
.tlc em{font-style:normal;font-size:11px;font-weight:700;color:var(--mu);font-variant-numeric:tabular-nums}.tlc b{font-size:13px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tlc>*{max-width:100%}.tlc small{font-size:11px;color:var(--mu);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tlc.off{background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.45)}.tlc.on{background:rgba(34,197,94,.09);border:1px solid rgba(34,197,94,.42)}
.tlline.split .tlc.off{text-align:end;align-items:flex-end}
.tlc.open{box-shadow:0 0 0 1px rgba(239,68,68,.5),0 0 14px -4px rgba(239,68,68,.7)}.tlc.open small{color:#fca5a5}
.tlday{position:relative;z-index:1;display:flex;justify-content:center;margin:6px 0 2px}.tlday span{font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--mu);padding:2px 10px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);backdrop-filter:blur(6px)}
.tlline.list .tlday{justify-content:flex-start}
:host([look=light]) .tlc.open small{color:#b91c1c}
.tlq{display:inline-flex;align-items:center;gap:3px}.tlq ha-icon{--mdc-icon-size:13px}
.seg.ehseg.tlseg{margin:0 0 10px;grid-template-columns:1fr 1fr}
.tlrkh{display:flex;align-items:center;gap:6px;margin-top:14px}.tlrkh ha-icon{--mdc-icon-size:15px}.tlrkh span{margin-inline-start:auto;font-weight:500;text-transform:none;letter-spacing:0}
.tlrks{display:flex;flex-direction:column;gap:6px}.tlrks+.almore,.tlline+.almore{margin-top:8px}
.tlrk{display:flex;align-items:center;gap:10px;width:100%;padding:8px 10px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);text-align:start;color:var(--tx);font:inherit;cursor:pointer;transition:opacity .25s,filter .25s}
.tlrk.on{border-color:rgba(45,212,191,.55)}.tlrk.dim{opacity:.35}
.tlrk>em{flex:none;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:11px;font-weight:700;background:rgba(var(--ink),.08)}
.tlrk:nth-child(1)>em{background:rgba(248,113,113,.25);color:#fecaca}
.tlrk>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.tlrk b{font-size:13px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tlrk small{font-size:11px;color:var(--mu);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tlps{position:relative;display:block;height:6px;border-radius:3px;margin-top:4px;overflow:hidden;background:rgba(34,197,94,.35)}.tlps>i{position:absolute;top:0;bottom:0;min-width:2px;background:#ef4444}
.tlps.big{height:12px;border-radius:6px;margin:0}.tlfs{margin:-2px 0 12px}.tlax{display:flex;justify-content:space-between;margin-top:3px;font-size:10.5px;color:var(--mu);font-variant-numeric:tabular-nums}
.tlr.new{animation:tlin .8s ease-out}@keyframes tlin{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.tlr.new{animation:none}}
@container app (max-width:520px){.tlline.split.auto::before{left:13px;margin-left:0}[dir=rtl] .tlline.split.auto::before{left:auto;right:13px}.tlline.split.auto .tlr{grid-template-columns:28px 1fr;gap:6px}.tlline.split.auto .tlr>span{display:none}.tlline.split.auto .tld{grid-column:1;grid-row:1}.tlline.split.auto .tlc{grid-column:2;grid-row:1}.tlline.split.auto .tlc.off{text-align:start;align-items:flex-start}.tlline.split.auto .tlday{justify-content:flex-start}}
.tlrk>span{flex:none;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums}
:host([look=light]) .tlrk:nth-child(1)>em{color:#b91c1c}
/* the update popup (Needs Attention → an update): versions, Update button / progress, changelog */
.upv{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:var(--panel2);border:1px solid var(--line)}.upv>div{flex:1;display:flex;flex-direction:column;min-width:0}
.upv span{font-size:11px;color:var(--mu)}.upv b{font-size:14px;overflow-wrap:anywhere}.upv>div:last-child b{color:var(--teal)}.upv>ha-icon{--mdc-icon-size:18px;color:var(--mu)}[dir=rtl] .upv>ha-icon{transform:scaleX(-1)}
.upgo{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin:12px 0 4px;padding:11px;border-radius:12px;font-size:14px;font-weight:700;cursor:pointer;color:#99f6e4;background:rgba(45,212,191,.16);border:1px solid rgba(45,212,191,.5)}
.upprog{margin:12px 0 4px;padding:10px 12px;border-radius:12px;background:rgba(45,212,191,.08);border:1px solid rgba(45,212,191,.35)}
.upprog-t{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600}.upprog-t span{flex:1}.upprog-t b{color:var(--teal);font-size:14px}.upprog-t ha-icon{--mdc-icon-size:18px;color:var(--teal)}
.upprog .upbar{display:block;height:8px;margin-top:8px;border-radius:4px;background:rgba(var(--ink),.1);overflow:hidden}
.upprog .upbar>i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,var(--teal),var(--blue));transition:width .6s}
.upprog .upbar.ind>i{animation:upind 1.4s ease-in-out infinite}[dir=rtl] .upprog .upbar.ind>i{animation-direction:reverse}
.upprog.ok{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--green);background:rgba(52,211,153,.1);border-color:rgba(52,211,153,.4)}
.upnotes{font-size:12.5px;line-height:1.5;color:var(--tx);overflow-wrap:anywhere}.upnotes h4{margin:10px 0 4px;font-size:13px}.upnotes p{margin:4px 0}.upnotes ul{margin:4px 0;padding-inline-start:18px}
.upnotes code{font-size:11.5px;padding:1px 4px;border-radius:4px;background:rgba(var(--ink),.08)}.upnotes a,.uplink{color:var(--teal)}
.upnotes.ld,.upnotes.none{display:flex;align-items:center;gap:6px;color:var(--mu)}
.upmsg{display:flex;align-items:flex-start;gap:8px;margin-top:10px;padding:8px 10px;border-radius:10px;font-size:12.5px;line-height:1.45;color:var(--tx);background:rgba(var(--ink),.05)}.upmsg ha-icon{--mdc-icon-size:18px;flex:none;color:var(--mu)}
.upmsg.warn{background:rgba(245,166,35,.12)}.upmsg.warn ha-icon{color:#f5a623}.upmsg.err{background:rgba(239,83,80,.12)}.upmsg.err ha-icon{color:#ef5350}
.uplink{display:inline-flex;align-items:center;gap:5px;margin-top:10px;font-size:12.5px;font-weight:600;text-decoration:none}.uplink ha-icon{--mdc-icon-size:15px}
.jfbar{height:4px;border-radius:2px;background:rgba(var(--ink),.08);overflow:hidden;margin-top:4px}.jfbar i{display:block;height:100%;border-radius:2px;background:linear-gradient(90deg,#a78bfa,#60a5fa)}
.mempty{display:flex;align-items:center;gap:8px;padding:12px;border-radius:14px;background:var(--panel2);border:1px dashed var(--line);font-size:12px;color:var(--mu)}.mempty ha-icon{--mdc-icon-size:18px}
.mdl{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.mdl>*{display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 4px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);cursor:pointer;text-align:center;color:var(--tx);font:inherit;min-width:0}
.mdl ha-icon{--mdc-icon-size:18px;color:var(--mu)}.mdl b{font-size:14px;white-space:nowrap}.mdl b small{font-size:9.5px;color:var(--mu);margin-left:2px;font-weight:600}.mdl span{font-size:10px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.mdl .act ha-icon{color:#60a5fa}.mdl .act.up ha-icon{color:#34d399}.mdl button.on{border-color:rgba(251,191,36,.45);background:rgba(251,191,36,.1)}.mdl button.on ha-icon{color:#fbbf24}
.mq{display:flex;flex-direction:column;gap:6px;margin-top:8px}
.mqr{display:grid;grid-template-columns:18px 1fr auto;align-items:center;gap:4px 8px;padding:8px 10px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);font-size:12px;cursor:pointer}
.mqr ha-icon{--mdc-icon-size:16px;color:#60a5fa}.mqr span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mqr b{font-size:12px;color:#93c5fd}.mqr .jfbar{grid-column:1/-1;margin-top:0}
/* a queue row's state under its name (Downloading, Waiting to import, Importing…), in the state's colour */
.mqr span small{display:block;margin-top:2px;font-size:11px;font-weight:600;color:var(--c,#60a5fa)}
.mup{display:grid;grid-template-columns:74px 34px 1fr;align-items:center;gap:8px;padding:8px 10px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);margin-bottom:6px;cursor:pointer}
.mud{display:flex;flex-direction:column}.mud b{font-size:12px}.mud span{font-size:10.5px;color:var(--mu)}
.mup>ha-icon{--mdc-icon-size:18px;color:#60a5fa}.mup.mmv>ha-icon{color:#f472b6}
.mut{min-width:0;display:flex;flex-direction:column}.mut b{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mut span{font-size:11px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mlib{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px}
.mlib div{display:flex;flex-direction:column;align-items:center;padding:8px 4px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);cursor:pointer}
.mlib ha-icon{--mdc-icon-size:17px;color:var(--mu)}.mlib b{font-size:15px}.mlib b small{font-size:11px;font-weight:600;color:var(--mu);margin-left:1px}.mlib span{font-size:10px;color:var(--mu)}.mlib .warn ha-icon,.mlib .warn b{color:#fbbf24}
.mdks{display:flex;flex-direction:column;gap:2px}
.mdk{display:grid;grid-template-columns:18px 70px 1fr auto;align-items:center;gap:8px;font-size:12px;padding:4px 2px;cursor:pointer}
.mdk ha-icon{--mdc-icon-size:16px;color:var(--mu)}.mdk span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mdk b{font-size:11.5px;color:var(--mu);font-weight:600}
.msvs{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.msv{display:flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;font-size:11px;font-weight:600;cursor:pointer;border:1px solid var(--line);background:var(--panel2);color:var(--mu)}
.msv ha-icon{--mdc-icon-size:14px}.msv::before{content:'';width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 6px #34d399}
.msv.bad{color:var(--rose);border-color:rgba(251,113,133,.45)}.msv.bad::before{background:#f43f5e;box-shadow:0 0 6px #f43f5e}

/* jellyfin library browser */
.mlib div.go{position:relative}.mlib div.go span{color:#c4b5fd}
.jfwait{margin:0 0 12px;padding:12px;border-radius:14px;background:rgba(45,212,191,.08);border:1px solid rgba(45,212,191,.35);font-size:13px}.jfwm{display:flex;gap:10px;align-items:flex-start}.jfwm span{flex:1;line-height:1.4}.jfwm ha-icon{--mdc-icon-size:18px;color:var(--teal)}.jfwait .spin{animation:spin 1s linear infinite}.jfwb{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}.jfwb .pill{display:inline-flex;align-items:center;justify-content:center;gap:6px;max-width:none;font-size:13px;line-height:1;padding:9px 16px;cursor:pointer}.jfwb .pill ha-icon{--mdc-icon-size:18px;display:flex}.jfwb .pill.on{background:var(--teal);color:#04342c;border-color:var(--teal)}.jfwh{margin-top:8px;font-size:11px;color:var(--mu)}
.jfgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.jfpo{position:relative;display:flex;flex-direction:column;gap:5px;padding:0;background:none;border:0;color:var(--tx);font:inherit;text-align:start;cursor:pointer;min-width:0}
.jfpo span{font-size:11.5px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.jfimg{position:relative;width:100%;aspect-ratio:2/3;border-radius:12px;overflow:hidden;background:var(--panel2);border:1px solid var(--line);display:grid;place-items:center}
.jfimg ha-icon{--mdc-icon-size:26px;color:var(--mu)}.jfimg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.jfplayi{position:absolute;top:6px;right:6px;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:rgba(15,23,42,.75);font-style:normal}.jfplayi ha-icon{--mdc-icon-size:16px;color:#fff}
.jfpo:active .jfimg{transform:scale(.97)}
.jfback{display:inline-flex;align-items:center;gap:2px;margin:-4px 0 10px;padding:5px 10px 5px 4px;padding-inline:4px 10px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);color:var(--mu);font:inherit;font-size:12px;cursor:pointer}.jfback ha-icon{--mdc-icon-size:18px}
.jfshowh{display:flex;gap:12px;align-items:center;margin-bottom:10px}.jfshowh .jfimg{width:74px;flex:none}
.jfshowh>div:last-child{display:flex;flex-direction:column;gap:3px;min-width:0}.jfshowh b{font-size:15px}.jfshowh span{font-size:12px;color:var(--mu)}.jfshowh em{font-style:normal;font-size:11px;color:#c4b5fd}
.jfseas{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -16px 10px;padding:0 16px}.jfseas::-webkit-scrollbar{display:none}
.jfseas button{flex:none;padding:6px 12px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);color:var(--mu);font:inherit;font-size:12px;cursor:pointer}.jfseas button.on{color:var(--hi);border-color:rgba(167,139,250,.6);background:rgba(167,139,250,.18)}
.jfep{display:flex;align-items:center;gap:10px;width:100%;padding:6px;margin-bottom:6px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);color:var(--tx);font:inherit;text-align:start;cursor:pointer}
.jfep .jfimg{width:96px;flex:none;aspect-ratio:16/9;border-radius:8px}.jfep>div:not(.jfimg){flex:1;min-width:0}.jfep b{font-size:12.5px;font-weight:500;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.jfep .jfepp{--mdc-icon-size:18px;color:#a78bfa;flex:none;margin-right:4px}

/* coming up posters + details */
.mupth{width:34px;height:50px;border-radius:6px;overflow:hidden;background:var(--panel2)}.mupth img{width:100%;height:100%;object-fit:cover;display:block}
.mup>ha-icon{justify-self:center}
.sh-h.mup-h{margin-bottom:0;position:relative;z-index:2}
.muph{position:relative;display:flex;gap:14px;align-items:flex-end;margin:-6px -16px 0;padding:0 16px 12px;min-height:150px}
.mupbg{position:absolute;inset:-46px 0 0;background-size:cover;background-position:center 25%;opacity:.35;-webkit-mask-image:linear-gradient(#000 40%,transparent);mask-image:linear-gradient(#000 40%,transparent);pointer-events:none}
.muppo{position:relative;width:110px;flex:none;box-shadow:0 12px 30px -10px rgba(0,0,0,.8)}
.mupt{position:relative;display:flex;flex-direction:column;gap:4px;min-width:0}.mupt b{font-size:18px;line-height:1.2}.mupt span{font-size:13px;color:#e2e8f0}
.mupt em{font-style:normal;font-size:12px;color:var(--mu);display:flex;align-items:center;gap:5px}.mupt em ha-icon{--mdc-icon-size:15px}
.mupchips{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}.mupchips span{font-size:11px;padding:4px 9px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);color:#cbd5e1}
.mupov{font-size:13px;line-height:1.5;color:#cbd5e1;margin:0 0 4px}.mupov.mu{color:var(--mu)}

/* energy history grid balance */
.ehbal{margin:2px 0 22px;padding:10px 12px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);cursor:pointer}
.ehbal.exp{border-color:rgba(52,211,153,.4);background:linear-gradient(120deg,rgba(52,211,153,.12),transparent)}.ehbal.imp{border-color:rgba(96,165,250,.4);background:linear-gradient(120deg,rgba(96,165,250,.12),transparent)}
.ehbal-t{display:flex;align-items:center;gap:8px}.ehbal-t ha-icon{--mdc-icon-size:20px}.ehbal.exp .ehbal-t ha-icon,.ehbal.exp .ehbal-t b{color:var(--green)}.ehbal.imp .ehbal-t ha-icon,.ehbal.imp .ehbal-t b{color:#60a5fa}
.ehbal-t span{flex:1;font-size:13px;font-weight:600}.ehbal-t b{font-size:18px}.ehbal-t b small{font-size:11px;margin-left:3px;color:var(--mu);font-weight:600}
.ehbal-bar{display:flex;height:8px;border-radius:4px;overflow:hidden;margin:8px 0 6px;background:rgba(var(--ink),.06);gap:2px}.ehbal-bar i{display:block;height:100%}.ehbal-bar .in{background:#60a5fa}.ehbal-bar .out{background:#34d399}
.ehbal-l{display:flex;justify-content:space-between;font-size:11px;color:var(--mu)}.ehbal-l span{display:flex;align-items:center;gap:3px}.ehbal-l ha-icon{--mdc-icon-size:13px}

/* swap sheet */
.swnode{margin:-4px 0 6px}.swnode .bar,.swn .bar{height:6px;border-radius:3px;background:rgba(var(--ink),.07);overflow:hidden}.swnode .bar i,.swn .bar i{display:block;height:100%;border-radius:3px}
.swr{display:grid;grid-template-columns:16px 18px 1fr auto auto;align-items:center;gap:8px;padding:9px 10px;margin-bottom:6px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);cursor:pointer}
.swr>em{font-style:normal;font-size:11px;color:var(--mu);text-align:center}.swr>ha-icon{--mdc-icon-size:17px;color:#f472b6}
.swn{min-width:0;display:flex;flex-direction:column;gap:3px}.swn b{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.swn span{font-size:10.5px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.swr strong{font-size:13px;white-space:nowrap}.swr strong small{font-size:9.5px;color:var(--mu);margin-left:2px}
.swr .rbtn{position:relative}.swnr{width:0}
.rbtn.busy{opacity:.7;background:rgba(148,163,184,.12)!important;border-color:var(--line)!important;color:var(--mu)!important}.rbtn.busy ha-icon{color:var(--mu)!important}
.rbtn.busy .spin{animation:spin 1s linear infinite}
.swnote{display:flex;gap:8px;align-items:flex-start;margin-top:10px;padding:10px;border-radius:12px;border:1px dashed var(--line);font-size:11.5px;color:var(--mu);line-height:1.4}.swnote ha-icon{--mdc-icon-size:16px;flex:none}

/* wanted sheet */
.wtg{margin-bottom:14px}
.wth{position:relative;display:flex;gap:12px;align-items:flex-end;margin:0 -16px 8px;padding:10px 16px 6px;min-height:118px;overflow:hidden}
.wth .mupbg{inset:0}.wth .muppo{width:74px}
.wte{padding:9px 11px;margin-bottom:6px;border-radius:12px;background:var(--panel2);border:1px solid var(--line)}
.wtei{display:grid;grid-template-columns:auto 1fr;gap:2px 8px;align-items:baseline}.wtei b{font-size:12px;color:#fbbf24}.wtei span{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wtei em{grid-column:1/-1;font-style:normal;font-size:11px;color:var(--mu)}
.wte p{margin:6px 0 0;font-size:12px;line-height:1.45;color:#cbd5e1}
.wmv .wte{margin-top:-2px}
.mtabs button{display:inline-flex;align-items:center;gap:6px}.mtabs ha-icon{--mdc-icon-size:15px}.mtabs b{font-weight:600;font-variant-numeric:tabular-nums;opacity:.75}
.mqi{display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center;padding:8px 10px;margin-bottom:6px;border-radius:12px;background:var(--panel2);border:1px solid var(--line)}
.mqi .muppo{width:44px;box-shadow:none}.mqi>div:last-child{min-width:0;display:flex;flex-direction:column}
.mqi b{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mqi span{font-size:11.5px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mqi .jfbar{margin-top:7px}.mqi em{font-style:normal;font-size:11px;color:var(--mu);margin-top:5px;font-variant-numeric:tabular-nums}
.mqi.warn{border-color:rgba(251,191,36,.45)}.mqi.warn em{color:#fbbf24}
/* the Torrents sheet (tap Active torrents): a state icon, the name on up to two lines, the state, progress and details */
.qti{grid-template-columns:36px minmax(0,1fr)}.qti .muppo{width:36px}.qti .jfimg{aspect-ratio:1;border-radius:10px;color:var(--c);background:color-mix(in srgb,var(--c) 16%,transparent);border-color:color-mix(in srgb,var(--c) 40%,transparent)}
.qti .jfimg ha-icon{--mdc-icon-size:20px}
.qti b{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere;line-height:1.3}
.qti .qts{align-self:flex-start;margin-top:4px;padding:1px 8px;border-radius:999px;font-size:10.5px;font-weight:700;color:var(--c);background:color-mix(in srgb,var(--c) 15%,transparent)}
.qti em{white-space:normal}
.mqr b ha-icon{--mdc-icon-size:16px;color:var(--mu)}

/* energy history loading state */
.ehwrap{position:relative}
.ehwrap.ehbusy>*:not(.ehspin){opacity:.35;pointer-events:none;transition:opacity .2s}
.ehspin{position:absolute;left:50%;top:150px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:rgba(15,23,42,.92);border:1px solid var(--line);font-size:12px;color:#e2e8f0;box-shadow:0 10px 30px -10px rgba(0,0,0,.8);white-space:nowrap;z-index:2}
.ehspin ha-icon{--mdc-icon-size:18px;color:var(--teal)}.ehspin .spin{animation:spin 1s linear infinite}
.skl{display:block;height:11px;border-radius:6px;background:linear-gradient(90deg,rgba(var(--ink),.05),rgba(var(--ink),.12),rgba(var(--ink),.05));background-size:200% 100%;animation:skl 1.3s ease-in-out infinite}
.kpis .skl+.skl{margin-top:6px}
@keyframes skl{0%{background-position:100% 0}100%{background-position:-100% 0}}
.ehbal.skel{cursor:default}
.ehchart.skel{display:flex;align-items:flex-end;gap:6px;height:150px;padding-left:30px;margin-bottom:22px}.ehchart.skel i{flex:1;border-radius:3px 3px 0 0;background:rgba(var(--ink),.08);animation:skl 1.3s ease-in-out infinite;background-image:linear-gradient(90deg,rgba(var(--ink),.05),rgba(var(--ink),.12),rgba(var(--ink),.05));background-size:200% 100%}
.cons .crow .skl{width:100%}.crow.skrow{min-height:44px;cursor:default}

/* loading placeholders */
.spk-load{position:relative}.spk-load .ehspin{top:46px}
.spk.skelchart{display:flex;align-items:flex-end;gap:3px;cursor:default}.spk.skelchart i{flex:1;border-radius:2px 2px 0 0;background:linear-gradient(90deg,rgba(var(--ink),.05),rgba(var(--ink),.12),rgba(var(--ink),.05));background-size:200% 100%;animation:skl 1.3s ease-in-out infinite}
.mupskel{position:relative}.mupskel .ehspin{top:120px}.mupskel .mup{cursor:default}.mupth.skl{display:block;width:34px;height:50px;border-radius:6px}
.wxskh{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;text-align:center}.wxskh>div{display:flex;flex-direction:column;align-items:center}
.jfimg.skl{border:0;height:auto}.muppo.skl{height:auto;aspect-ratio:2/3}.wth .mupt{flex:1}

/* energy history: back to the current period */
.ehnow{display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:999px;background:rgba(45,212,191,.14);border:1px solid rgba(45,212,191,.45);color:#99f6e4;font:inherit;font-size:11px;font-weight:600;cursor:pointer;white-space:nowrap}
.ehnow ha-icon{--mdc-icon-size:13px}

/* tiles */
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tiles.two{grid-template-columns:1fr 1fr}
.tile{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:11px;border-radius:16px;background:var(--panel2);border:1px solid var(--line);font-size:12px;font-weight:500;color:var(--mu);transition:.2s;text-align:start;min-width:0}
.tile span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.tile ha-icon{--mdc-icon-size:20px}
@media (hover:hover){.tile:hover{background:rgba(var(--ink),.08)}}
.tile.on{color:var(--hi);background:linear-gradient(135deg,rgba(45,212,191,.28),rgba(96,165,250,.14));border-color:rgba(45,212,191,.45)}.tile.on ha-icon{color:var(--teal)}
.tile.on.red{background:linear-gradient(135deg,rgba(244,63,94,.3),rgba(244,63,94,.1));border-color:rgba(251,113,133,.5)}.tile.on.red ha-icon{color:var(--rose)}
.tile em.sub{font-style:normal;font-size:10.5px;color:var(--mu)}.ptime{font-variant-numeric:tabular-nums}
.tile.wide{flex-direction:row;align-items:center;flex-wrap:wrap}.tile.wide span{flex:1}.tile.wide em.sub{width:100%;padding-left:28px;margin-top:-4px}

/* stage */
.stage{display:flex;flex-direction:column;padding:14px}
.stage-top{display:flex;align-items:center;gap:12px;margin-bottom:12px;flex-wrap:wrap}
.title{display:flex;align-items:center;gap:10px;flex:1;min-width:160px}
.title>ha-icon{--mdc-icon-size:24px;color:#fff;background:linear-gradient(135deg,#6366f1,#14b8a6);padding:8px;border-radius:14px;box-shadow:0 8px 24px -6px #6366f1}
.title div{display:flex;flex-direction:column}.title b{font-size:17px}.title span{font-size:12px;color:var(--mu)}
.seg{display:flex;padding:4px;border-radius:14px;background:rgba(0,0,0,.25);border:1px solid var(--line)}
.seg button{display:flex;align-items:center;gap:6px;padding:7px 12px;border-radius:10px;font-size:12.5px;color:var(--mu);transition:.2s}
.seg button ha-icon{--mdc-icon-size:17px}
.seg button.on{background:rgba(var(--ink),.1);color:var(--hi);box-shadow:0 2px 10px rgba(0,0,0,.3)}
.tools{display:flex;gap:6px}
.viewport{--day:.6;position:relative;flex:none;width:100%;height:clamp(440px,calc(100vh - 280px),900px);border-radius:18px;overflow:hidden;
  background:radial-gradient(120% 90% at 50% 0%,color-mix(in srgb,#1e3a8a calc(var(--day)*100%),#0b1020) 0%,#070b16 70%);border:1px solid var(--line)}
.viewport canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:none}
.labels{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.lbl{position:absolute;left:0;top:0;pointer-events:auto;cursor:pointer;display:flex;align-items:center;gap:6px;padding:5px 9px;border-radius:12px;background:rgba(var(--s1),.86);border:1px solid rgba(var(--ink),.12);font-size:11.5px;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.4);transition:border-color .3s,background .3s;will-change:transform}
.lbl::after{content:'';position:absolute;left:50%;bottom:-5px;width:8px;height:8px;background:inherit;border-right:1px solid rgba(var(--ink),.12);border-bottom:1px solid rgba(var(--ink),.12);transform:translateX(-50%) rotate(45deg)}
.lbl b{font-weight:600}.lbl .t{font-weight:700}.lbl .h{color:var(--blue);font-size:10.5px}
.lbl .ics{display:flex;gap:2px}.lbl ha-icon{--mdc-icon-size:14px;color:var(--amber)}.lbl ha-icon.ac{color:var(--blue)}.lbl ha-icon.mo{color:var(--teal)}.lbl ha-icon.lplug{color:var(--blue)}
.lbl.lit{border-color:rgba(251,191,36,.55);box-shadow:0 0 22px -6px rgba(251,191,36,.7)}
.lbl.mo{border-color:rgba(45,212,191,.6)}
.lbl.sel{background:rgba(45,212,191,.25);border-color:var(--teal)}
.lbl.nodata{opacity:.75;font-size:10.5px}
.legend{position:absolute;left:12px;bottom:12px;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:10px;background:rgba(var(--s1),.65);font-size:11px;color:var(--mu);pointer-events:none}
.lg-bar{width:120px;height:6px;border-radius:3px;background:linear-gradient(90deg,#3b82f6,#22d3ee,#34d399,#fbbf24,#f43f5e)}
.legend:has(.lg-bar){flex-direction:column;align-items:stretch;gap:3px}.lg-lbl{display:flex;justify-content:space-between;font-size:10px}
.dot{display:inline-block;width:8px;height:8px;border-radius:50%;flex:none}
.dot.amber{background:var(--amber);box-shadow:0 0 8px var(--amber)}.dot.gray{background:#475569}.dot.teal{background:var(--teal)}.dot.green{background:var(--green);box-shadow:0 0 6px var(--green)}.dot.red{background:var(--rose)}
.pulse{animation:pulse 1.4s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(45,212,191,.7)}100%{box-shadow:0 0 0 10px rgba(45,212,191,0)}}
.loading.noroom{padding:24px;text-align:center;gap:8px}.loading.noroom ha-icon{--mdc-icon-size:40px;color:var(--teal)}.loading.noroom b{color:var(--tx);font-size:16px}.loading.noroom span{max-width:420px;line-height:1.5}
.loading{position:absolute;inset:0;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;color:var(--mu);font-size:13px;transition:opacity .6s}
.loading.gone,.hint.gone{opacity:0;pointer-events:none}
.spinner{width:34px;height:34px;border-radius:50%;border:3px solid rgba(var(--ink),.1);border-top-color:var(--teal);animation:spin 1s linear infinite}
.drawer{position:absolute;top:12px;right:12px;bottom:12px;width:290px;max-width:calc(100% - 24px);padding:16px;border-radius:18px;background:rgba(var(--s2),.82);border:1px solid rgba(var(--ink),.12);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);transform:translateX(calc(100% + 20px));transition:transform .35s cubic-bezier(.2,.8,.2,1);overflow:auto;box-shadow:-20px 0 50px -20px rgba(0,0,0,.6)}
.drawer.open{transform:none}
.dh{display:flex;align-items:center;gap:10px;margin:-16px -16px 14px;padding:20px 16px 10px;position:sticky;top:-16px;z-index:3;background:rgba(var(--s2),.9);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-radius:18px 18px 0 0;touch-action:none;cursor:grab}
.dh::before{content:'';position:absolute;top:7px;left:50%;width:38px;height:4px;border-radius:2px;background:rgba(var(--ink),.28);transform:translateX(-50%)}
.drawer{overscroll-behavior:contain}
@media (pointer:coarse){.dh>[data-act=close]{display:none}}.dh>ha-icon{color:var(--teal)}.dh h3{flex:1;margin:0;font-size:16px}
.dstats{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
.dstats div{padding:12px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);cursor:pointer;display:flex;flex-direction:column}
.dstats b{font-size:26px;font-weight:700;letter-spacing:-1px}.dstats span{font-size:11px;color:var(--mu)}
.dac{border-radius:14px;background:var(--panel2);border:1px solid var(--line);margin-bottom:12px;overflow:hidden;transition:border-color .25s}
.dac.on{border-color:color-mix(in srgb,var(--c) 50%,transparent);background:color-mix(in srgb,var(--c) 12%,transparent)}
.dac-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;cursor:pointer}
.dac-l{display:flex;align-items:center;gap:8px;font-size:12px;min-width:0}.dac-l span{color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dac .tgt.sm{gap:6px}.dac .ibtn{width:30px;height:30px}.dac .pow{width:30px;height:30px}
.dac-chev{--mdc-icon-size:18px;color:var(--mu);margin-left:2px}
.dac.open .acctl{padding-top:2px;border-top:1px solid var(--line)}
.blbl{position:absolute;left:0;top:0;pointer-events:auto;cursor:pointer;display:flex;align-items:center;gap:4px;padding:3px 8px 3px 6px;padding-inline:6px 8px;border-radius:999px;font-size:11px;font-weight:600;white-space:nowrap;background:rgba(var(--s1),.72);border:1px solid rgba(52,211,153,.5);color:var(--tx);backdrop-filter:blur(6px);will-change:transform}
.blbl ha-icon{--mdc-icon-size:13px;color:var(--green)}.blbl.unl{border-color:rgba(251,113,133,.7)}.blbl.unl ha-icon{color:var(--rose)}.blbl.na{border-color:var(--line)}.blbl.na ha-icon{color:var(--mu)}
.blbl button{display:inline-flex;margin-inline-start:2px;color:var(--mu)}.blbl button ha-icon{color:inherit}
.fb{position:absolute;left:0;top:0;pointer-events:auto;cursor:pointer;width:10px;height:10px;border-radius:50%;background:rgba(148,163,184,.85);border:2px solid rgba(var(--s1),.8);box-shadow:0 2px 8px rgba(0,0,0,.5);display:grid;place-items:center;will-change:transform;transition:width .2s,height .2s,background .2s}
.fb::before{content:'';position:absolute;inset:-12px;border-radius:50%} /* a bigger tap area than the dot */
.fb.big{width:26px;height:26px;background:rgba(var(--s1),.8);border:1px solid rgba(var(--ink),.18)}.fb ha-icon{--mdc-icon-size:15px;color:var(--mu)}
.fb.on{background:var(--amber);box-shadow:0 0 12px -2px var(--amber)}.fb.on.big{background:rgba(251,191,36,.22);border-color:rgba(251,191,36,.7)}.fb.on ha-icon{color:var(--amber)}
.fb.na{background:var(--rose)}.fb.na.big{background:rgba(244,63,94,.18);border-color:rgba(251,113,133,.6)}.fb.na ha-icon{color:var(--rose)}
[dir=rtl] .drawer{right:auto;left:12px;transform:translateX(calc(-100% - 20px));box-shadow:20px 0 50px -20px rgba(0,0,0,.6)}[dir=rtl] .drawer.open{transform:none}
[dir=rtl] .lvls{right:auto;left:12px}[dir=rtl] .legend{left:auto;right:12px}[dir=rtl] .lrow,[dir=rtl] .mrow{text-align:right}
[dir=rtl] #cv,[dir=rtl] .labels{direction:ltr}[dir=rtl] .lbl,[dir=rtl] .fb{direction:rtl}
[dir=rtl]{font-family:'Noto Kufi Arabic','SF Arabic','Noto Sans Arabic','Segoe UI',Tahoma,system-ui,sans-serif}
.rback{display:none} /* only on phones (below) */
.lvls{position:absolute;right:12px;bottom:12px;display:flex;flex-direction:column;gap:4px;padding:4px;border-radius:14px;background:rgba(var(--s1),.72);border:1px solid rgba(var(--ink),.1);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);z-index:1}
.lvls button{display:flex;align-items:center;gap:6px;padding:7px 12px;border-radius:10px;font-size:12px;font-weight:600;color:var(--mu);min-height:36px}
.lvls button.on{background:rgba(45,212,191,.2);color:var(--teal)}.lvls ha-icon{--mdc-icon-size:16px}
.viewport:has(.drawer.open) .lvls{display:none}
@media (pointer:coarse){.lvls button{min-height:44px}}
.hint{position:absolute;left:50%;top:12px;transform:translate(-50%,-8px);max-width:min(460px,calc(100% - 24px));display:none;align-items:center;gap:8px;padding:8px 6px 8px 12px;padding-inline:12px 6px;border-radius:14px;background:rgba(var(--s1),.85);border:1px solid rgba(45,212,191,.45);font-size:12.5px;line-height:1.35;box-shadow:0 10px 30px -10px rgba(0,0,0,.6);z-index:2;opacity:0;transition:opacity .4s,transform .4s}
.hint.on{display:flex;opacity:1;transform:translate(-50%,0)}.hint>ha-icon{color:var(--teal);flex:none}.hint span{flex:1}.hint .ibtn{flex:none;width:32px;height:32px}
.ch .rnbtn{flex:none}.rnsave{width:100%;display:flex;justify-content:center;gap:8px;margin-top:10px}.rnsave span{flex:none}
.ordhint{display:flex;gap:8px;align-items:flex-start;padding:9px 11px;margin:4px 0 10px;border-radius:12px;font-size:11.5px;line-height:1.45;color:var(--mu);background:rgba(45,212,191,.08);border:1px solid rgba(45,212,191,.3)}.ordhint ha-icon{--mdc-icon-size:16px;color:var(--teal);flex:none}
.ordg{display:flex;align-items:center;justify-content:center;width:30px;height:34px;margin:-6px -4px -6px -6px;cursor:grab;touch-action:none;color:var(--mu)}.ordg ha-icon{color:var(--mu)!important}.ordrow.drag{outline:2px solid var(--teal);background:color-mix(in srgb,var(--teal) 14%,var(--panel2));cursor:grabbing;position:relative;z-index:1}.ordrow{cursor:default}.ordrow:active{transform:none}.ordrow>ha-icon{color:var(--mu)}.ordrow .ordb{display:flex;gap:6px;flex:none;overflow:visible}.ordrow{padding-block:6px}.ordrow .ordb .ibtn{width:34px;height:34px}.ordrow .ordb .ibtn[disabled]{opacity:.3;pointer-events:none}
.rnrow{display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:10px;padding:8px 10px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);margin-bottom:6px}
.rnrow ha-icon{color:var(--mu);grid-row:span 2}.rnrow small{grid-column:2;font-size:10.5px;color:var(--mu);margin:2px 0 0;opacity:.8}
.rnrow input{font:inherit;font-size:13px;color:var(--tx);background:rgba(var(--ink),.05);border:1px solid var(--line);border-radius:8px;padding:7px 9px;min-width:0;width:100%}
.rnrow input:focus{outline:none;border-color:var(--teal);background:rgba(45,212,191,.08)}.rnrow.na{opacity:.6}
.wents{margin-top:12px}
:host(:not([editing])) .edit-only{display:none!important}
.hbtn{flex:none;display:grid;place-items:center;width:32px;height:32px;margin:-6px -6px -6px 2px;border-radius:9px;color:var(--mu);opacity:.65}
@media (hover:hover){.hbtn:hover{opacity:1;background:rgba(var(--ink),.08)}}.hbtn ha-icon{--mdc-icon-size:17px}.hbtn.confirm{opacity:1;color:var(--rose);background:rgba(244,63,94,.15);position:relative}
.hbtn.confirm::after{left:auto;right:0;transform:none} /* the tip sits over the eye button, kept inside the card at the right edge */
@media (pointer:coarse){.hbtn{width:40px;height:40px}}
.fgrp{border-radius:14px;margin-bottom:8px}.fgrp .lrow:last-child,.fgrp .mrow:last-child{margin-bottom:0}
.fhd{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:var(--mu);margin:2px 2px 6px}.fhd ha-icon{--mdc-icon-size:16px}
.fgrp.focus{padding:10px;background:rgba(45,212,191,.08);border:1px solid rgba(45,212,191,.45);margin-bottom:12px}.fgrp.focus .fhd{color:var(--tx);font-size:13px}.fgrp.focus .fhd ha-icon{color:var(--teal)}
.dfold{display:flex;align-items:center;justify-content:center;gap:4px;width:100%;padding:8px;margin-bottom:6px;border-radius:10px;font-size:12px;color:var(--mu);border:1px dashed var(--line)}
.mrow.na{opacity:.6}.mrow.na b{color:var(--rose)}
@media (pointer:coarse){.lrow,.mrow{min-height:48px;padding:12px 14px;font-size:13.5px}.dfold{min-height:44px}.lbl{padding:7px 11px;font-size:12.5px}.drawer .ibtn{min-width:44px;min-height:44px}.fb.big{width:32px;height:32px}}
.dsec{font-size:11px;text-transform:uppercase;letter-spacing:1.2px;color:var(--mu);margin:12px 0 6px}
.lrow,.mrow{display:flex;align-items:center;gap:10px;width:100%;padding:10px 12px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);margin-bottom:6px;font-size:12.5px;text-align:start;cursor:pointer}
.lrow span,.mrow span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lrow b,.mrow b{font-size:11.5px;color:var(--mu);font-weight:600}
.lrow ha-icon,.mrow ha-icon{color:var(--mu)}
.lrow.on{background:linear-gradient(100deg,rgba(251,191,36,.25),rgba(251,191,36,.05));border-color:rgba(251,191,36,.5)}.lrow.on ha-icon{color:var(--amber);filter:drop-shadow(0 0 6px var(--amber))}.lrow.on b{color:var(--amber)}
.lrow.on.cool{background:linear-gradient(100deg,rgba(96,165,250,.25),transparent);border-color:rgba(96,165,250,.5)}.lrow.on.cool ha-icon{color:var(--blue);filter:none}
.mrow .m2 small{display:block;font-size:10.5px;color:var(--mu);margin-top:1px;font-weight:400}.mrow.on .m2 small{color:color-mix(in srgb,var(--teal) 70%,var(--mu))}
.mrow.on{border-color:rgba(45,212,191,.5);background:rgba(45,212,191,.12)}.mrow.on ha-icon,.mrow.on b{color:var(--teal)}
ha-icon.spin{animation:spin 1.2s linear infinite}
.empty{display:flex;gap:8px;align-items:center;font-size:12px;color:var(--mu);padding:10px}
.roomstrip{display:flex;gap:8px;margin-top:12px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin}
.rchip{display:flex;align-items:center;gap:7px;padding:8px 12px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);font-size:12px;white-space:nowrap;flex:none;transition:.2s}
.rchip ha-icon{--mdc-icon-size:16px;color:var(--mu)}.rchip b{font-size:12px}
.rchip.lit{border-color:rgba(251,191,36,.35)}.rchip.lit ha-icon{color:var(--amber)}
.rchip.sel{background:rgba(45,212,191,.18);border-color:var(--teal)}

/* energy */
.flow{position:relative;height:170px;width:300px;max-width:100%;margin:-4px auto 8px}
.flowsvg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.fl{fill:none;stroke:rgba(var(--ink),.08);stroke-width:3;stroke-linecap:round}
.fl.act{stroke-dasharray:2 12;stroke-width:4;animation:dash 1s linear infinite}
.fl.act.sun{stroke:#fbbf24;filter:drop-shadow(0 0 4px #fbbf24)}.fl.act.grid{stroke:#60a5fa;filter:drop-shadow(0 0 4px #60a5fa)}.fl.act.exp{stroke:#34d399;filter:drop-shadow(0 0 4px #34d399)}
.fl.act.dev{stroke:#a78bfa;stroke-width:3;filter:drop-shadow(0 0 3px #a78bfa)}
.n-dev{top:212px;width:92px;transform:translateX(-50%)}.n-dev ha-icon{--mdc-icon-size:18px;width:36px;height:36px;background:rgba(167,139,250,.14);color:#c4b5fd}
.n-dev b{font-size:13px}.n-dev span{max-width:92px;overflow:hidden;text-overflow:ellipsis}
.fl.s1{animation-duration:.45s}.fl.s2{animation-duration:.8s}.fl.s3{animation-duration:1.4s}.fl.s4{animation-duration:2.2s}
@keyframes dash{to{stroke-dashoffset:-28}}
.node{position:absolute;display:flex;flex-direction:column;align-items:center;width:96px;cursor:pointer;line-height:1.15}
.node ha-icon{--mdc-icon-size:24px;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;margin-bottom:4px}
.node b{font-size:15px;font-weight:700}.node span{font-size:10.5px;color:var(--mu);white-space:nowrap}
.n-sun{left:50%;top:-4px;transform:translateX(-50%)}.n-sun ha-icon{background:rgba(251,191,36,.16);color:var(--amber)}
.n-grid{left:6px;top:96px}.n-grid ha-icon{background:rgba(96,165,250,.16);color:var(--blue)}.n-grid.exp ha-icon{background:rgba(52,211,153,.18);color:var(--green)}
.n-home{right:6px;top:96px}.n-home ha-icon{background:rgba(167,139,250,.18);color:var(--violet)}
/* the glow: power flowing through the bubble (none at 0 W) */
.node ha-icon{transition:box-shadow .4s}
.n-sun.on ha-icon{box-shadow:0 0 24px -6px var(--amber)}
.n-grid.on ha-icon{box-shadow:0 0 24px -6px var(--blue)}.n-grid.exp.on ha-icon{box-shadow:0 0 24px -6px var(--green)}
.n-home.on ha-icon{box-shadow:0 0 24px -6px var(--violet)}
.n-dev.on ha-icon{box-shadow:0 0 18px -7px var(--violet)}
.spark{margin:26px 0 12px;min-height:150px}
.spk-wrap{display:grid;grid-template-columns:max-content 1fr;column-gap:6px;grid-template-rows:120px 16px}
.spk-y{position:relative;font-size:9.5px;font-variant-numeric:tabular-nums}.spk-y i{display:block;visibility:hidden;height:0;font-style:normal}.spk-y::before{content:'kW';position:absolute;top:-15px;left:0;font-size:9px;color:var(--mu);opacity:.7}.spk-y span{position:absolute;right:0;transform:translateY(-50%);line-height:1;color:var(--mu)}
.spk{position:relative;touch-action:pan-y;cursor:crosshair}.spk svg{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible}
.spk-g line{stroke:rgba(var(--ink),.07);stroke-width:1;vector-effect:non-scaling-stroke}.spk-g line.z{stroke:rgba(var(--ink),.28)}
.spk-v{stroke:rgba(var(--ink),.05);stroke-width:1;vector-effect:non-scaling-stroke}
.spk-now{stroke:rgba(45,212,191,.7);stroke-width:1;stroke-dasharray:3 3;vector-effect:non-scaling-stroke}
.spk-x{grid-column:2;position:relative}.spk-x span{position:absolute;top:3px;transform:translateX(-50%);font-size:9.5px;color:var(--mu)}.spk-x span:first-child{transform:none}.spk-x span:last-child{transform:translateX(-100%)}
.spk-pk{position:absolute;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px rgba(var(--ink),.18);pointer-events:none}
.spk-pk em{position:absolute;bottom:9px;left:50%;transform:translateX(-50%);font-style:normal;font-size:9.5px;font-weight:700;white-space:nowrap;color:#fff;background:rgba(var(--s1),.75);padding:1px 5px;border-radius:6px}
.spk-cur{position:absolute;top:0;bottom:0;width:1px;background:rgba(var(--ink),.55);pointer-events:none}
.spk-tip{position:absolute;top:2px;margin-left:8px;padding:6px 8px;border-radius:10px;background:rgba(var(--s1),.92);border:1px solid var(--line);font-size:10.5px;display:flex;flex-direction:column;gap:2px;white-space:nowrap;pointer-events:none;z-index:2}
.spk-tip.l{transform:translateX(-100%);margin-left:-8px}.spk-tip b{font-size:11px}.spk-tip span{display:flex;align-items:center;gap:5px;color:var(--mu)}.spk-tip i{width:8px;height:8px;border-radius:2px}
.sk-lg i.dash,.spk-tip i.dash{background:none!important;border-top:2px dashed #e7ecf6;height:0;width:12px;border-radius:0}
.sk-lg button{display:flex;align-items:center;gap:4px;font-size:10px;color:var(--mu);padding:2px 0}.sk-lg button.off{opacity:.35;text-decoration:line-through}
.ehtop{display:flex;flex-direction:column;gap:10px;margin-bottom:12px}
/* the periods: one row of equal buttons (labels kept on phones too) */
.seg.ehseg{display:grid;grid-template-columns:repeat(5,1fr);gap:2px}
.seg.ehseg button{justify-content:center;padding:7px 4px;gap:4px;min-width:0;white-space:nowrap}.seg.ehseg button span{display:inline;overflow:hidden;text-overflow:ellipsis}.seg.ehseg button ha-icon{--mdc-icon-size:15px;flex:none}
/* ‹ period › : the name, with its dates (or the way back to the current one) under it */
.ehnav{display:grid;grid-template-columns:36px 1fr 36px;align-items:center;gap:8px;padding:5px;border-radius:14px;background:var(--panel2);border:1px solid var(--line)}
.ehnav .ibtn{width:36px;height:36px}.ehnav .ibtn[disabled]{opacity:.3;pointer-events:none}
.ehlbl{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;text-align:center}.ehlbl b{font-size:14.5px}.ehlbl small{font-size:11px;color:var(--mu)}
/* custom period: From → To, quick picks */
.ehcust{display:grid;grid-template-columns:1fr auto 1fr;align-items:end;gap:8px}
.ehcust label{display:flex;flex-direction:column;gap:4px;min-width:0;font-size:11px;color:var(--mu)}
.ehcust input{width:100%;min-width:0;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:var(--hi);font:inherit;font-size:13px;color-scheme:dark}
.ehcust>ha-icon{--mdc-icon-size:16px;color:var(--mu);margin-bottom:10px}[dir=rtl] .ehcust>ha-icon{transform:scaleX(-1)}
.ehpre{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.ehpre button{padding:5px 10px;border-radius:999px;border:1px solid var(--line);background:var(--panel2);color:var(--tx);font:inherit;font-size:11.5px;cursor:pointer}
.ehpre button.on{border-color:rgba(45,212,191,.55);color:var(--teal);background:rgba(45,212,191,.1)}
/* the device list's header: the whole period, or the bar picked (its use, and the way back) */
.ehdh{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:12px 0 6px;min-height:28px}.ehdh .dsec{margin:0}
.ehdh:not(.on){flex-direction:column;align-items:flex-start;gap:2px}.ehdh>.mu{font-size:11px;color:var(--mu)}
.ehdh.on{padding:8px 10px;border-radius:12px;background:rgba(45,212,191,.08);border:1px solid rgba(45,212,191,.35)}
.ehdh.on>div{display:flex;flex-direction:column;gap:2px;min-width:0}.ehdh.on b{font-size:13px}.ehdh.on span{font-size:11.5px;color:var(--mu)}
.ehdh i{font-style:normal}.ehdh i.green{color:var(--green)}.ehdh i.blue{color:#60a5fa}
.ehx0{display:inline-flex;align-items:center;gap:4px;flex:none;padding:5px 10px;border-radius:999px;border:1px solid rgba(45,212,191,.45);background:transparent;color:var(--teal);font:inherit;font-size:11.5px;font-weight:600;cursor:pointer}.ehx0 ha-icon{--mdc-icon-size:14px}
.crow.ehrow.zero{opacity:.5}
.kpis.four{grid-template-columns:repeat(4,1fr)}.kpis.one{grid-template-columns:1fr}.kpis b.amber{color:var(--amber)}.kpis b.green{color:var(--green)}
.ehchart{position:relative;padding-left:30px;margin-top:8px}.ehchart svg{display:block;width:100%;height:150px;overflow:visible}
.ehchart .gl{stroke:rgba(var(--ink),.08);stroke-width:1;vector-effect:non-scaling-stroke}
.ehchart .hit{fill:transparent;cursor:pointer}.ehchart g.sel rect:not(.hit){filter:brightness(1.35)}.ehchart g.sel .hit{fill:rgba(var(--ink),.07)}.ehchart g.dim rect:not(.hit){opacity:.4}
.ehy{position:absolute;left:0;top:0;height:150px;width:26px}.ehy i{position:absolute;right:0;transform:translateY(-50%);font-style:normal;font-size:9.5px;color:var(--mu)}
.ehx{display:grid;margin-top:4px}.ehx i{font-style:normal;font-size:9.5px;color:var(--mu);text-align:center;white-space:nowrap;overflow:visible}
.ehlg{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 2px}.ehlg .lg{display:flex;align-items:center;gap:5px;font-size:11px;padding:4px 9px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);cursor:pointer}
.ehlg .lg i{width:9px;height:9px;border-radius:3px}.ehlg .rst{color:var(--teal)}.ehlg .rst ha-icon{--mdc-icon-size:13px}
.crow.ehrow{grid-template-columns:20px minmax(70px,110px) 1fr 52px 34px;padding:5px 6px;border-radius:10px;border:1px solid transparent}
.crow.ehrow em{font-style:normal;font-size:10.5px;color:var(--mu);text-align:right}
.crow.ehrow.on{background:color-mix(in srgb,var(--c) 12%,transparent);border-color:color-mix(in srgb,var(--c) 45%,transparent)}.crow.ehrow.on ha-icon{color:var(--c)}
.crow.untr{cursor:default}.eh-msg{padding:40px 0;text-align:center}
.sk-lg{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:10px;color:var(--mu);margin:6px 0 0}.sk-lg span{display:flex;align-items:center;gap:4px}.sk-lg span:last-child{margin-left:auto}.sk-lg i{width:8px;height:8px;border-radius:2px}
.sk-empty{font-size:11px;color:var(--mu);padding:20px 0;text-align:center}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px}
.kpis div{padding:9px 10px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);display:flex;flex-direction:column;cursor:pointer;min-width:0}
.kpis span{font-size:10.5px;color:var(--mu)}.kpis b{font-size:15px;font-weight:700;white-space:nowrap}.kpis em{font-style:normal;font-size:11px;color:var(--green)}
.kpis.small b{font-size:12.5px}
.pill.pillsw{display:inline-flex;align-items:center;gap:4px;cursor:pointer;font:inherit;font-size:11px;font-weight:600}.pill.pillsw ha-icon{--mdc-icon-size:16px}
.pill.tankpill{display:inline-flex;align-items:center;gap:3px;cursor:pointer;white-space:nowrap}.pill.tankpill ha-icon{--mdc-icon-size:13px}
.kpis.e4 div{padding:8px 8px}.kpis.e4 b{white-space:normal;line-height:1.15}.kpis.e4 b small{white-space:nowrap}
.cons{display:flex;flex-direction:column;gap:6px;margin-top:6px}
.crow{display:grid;grid-template-columns:20px 84px 1fr 62px;align-items:center;gap:8px;font-size:12px;cursor:pointer}
.crow ha-icon{--mdc-icon-size:16px;color:var(--mu)}.crow span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.crow b{text-align:right;font-size:12px}
.bar{height:6px;border-radius:3px;background:rgba(var(--ink),.06);overflow:hidden}.bar i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#8b5cf6,#22d3ee);transition:width .6s}

/* water */
.water{display:flex;gap:12px}
.tank{position:relative;width:104px;flex:none;height:180px;border-radius:22px;background:rgba(var(--ink),.04);border:1px solid var(--line);overflow:hidden;cursor:pointer}
.liquid{position:absolute;left:0;right:0;bottom:0;height:var(--lvl);background:linear-gradient(180deg,color-mix(in srgb,var(--c) 75%,transparent),color-mix(in srgb,var(--c) 35%,#0b1222));transition:height 1s}
.wave{position:absolute;left:0;top:-9px;width:200%;height:10px;fill:color-mix(in srgb,var(--c) 75%,transparent);animation:wave 3s linear infinite}
@keyframes wave{to{transform:translateX(-50%)}}
.tank-lbl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;text-shadow:0 2px 8px rgba(0,0,0,.6)}
.tank-lbl b{font-size:26px;font-weight:800}.tank-lbl span{font-size:10px;color:#dbeafe;padding:0 6px}
.wtiles{flex:1;display:flex;flex-direction:column;gap:6px;min-width:0}
.wtiles .tile{padding:8px 10px}
ha-icon.pulse{animation:none;color:var(--teal)}

/* car */
.csoc{margin-top:8px;cursor:pointer;min-width:110px}.csoc .bar{height:6px;border-radius:3px;background:rgba(var(--ink),.08);overflow:hidden}.csoc .bar i{display:block;height:100%;border-radius:3px}
.csoc em{display:block;font-style:normal;font-size:11.5px;color:var(--mu);margin-top:4px}
.carviz{position:relative;display:flex;align-items:center;gap:8px;margin-bottom:10px;cursor:pointer}
.carviz svg{width:62%;max-width:270px;flex:none;overflow:visible}
.carviz .body{fill:url(#cbody);stroke:rgba(var(--ink),.32);stroke-width:.9;transition:stroke .3s}
.carviz .glass{fill:url(#cglass);stroke:none}.carviz .pillar{fill:#07090c}.carviz .cpil{fill:#52575e}
.carviz .chrome{fill:none;stroke:#cfd5dc;stroke-width:.8;stroke-linejoin:round;opacity:.85}
.carviz .rail{fill:none;stroke:#c6ccd4;stroke-width:1.5;stroke-linecap:round}.carviz .rail.feet{stroke-width:1.2}
.carviz .spoiler{fill:#2a2e33}.carviz .roofk{fill:none;stroke:#0b0d10;stroke-width:3.4;stroke-linecap:round}.carviz .clad{fill:#0a0b0d}
.carviz .accent{fill:none;stroke:#38bdf8;stroke-width:1.3;stroke-linecap:round;filter:drop-shadow(0 0 2px rgba(56,189,248,.9))}
.carviz .tail{fill:#ef4444;filter:drop-shadow(0 0 2.5px rgba(239,68,68,.9))}.carviz .head{fill:#e0f2fe;filter:drop-shadow(0 0 2.5px rgba(224,242,254,.9))}.carviz .drl{fill:#f1f5f9;opacity:.9}
.carviz .line{fill:none;stroke:rgba(var(--ink),.18);stroke-width:.7}.carviz .handle{fill:rgba(var(--ink),.32)}.carviz .mirror{fill:#3e4248;stroke:rgba(var(--ink),.3);stroke-width:.6}
.carviz .tire{fill:#040506;stroke:#1f2937;stroke-width:1.4}.carviz .rim{fill:#30353d}.carviz .lip{fill:none;stroke:#aab2bd;stroke-width:.7}.carviz .spoke{stroke:#d7dde4;stroke-width:1.4;stroke-linecap:round}.carviz .hub{fill:#15181c;stroke:#c7cdd5;stroke-width:.8}
.carviz .cbar{fill:rgba(var(--ink),.08)}.carviz .cbarf{fill:url(#cg)}
.car.charging .cbarf{animation:charge 2s ease-in-out infinite}.car.charging .body{stroke:var(--green);filter:drop-shadow(0 0 6px rgba(52,211,153,.5))}
@keyframes charge{0%{width:0}100%{width:64px}}
.cpow{display:flex;flex-direction:column}.cpow b{font-size:22px;font-weight:700}.cpow span{font-size:11px;color:var(--mu)}

/* bottom */
.camgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.cam{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#0b1222 linear-gradient(135deg,#0f172a,#111827);cursor:pointer;border:1px solid var(--line)}
.cam img{width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .5s}.cam img.ok{opacity:1}
.camlive{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.camlive>*{display:block;width:100%;height:100%;--ha-card-border-radius:0;--ha-card-border-width:0;--ha-card-box-shadow:none;--ha-card-background:transparent}
.camlive>img{object-fit:cover}
.cam-ov{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;padding:9px;background:linear-gradient(180deg,rgba(0,0,0,.45),transparent 35%,transparent 55%,rgba(0,0,0,.75))}
.cam-top{display:flex;justify-content:space-between;align-items:center}
.live{display:flex;align-items:center;gap:5px;font-size:10px;font-weight:700;letter-spacing:1px;padding:3px 7px;border-radius:6px;background:rgba(0,0,0,.45)}
.live i{width:7px;height:7px;border-radius:50%;background:var(--green)}.live.mo{background:rgba(244,63,94,.85)}.live.mo i{background:#fff;animation:blink .8s infinite}
.tags{display:flex;gap:4px}.tag{display:flex;align-items:center;gap:3px;font-style:normal;font-size:10px;font-weight:600;padding:3px 7px;border-radius:6px}
.tag ha-icon{--mdc-icon-size:12px}.tag.p{background:rgba(251,191,36,.9);color:#111}.tag.c{background:rgba(96,165,250,.9);color:#0b1222}.tag.d{background:rgba(244,63,94,.92);color:#fff}
.cam-bot{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cam-bot b{font-size:13px;margin-right:auto}
.cam-bot span{display:flex;align-items:center;gap:3px;font-size:10.5px;color:#e2e8f0;background:rgba(0,0,0,.45);padding:2px 6px;border-radius:6px}.cam-bot span ha-icon{--mdc-icon-size:12px}
.relay{position:relative;display:flex;align-items:center;gap:4px;font-size:11px;font-weight:600;padding:5px 10px;border-radius:8px;background:rgba(45,212,191,.85);color:#0b1222}.relay ha-icon{--mdc-icon-size:14px}
.np{display:flex;gap:12px;align-items:center;padding:10px;border-radius:16px;background:linear-gradient(120deg,rgba(236,72,153,.16),rgba(139,92,246,.1));border:1px solid var(--line);cursor:pointer;margin-bottom:10px}
.art{width:56px;height:56px;border-radius:14px;flex:none;overflow:hidden;display:grid;place-items:center;background:rgba(0,0,0,.3)}.art img{width:100%;height:100%;object-fit:cover}.art ha-icon{--mdc-icon-size:30px;color:#f43f5e}
.npt{min-width:0;flex:1;display:flex;flex-direction:column}.npt b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.npt span{font-size:11.5px;color:var(--mu)}
.eq{display:flex;gap:3px;align-items:flex-end;height:14px;margin-top:5px}.eq i{width:3px;height:3px;border-radius:2px;background:#f472b6}
.np.playing .eq i{animation:eq .9s ease-in-out infinite alternate}.np.playing .eq i:nth-child(2){animation-delay:-.3s}.np.playing .eq i:nth-child(3){animation-delay:-.6s}.np.playing .eq i:nth-child(4){animation-delay:-.15s}
@keyframes eq{from{height:3px}to{height:14px}}
.mctl{display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:12px}
.yt{padding:10px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);margin-bottom:8px}
.ytl{display:flex;align-items:center;gap:8px;font-size:12px;margin-bottom:8px}.ytl ha-icon{color:#ef4444}.ytl span{flex:1;color:var(--mu)}
.yt .bar{margin-bottom:10px}
.sel{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;padding:5px 10px;border-radius:999px;background:rgba(var(--ink),.06);border:1px solid var(--line);color:var(--mu)}.sel b{color:var(--hi)}.sel ha-icon{--mdc-icon-size:15px}
.sel.on{border-color:rgba(52,211,153,.5);background:rgba(52,211,153,.14)}
.mini{display:flex;align-items:center;gap:8px;font-size:12px;padding:6px 4px;cursor:pointer}.mini span{flex:1;color:var(--mu)}.mini ha-icon{--mdc-icon-size:16px;color:var(--mu)}.mini b{font-size:11px;text-transform:capitalize}
.stats3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}
.stats3 div{display:flex;flex-direction:column;align-items:center;padding:8px 4px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);cursor:pointer;text-align:center}
.stats3 ha-icon{--mdc-icon-size:17px;color:var(--mu)}.stats3 b{font-size:13px}.stats3 span{font-size:10px;color:var(--mu)}
.rings{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.ring{position:relative;display:flex;flex-direction:column;align-items:center;cursor:pointer}
.ring svg{width:84px;height:84px;transform:rotate(-90deg);overflow:visible} /* let the glow spill past the SVG box */.rb{fill:none;stroke:rgba(var(--ink),.07);stroke-width:6}.rf{fill:none;stroke-width:6;stroke-linecap:round;transition:stroke-dashoffset 1s;filter:drop-shadow(0 0 4px currentColor)}
.ring b{position:absolute;top:0;left:0;right:0;height:84px;display:flex;align-items:center;justify-content:center;font-size:16px;line-height:1;pointer-events:none}.ring b small{font-size:10px;font-weight:600;color:var(--mu);margin-left:1px} /* number + % centred together */.ring span{font-size:11px;color:var(--mu);margin-top:-2px}
.rings.r4{grid-template-columns:repeat(4,1fr);gap:2px}.r4 .ring svg{width:68px;height:68px}.r4 .ring b{height:68px;font-size:15px}
.stats3.s4{grid-template-columns:repeat(4,1fr)}.s4 div[style] ha-icon{color:#fbbf24}
.vms{display:flex;flex-direction:column;gap:5px;margin-top:10px}
.vm{display:grid;grid-template-columns:20px 1fr 10px 64px 60px;align-items:center;gap:8px;font-size:12px;padding:6px 8px;border-radius:10px;background:var(--panel2);cursor:pointer}
.vm ha-icon{--mdc-icon-size:16px;color:var(--violet)}.vm span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vm.off{opacity:.55}
.vmg{display:flex;align-items:center;justify-content:center;width:28px;height:26px;margin:-4px -4px -4px -6px;cursor:grab;touch-action:none;color:var(--mu)}.vmg ha-icon{color:var(--mu)!important}.vm.drag{outline:2px solid var(--teal);background:color-mix(in srgb,var(--teal) 14%,var(--panel2));cursor:grabbing;position:relative;z-index:1}
.vmmore{display:flex;align-items:center;justify-content:center;gap:4px;padding:7px;border-radius:10px;background:none;border:1px dashed var(--line);color:var(--mu);font:inherit;font-size:12px;cursor:pointer}.vmmore ha-icon{--mdc-icon-size:16px}.vm em{font-style:normal;font-size:10.5px;color:var(--mu);text-align:right}
.devs{display:flex;flex-direction:column;gap:8px}
.dev{display:flex;align-items:center;gap:10px;padding:10px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);cursor:pointer}
.dev>ha-icon{color:var(--blue)}
.dn{flex:1;display:flex;flex-direction:column;min-width:0}.dn b{font-size:12.5px}.dn span{font-size:10.5px;color:var(--mu);text-transform:capitalize}
.batt{position:relative;width:40px;height:18px;border-radius:5px;border:2px solid rgba(var(--ink),.3);padding:1px;display:flex;align-items:center;justify-content:center}
.batt::after{content:'';position:absolute;right:-5px;top:4px;width:3px;height:6px;border-radius:0 2px 2px 0;background:rgba(var(--ink),.3)}
.batt i{position:absolute;left:1px;top:1px;bottom:1px;width:calc(var(--b) - 2px);border-radius:2px;background:var(--c)}
.batt ha-icon{--mdc-icon-size:12px;position:relative;color:#fff;filter:drop-shadow(0 0 2px #000)}
.dev em{font-style:normal;font-size:12px;font-weight:600;width:36px;text-align:right}
.valves{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px}
.valve{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 6px;border-radius:16px;background:var(--panel2);border:1px solid var(--line);transition:.2s}
.valve .drops{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:rgba(var(--ink),.05);color:var(--mu)}
.valve b{font-size:12.5px}.valve span{font-size:10.5px;color:var(--mu)}
.valve.on{border-color:rgba(56,189,248,.55);background:linear-gradient(180deg,rgba(56,189,248,.22),transparent)}.valve.on .drops{background:rgba(56,189,248,.25);color:#38bdf8;animation:pulseb 1.6s infinite}
@keyframes pulseb{0%{box-shadow:0 0 0 0 rgba(56,189,248,.6)}100%{box-shadow:0 0 0 14px rgba(56,189,248,0)}}
.sched{display:flex;flex-wrap:wrap;gap:6px}
.nextirr{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:8px;margin-bottom:4px}
.ni{display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:14px;cursor:pointer;background:linear-gradient(110deg,rgba(56,189,248,.14),transparent);border:1px solid rgba(56,189,248,.28)}
.ni>ha-icon{color:#38bdf8;--mdc-icon-size:22px}.ni:last-child{background:linear-gradient(110deg,rgba(251,191,36,.12),transparent);border-color:rgba(251,191,36,.28)}.ni:last-child>ha-icon{color:var(--amber)}
.ni div{display:flex;flex-direction:column;min-width:0}.ni span{font-size:10.5px;color:var(--mu)}.ni b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ni em{font-style:normal;font-size:10.5px;color:var(--mu)}
.foot{position:relative;text-align:center;font-size:10.5px;color:rgba(139,151,178,.5);padding:16px 0 4px}

/* responsive */
@container app (max-width:1180px){
  .home-grid{grid-template-columns:minmax(0,1fr)}
  .home-grid>.col{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))}
  .tgrid.sec,.tgrid.wide1{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:860px){ .app{padding:14px 12px 8px} .sheet-bg{align-items:flex-end}.sheet{width:100%;max-width:none;border-radius:22px 22px 0 0;max-height:75vh} }
@container app (max-width:820px){
  .tgrid{gap:14px}.home-grid{gap:14px}
  .tb{padding:9px 12px;font-size:12px}
  .viewport{height:max(360px,60vh)}
  .lbl{font-size:10px;padding:3px 7px;gap:4px;border-radius:9px}.lbl .h{display:none}.lbl ha-icon{--mdc-icon-size:12px}
  .lbl.nodata:not(.keep):not(.sel){display:none!important}
  .tools .ibtn{width:32px;height:32px}
  .top{gap:12px;margin-bottom:14px}
  .clock{gap:4px 10px}.clock #time{font-size:36px;letter-spacing:-1.5px}.clock .date{font-size:13px}
  .greet{font-size:13px;padding-right:96px}
  /* header chips: one swipeable row, edge to edge */
  .hdr-right{width:calc(100% + 24px);margin:0 -12px;padding:2px 12px;flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;scroll-padding:0 12px}
  .hdr-right::-webkit-scrollbar{display:none}
  .chip{height:38px;flex:none;font-size:12.5px;padding:0 12px 0 6px;padding-inline:6px 12px;gap:7px}.chip>ha-icon{width:26px;height:26px;--mdc-icon-size:15px}
  .chip.big{padding:0 13px 0 6px;padding-inline:6px 13px}.chip.big b{font-size:13.5px}.chip.big span{font-size:10px}
  /* avatars: top-right corner of the header */
  .hdr-right .persons{position:absolute;top:0;right:0;margin:0}
  [dir=rtl] .hdr-right .persons{right:auto;left:0}[dir=rtl] .greet{padding-right:0;padding-left:96px} /* right to left: the avatars go to the left, clear of the clock */.person{width:38px;height:38px}
  .seg button span{display:none}
  .drawer{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-width:none;max-height:calc(100% - 16px);transform:translateY(calc(100% + 20px))}
  [dir=rtl] .drawer{left:8px;right:8px;transform:translateY(calc(100% + 20px))} /* right to left: full width too, not shrunk to its content */
  /* phones (room_backdrop, on by default): the 3D view behind the open room panel is dimmed and blurred, and a tap on it
     closes the panel; off: no backdrop, a tap on another room switches to it */
  .rback{display:block;position:absolute;inset:0;z-index:4;border-radius:inherit;background:rgba(2,6,23,.4);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}
  .viewport:has(.drawer.open) .rback{opacity:1;visibility:visible}
  .drawer{z-index:5}
  .camgrid{grid-template-columns:1fr;gap:10px} /* phones: cameras stacked, full width */
}

/* Sweet Home 3D: the 3D view alone, sized by the dashboard (sections grid) or by the height option */
.app.solo{min-height:0;padding:0;background:none;display:flex;flex-direction:column}
.app.solo>.aurora,.app.solo>.top,.app.solo>.tabs,.app.solo>.foot,.app.solo .home-grid>.col{display:none}
.app.solo main,.app.solo .tab.on{flex:1;display:flex;flex-direction:column;min-height:0}
.app.solo .home-grid{flex:1;display:flex;flex-direction:column;align-items:stretch;min-height:0}
.app.solo .stage{flex:1;min-height:0;padding:10px;box-sizing:border-box}
.app.solo .stage-top{margin-bottom:8px;gap:8px}
.app.solo .viewport{flex:none;height:var(--solo-h,420px)}
:host([solo][layout=grid]),:host([solo][layout=grid]) .app.solo{height:100%}
:host([solo][layout=grid]) .app.solo .viewport{flex:1 1 auto;height:auto;min-height:120px}
/* Sweet Home 3D sits among other cards, so it follows the dashboard theme like they do. It is drawn inside a real
   ha-card: the theme's card background, corners, border and shadow apply (and card-mod theme rules such as
   card-mod-card: ha-card {...}). Its text, dividers and buttons take the theme's colours; the 3D picture stays dark (like
   a camera image), with its own colours for the labels on it. Without a theme (or before ha-card is loaded) it falls back
   to the card's own dark look. */
.sh-card{display:block;box-sizing:border-box;min-width:0}
:host([layout=grid]) .sh-card{height:100%}
:where(ha-card.sh-card:not(:defined)){background:var(--ha-card-background,var(--card-background-color,#111827));border-radius:var(--ha-card-border-radius,12px);border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,var(--divider-color,rgba(var(--ink),.08)));box-shadow:var(--ha-card-box-shadow,none);color:var(--primary-text-color,#e7ecf6)}
.app.solo{--tx:var(--primary-text-color,#e7ecf6);--mu:var(--secondary-text-color,#8b97b2);--line:var(--divider-color,rgba(var(--ink),.08));--panel2:color-mix(in srgb,var(--tx) 6%,transparent);color:var(--tx);font-family:var(--ha-font-family-body,var(--paper-font-body1_-_font-family,Inter,'Segoe UI',Roboto,system-ui,sans-serif))}
.app.solo .stage{background:none;border:0;border-radius:0;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}
.app.solo .seg{background:color-mix(in srgb,var(--tx) 6%,transparent)}
.app.solo .seg button.on{background:color-mix(in srgb,var(--tx) 12%,transparent);color:var(--tx);box-shadow:none}
@media (hover:hover){.app.solo .ibtn:hover{background:color-mix(in srgb,var(--tx) 10%,transparent)}}
.app.solo .viewport{--tx:#e7ecf6;--mu:#8b97b2;--line:rgba(var(--ink),.08);--panel2:rgba(var(--ink),.04);color:var(--tx);border-color:var(--divider-color,rgba(var(--ink),.08));border-radius:max(4px,calc(var(--ha-card-border-radius,12px) - 4px))}
/* the room pop-up: the theme's card surface and text colours */
.rpop{--tx:var(--primary-text-color,#e7ecf6);--mu:var(--secondary-text-color,#8b97b2);--line:var(--divider-color,rgba(var(--ink),.12));--panel2:color-mix(in srgb,var(--tx) 6%,transparent)}
.rpop .dh{background:var(--ha-card-background,var(--card-background-color,#0f172a))}
.rpop .drawer.open{border-color:var(--divider-color,rgba(var(--ink),.12));color:var(--tx)}
/* Home Lab: one chip per Proxmox node when there are several */
.labnodes{display:flex;flex-wrap:wrap;gap:6px;margin:-4px 0 12px}
.labnodes button{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;font-size:12px;font-weight:600;color:var(--mu);background:var(--panel2);border:1px solid var(--line)}
.labnodes button ha-icon{--mdc-icon-size:15px}
.labnodes button.on{color:var(--teal);border-color:color-mix(in srgb,var(--teal) 50%,transparent);background:color-mix(in srgb,var(--teal) 14%,transparent)}
/* right to left: arrows and chevrons that mean back / forward point the other way */
[dir=rtl] :is(ha-icon[icon="mdi:chevron-left"],ha-icon[icon="mdi:chevron-right"],ha-icon[icon="mdi:arrow-left"],ha-icon[icon="mdi:arrow-right"],ha-icon[icon="mdi:arrow-right-thin"],ha-icon[icon="mdi:arrow-left-thin"]){transform:scaleX(-1)}
.rpop{position:fixed;inset:0;z-index:59;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,.55);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);overscroll-behavior:contain;font-family:'Inter',system-ui,sans-serif;color:var(--tx)}
.rpop.open{display:flex;animation:shbg .2s ease-out}
.rpop .drawer,.rpop .drawer.open,[dir=rtl].rpop .drawer{position:relative;inset:auto;top:auto;right:auto;bottom:auto;left:auto;width:min(420px,calc(100% - 32px));max-width:none;max-height:min(80vh,720px);transform:none;background:var(--ha-card-background,var(--card-background-color,#0f172a));border-radius:var(--ha-dialog-border-radius,22px);box-shadow:0 30px 80px -20px rgba(0,0,0,.8);animation:pop .22s cubic-bezier(.2,.8,.2,1)}
@media (max-width:860px){.rpop{align-items:flex-end}.rpop .drawer,.rpop .drawer.open,[dir=rtl].rpop .drawer{width:100%;max-height:80vh;border-radius:22px 22px 0 0}}
/* Light look (appearance: light, or auto with a light Home Assistant theme). The overlays (--ink), surfaces (--s1..3)
   and accents switch to light-background values; the 3D view and the room panel over it keep the dark ones. */
:host([look=light]){--bg:#eef2f7;--panel:rgba(255,255,255,.82);--panel2:rgba(15,23,42,.035);--line:rgba(15,23,42,.1);--tx:#0f172a;--mu:#5b6478;--ink:15,23,42;--s1:255,255,255;--s2:255,255,255;--s3:255,255,255;--hi:#0f172a;--sheet:#ffffff;--teal:#0d9488;--amber:#b45309;--rose:#e11d48;--violet:#7c3aed;--blue:#2563eb;--green:#059669}
:host([look=light]) .app:not(.solo){background:radial-gradient(1200px 700px at 15% -10%,#dbeafe 0%,transparent 60%),radial-gradient(900px 600px at 100% 10%,#ede9fe 0%,transparent 55%),radial-gradient(900px 700px at 50% 120%,#ccfbf1 0%,transparent 60%),var(--bg)}
:host([look=light]) .aurora{opacity:.12}
:host([look=light]) .card{box-shadow:0 10px 30px -18px rgba(15,23,42,.35),inset 0 1px 0 rgba(255,255,255,.6)}
:host([look=light]) .viewport,:host([look=light]) .cam{--ink:255,255,255;--s1:8,12,24;--s2:10,15,30;--s3:13,19,36;--hi:#fff;--tx:#e7ecf6;--mu:#8b97b2;--line:rgba(255,255,255,.08);--panel2:rgba(255,255,255,.04);--teal:#2dd4bf;--amber:#fbbf24;--rose:#fb7185;--violet:#a78bfa;--blue:#60a5fa;--green:#34d399;color:var(--tx)}
:host([look=light]) .viewport .drawer{--ink:15,23,42;--s1:255,255,255;--s2:255,255,255;--s3:255,255,255;--hi:#0f172a;--tx:#0f172a;--mu:#5b6478;--line:rgba(15,23,42,.1);--panel2:rgba(15,23,42,.04);--teal:#0d9488;--amber:#b45309;--rose:#e11d48;--violet:#7c3aed;--blue:#2563eb;--green:#059669;color:var(--tx);background:rgba(255,255,255,.96);border-color:rgba(15,23,42,.08);box-shadow:0 20px 50px -20px rgba(15,23,42,.5)}
:host([look=light]) .viewport .drawer .dh{background:rgba(255,255,255,.96)}:host([look=light]) .viewport .drawer .dstats b{filter:brightness(.72) saturate(1.3)} /* light look: a white room panel */
/* pale text colours chosen for the dark look: darker shades of the same colours on a light background */
:host([look=light]) .seg{background:rgba(15,23,42,.06);border-color:rgba(15,23,42,.08)}
:host([look=light]) .seg button{color:var(--mu)}
:host([look=light]) .seg button.on,:host([look=light]) .app.solo .seg button.on{background:var(--card-background-color,#fff);color:var(--tx);box-shadow:0 1px 3px rgba(15,23,42,.18),0 0 0 1px rgba(15,23,42,.04)}
:host([look=light]) .art{background:rgba(15,23,42,.06)}
/* the water tank's label: white on the water, dark on the empty glass above it (light look) */
:host([look=light]) .tank-lbl.wet{color:#fff;text-shadow:0 1px 6px rgba(8,47,73,.45)}:host([look=light]) .tank-lbl.wet span{color:#e0f2fe}
:host([look=light]) .tank-lbl.dry{color:var(--tx);text-shadow:none}:host([look=light]) .tank-lbl.dry span{color:var(--mu)}
:host([look=light]) .pill{color:color-mix(in srgb,var(--c,#64748b) 65%,#0f172a)}
:host([look=light]) .clock #time{background:linear-gradient(120deg,#0f172a 30%,#4f46e5 70%,#0d9488);-webkit-background-clip:text;background-clip:text}
:host([look=light]) :is(.jfi em,.mlib div.go span,.jfshowh em){color:#6d28d9}:host([look=light]) .n-dev ha-icon{color:#7c3aed}
:host([look=light]) :is(.mqr b,.wxhc em,.wxd em,.ehbal.imp .ehbal-t b,.ehdh i.blue){color:#1d4ed8}
:host([look=light]) .ehcust input{color-scheme:light}
:host([look=light]) :is(.mupt span,.ehspin,.mupov,.wte p,.mupchips span){color:var(--mu)}
:host([look=light]) :is(.wxhc ha-icon,.wxd>ha-icon,.wxnow.cloud .wxbig,.wxnow.snow .wxbig){color:#64748b}
:host([look=light]) :is(.mlib .warn b,.wtei b){color:#b45309}
:host([look=light]) :is(.upgo,.wrow .ubtn,.wrow .ubtn ha-icon,.pwgo,.ehnow){color:#0f766e}
:host([look=light]) :is(.alsec i,.wrow .rbtn,.swr .rbtn,.wrow .rbtn ha-icon,.swr .rbtn ha-icon){color:#be123c}
/* Zigbee (System tab): Summary, Device list, the Zigbee sheet; weak-signal rows in amber */
.mrow.zbw{border-color:rgba(251,191,36,.45);background:rgba(251,191,36,.09)}.mrow.zbw ha-icon,.mrow.zbw b{color:var(--amber)}
.zbhint{display:flex;gap:8px;align-items:flex-start;padding:9px 11px;margin-bottom:10px;border-radius:12px;font-size:11.5px;line-height:1.45;background:rgba(96,165,250,.1);border:1px solid rgba(96,165,250,.35)}
.zbhint ha-icon{--mdc-icon-size:16px;color:var(--blue);flex:none}
.zbfacts{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:10px 0}
.zbfact{min-width:0;padding:9px 11px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);text-align:start;cursor:pointer}
.zbfact small{display:block;font-size:10px;color:var(--mu);text-transform:uppercase;letter-spacing:.8px}
.zbfact b{display:block;margin-top:3px;font-size:12.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.zbfact b i{font-style:normal;font-weight:400;color:var(--mu)}
.zbgo{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:11px 14px;border-radius:12px;font-weight:600;color:var(--teal);background:rgba(45,212,191,.12);border:1px solid rgba(45,212,191,.42)}
.zbgo span{font-size:11.5px;font-weight:500;color:var(--mu)}
.zbrow .zbr{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:4px;min-width:96px;max-width:48%} /* grows for “Router offline · 3 h” */
.zbrow .zbr b{white-space:nowrap;font-variant-numeric:tabular-nums}
.zbbar{display:block;width:100%;height:4px;border-radius:2px;background:rgba(var(--ink),.08);overflow:hidden}.zbbar i{display:block;height:100%;border-radius:2px}
.zbitem.on>.zbrow{margin-bottom:0;border-bottom-left-radius:0;border-bottom-right-radius:0}
.zbdet{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px 12px;padding:10px 12px 12px;margin-bottom:6px;border:1px solid var(--line);border-top:0;border-radius:0 0 12px 12px;background:var(--panel2)}
.zbdet small{display:block;font-size:10px;color:var(--mu);text-transform:uppercase;letter-spacing:.8px}.zbdet b{display:block;margin-top:2px;font-size:12px;font-weight:600;overflow-wrap:anywhere}.zbdet b i{font-style:normal;font-weight:400;color:var(--mu)}
.zbdet .zbwide{grid-column:span 2}
.zbacts{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.zbacts .rbtn{display:flex;align-items:center;gap:5px;padding:6px 10px;border-radius:9px;font-size:11.5px;font-weight:600;background:rgba(var(--ink),.06);border:1px solid var(--line)}.zbacts .rbtn ha-icon{--mdc-icon-size:15px}
.zbacts .ubtn{color:var(--teal);background:rgba(45,212,191,.12);border-color:rgba(45,212,191,.42)}
.zbsels{display:flex;flex-wrap:wrap;gap:6px;margin:-2px 0 10px}
.zbsels select{font:inherit;font-size:12px;color:var(--tx);padding:6px 10px;border-radius:10px;background:var(--panel2);border:1px solid var(--line)}.zbsels option{background:var(--sheet);color:var(--tx)}
@media (max-width:480px){.zbdet{grid-template-columns:repeat(2,minmax(0,1fr))}.zbrow .zbr{min-width:84px}}
:host([look=light]) :is(.mrow.zbw ha-icon,.mrow.zbw b){color:#b45309}
:host([look=light]) :is(.zbgo,.zbacts .ubtn){color:#0f766e}
.tgrid>.zbmapc{grid-column:1/-1}
.zbseg{margin-bottom:10px;width:max-content;max-width:100%}.zbmbar .zbseg{margin:0}
.zbmbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:10px}.zbsp{flex:1}
.zbchip{padding:6px 11px;border-radius:999px;font-size:12px;font-weight:600;color:var(--mu);background:var(--panel2);border:1px solid var(--line)}.zbchip.on{color:var(--teal);border-color:rgba(45,212,191,.5);background:rgba(45,212,191,.12)}
.zbscan{display:flex;align-items:center;gap:5px;padding:7px 11px;border-radius:10px;font-size:12px;font-weight:600;color:var(--teal);background:rgba(45,212,191,.12);border:1px solid rgba(45,212,191,.42)}.zbscan ha-icon{--mdc-icon-size:16px}.zbscan[disabled]{opacity:.7}.zbscan .spin{animation:spin 1s linear infinite}
.zbmap{position:relative;border-radius:16px;background:var(--panel2);border:1px solid var(--line);overflow:hidden}
.zbmap svg{display:block;width:100%;max-width:760px;height:auto;max-height:640px;margin:0 auto}
.zbscanbar{position:absolute;left:0;top:0;height:3px;width:35%;background:var(--teal);animation:zbscan 1.4s ease-in-out infinite alternate}@keyframes zbscan{from{left:0}to{left:65%}}
.zbn{cursor:pointer}.zbn:focus{outline:none}.zbn:focus .zbc{stroke:var(--teal);stroke-width:3}
.zbl{font-size:10.5px;fill:var(--tx);paint-order:stroke;stroke:var(--sheet);stroke-width:3px;stroke-linejoin:round;pointer-events:none}
.zbmap svg.dim .zbn:not(.hl),.zbmap svg.dim .zbl:not(.hl){opacity:.3}.zbmap svg.dim .zblk:not(.hl){opacity:.12}
.zbarea rect{fill:rgba(var(--ink),.025);stroke:rgba(var(--ink),.1)}.zbarea text{font-size:10px;fill:var(--mu);text-transform:uppercase;letter-spacing:1px}
.zbleg{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:8px 0;font-size:11px;color:var(--mu)}.zbleg span{display:inline-flex;align-items:center;gap:5px}
.zbleg i{display:inline-block;width:14px;height:3px;border-radius:2px}.zbleg u{display:inline-block;width:9px;height:9px;border-radius:50%}
.zbroute{display:flex;flex-direction:column;gap:4px;align-items:flex-start;padding:11px 12px;border-radius:14px;background:var(--panel2);border:1px solid var(--line);font-size:12px}
.zbroute>span{color:var(--mu);line-height:1.45}.zbroute .rbtn{display:flex;align-items:center;gap:5px;margin-top:6px;padding:6px 10px;border-radius:9px;font-size:11.5px;font-weight:600;color:var(--teal);background:rgba(45,212,191,.12);border:1px solid rgba(45,212,191,.42)}.zbroute .rbtn ha-icon{--mdc-icon-size:15px}
.zbhops{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin-top:4px}.zbhop{padding:3px 9px;border-radius:999px;background:rgba(var(--ink),.06);border:1px solid var(--line);font-weight:600}.zbhops em{font-style:normal;font-size:10.5px;font-weight:700}
:host([look=light]) :is(.zbchip.on,.zbscan,.zbroute .rbtn){color:#0f766e}
/* Zigbee mode on the 3D view: a dot per device (routers bigger, the coordinator teal), problems named */
.zbd{position:absolute;left:0;top:0;pointer-events:auto;cursor:pointer;width:10px;height:10px;border-radius:50%;background:#60a5fa;border:2px solid rgba(var(--s1),.85);box-shadow:0 2px 8px rgba(0,0,0,.5);will-change:transform}
.zbd::before{content:'';position:absolute;inset:-12px;border-radius:50%}
.zbd.ro{width:14px;height:14px;background:#a78bfa}.zbd.co{width:20px;height:20px;background:#2dd4bf;box-shadow:0 0 0 4px rgba(45,212,191,.25),0 2px 8px rgba(0,0,0,.5)}
.zbd.weak{background:#fbbf24;box-shadow:0 0 10px -1px #fbbf24}.zbd.off{background:#f43f5e;animation:zbpulse 1.4s ease-in-out infinite}
@keyframes zbpulse{50%{box-shadow:0 0 0 7px rgba(244,63,94,.25)}}
@media (prefers-reduced-motion:reduce){.zbd.off{animation:none}}
.zbd span{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:4px;white-space:nowrap;font-size:10.5px;font-weight:600;padding:2px 6px;border-radius:6px;background:rgba(var(--s1),.85);color:var(--tx);pointer-events:none}
.zbd.off span{color:#fecdd3}.zbd.weak span{color:#fde68a}
.dot.rose{background:var(--rose);box-shadow:0 0 6px var(--rose)}
:host([look=light]) .zbd span{background:rgba(255,255,255,.92)}:host([look=light]) .zbd.off span{color:#be123c}:host([look=light]) .zbd.weak span{color:#b45309}
/* the 3D view's mode buttons: hidden with one mode or none (Look → Modes on the 3D view) */
#modeSeg[hidden],.legend[hidden]{display:none}
/* a wide sheet (Zigbee: the device list and the network map): bigger on desktops and tablets */
.sheet.wide{width:min(920px,calc(100% - 48px));max-height:88vh;padding:18px 20px}
.sheet.wide .zbmap svg{max-width:none;max-height:64vh}
@media (max-width:860px){.sheet.wide{width:100%;max-height:92vh}}

/* the tab bar's labels (\`tab_labels\`): icons: never; auto: not on phones; stacked: a small label under the icon on
   phones. Without labels, or stacked, the tabs share the bar's width (no scrolling, every badge in view) */
:host([tablabels=icons]) .tb .tl{display:none}
:host([tablabels=icons]) .tb{flex:1 1 0;justify-content:center;min-height:44px;padding:10px 4px}
@container app (max-width:760px){
  :host([tablabels=auto]) .tb .tl{display:none}
  :host([tablabels=auto]) .tb{flex:1 1 0;justify-content:center;min-height:44px;padding:10px 4px}
  :host([tablabels=stacked]) .tb{flex:1 1 0;flex-direction:column;justify-content:center;gap:4px;min-width:0;min-height:52px;padding:8px 2px 6px;font-size:10px;font-weight:600}
  :host([tablabels=stacked]) .tb .tl{max-width:100%;overflow:hidden;text-overflow:ellipsis}
  :host([tablabels=stacked][tabbadge=bottom]) .tb{gap:8px}:host([tablabels=stacked][tabbadge=bottom]) .tb .bd{bottom:-6px} /* a counter under the icon clears the label below it */
  :host([tablabels=auto]) .tabs,:host([tablabels=stacked]) .tabs{gap:2px;padding:5px}
}
:host([tablabels=icons]) .tabs{gap:2px}

/* ---------- Car tab (panels/car.js) ---------- */
.tgrid.carg{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)}.carg #vehicle{grid-row:span 2}
@media (max-width:900px){.tgrid.carg{grid-template-columns:minmax(0,1fr)}.carg #vehicle{grid-row:auto}}
.vbrand{font-size:11px;font-weight:700;letter-spacing:2.4px;text-transform:uppercase;color:var(--teal)}
.vname{margin:4px 0 2px;font-size:28px;font-weight:800;letter-spacing:-.3px;line-height:1.1}
.vsub,.vsub2{font-size:13px;color:var(--mu)}.vsub2{margin:-8px 0 12px}
.vchips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 4px}
.vchip{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 13px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);font-size:13px;color:var(--mu)}
.vchip ha-icon{--mdc-icon-size:17px;color:var(--mu)}.vchip b{color:var(--tx);font-weight:700}
.vchip.ok b{color:var(--green)}.vchip.warn b{color:var(--amber)}.vchip.on{border-color:color-mix(in srgb,var(--teal) 55%,transparent);background:color-mix(in srgb,var(--teal) 12%,transparent)}.vchip.on b,.vchip.on ha-icon{color:var(--teal)}
.vstage{display:grid;grid-template-columns:1fr minmax(150px,1.25fr) 1fr;align-items:stretch;gap:6px;margin:10px 0 6px}
.vcol{display:flex;flex-direction:column;justify-content:space-between;align-items:center;gap:20px;padding:12px 0}
.vstat{display:flex;flex-direction:column;align-items:center;gap:3px;text-align:center;min-width:0;max-width:100%}
.vstat ha-icon{--mdc-icon-size:30px;color:var(--mu)}.vstat b{font-size:21px;font-weight:700;line-height:1.15;overflow-wrap:anywhere}
.vstat em{font-style:normal;font-size:10.5px;letter-spacing:1.6px;text-transform:uppercase;color:var(--mu)}
.vstat.ok ha-icon,.vstat.ok b{color:var(--green)}.vstat.warn ha-icon,.vstat.warn b{color:var(--amber)}.vstat.loc ha-icon{color:var(--violet)}.vstat.temp ha-icon{color:var(--amber)}
.vcar{position:relative;display:grid;place-items:center;min-height:250px;cursor:default}
.vcar .cartop{width:100%;max-height:420px;filter:drop-shadow(0 18px 24px rgba(0,0,0,.45))}
.vcar::before{content:"";position:absolute;inset:12% 6%;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--blue) 18%,transparent),transparent);pointer-events:none}
.vcar .vimg{width:100%;max-height:420px;object-fit:contain}
.cartop .hl{fill:none;stroke:#eaf6ff;stroke-width:3;stroke-linecap:round;filter:drop-shadow(0 0 2px rgba(200,230,255,.8))}
.cartop .tl{fill:none;stroke:#ef4444;stroke-width:3.2;stroke-linecap:round;filter:drop-shadow(0 0 3px #ef4444)}
.cartop.flash .lights{animation:vflash .5s steps(2,start) 5}@keyframes vflash{50%{opacity:.15}}
.cartop.flash .hl{stroke:#fff7c2;stroke-width:5;filter:drop-shadow(0 0 8px #fde68a)}.cartop.flash .tl{stroke:#f59e0b;filter:drop-shadow(0 0 8px #f59e0b)}
.cartop .cport{fill:var(--green);filter:drop-shadow(0 0 6px var(--green));animation:pendp 1.4s ease-in-out infinite}
.cartop .opens path{animation:pendp 1.6s ease-in-out infinite}
.vtire{position:absolute;padding:3px 8px;border-radius:9px;font-size:12.5px;font-weight:700;background:rgba(6,10,20,.82);border:1px solid var(--line);color:#e7ecf6;font-variant-numeric:tabular-nums}
.vtire.fl{top:20%;left:-2px}.vtire.fr{top:20%;right:-2px}.vtire.rl{bottom:20%;left:-2px}.vtire.rr{bottom:20%;right:-2px}
.vtire.low{color:#1f1300;background:var(--amber);border-color:var(--amber)}
.vlock{position:absolute;top:50%;left:50%;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;display:grid;place-items:center;background:rgba(6,10,20,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:2px solid var(--line)}
.vlock ha-icon{--mdc-icon-size:28px}.vlock.ok{border-color:color-mix(in srgb,var(--green) 70%,transparent);box-shadow:0 0 18px -4px var(--green)}.vlock.ok ha-icon{color:var(--green)}
.vlock.warn{border-color:var(--amber);box-shadow:0 0 18px -4px var(--amber)}.vlock.warn ha-icon{color:var(--amber)}
.vbat{display:flex;align-items:center;gap:14px;margin:10px 0 14px;cursor:pointer}
.vbat>b{font-size:44px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums}.vbat>b small{font-size:16px;color:var(--mu);margin-inline-start:2px;font-weight:600}
.vbat .segs{flex:1;display:flex;gap:3px;min-width:0}.vbat .segs i{flex:1;height:18px;border-radius:4px;background:rgba(var(--ink),.07)}.vbat .segs i.on{background:var(--bc);box-shadow:0 0 6px -1px var(--bc)}
.vbat.charging .segs i.on:last-of-type{animation:pendp 1.2s ease-in-out infinite}
.vbat>ha-icon{--mdc-icon-size:22px;color:var(--bc);flex:none}.vbat.fuel.small{margin:-4px 0 12px;gap:10px}.vbat.small>b{font-size:20px}.vbat.small>b small{font-size:12px}.vbat.small .segs i{height:9px;border-radius:3px}.vbat.small .vrng b{font-size:15px}
.vhealth{margin:0 0 14px}.vhealth .vchip{height:32px;font-size:12.5px}.vchip.on b{color:var(--teal)}
.cctl{display:flex;flex-direction:column;gap:8px;margin-top:4px}
.cbtn{display:flex;align-items:center;justify-content:center;gap:8px;height:42px;border-radius:14px;background:color-mix(in srgb,var(--green) 14%,transparent);border:1px solid color-mix(in srgb,var(--green) 45%,transparent);color:var(--green);font-weight:700;font-size:14px}
.cbtn ha-icon{--mdc-icon-size:18px}.cbtn.stop{background:color-mix(in srgb,#f43f5e 12%,transparent);border-color:color-mix(in srgb,#f43f5e 45%,transparent);color:#f43f5e}
.cnum{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:14px;background:var(--panel2);border:1px solid var(--line)}
.cnum ha-icon{--mdc-icon-size:18px;color:var(--mu);flex:none}.cnum>span{font-size:12.5px;color:var(--mu);white-space:nowrap}.cnum input{flex:1;min-width:60px}.cnum em,.cnum b{font-style:normal;font-size:13px;font-weight:700;min-width:44px;text-align:end;white-space:nowrap}.cnum b{margin-inline-start:auto}
.vrng{display:flex;flex-direction:column;align-items:flex-end;flex:none}.vrng span{font-size:12px;color:var(--mu)}.vrng b{font-size:21px;font-weight:700;white-space:nowrap}
.vacts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.vact{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 6px 12px;border-radius:18px;background:var(--panel2);border:1px solid var(--line);font-size:12.5px;font-weight:600;text-align:center;transition:background .2s,border-color .2s,transform .1s}
.vact ha-icon{--mdc-icon-size:22px;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:rgba(var(--ink),.07)}
.vact span{line-height:1.2;overflow-wrap:anywhere}.vact.dim{opacity:.45}.vact:active{transform:scale(.97)}
.vact.on{border-color:color-mix(in srgb,var(--teal) 55%,transparent);background:color-mix(in srgb,var(--teal) 13%,transparent)}.vact.on ha-icon{color:var(--teal)}
.vact.warn ha-icon{color:var(--amber)}
.vact.confirm{border-color:var(--amber)}
.vfoot{display:flex;justify-content:space-between;gap:10px;margin-top:14px;padding-top:12px;border-top:1px solid var(--line);font-size:13px;color:var(--mu)}
.vfoot .on{color:var(--green)}.vfoot .warn{color:var(--amber)}
.vcabin{position:relative;border-radius:18px;overflow:hidden;background:#0b0d11;border:1px solid var(--line);margin-bottom:6px}
.vcabin .cabin{display:block;width:100%;height:auto}.vcabin .vimg{display:block;width:100%;max-height:300px;object-fit:cover}
.vcap{position:absolute;left:12px;bottom:10px;padding:5px 11px;border-radius:999px;font-size:12.5px;background:rgba(6,10,20,.75);color:#e7ecf6;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);max-width:calc(100% - 24px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[dir=rtl] .vcap{left:auto;right:12px}
.cabin .air path{fill:none;stroke-width:3;stroke-linecap:round;opacity:0;animation:vair 1.5s ease-out infinite}.cabin .air.cool path{stroke:#38bdf8}.cabin .air.heat path{stroke:#fb923c}
@keyframes vair{0%{opacity:0}40%{opacity:.7}100%{opacity:0}}
.cabin .wheel.on ellipse:first-child{filter:drop-shadow(0 0 5px #fb923c)}
.vtgt{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:18px;background:var(--panel2);border:1px solid var(--line);margin-bottom:10px}
.vtl{flex:1;display:flex;align-items:center;gap:12px;text-align:start;min-width:0}.vtl ha-icon{--mdc-icon-size:26px;color:var(--teal)}
.vtl span{display:flex;flex-direction:column;min-width:0}.vtl b{font-size:15px}.vtl em{font-style:normal;font-size:12.5px;color:var(--mu)}
.vtv{font-size:30px;font-weight:700;min-width:84px;text-align:center;font-variant-numeric:tabular-nums}
.ibtn.round{width:48px;height:48px;border-radius:50%}
.vcts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.vct{display:flex;align-items:center;gap:12px;padding:14px;border-radius:18px;background:var(--panel2);border:1px solid var(--line);text-align:start;min-width:0;transition:background .2s,border-color .2s}
.vct ha-icon{--mdc-icon-size:24px;color:var(--teal);flex:none}.vct span{display:flex;flex-direction:column;min-width:0}.vct b{font-size:14.5px}.vct em{font-style:normal;font-size:12px;color:var(--mu)}
.vct.on{border-color:color-mix(in srgb,var(--amber) 55%,transparent);background:color-mix(in srgb,var(--amber) 12%,transparent)}.vct.on ha-icon{color:var(--amber)}.vct.dim{opacity:.45}
.vsgs{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.vsg{padding:12px;border-radius:18px;background:var(--panel2);border:1px solid var(--line);text-align:center}
.vsg>span{display:block;font-size:13px;font-weight:600;color:var(--mu);margin-bottom:10px}.vsg>div{display:flex;gap:8px;justify-content:center}
.vseat{flex:1;max-width:96px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 6px 10px;border-radius:16px;background:rgba(var(--ink),.04);border:1px solid var(--line);transition:background .2s,border-color .2s}
.vseat ha-icon{--mdc-icon-size:26px;color:var(--mu)}.vseat b{font-size:13px}
.vseat .dots{display:flex;gap:4px}.vseat .dots u{width:12px;height:4px;border-radius:2px;background:rgba(var(--ink),.15)}
.vseat.heat{border-color:color-mix(in srgb,#fb923c 60%,transparent);background:color-mix(in srgb,#fb923c 14%,transparent)}.vseat.heat ha-icon,.vseat.heat b{color:#fb923c}.vseat.heat .dots u.on{background:#fb923c}
.vseat.cool{border-color:color-mix(in srgb,#38bdf8 60%,transparent);background:color-mix(in srgb,#38bdf8 14%,transparent)}.vseat.cool ha-icon,.vseat.cool b{color:#38bdf8}.vseat.cool .dots u.on{background:#38bdf8}
.vtrip{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:10px;margin-bottom:12px}
.vtrip div{padding:12px;border-radius:16px;background:var(--panel2);border:1px solid var(--line);display:flex;flex-direction:column;gap:2px;min-width:0}
.vtrip span{font-size:12px;color:var(--mu)}.vtrip b{font-size:22px;font-weight:700;white-space:nowrap}.vtrip b small{font-size:12px;color:var(--mu);margin-inline-start:3px;font-weight:600}.vtrip em{font-style:normal;font-size:11.5px;color:var(--mu)}
.vtbar{position:relative;height:10px;border-radius:5px;background:rgba(var(--ink),.07);overflow:hidden}
.vtbar i{position:absolute;inset-block:0;inset-inline-start:0;border-radius:5px;background:color-mix(in srgb,var(--teal) 28%,transparent)}.vtbar i.now{background:linear-gradient(90deg,var(--teal),var(--green))}
@media (max-width:520px){.vacts{grid-template-columns:repeat(3,minmax(0,1fr))}.vname{font-size:24px}.vbat>b{font-size:38px}.vstat b{font-size:17px}.vstage{grid-template-columns:1fr minmax(120px,1.3fr) 1fr}.vcar{min-height:220px}.vct{padding:12px}}
:host([look=light]) .vcabin{background:#e8ebf0}:host([look=light]) .vtire:not(.low),:host([look=light]) .vcap,:host([look=light]) .vlock{background:rgba(255,255,255,.88);color:#0f172a}

/* ---------- Music (panels/media.js) ---------- */
.mpl{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:-4px 0 12px;padding-bottom:2px}
.mpl button{flex:none;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);font-size:12.5px;color:var(--mu);max-width:200px}
.mpl button span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mpl ha-icon{--mdc-icon-size:16px}
.mpl button.on{color:var(--hi);border-color:color-mix(in srgb,var(--violet) 60%,transparent);background:color-mix(in srgb,var(--violet) 18%,transparent)}.mpl button.playing ha-icon{color:var(--violet)}
.mnp{position:relative;display:flex;gap:16px;align-items:center;padding:14px;border-radius:20px;overflow:hidden;isolation:isolate;border:1px solid var(--line);margin-bottom:12px;background:linear-gradient(120deg,rgba(139,92,246,.22),rgba(236,72,153,.12))}
.mnp::before{content:"";position:absolute;inset:-30px;z-index:-1;background:var(--art,none) center/cover;filter:blur(28px) saturate(140%);opacity:.55}
.mnp::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(6,10,20,.55),rgba(6,10,20,.2))}
.mart{width:96px;height:96px;flex:none;border-radius:16px;overflow:hidden;display:grid;place-items:center;background:rgba(0,0,0,.35);box-shadow:0 12px 28px -10px rgba(0,0,0,.7);cursor:pointer}
.mart img{width:100%;height:100%;object-fit:cover}.mart ha-icon{--mdc-icon-size:40px;color:var(--violet)}
.mtx{min-width:0;flex:1;display:flex;flex-direction:column;gap:2px;color:#f1f5f9}
.mtx b{font-size:17px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.mtx span{font-size:13px;color:rgba(241,245,249,.78);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mtx em{font-style:normal;font-size:12px;color:rgba(241,245,249,.6);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mnp.playing .eq i{animation:eq .9s ease-in-out infinite alternate}.mnp.playing .eq i:nth-child(2){animation-delay:-.3s}.mnp.playing .eq i:nth-child(3){animation-delay:-.6s}.mnp.playing .eq i:nth-child(4){animation-delay:-.15s}.mnp .eq i{background:var(--violet)}
.mprog{margin:0 2px 10px}.mprog.seek{cursor:pointer}.mprog .bar{height:6px;border-radius:3px;background:rgba(var(--ink),.1);overflow:hidden}
.mprog .bar i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#8b5cf6,#ec4899);transition:width 1s linear}
[dir=rtl] .mprog .bar{transform:scaleX(-1)}
.mtime{display:flex;justify-content:space-between;font-size:11.5px;color:var(--mu);margin-top:5px;font-variant-numeric:tabular-nums}
.mctl .ibtn.on{color:var(--violet);border-color:color-mix(in srgb,var(--violet) 55%,transparent);background:color-mix(in srgb,var(--violet) 14%,transparent)}
.mvol{display:flex;align-items:center;gap:8px}.mvol .slrow{flex:1}
.mfoot{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.mbtn{display:inline-flex;align-items:center;gap:7px;padding:8px 13px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);font-size:12.5px}.mbtn ha-icon{--mdc-icon-size:17px;color:var(--violet)}
.mempty{display:flex;flex-direction:column;align-items:center;gap:8px;padding:24px 10px;color:var(--mu);font-size:13px;text-align:center}.mempty ha-icon{--mdc-icon-size:30px}
.mlback{display:inline-flex;align-items:center;gap:4px;margin:0 0 10px;padding:6px 10px 6px 4px;border-radius:10px;background:var(--panel2);border:1px solid var(--line);font-size:12.5px;color:var(--mu)}
.mlwait{display:grid;place-items:center;padding:30px}
.mlgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:12px}
.mli{position:relative;display:flex;flex-direction:column;gap:6px;min-width:0}.mli>span{font-size:12px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.mlt{aspect-ratio:1;border-radius:14px;overflow:hidden;display:grid;place-items:center;background:var(--panel2);border:1px solid var(--line)}.mlt img{width:100%;height:100%;object-fit:cover}.mlt ha-icon{--mdc-icon-size:34px;color:var(--violet)}
.mlp{position:absolute;top:6px;right:6px;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#ec4899,#8b5cf6);box-shadow:0 4px 12px -4px rgba(0,0,0,.6)}[dir=rtl] .mlp{right:auto;left:6px}
.mlp ha-icon{--mdc-icon-size:18px;color:#fff}
@media (max-width:520px){.mart{width:78px;height:78px}.mtx b{font-size:15.5px}}
/* Christmas (`christmas`: on, or in the season): a string of lights along the top of each card, its bulbs swapping
   colours, and light snow falling behind the cards. Only transforms and opacity are animated (cheap); none with reduced motion */
.xsnow{display:none}
:host([xmas]) .xsnow{display:block;position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.xsnow::before,.xsnow::after{content:'';position:absolute;left:0;right:0;top:-100%;height:200%;will-change:transform;
  background-image:radial-gradient(2px 2px at 20px 30px,#fff 60%,transparent),radial-gradient(1.5px 1.5px at 90px 120px,rgba(255,255,255,.85) 60%,transparent),radial-gradient(2.5px 2.5px at 160px 60px,rgba(255,255,255,.9) 60%,transparent),radial-gradient(1.5px 1.5px at 230px 170px,rgba(255,255,255,.7) 60%,transparent),radial-gradient(2px 2px at 300px 90px,#fff 60%,transparent);
  background-size:320px 220px;opacity:.55;animation:xsnow 26s linear infinite}
.xsnow::after{background-size:420px 300px;opacity:.35;animation-duration:40s;transform:translateX(-60px)}
@keyframes xsnow{from{transform:translateY(0)}to{transform:translateY(50%)}}
@keyframes xblink{to{opacity:1}}
/* the pictures of the decorations (garland, holly, snow, bows…) are put in by the card from christmas.js (xmasCss) */
@media (pointer:coarse){:host([xmas]) .card::after{animation-timing-function:steps(4)}}
@media (prefers-reduced-motion:reduce){.xsnow::before,.xsnow::after,:host([xmas]) .card::after{animation:none}}
/* phones and tablets: Android's WebView flashed the page behind a popup as it opened. The blur and tint sit on their own
   layer behind the popup, shown at once and never animated, and the popup only moves in (no fade): up from the bottom on
   a phone, a small scale on a tablet. will-change keeps the popup on one layer for as long as it is open: without it,
   the moment its opening animation ended the popup was painted afresh, and Android showed one frame without its
   background (the page behind showed through it, sharp) */
@media (pointer:coarse){
.sheet-bg,.rpop{background:none;backdrop-filter:none;-webkit-backdrop-filter:none}
.sheet-bg::before,.rpop::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:rgba(2,6,23,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.sheet-bg.open,.rpop.open{animation:none}
.sheet,.rpop .drawer,.rpop .drawer.open,[dir=rtl].rpop .drawer{will-change:transform;animation:popm .22s cubic-bezier(.2,.8,.2,1)}@keyframes popm{from{transform:scale(.96) translateY(10px)}}
}
@media (pointer:coarse) and (max-width:860px){.sheet,.rpop .drawer,.rpop .drawer.open,[dir=rtl].rpop .drawer{animation:shup .28s cubic-bezier(.2,.8,.2,1)}@keyframes shup{from{transform:translateY(100%)}}}
@media (pointer:coarse) and (prefers-reduced-motion:reduce){.sheet,.rpop .drawer,.rpop .drawer.open,[dir=rtl].rpop .drawer{animation:none}}
/* Terracotta theme (`theme: terracotta`), in a dark and a light version (`appearance` picks which, as for the classic
   look): warm earth colours (terracotta, mustard, sage, dusty blue) on textured, paper-like cards instead of glass.
   Each tab has its own colour. Only the full card has it. */
:host([theme=terracotta]){--bg:#19212d;--card:#222c3a;--panel:#222c3a;--panel2:rgba(255,240,222,.045);--line:rgba(255,236,214,.1);--tx:#f1e7d8;--mu:#a69e92;--ink:255,242,226;--s1:28,36,49;--s2:31,40,54;--s3:36,46,61;--hi:#fbf3e7;--sheet:#212b39;
  --teal:#93c19d;--green:#93c19d;--amber:#e6a94d;--rose:#e97a5c;--violet:#c99bb9;--blue:#92b2cf;
  --t-clay:#c9573e;--t-rust:#7d3a2c;--t-sage:#5f8a69;--t-mustard:#b77c2c;--t-slate:#4a6684;
  --grain:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 .95 0 0 0 0 .88 0 0 0 .075 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  --weave:repeating-linear-gradient(90deg,rgba(255,240,220,.018) 0 1px,transparent 1px 4px),repeating-linear-gradient(0deg,rgba(0,0,0,.05) 0 1px,transparent 1px 5px)}
:host([theme=terracotta][look=light]){--bg:#efe4d3;--card:#f8f0e4;--panel:#f8f0e4;--panel2:rgba(92,62,40,.05);--line:rgba(92,62,40,.13);--tx:#3a2d25;--mu:#85766a;--ink:70,48,32;--s1:248,240,228;--s2:248,240,228;--s3:246,237,224;--hi:#2e231c;--sheet:#faf3e8;
  --teal:#4e8a5c;--green:#4e8a5c;--amber:#a8691a;--rose:#c4513a;--violet:#8d5a7d;--blue:#45729a;
  --t-clay:#f0c4ae;--t-rust:#f2d3c2;--t-sage:#d5e5d2;--t-mustard:#f3dcae;--t-slate:#d6e0ea;
  --grain:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .24 0 0 0 0 .15 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  --weave:repeating-linear-gradient(90deg,rgba(92,62,40,.022) 0 1px,transparent 1px 4px),repeating-linear-gradient(0deg,rgba(255,255,255,.18) 0 1px,transparent 1px 5px)}
:host([theme=terracotta]) .app:not(.solo){background:var(--grain),var(--weave),radial-gradient(900px 600px at 0% -10%,rgba(201,87,62,.14),transparent 60%),radial-gradient(800px 600px at 100% 100%,rgba(95,138,105,.12),transparent 60%),var(--bg)}
:host([theme=terracotta]) .aurora{display:none}
/* the cards: paper, not glass */
:host([theme=terracotta]) .card{background:var(--grain),var(--weave),var(--card);border:1px solid var(--line);border-radius:22px;backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:0 1px 0 rgba(255,240,220,.06) inset,0 14px 30px -18px rgba(0,0,0,.75),0 0 0 4px rgba(0,0,0,.08)}
:host([theme=terracotta][look=light]) .card{box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 12px 26px -18px rgba(92,62,40,.45),0 0 0 4px rgba(92,62,40,.04)}
:host([theme=terracotta]) .ch>ha-icon{color:var(--teal);background:color-mix(in srgb,var(--teal) 16%,transparent);border:1px solid color-mix(in srgb,var(--teal) 35%,transparent)}
:host([theme=terracotta]) .ch h3{font-size:16px;font-weight:600}
:host([theme=terracotta]) .clock #time,:host([theme=terracotta][look=light]) .clock #time{background:none;color:var(--hi);-webkit-text-fill-color:currentColor}
:host([theme=terracotta]) :is(.person,.person i){border-color:var(--bg)}
:host([theme=terracotta]) .person{background:linear-gradient(135deg,#c9573e,#e6a94d)}
:host([theme=terracotta]) .foot{color:var(--mu);opacity:.75}
/* header chips: each tinted with its own colour */
:host([theme=terracotta]) .chip{background:var(--grain),color-mix(in srgb,var(--c,#7f8ea3) 18%,var(--card));border-color:color-mix(in srgb,var(--c,#7f8ea3) 40%,transparent);backdrop-filter:none;-webkit-backdrop-filter:none}
:host([theme=terracotta]) .chip.warn{background:color-mix(in srgb,var(--rose) 26%,var(--card));border-color:color-mix(in srgb,var(--rose) 60%,transparent)}
/* the tab bar: one colour per tab, the open one filled */
:host([theme=terracotta]) .tabs{background:var(--grain),color-mix(in srgb,var(--card) 92%,transparent);border-color:var(--line);box-shadow:0 12px 26px -16px rgba(0,0,0,.6)}
:host([theme=terracotta][look=light]) .tabs{box-shadow:0 10px 22px -16px rgba(92,62,40,.45)}
:host([theme=terracotta]) .tb{--tc:var(--teal)}
:host([theme=terracotta]) .tb:is([data-tab=security],[data-tab=car]){--tc:var(--rose)}
:host([theme=terracotta]) .tb:is([data-tab=energy],[data-tab=system]){--tc:var(--amber)}
:host([theme=terracotta]) .tb:is([data-tab=calendar],[data-tab=water],[data-tab=media]){--tc:var(--blue)}
/* something running (an AC on…): only the icon glows, in the tab's colour; the tab is not filled like the open one */
:host([theme=terracotta]) .tb.glow .ti ha-icon,:host([theme=terracotta][look=light]) .tb.glow .ti ha-icon{color:var(--tc);filter:drop-shadow(0 0 5px color-mix(in srgb,var(--tc) 60%,transparent))}
:host([theme=terracotta]) .tb.glow:not(.on) .tl{color:color-mix(in srgb,var(--tc) 70%,var(--tx))}
:host([theme=terracotta]) .tb.on{color:var(--hi);background:color-mix(in srgb,var(--tc) 30%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--tc) 60%,transparent),0 3px 10px -5px color-mix(in srgb,var(--tc) 70%,transparent)}
:host([theme=terracotta]) .tb.on ha-icon{color:var(--tc)}
:host([theme=terracotta]) .seg{background:rgba(var(--ink),.06)}
:host([theme=terracotta]) .seg button.on,:host([theme=terracotta][look=light]) .seg button.on{background:var(--card);color:var(--tx);box-shadow:inset 0 0 0 1px var(--line),0 2px 6px rgba(0,0,0,.18)}
/* rows: tinted with the theme's colours */
:host([theme=terracotta]) .mrow.on{border-color:color-mix(in srgb,var(--teal) 50%,transparent);background:color-mix(in srgb,var(--teal) 13%,transparent)}
:host([theme=terracotta]) .mrow.open{border-color:color-mix(in srgb,var(--rose) 50%,transparent);background:color-mix(in srgb,var(--rose) 13%,transparent)}
:host([theme=terracotta]) .mrow.zbw{border-color:color-mix(in srgb,var(--amber) 50%,transparent);background:color-mix(in srgb,var(--amber) 13%,transparent)}
:host([theme=terracotta]) .ibtn.on{background:color-mix(in srgb,var(--teal) 20%,transparent);border-color:color-mix(in srgb,var(--teal) 50%,transparent)}
/* Home Lab: earth-coloured gauges */
:host([theme=terracotta]) #lab .r4 .ring:nth-child(1) .rf{stroke:var(--teal)!important}
:host([theme=terracotta]) #lab .r4 .ring:nth-child(2) .rf{stroke:#7fb5a8!important}
:host([theme=terracotta]) #lab .r4 .ring:nth-child(3) .rf{stroke:var(--amber)!important}
:host([theme=terracotta]) #lab .r4 .ring:nth-child(4) .rf{stroke:var(--rose)!important}
/* Zigbee: the facts in mustard, the button to open it in sage */
:host([theme=terracotta]) .zbfact{background:var(--grain),color-mix(in srgb,var(--t-mustard) 55%,var(--card));border-color:color-mix(in srgb,var(--amber) 55%,transparent)}
:host([theme=terracotta]) .zbfact small{color:color-mix(in srgb,var(--amber) 65%,var(--tx))}
:host([theme=terracotta]) .zbgo,:host([theme=terracotta][look=light]) .zbgo{color:var(--tx);background:var(--grain),color-mix(in srgb,var(--t-sage) 70%,var(--card));border-color:color-mix(in srgb,var(--teal) 60%,transparent)}
:host([theme=terracotta]) .zbgo span{color:color-mix(in srgb,var(--tx) 75%,transparent)}
/* the pop-ups (sheets, the room panel, its pinned header, the toast): the same paper texture as the cards */
:host([theme=terracotta]) .sheet{background:var(--grain),var(--weave),var(--sheet);border-color:var(--line)}
:host([theme=terracotta]) .drawer,:host([theme=terracotta][look=light]) .viewport .drawer{background:var(--grain),var(--weave),rgb(var(--s2));border-color:var(--line);backdrop-filter:none;-webkit-backdrop-filter:none}
:host([theme=terracotta]) .drawer .dh,:host([theme=terracotta][look=light]) .viewport .drawer .dh{background:var(--grain),var(--weave),rgb(var(--s2));backdrop-filter:none;-webkit-backdrop-filter:none}
:host([theme=terracotta]) .toast{background:var(--grain),var(--weave),var(--sheet);color:var(--tx);border-color:var(--line)}
/* the 3D view keeps a dark picture: in the light version it takes the dark version's warm colours */
:host([theme=terracotta][look=light]) :is(.viewport,.cam){--ink:255,242,226;--s1:28,36,49;--s2:31,40,54;--s3:36,46,61;--hi:#fbf3e7;--tx:#f1e7d8;--mu:#a69e92;--line:rgba(255,236,214,.1);--panel2:rgba(255,240,222,.045);--teal:#93c19d;--green:#93c19d;--amber:#e6a94d;--rose:#e97a5c;--violet:#c99bb9;--blue:#92b2cf}
:host([theme=terracotta][look=light]) .viewport .drawer{--ink:70,48,32;--s1:248,240,228;--s2:248,240,228;--s3:248,240,228;--hi:#2e231c;--tx:#3a2d25;--mu:#85766a;--line:rgba(92,62,40,.13);--panel2:rgba(92,62,40,.05);--teal:#4e8a5c;--green:#4e8a5c;--amber:#a8691a;--rose:#c4513a;--violet:#8d5a7d;--blue:#45729a}
/* Winter theme (`theme: winter`), in a dark and a light version (`appearance` picks which, as for the classic look;
   the light one, `wtone`, is a frosted blue-grey sky with white text, so it builds on the dark look's styles):
   icy frosted glass, cyan accents, a frosted fringe along the cards' edges and snowflakes in their corners (painted as extra background layers, so the
   Christmas decorations' ::before / ::after stay free: with both on, Christmas keeps the top and the frost the bottom
   corners). Only the look changes: the open tab, the status colours and the battery thresholds work as in the classic look. */
:host([theme=winter]){--bg:#08182a;--panel:rgba(22,46,70,.5);--panel2:rgba(190,225,255,.05);--line:rgba(190,225,255,.14);--tx:#e8f2fb;--mu:#8fa8c0;--ink:225,240,255;--s1:10,26,42;--s2:13,31,49;--s3:17,38,58;--hi:#fff;--sheet:#0f2639;
  --teal:#5fd8ee;--green:#5eead4;--amber:#fbbf24;--rose:#fb7185;--violet:#b4b4fb;--blue:#7cc4fa;
  --zb-ok:#5fd8ee;--zb-ok2:#b4b4fb;--zb-warn:#fbbf24;--zb-bad:#fb7185;--bt-ok:#2dd4bf;--bt-mid:#fbbf24;--bt-low:#f43f5e;
  --w-rim:rgba(200,232,255,.22);
  --w-fb:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='90'%3E%3Cdefs%3E%3Cfilter id='b'%3E%3CfeGaussianBlur stdDeviation='1.2'/%3E%3C/filter%3E%3CradialGradient id='h' cx='0' cy='1' r='.75'%3E%3Cstop offset='0' stop-color='%23fff' stop-opacity='.2'/%3E%3Cstop offset='1' stop-color='%23fff' stop-opacity='0'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cg transform='' fill='%23fff' stroke='%23fff' stroke-linecap='round'%3E%3Crect width='100' height='90' fill='url(%2523h)' stroke='none'/%3E%3Cg id='f' fill='none'%3E%3Cpath stroke-width='.9' stroke-opacity='.38' d='M2 89L5 88L8 88L11 87L14 87L18 87L21 86L24 86L27 85L30 85L33 84L36 84L39 83L42 83L45 82M1 87L4 87L7 86L10 85L13 84L16 84L19 83L22 82L24 81L27 81L30 80M1 87L2 84L2 81L2 78L3 75L4 72L4 69L5 66L6 63L6 60L7 57L8 54L9 52L10 49M2 89L3 86L5 83L6 80L7 77L8 74L10 71L11 68L13 65M2 87L5 84L7 82L10 80L12 78L15 77'/%3E%3Cpath stroke-width='.6' stroke-opacity='.3' d='M5 88l8.0 6.4M5 88l6.4 -8.0M8 88l7.7 6.1M8 88l6.1 -7.7M11 87l7.4 5.8M11 87l5.8 -7.4M14 87l7.0 5.5M14 87l5.5 -7.0M18 87l6.7 5.1M18 87l5.1 -6.7M21 86l6.3 4.8M21 86l4.8 -6.3M24 86l5.9 4.4M24 86l4.4 -5.9M27 85l5.5 4.1M27 85l4.1 -5.5M30 85l5.0 3.7M30 85l3.7 -5.0M33 84l4.5 3.3M33 84l3.3 -4.5M36 84l3.9 2.8M36 84l2.8 -3.9M39 83l3.3 2.3M39 83l2.3 -3.3M42 83l2.4 1.7M42 83l1.7 -2.4M4 87l6.3 3.5M4 87l3.5 -6.3M7 86l5.9 3.4M7 86l3.4 -5.9M10 85l5.5 3.2M10 85l3.2 -5.5M13 84l5.0 3.0M13 84l3.0 -5.0M16 84l4.6 2.8M16 84l2.8 -4.6M19 83l4.1 2.5M19 83l2.5 -4.1M22 82l3.6 2.2M22 82l2.2 -3.6M24 81l3.0 1.9M24 81l1.9 -3.0M27 81l2.2 1.4M27 81l1.4 -2.2M2 84l7.4 -5.8M2 84l-5.8 -7.4M2 81l7.2 -5.4M2 81l-5.4 -7.2M2 78l6.9 -5.0M2 78l-5.0 -6.9M3 75l6.6 -4.6M3 75l-4.6 -6.6M4 72l6.3 -4.2M4 72l-4.2 -6.3M4 69l5.9 -3.8M4 69l-3.8 -5.9M5 66l5.5 -3.4M5 66l-3.4 -5.5M6 63l5.1 -3.1M6 63l-3.1 -5.1M6 60l4.6 -2.7M6 60l-2.7 -4.6M7 57l4.1 -2.2M7 57l-2.2 -4.1M8 54l3.4 -1.8M8 54l-1.8 -3.4M9 52l2.6 -1.3M9 52l-1.3 -2.6M3 86l5.7 -2.7M3 86l-2.7 -5.7M5 83l5.3 -2.4M5 83l-2.4 -5.3M6 80l4.9 -2.0M6 80l-2.0 -4.9M7 77l4.5 -1.7M7 77l-1.7 -4.5M8 74l3.9 -1.4M8 74l-1.4 -3.9M10 71l3.3 -1.1M10 71l-1.1 -3.3M11 68l2.5 -0.8M11 68l-0.8 -2.5M5 84l4.1 0.2M5 84l0.2 -4.1M7 82l3.6 0.3M7 82l0.3 -3.6M10 80l3.0 0.3M10 80l0.3 -3.0M12 78l2.3 0.4M12 78l0.4 -2.3'/%3E%3Cpath stroke-width='.75' stroke-opacity='.4' d='M30.0 70.0l4.9 1.1M32.7 70.6l1.1 -1.2M32.7 70.6l0.5 1.5M30.0 70.0l1.5 4.8M30.8 72.6l1.6 0.4M30.8 72.6l-1.1 1.2M30.0 70.0l-3.4 3.7M28.1 72.0l0.5 1.5M28.1 72.0l-1.6 -0.4M30.0 70.0l-4.9 -1.1M27.3 69.4l-1.1 1.2M27.3 69.4l-0.5 -1.5M30.0 70.0l-1.5 -4.8M29.2 67.4l-1.6 -0.4M29.2 67.4l1.1 -1.2M30.0 70.0l3.4 -3.7M31.9 68.0l-0.5 -1.5M31.9 68.0l1.6 0.4M12.0 44.0l3.2 2.3M13.8 45.3l1.2 -0.5M13.8 45.3l-0.1 1.3M12.0 44.0l-0.4 4.0M11.8 46.2l1.0 0.8M11.8 46.2l-1.2 0.5M12.0 44.0l-3.7 1.6M10.0 44.9l-0.1 1.3M10.0 44.9l-1.0 -0.8M12.0 44.0l-3.2 -2.3M10.2 42.7l-1.2 0.5M10.2 42.7l0.1 -1.3M12.0 44.0l0.4 -4.0M12.2 41.8l-1.0 -0.8M12.2 41.8l1.2 -0.5M12.0 44.0l3.7 -1.6M14.0 43.1l0.1 -1.3M14.0 43.1l1.0 0.8M52.0 82.0l2.0 2.8M53.1 83.6l1.1 -0.1M53.1 83.6l-0.5 1.0M52.0 82.0l-1.4 3.2M51.2 83.8l0.7 0.9M51.2 83.8l-1.1 0.1M52.0 82.0l-3.5 0.3M50.1 82.2l-0.5 1.0M50.1 82.2l-0.7 -0.9M52.0 82.0l-2.0 -2.8M50.9 80.4l-1.1 0.1M50.9 80.4l0.5 -1.0M52.0 82.0l1.4 -3.2M52.8 80.2l-0.7 -0.9M52.8 80.2l1.1 -0.1M52.0 82.0l3.5 -0.3M53.9 81.8l0.5 -1.0M53.9 81.8l0.7 0.9'/%3E%3C/g%3E%3Cuse href='%2523f' filter='url(%2523b)' opacity='.8'/%3E%3Cg stroke='none'%3E%3Ccircle cx='42' cy='63' r='1.0' fill-opacity='0.26'/%3E%3Ccircle cx='61' cy='70' r='0.6' fill-opacity='0.29'/%3E%3Ccircle cx='24' cy='38' r='0.6' fill-opacity='0.42'/%3E%3Ccircle cx='46' cy='65' r='0.8' fill-opacity='0.27'/%3E%3Ccircle cx='7' cy='75' r='0.8' fill-opacity='0.38'/%3E%3Ccircle cx='24' cy='52' r='0.7' fill-opacity='0.34'/%3E%3Ccircle cx='56' cy='45' r='0.6' fill-opacity='0.42'/%3E%3Ccircle cx='38' cy='34' r='0.9' fill-opacity='0.34'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") left bottom/100px 90px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='90'%3E%3Cdefs%3E%3Cfilter id='b'%3E%3CfeGaussianBlur stdDeviation='1.2'/%3E%3C/filter%3E%3CradialGradient id='h' cx='0' cy='1' r='.75'%3E%3Cstop offset='0' stop-color='%23fff' stop-opacity='.2'/%3E%3Cstop offset='1' stop-color='%23fff' stop-opacity='0'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cg transform='translate(100 0) scale(-1 1)' fill='%23fff' stroke='%23fff' stroke-linecap='round'%3E%3Crect width='100' height='90' fill='url(%2523h)' stroke='none'/%3E%3Cg id='f' fill='none'%3E%3Cpath stroke-width='.9' stroke-opacity='.38' d='M2 87L5 87L8 87L12 86L15 86L18 85L21 85L24 84L27 83L30 83L33 82L36 81L39 80L41 79M2 87L5 86L9 85L12 84L15 83L18 82L21 81L24 80L27 79M2 87L2 84L2 81L2 78L2 75L2 72L3 69L3 65L3 62L3 59L3 56L3 53L3 50L3 47L3 43M3 89L4 86L6 83L7 80L8 78L9 75L10 72L12 69L13 67M1 87L3 85L5 83L7 81L9 79L11 77'/%3E%3Cpath stroke-width='.6' stroke-opacity='.3' d='M5 87l7.3 5.9M5 87l5.9 -7.3M8 87l7.0 5.5M8 87l5.5 -7.0M12 86l6.8 5.1M12 86l5.1 -6.8M15 86l6.5 4.8M15 86l4.8 -6.5M18 85l6.2 4.4M18 85l4.4 -6.2M21 85l5.8 4.0M21 85l4.0 -5.8M24 84l5.5 3.6M24 84l3.6 -5.5M27 83l5.0 3.2M27 83l3.2 -5.0M30 83l4.5 2.8M30 83l2.8 -4.5M33 82l4.0 2.4M33 82l2.4 -4.0M36 81l3.4 1.9M36 81l1.9 -3.4M39 80l2.5 1.4M39 80l1.4 -2.5M5 86l5.6 2.8M5 86l2.8 -5.6M9 85l5.2 2.6M9 85l2.6 -5.2M12 84l4.8 2.3M12 84l2.3 -4.8M15 83l4.3 2.1M15 83l2.1 -4.3M18 82l3.8 1.8M18 82l1.8 -3.8M21 81l3.2 1.5M21 81l1.5 -3.2M24 80l2.4 1.1M24 80l1.1 -2.4M2 84l7.7 -6.8M2 84l-6.8 -7.7M2 81l7.4 -6.5M2 81l-6.5 -7.4M2 78l7.0 -6.2M2 78l-6.2 -7.0M2 75l6.6 -6.0M2 75l-6.0 -6.6M2 72l6.2 -5.7M2 72l-5.7 -6.2M3 69l5.8 -5.4M3 69l-5.4 -5.8M3 65l5.4 -5.0M3 65l-5.0 -5.4M3 62l5.0 -4.7M3 62l-4.7 -5.0M3 59l4.5 -4.3M3 59l-4.3 -4.5M3 56l4.0 -3.8M3 56l-3.8 -4.0M3 53l3.5 -3.4M3 53l-3.4 -3.5M3 50l2.9 -2.8M3 50l-2.8 -2.9M3 47l2.1 -2.1M3 47l-2.1 -2.1M4 86l5.4 -2.4M4 86l-2.4 -5.4M6 83l5.0 -2.2M6 83l-2.2 -5.0M7 80l4.6 -1.9M7 80l-1.9 -4.6M8 78l4.2 -1.7M8 78l-1.7 -4.2M9 75l3.7 -1.4M9 75l-1.4 -3.7M10 72l3.1 -1.2M10 72l-1.2 -3.1M12 69l2.4 -0.9M12 69l-0.9 -2.4M3 85l3.7 0.3M3 85l0.3 -3.7M5 83l3.3 0.2M5 83l0.2 -3.3M7 81l2.8 0.1M7 81l0.1 -2.8M9 79l2.2 0.0M9 79l0.0 -2.2'/%3E%3Cpath stroke-width='.75' stroke-opacity='.4' d='M26.0 66.0l5.5 0.2M29.0 66.1l0.9 -1.5M29.0 66.1l0.8 1.6M26.0 66.0l2.5 4.9M27.4 68.7l1.8 0.1M27.4 68.7l-0.9 1.5M26.0 66.0l-2.9 4.6M24.4 68.6l0.8 1.6M24.4 68.6l-1.8 -0.1M26.0 66.0l-5.5 -0.2M23.0 65.9l-0.9 1.5M23.0 65.9l-0.8 -1.6M26.0 66.0l-2.5 -4.9M24.6 63.3l-1.8 -0.1M24.6 63.3l0.9 -1.5M26.0 66.0l2.9 -4.6M27.6 63.4l-0.8 -1.6M27.6 63.4l1.8 0.1M56.0 80.0l2.2 3.3M57.2 81.8l1.3 -0.1M57.2 81.8l-0.6 1.1M56.0 80.0l-1.8 3.6M55.0 82.0l0.7 1.1M55.0 82.0l-1.3 0.1M56.0 80.0l-4.0 0.3M53.8 80.1l-0.6 1.1M53.8 80.1l-0.7 -1.1M56.0 80.0l-2.2 -3.3M54.8 78.2l-1.3 0.1M54.8 78.2l0.6 -1.1M56.0 80.0l1.8 -3.6M57.0 78.0l-0.7 -1.1M57.0 78.0l1.3 -0.1M56.0 80.0l4.0 -0.3M58.2 79.9l0.6 -1.1M58.2 79.9l0.7 1.1M10.0 38.0l2.0 2.9M11.1 39.6l1.1 -0.1M11.1 39.6l-0.5 1.0M10.0 38.0l-1.5 3.2M9.2 39.7l0.6 0.9M9.2 39.7l-1.1 0.1M10.0 38.0l-3.5 0.3M8.1 38.2l-0.5 1.0M8.1 38.2l-0.6 -0.9M10.0 38.0l-2.0 -2.9M8.9 36.4l-1.1 0.1M8.9 36.4l0.5 -1.0M10.0 38.0l1.5 -3.2M10.8 36.3l-0.6 -0.9M10.8 36.3l1.1 -0.1M10.0 38.0l3.5 -0.3M11.9 37.8l0.5 -1.0M11.9 37.8l0.6 0.9'/%3E%3C/g%3E%3Cuse href='%2523f' filter='url(%2523b)' opacity='.8'/%3E%3Cg stroke='none'%3E%3Ccircle cx='47' cy='50' r='0.6' fill-opacity='0.25'/%3E%3Ccircle cx='38' cy='83' r='0.6' fill-opacity='0.32'/%3E%3Ccircle cx='5' cy='59' r='0.7' fill-opacity='0.50'/%3E%3Ccircle cx='38' cy='49' r='0.7' fill-opacity='0.45'/%3E%3Ccircle cx='34' cy='70' r='1.0' fill-opacity='0.55'/%3E%3Ccircle cx='59' cy='45' r='0.7' fill-opacity='0.32'/%3E%3Ccircle cx='22' cy='83' r='0.9' fill-opacity='0.37'/%3E%3Ccircle cx='60' cy='64' r='1.0' fill-opacity='0.50'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") right bottom/100px 90px no-repeat;
  --w-ft:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='80'%3E%3Cdefs%3E%3Cfilter id='b'%3E%3CfeGaussianBlur stdDeviation='1.2'/%3E%3C/filter%3E%3CradialGradient id='h' cx='0' cy='1' r='.75'%3E%3Cstop offset='0' stop-color='%23fff' stop-opacity='.2'/%3E%3Cstop offset='1' stop-color='%23fff' stop-opacity='0'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cg transform='translate(0 80) scale(1 -1)' fill='%23fff' stroke='%23fff' stroke-linecap='round'%3E%3Crect width='100' height='80' fill='url(%2523h)' stroke='none'/%3E%3Cg id='f' fill='none'%3E%3Cpath stroke-width='.9' stroke-opacity='.38' d='M2 77L5 77L8 77L11 77L14 77L17 76L20 76L23 76L26 76L29 76L32 76L35 76L38 76L41 76L44 75L47 75L50 75L53 75L56 75L59 75L62 75M3 77L6 76L9 76L12 75L15 75L18 74L21 74L25 73L28 73L31 73L34 73L37 72L40 72M1 76L1 73L2 70L2 67L2 64L2 61L3 58L3 55L4 52L4 49L5 46L5 43L6 40L6 37L7 34L7 31M2 76L3 73L3 70L4 67L5 64L6 61L7 58L8 55L9 52L10 49M4 78L6 75L8 73L10 71L12 69L14 67L16 65'/%3E%3Cpath stroke-width='.6' stroke-opacity='.3' d='M5 77l10.4 9.1M5 77l9.1 -10.4M8 77l10.0 8.9M8 77l8.9 -10.0M11 77l9.7 8.6M11 77l8.6 -9.7M14 77l9.4 8.4M14 77l8.4 -9.4M17 76l9.0 8.1M17 76l8.1 -9.0M20 76l8.6 7.8M20 76l7.8 -8.6M23 76l8.3 7.5M23 76l7.5 -8.3M26 76l7.9 7.2M26 76l7.2 -7.9M29 76l7.5 6.9M29 76l6.9 -7.5M32 76l7.1 6.6M32 76l6.6 -7.1M35 76l6.7 6.3M35 76l6.3 -6.7M38 76l6.3 5.9M38 76l5.9 -6.3M41 76l5.8 5.5M41 76l5.5 -5.8M44 75l5.4 5.1M44 75l5.1 -5.4M47 75l4.9 4.7M47 75l4.7 -4.9M50 75l4.3 4.2M50 75l4.2 -4.3M53 75l3.8 3.6M53 75l3.6 -3.8M56 75l3.1 3.0M56 75l3.0 -3.1M59 75l2.3 2.2M59 75l2.2 -2.3M6 76l7.6 4.7M6 76l4.7 -7.6M9 76l7.1 4.6M9 76l4.6 -7.1M12 75l6.7 4.5M12 75l4.5 -6.7M15 75l6.2 4.3M15 75l4.3 -6.2M18 74l5.7 4.2M18 74l4.2 -5.7M21 74l5.2 3.9M21 74l3.9 -5.2M25 73l4.7 3.7M25 73l3.7 -4.7M28 73l4.1 3.4M28 73l3.4 -4.1M31 73l3.5 3.0M31 73l3.0 -3.5M34 73l2.9 2.5M34 73l2.5 -2.9M37 72l2.1 1.9M37 72l1.9 -2.1M1 73l8.1 -7.0M1 73l-7.0 -8.1M2 70l7.9 -6.6M2 70l-6.6 -7.9M2 67l7.6 -6.3M2 67l-6.3 -7.6M2 64l7.3 -5.9M2 64l-5.9 -7.3M2 61l7.0 -5.6M2 61l-5.6 -7.0M3 58l6.6 -5.2M3 58l-5.2 -6.6M3 55l6.3 -4.9M3 55l-4.9 -6.3M4 52l5.9 -4.5M4 52l-4.5 -5.9M4 49l5.5 -4.1M4 49l-4.1 -5.5M5 46l5.0 -3.7M5 46l-3.7 -5.0M5 43l4.5 -3.3M5 43l-3.3 -4.5M6 40l4.0 -2.8M6 40l-2.8 -4.0M6 37l3.3 -2.3M6 37l-2.3 -3.3M7 34l2.5 -1.7M7 34l-1.7 -2.5M3 73l5.9 -3.3M3 73l-3.3 -5.9M3 70l5.5 -3.0M3 70l-3.0 -5.5M4 67l5.1 -2.8M4 67l-2.8 -5.1M5 64l4.7 -2.6M5 64l-2.6 -4.7M6 61l4.2 -2.3M6 61l-2.3 -4.2M7 58l3.7 -2.0M7 58l-2.0 -3.7M8 55l3.1 -1.7M8 55l-1.7 -3.1M9 52l2.3 -1.3M9 52l-1.3 -2.3M6 75l4.5 0.0M6 75l0.0 -4.5M8 73l4.1 -0.0M8 73l-0.0 -4.1M10 71l3.6 -0.1M10 71l-0.1 -3.6M12 69l3.0 -0.1M12 69l-0.1 -3.0M14 67l2.3 -0.1M14 67l-0.1 -2.3'/%3E%3Cpath stroke-width='.75' stroke-opacity='.4' d='M46.0 70.0l4.0 0.6M48.2 70.3l0.8 -1.0M48.2 70.3l0.5 1.2M46.0 70.0l1.5 3.7M46.8 72.0l1.3 0.2M46.8 72.0l-0.8 1.0M46.0 70.0l-2.5 3.1M44.6 71.7l0.5 1.2M44.6 71.7l-1.3 -0.2M46.0 70.0l-4.0 -0.6M43.8 69.7l-0.8 1.0M43.8 69.7l-0.5 -1.2M46.0 70.0l-1.5 -3.7M45.2 68.0l-1.3 -0.2M45.2 68.0l0.8 -1.0M46.0 70.0l2.5 -3.1M47.4 68.3l-0.5 -1.2M47.4 68.3l1.3 0.2'/%3E%3C/g%3E%3Cuse href='%2523f' filter='url(%2523b)' opacity='.8'/%3E%3Cg stroke='none'%3E%3Ccircle cx='46' cy='31' r='0.8' fill-opacity='0.47'/%3E%3Ccircle cx='48' cy='74' r='0.9' fill-opacity='0.43'/%3E%3Ccircle cx='23' cy='75' r='0.9' fill-opacity='0.39'/%3E%3Ccircle cx='51' cy='30' r='0.9' fill-opacity='0.53'/%3E%3Ccircle cx='29' cy='35' r='0.7' fill-opacity='0.53'/%3E%3Ccircle cx='62' cy='72' r='0.6' fill-opacity='0.32'/%3E%3Ccircle cx='68' cy='54' r='0.8' fill-opacity='0.34'/%3E%3Ccircle cx='37' cy='57' r='0.7' fill-opacity='0.43'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") left top/100px 80px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='80'%3E%3Cdefs%3E%3Cfilter id='b'%3E%3CfeGaussianBlur stdDeviation='1.2'/%3E%3C/filter%3E%3CradialGradient id='h' cx='0' cy='1' r='.75'%3E%3Cstop offset='0' stop-color='%23fff' stop-opacity='.2'/%3E%3Cstop offset='1' stop-color='%23fff' stop-opacity='0'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cg transform='translate(100 0) scale(-1 1) translate(0 80) scale(1 -1)' fill='%23fff' stroke='%23fff' stroke-linecap='round'%3E%3Crect width='100' height='80' fill='url(%2523h)' stroke='none'/%3E%3Cg id='f' fill='none'%3E%3Cpath stroke-width='.9' stroke-opacity='.38' d='M3 77L6 77L9 76L12 76L15 76L18 75L22 75L25 74L28 74L31 74L34 73L37 72L40 72L43 71L46 71L49 70L52 69M4 77L7 76L10 75L12 74L15 73L18 72L21 71L23 69L26 68L29 67L31 65M1 78L1 75L1 71L1 68L1 65L1 62L1 59L1 56L1 53L1 50L0 47L-0 44L-0 41L-1 38M3 76L4 74L5 71L6 68L8 65L9 63L11 60L12 57L14 55M2 78L5 76L7 74L9 72L12 70L14 67'/%3E%3Cpath stroke-width='.6' stroke-opacity='.3' d='M6 77l8.8 7.5M6 77l7.5 -8.8M9 76l8.6 7.2M9 76l7.2 -8.6M12 76l8.3 6.8M12 76l6.8 -8.3M15 76l8.0 6.4M15 76l6.4 -8.0M18 75l7.7 6.1M18 75l6.1 -7.7M22 75l7.3 5.7M22 75l5.7 -7.3M25 74l7.0 5.3M25 74l5.3 -7.0M28 74l6.6 4.9M28 74l4.9 -6.6M31 74l6.2 4.6M31 74l4.6 -6.2M34 73l5.8 4.1M34 73l4.1 -5.8M37 72l5.3 3.7M37 72l3.7 -5.3M40 72l4.8 3.3M40 72l3.3 -4.8M43 71l4.2 2.8M43 71l2.8 -4.2M46 71l3.5 2.3M46 71l2.3 -3.5M49 70l2.6 1.7M49 70l1.7 -2.6M7 76l6.4 3.4M7 76l3.4 -6.4M10 75l6.1 3.0M10 75l3.0 -6.1M12 74l5.7 2.7M12 74l2.7 -5.7M15 73l5.3 2.4M15 73l2.4 -5.3M18 72l4.9 2.1M18 72l2.1 -4.9M21 71l4.5 1.8M21 71l1.8 -4.5M23 69l3.9 1.5M23 69l1.5 -3.9M26 68l3.3 1.2M26 68l1.2 -3.3M29 67l2.5 0.8M29 67l0.8 -2.5M1 75l7.0 -6.3M1 75l-6.3 -7.0M1 71l6.6 -6.1M1 71l-6.1 -6.6M1 68l6.1 -5.9M1 68l-5.9 -6.1M1 65l5.7 -5.7M1 65l-5.7 -5.7M1 62l5.3 -5.4M1 62l-5.4 -5.3M1 59l4.8 -5.2M1 59l-5.2 -4.8M1 56l4.4 -4.8M1 56l-4.8 -4.4M1 53l3.9 -4.5M1 53l-4.5 -3.9M1 50l3.4 -4.1M1 50l-4.1 -3.4M0 47l2.9 -3.6M0 47l-3.6 -2.9M-0 44l2.4 -3.0M-0 44l-3.0 -2.4M-0 41l1.7 -2.3M-0 41l-2.3 -1.7M4 74l5.4 -2.4M4 74l-2.4 -5.4M5 71l5.0 -2.1M5 71l-2.1 -5.0M6 68l4.7 -1.8M6 68l-1.8 -4.7M8 65l4.2 -1.5M8 65l-1.5 -4.2M9 63l3.7 -1.2M9 63l-1.2 -3.7M11 60l3.2 -0.9M11 60l-0.9 -3.2M12 57l2.4 -0.7M12 57l-0.7 -2.4M5 76l4.1 0.2M5 76l0.2 -4.1M7 74l3.6 0.2M7 74l0.2 -3.6M9 72l3.0 0.1M9 72l0.1 -3.0M12 70l2.3 0.1M12 70l0.1 -2.3'/%3E%3Cpath stroke-width='.75' stroke-opacity='.4' d='M40.0 71.0l3.8 2.4M42.1 72.3l1.3 -0.7M42.1 72.3l-0.1 1.4M40.0 71.0l-0.2 4.5M39.9 73.5l1.2 0.8M39.9 73.5l-1.3 0.7M40.0 71.0l-4.0 2.1M37.8 72.1l-0.1 1.4M37.8 72.1l-1.2 -0.8M40.0 71.0l-3.8 -2.4M37.9 69.7l-1.3 0.7M37.9 69.7l0.1 -1.4M40.0 71.0l0.2 -4.5M40.1 68.5l-1.2 -0.8M40.1 68.5l1.3 -0.7M40.0 71.0l4.0 -2.1M42.2 69.9l0.1 -1.4M42.2 69.9l1.2 0.8'/%3E%3C/g%3E%3Cuse href='%2523f' filter='url(%2523b)' opacity='.8'/%3E%3Cg stroke='none'%3E%3Ccircle cx='4' cy='66' r='0.6' fill-opacity='0.52'/%3E%3Ccircle cx='54' cy='69' r='0.9' fill-opacity='0.29'/%3E%3Ccircle cx='44' cy='70' r='0.5' fill-opacity='0.51'/%3E%3Ccircle cx='17' cy='66' r='1.0' fill-opacity='0.51'/%3E%3Ccircle cx='22' cy='26' r='0.8' fill-opacity='0.45'/%3E%3Ccircle cx='17' cy='27' r='0.8' fill-opacity='0.54'/%3E%3Ccircle cx='63' cy='61' r='0.7' fill-opacity='0.30'/%3E%3Ccircle cx='13' cy='74' r='0.7' fill-opacity='0.43'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") right top/100px 80px no-repeat;
  --w-fe:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='13'%3E%3Cdefs%3E%3Cfilter id='b'%3E%3CfeGaussianBlur stdDeviation='1'/%3E%3C/filter%3E%3C/defs%3E%3Cg transform=''%3E%3Cg id='f'%3E%3Cpath fill='none' stroke='%23fff' stroke-width='.8' stroke-opacity='.26' stroke-linecap='round' d='M14.8 2.0l0.1 1.2M71.3 5.1l-1.1 0.7M45.5 0.0l0.9 2.1M6.2 0.3l-1.2 0.9M20.9 12.9l-0.5 0.5M55.4 3.5l1.3 0.1M44.8 7.1l0.2 0.6M73.6 6.3l1.4 0.6M40.8 3.3l0.1 1.0M3.3 1.1l-1.3 0.6M70.2 2.6l-2.0 0.7M68.7 9.8l-0.2 0.6M11.0 7.1l1.1 0.8M79.9 1.1l0.5 1.6M40.6 9.4l0.1 0.3M8.4 8.2l-0.7 0.9M44.6 4.9l-0.7 0.7M54.8 0.3l-0.4 2.3M16.3 1.7l-1.5 0.3M53.8 3.1l0.5 0.8M5.9 2.6l0.8 1.9M60.8 6.1l-1.6 0.5M36.6 9.8l-0.2 0.7M44.2 0.7l0.6 1.4M78.9 0.8l-2.1 1.5M43.5 1.2l-0.9 0.5M23.2 1.0l0.9 0.5M30.4 3.9l-2.1 0.7M67.1 2.9l-1.7 0.2M65.6 0.4l1.4 0.1M75.4 2.2l-0.5 1.5M52.3 7.6l-0.6 0.3M48.1 1.1l2.3 0.1M85.9 6.5l1.2 0.1M57.9 3.0l1.0 1.0M86.3 4.1l-0.8 0.3M8.5 0.7l0.2 1.2M78.1 0.5l-0.6 1.1M48.5 2.0l0.9 0.7M16.6 4.0l0.7 1.6M49.5 5.8l-1.4 0.6M71.2 1.7l1.8 0.0M5.7 0.2l-0.9 1.2M62.7 2.4l0.5 0.7M35.0 3.0l1.0 1.3M49.4 7.7l-0.5 0.1M54.1 6.3l-0.9 0.1M63.0 0.3l-0.2 2.2M5.7 4.2l0.5 1.0M89.4 9.7l0.3 0.1M6.6 2.6l0.3 1.9M1.8 6.0l-0.5 1.0M46.6 3.0l0.6 0.6M39.1 2.5l1.5 1.4M73.6 0.7l1.3 1.2M43.8 4.2l-0.9 1.9M7.7 4.4l-1.2 1.5M70.2 0.6l-1.0 2.4M60.1 3.8l-0.6 0.9M82.5 4.6l0.5 1.4M74.2 11.3l0.4 0.0M28.1 2.6l0.4 1.0M49.8 2.9l-2.0 0.4M41.6 1.6l2.6 0.9'/%3E%3C/g%3E%3Cuse href='%2523f' filter='url(%2523b)'/%3E%3C/g%3E%3C/svg%3E") left top/90px 13px repeat-x,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='13'%3E%3Cdefs%3E%3Cfilter id='b'%3E%3CfeGaussianBlur stdDeviation='1'/%3E%3C/filter%3E%3C/defs%3E%3Cg transform='translate(0 13) scale(1 -1) '%3E%3Cg id='f'%3E%3Cpath fill='none' stroke='%23fff' stroke-width='.8' stroke-opacity='.26' stroke-linecap='round' d='M86.2 0.5l-1.3 0.0M10.9 0.6l-0.8 1.5M80.1 1.1l1.1 1.8M83.9 9.7l-0.4 0.6M63.7 7.6l-0.2 0.7M17.1 2.4l-1.7 0.8M84.4 1.5l-0.5 2.2M55.1 9.7l0.5 0.6M28.1 1.9l-0.5 1.0M74.3 9.4l-0.2 0.3M4.4 1.0l-1.9 0.5M46.6 0.2l0.7 2.3M82.5 1.3l-0.4 1.4M53.6 3.5l-0.2 1.4M60.6 1.6l-1.6 0.0M38.9 0.3l0.9 2.8M85.7 3.9l2.0 0.6M15.4 0.3l-0.3 1.7M29.5 1.6l1.9 0.2M71.6 2.0l-0.5 1.1M62.4 3.7l-1.8 1.1M41.5 1.3l-1.7 0.9M47.2 10.2l-0.3 0.3M65.5 6.0l-0.4 0.9M70.6 2.2l-0.8 0.2M45.0 4.8l-0.5 1.0M15.4 1.5l0.6 0.7M87.0 3.8l0.4 0.8M19.5 0.2l1.3 0.8M8.8 7.7l0.1 0.6M31.0 0.8l-0.9 0.5M34.0 8.7l-0.3 0.2M18.3 3.8l-1.3 1.3M41.8 0.2l1.0 1.0M24.0 5.2l1.6 0.8M58.1 2.3l1.7 0.3M54.3 4.3l1.8 0.2M0.4 1.2l-1.2 2.6M76.2 0.5l1.5 0.7M77.7 4.7l-0.5 0.4M34.2 1.5l-2.1 1.5M49.6 1.8l1.0 2.2M46.2 1.2l2.3 1.2M45.9 2.9l-1.3 1.8M87.6 1.4l-2.2 0.9M34.8 3.7l-0.5 0.9M14.6 3.6l1.1 1.0M87.3 1.2l1.8 0.9M77.8 3.8l-0.6 0.5M85.4 2.7l-1.2 1.8M74.3 1.2l1.6 1.0M84.5 0.8l-1.7 0.5M56.0 0.2l-3.0 0.3M65.4 3.5l-1.9 0.6M58.7 1.4l0.7 0.7M83.3 2.8l0.5 0.7M28.4 3.3l0.5 0.9M42.9 2.5l0.4 1.4M73.2 1.7l-2.5 1.0M33.7 4.5l2.0 0.3M46.3 0.4l1.2 1.1M12.5 2.0l2.7 0.4M73.8 3.3l-1.3 0.9M6.2 2.9l0.7 1.3'/%3E%3C/g%3E%3Cuse href='%2523f' filter='url(%2523b)'/%3E%3C/g%3E%3C/svg%3E") left bottom/90px 13px repeat-x,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='13' height='90'%3E%3Cdefs%3E%3Cfilter id='b'%3E%3CfeGaussianBlur stdDeviation='1'/%3E%3C/filter%3E%3C/defs%3E%3Cg transform='matrix(0 1 1 0 0 0)'%3E%3Cg id='f'%3E%3Cpath fill='none' stroke='%23fff' stroke-width='.8' stroke-opacity='.26' stroke-linecap='round' d='M83.2 7.7l0.9 0.2M38.1 2.6l-0.1 1.0M17.3 2.6l0.1 0.8M7.7 0.9l-1.1 1.4M46.1 0.4l2.6 0.5M53.0 3.6l-0.8 1.5M87.4 4.2l0.6 1.4M59.4 4.9l0.4 0.6M42.7 1.0l0.4 2.2M16.4 5.0l0.9 0.6M73.4 0.6l1.0 0.3M24.8 1.8l-0.5 2.4M29.8 2.2l1.3 1.8M49.4 2.3l0.7 0.7M70.5 1.9l1.4 1.3M82.7 7.0l-0.4 1.4M15.1 1.3l0.2 0.9M72.9 0.2l-1.7 2.6M72.4 4.5l-1.7 0.1M31.2 1.5l-1.6 0.1M17.4 3.8l1.8 1.2M85.5 2.0l0.8 0.7M47.6 2.3l-1.1 0.7M38.0 4.2l-1.3 0.4M30.8 5.5l-1.4 0.5M37.1 4.4l-1.1 1.5M57.6 0.2l0.7 2.5M50.1 3.2l-0.3 2.1M9.8 2.3l-0.4 2.3M22.4 2.5l-0.9 0.1M50.6 2.7l-0.3 1.6M40.5 0.7l-0.6 0.7M33.9 0.5l-1.3 0.6M61.3 2.1l1.4 0.9M38.0 5.2l0.1 1.5M48.5 2.9l-0.3 1.6M26.8 1.3l-2.4 1.0M44.8 1.0l-1.8 1.5M54.5 0.9l0.7 1.4M86.4 3.3l0.7 1.2M37.8 1.8l-0.2 1.3M25.0 4.0l1.0 0.3M23.7 2.7l1.5 0.5M10.9 3.6l-0.3 1.4M77.2 0.4l2.2 2.1M57.1 7.5l1.2 0.2M24.8 1.4l-0.9 0.5M66.4 1.6l0.7 2.1M26.4 7.5l-0.3 0.5M87.9 4.0l-0.9 0.3M1.7 1.6l-1.2 1.3M63.8 1.4l-0.5 2.4M73.9 4.1l0.5 0.8M8.3 3.1l-1.0 0.5M38.4 2.2l-0.3 2.4M39.2 4.9l0.6 1.4M67.0 3.0l-2.3 0.9M88.4 1.5l1.5 0.6M69.7 0.5l0.8 2.4M68.2 1.0l-0.1 1.3M36.6 3.1l0.5 2.1M53.0 1.2l0.4 1.3M28.4 2.0l2.0 1.2M51.8 3.7l-1.6 0.2'/%3E%3C/g%3E%3Cuse href='%2523f' filter='url(%2523b)'/%3E%3C/g%3E%3C/svg%3E") left top/13px 90px repeat-y,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='13' height='90'%3E%3Cdefs%3E%3Cfilter id='b'%3E%3CfeGaussianBlur stdDeviation='1'/%3E%3C/filter%3E%3C/defs%3E%3Cg transform='translate(13 0) scale(-1 1) matrix(0 1 1 0 0 0)'%3E%3Cg id='f'%3E%3Cpath fill='none' stroke='%23fff' stroke-width='.8' stroke-opacity='.26' stroke-linecap='round' d='M64.1 1.3l-1.3 0.0M60.4 2.1l2.2 0.6M13.6 1.7l-1.3 1.2M77.9 5.9l-0.7 0.0M46.5 6.1l0.2 0.9M85.8 1.6l2.3 0.6M75.9 1.9l1.1 1.5M33.0 2.9l-2.2 0.8M28.5 1.2l2.1 0.7M71.9 0.9l-2.5 1.6M77.4 0.7l-1.1 0.3M44.5 6.3l0.6 0.3M43.2 5.0l1.2 0.5M89.8 9.1l-0.5 0.4M21.8 2.0l-0.9 1.8M35.2 2.2l-1.3 0.9M42.2 1.4l1.7 1.1M39.1 2.5l-1.1 0.5M33.4 3.9l0.8 1.2M68.8 1.5l2.8 0.3M64.0 1.8l-0.4 1.6M35.7 4.4l0.8 0.7M26.4 4.3l-1.3 1.0M1.5 7.2l0.7 0.7M62.3 4.8l-1.0 0.3M34.4 2.6l-1.0 0.9M64.9 0.6l0.1 1.1M70.6 0.5l-1.8 1.0M80.9 1.0l0.9 0.5M74.2 4.1l2.1 0.3M50.1 0.4l-2.6 0.8M9.3 1.2l1.0 0.6M45.4 6.1l0.0 1.4M22.9 3.3l-0.7 1.3M58.4 9.9l-0.6 0.3M30.7 6.2l0.6 0.4M11.8 3.1l-1.1 0.5M55.8 0.6l1.1 1.1M67.3 7.2l0.5 0.5M5.7 5.8l1.4 1.1M50.7 3.5l-1.3 1.3M14.0 0.5l1.3 0.2M73.5 0.3l1.2 1.1M61.1 2.7l-0.8 0.9M29.6 0.7l-0.5 2.9M21.8 9.3l-0.3 0.6M83.9 1.8l-2.2 1.4M45.8 2.1l0.5 0.9M40.0 3.2l0.3 1.7M21.4 1.6l1.8 0.6M87.1 2.3l-1.8 1.5M52.5 2.4l0.5 1.1M63.3 1.0l1.0 0.5M74.5 2.5l-1.6 0.6M55.0 0.6l-0.1 1.9M78.3 2.2l2.1 1.2M12.8 6.2l1.0 0.3M0.4 5.2l-0.0 1.2M86.4 8.4l-0.7 0.8M31.5 0.7l2.2 0.7M10.1 1.7l-0.8 2.2M86.5 1.7l1.0 0.7M37.9 2.9l0.1 1.4M5.6 0.5l-0.2 1.6'/%3E%3C/g%3E%3Cuse href='%2523f' filter='url(%2523b)'/%3E%3C/g%3E%3C/svg%3E") right top/13px 90px repeat-y;
  --w-snow:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cg fill='%23fff'%3E%3Ccircle cx='249' cy='246' r='0.6' fill-opacity='0.15'/%3E%3Ccircle cx='217' cy='191' r='1.2' fill-opacity='0.22'/%3E%3Ccircle cx='158' cy='158' r='1.1' fill-opacity='0.17'/%3E%3Ccircle cx='112' cy='102' r='1.2' fill-opacity='0.45'/%3E%3Ccircle cx='247' cy='141' r='0.9' fill-opacity='0.21'/%3E%3Ccircle cx='9' cy='7' r='1.0' fill-opacity='0.23'/%3E%3Ccircle cx='99' cy='232' r='1.0' fill-opacity='0.30'/%3E%3Ccircle cx='61' cy='6' r='0.8' fill-opacity='0.17'/%3E%3Ccircle cx='133' cy='260' r='1.2' fill-opacity='0.18'/%3E%3Ccircle cx='232' cy='207' r='1.2' fill-opacity='0.42'/%3E%3Ccircle cx='198' cy='205' r='0.9' fill-opacity='0.44'/%3E%3Ccircle cx='250' cy='42' r='1.3' fill-opacity='0.36'/%3E%3Ccircle cx='120' cy='138' r='1.0' fill-opacity='0.43'/%3E%3Ccircle cx='130' cy='216' r='0.9' fill-opacity='0.41'/%3E%3Ccircle cx='234' cy='120' r='1.1' fill-opacity='0.42'/%3E%3Ccircle cx='188' cy='127' r='0.7' fill-opacity='0.23'/%3E%3Ccircle cx='182' cy='43' r='1.4' fill-opacity='0.21'/%3E%3Ccircle cx='237' cy='80' r='1.5' fill-opacity='0.35'/%3E%3Ccircle cx='131' cy='135' r='1.2' fill-opacity='0.31'/%3E%3Ccircle cx='81' cy='54' r='1.0' fill-opacity='0.43'/%3E%3Ccircle cx='162' cy='20' r='1.3' fill-opacity='0.36'/%3E%3Ccircle cx='236' cy='50' r='1.2' fill-opacity='0.14'/%3E%3C/g%3E%3C/svg%3E")}
:host([theme=winter][wtone]){--bg:#9db2c4;--panel:rgba(190,210,226,.26);--panel2:rgba(255,255,255,.12);--line:rgba(255,255,255,.3);--tx:#fff;--mu:#e2ecf4;--ink:255,255,255;--s1:118,145,168;--s2:118,145,168;--s3:128,155,178;--hi:#fff;--sheet:#7f99ae;
  --teal:#7eeafc;--green:#86efac;--amber:#fde68a;--rose:#ffc4cf;--violet:#d0c4fe;--blue:#bfdbfe;
  --zb-ok:#7eeafc;--zb-ok2:#cfc6ff;--zb-warn:#fde047;--zb-bad:#ff6b85;--bt-ok:#4ade80;--bt-mid:#facc15;--bt-low:#f43f5e;
  --w-rim:rgba(255,255,255,.5)}
/* the page: a night sky with a faint aurora and snow (dark), frosted blue-grey haze (light) */
:host([theme=winter]) .app:not(.solo){background:var(--w-snow) 0 0/260px 260px,radial-gradient(900px 520px at 50% -12%,rgba(56,189,248,.2),transparent 62%),radial-gradient(700px 520px at 100% 35%,rgba(45,212,191,.1),transparent 60%),radial-gradient(800px 620px at 0% 100%,rgba(37,78,140,.34),transparent 62%),var(--bg)}
:host([theme=winter][wtone]) .app:not(.solo){background:var(--w-snow) 0 0/260px 260px,radial-gradient(700px 420px at 85% 3%,rgba(255,255,255,.45),transparent 60%),radial-gradient(800px 600px at 0% 45%,rgba(255,255,255,.22),transparent 60%),radial-gradient(900px 700px at 100% 100%,rgba(255,255,255,.25),transparent 60%),linear-gradient(180deg,#7f99b0 0%,#97adc0 40%,#aabdcc 100%)}
:host([theme=winter]) .a1{background:#0ea5e9}:host([theme=winter]) .a2{background:#14b8a6}:host([theme=winter]) .a3{background:#1e40af}
:host([theme=winter]) .aurora{opacity:.2}:host([theme=winter][wtone]) .aurora{display:none}
/* the header: plain white clock; white on the frosted sky in the light version too */
:host([theme=winter]) .clock #time{background:none;color:#fff;-webkit-text-fill-color:currentColor}
:host([theme=winter][wtone]) :is(.greet,.clock #time,.clock .date){text-shadow:0 1px 10px rgba(15,40,70,.25)}
:host([theme=winter]) .chip{background:rgba(30,58,86,.48);border-color:var(--w-rim);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}
:host([theme=winter][wtone]) .chip{background:rgba(255,255,255,.18);box-shadow:inset 0 0 10px rgba(255,255,255,.18),0 6px 16px -12px rgba(20,50,80,.5)}
:host([theme=winter]) .chip.warn{background:color-mix(in srgb,var(--rose) 18%,transparent);border-color:color-mix(in srgb,var(--rose) 50%,transparent)}
:host([theme=winter]) .person{background:linear-gradient(135deg,#38bdf8,#a5b4fc);border-color:rgba(220,240,255,.75)}
:host([theme=winter]) .person i{border-color:var(--bg)}
/* the cards: frosted glass with an icy rim and frost in the corners */
:host([theme=winter]) .card{background:var(--w-fb),var(--w-ft),var(--w-fe),var(--panel);border:1px solid var(--w-rim);border-radius:24px;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 0 26px rgba(150,205,255,.07),0 22px 44px -24px rgba(0,0,0,.75)}
:host([theme=winter][xmas]) .card{background:var(--w-fb),var(--w-fe),var(--panel)}
:host([theme=winter][wtone]) .card{box-shadow:inset 0 1px 0 rgba(255,255,255,.35),inset 0 0 22px rgba(255,255,255,.14),0 16px 32px -20px rgba(20,50,80,.55)}
:host([theme=winter]) .ch>ha-icon{--mdc-icon-size:20px;padding:8px;border-radius:12px;color:var(--teal);background:color-mix(in srgb,var(--teal) 9%,rgba(var(--ink),.04));border:1px solid color-mix(in srgb,var(--teal) 26%,transparent)}
:host([theme=winter][wtone]) .ch>ha-icon{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.4)}
:host([theme=winter]) .acard .ch>ha-icon{color:var(--rose)}
:host([theme=winter]) .ch h3{font-size:16px;font-weight:600}
/* status pills in ice (the green "Online" turns cyan), counters as round red badges */
:host([theme=winter]) .pill[style*="#34d399"]{--c:var(--teal)!important}
:host([theme=winter]) :is(.ch .pill.cnt,.alsec i){display:grid;place-items:center;min-width:24px;height:24px;padding:0 6px;border-radius:999px;border:0;font-size:12px;color:#fda4af;background:rgba(225,29,72,.32)}
:host([theme=winter]) .alsec i{min-width:18px;height:18px;font-size:10.5px;padding:0 5px}
:host([theme=winter][wtone]) :is(.ch .pill.cnt,.alsec i){color:#ffe4e9;background:rgba(225,29,72,.38)}
/* the tab bar: frosted; the open tab in ice; a tab with something running only glows (as in the classic look) */
:host([theme=winter]) .tabs{background:rgba(18,40,62,.55);border-color:var(--w-rim);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 14px 30px -18px rgba(0,0,0,.7)}
:host([theme=winter][wtone]) .tabs{background:rgba(255,255,255,.16);box-shadow:inset 0 0 14px rgba(255,255,255,.16),0 12px 26px -18px rgba(20,50,80,.55)}
:host([theme=winter]) .tb.on{color:var(--teal);background:color-mix(in srgb,var(--teal) 17%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--teal) 55%,transparent),0 0 14px -4px color-mix(in srgb,var(--teal) 55%,transparent)}
:host([theme=winter][wtone]) .tb.on{color:#e0fbff;background:rgba(126,234,252,.3)}
:host([theme=winter]) .tb.on ha-icon{color:inherit}
:host([theme=winter][wtone]) .tb{color:#eef4f9}
:host([theme=winter]) .seg{background:rgba(0,0,0,.18)}
:host([theme=winter][wtone]) .seg{background:rgba(255,255,255,.12)}
:host([theme=winter]) .seg button.on{background:rgba(var(--ink),.1);color:var(--hi)}
:host([theme=winter][wtone]) .seg button.on{background:rgba(60,90,118,.4)}
/* rows and tiles: their frost comes from --panel2 / --line; status rows keep their classic tint */
:host([theme=winter]) .vm{border:1px solid var(--line)}
:host([theme=winter]) .vmmore{border-style:solid;background:var(--panel2)}
:host([theme=winter]) .ibtn.on{background:color-mix(in srgb,var(--teal) 18%,transparent);border-color:color-mix(in srgb,var(--teal) 50%,transparent);color:var(--teal)}
/* Home Lab: one winter colour per gauge */
:host([theme=winter]) #lab .r4 .ring:nth-child(1) .rf{stroke:var(--teal)!important}
:host([theme=winter]) #lab .r4 .ring:nth-child(2) .rf{stroke:var(--zb-ok2)!important}
:host([theme=winter]) #lab .r4 .ring:nth-child(3) .rf{stroke:#5cc8f5!important}
:host([theme=winter]) #lab .r4 .ring:nth-child(4) .rf{stroke:#fb8f6f!important}
:host([theme=winter]) .rb{stroke:rgba(var(--ink),.1)}
/* Zigbee: the button to open it in ice */
:host([theme=winter]) .zbgo{color:var(--teal);background:color-mix(in srgb,var(--teal) 12%,transparent);border-color:color-mix(in srgb,var(--teal) 45%,transparent)}
:host([theme=winter][wtone]) .zbgo{color:#fff;background:rgba(40,170,200,.42);border-color:rgba(160,240,255,.7)}
/* light version: coloured words read white on a stronger tint (the mid-tone glass is too close to light colours) */
:host([theme=winter][wtone]) .pill{color:#fff;background:color-mix(in srgb,var(--c,#94a3b8) 40%,transparent);border-color:color-mix(in srgb,var(--c,#94a3b8) 70%,transparent)}
:host([theme=winter][wtone]) .pill[style*="#34d399"]{--c:#22b8d4!important}
:host([theme=winter][wtone]) .tlk{color:#fff}:host([theme=winter][wtone]) .tlk.off::before{background:#f87171}:host([theme=winter][wtone]) .tlk.on::before{background:#4ade80}
:host([theme=winter]) .foot{color:var(--mu);opacity:.8}
:host([theme=winter][wtone]) .foot{color:#eef4f9}
/* the pop-ups: the icy rim, frost on the sheets' bottom corners */
:host([theme=winter]) :is(.sheet,.toast){border-color:var(--w-rim)}
:host([theme=winter]) .sheet{background:var(--w-fb),var(--sheet)}
`;