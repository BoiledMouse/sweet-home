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
   icy frosted glass, cyan accents, frost in the cards' four corners (the owner's artwork, as WebP pictures) (painted as extra background layers, so the
   Christmas decorations' ::before / ::after stay free: with both on, Christmas keeps the top and the frost the bottom
   corners). Only the look changes: the open tab, the status colours and the battery thresholds work as in the classic look. */
:host([theme=winter]){--bg:#08182a;--panel:rgba(22,46,70,.5);--panel2:rgba(190,225,255,.05);--line:rgba(190,225,255,.14);--tx:#e8f2fb;--mu:#8fa8c0;--ink:225,240,255;--s1:10,26,42;--s2:13,31,49;--s3:17,38,58;--hi:#fff;--sheet:#0f2639;
  --teal:#5fd8ee;--green:#5eead4;--amber:#fbbf24;--rose:#fb7185;--violet:#b4b4fb;--blue:#7cc4fa;
  --zb-ok:#5fd8ee;--zb-ok2:#b4b4fb;--zb-warn:#fbbf24;--zb-bad:#fb7185;--bt-ok:#2dd4bf;--bt-mid:#fbbf24;--bt-low:#f43f5e;
  --w-rim:rgba(200,232,255,.22);
  --w-fb:url(data:image/webp;base64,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) left bottom/154px 96px no-repeat,url(data:image/webp;base64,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) right bottom/154px 96px no-repeat;
  --w-ft:url(data:image/webp;base64,UklGRso8AABXRUJQVlA4WAoAAAAQAAAAMwEAvwAAQUxQSAgjAAARCYZt20aC7et37u0/cNL7B4jo/wRAmraNBxm7BNZ68KkxCKfbuEUrErCEO4004UE+QgJhzmL3m2Ih0jlLkSTftZ4oxUFnBKCUUk4RtiUYAloDUCIuk3AKLG4mN6bhSRc7K+URrn/CizEe4k/FN+y/Aqb/IFJ6A8n6AnUwbtvIEdV/2bt7OXwjYgLQsXa3UUUOHqTKmU2d/0Au+XV8GT/g2/LGtm3btu3NFLUAZiweAYhb2u77cZzndb/395z34FyOgyIdj0MYKlSGmnwUm8fK0P/xwkSlAmWoSKeXYvdYKUJQk1+CmlShEAV4KB6BwtSgCHWIUFwKkOmieAnqUIBfoTqUIQCfRcQETAAW9/+eW3KkyTkn5ZxzzlE555xzkobnwHLOOeeoHJVzzjnnnHMmTlv4mZd6A/9JfHTBa95qPqiajy64C7AKmVfx0QFXw+eiici9gReUvIACj8xbxf0HLXNf8G7AqiW0JqLRkY7MR4685Q0c6cq8dSfxVnPrBWVuXfAfXqoN/EE1ty54Ze7aQhe3Djgb6NpCyws44Gq4mw9q9QIeUBreutIjc6uXUDK3rvTKvFVLKHkDB9zmVi2h1WjyC665dblR1QYeUEaTL3hk3rWFkrkPOBrezQeVvIADrsytzFvN/YK7AeuCiJiAv9Wb/wEAuLM7/1kFDO42z+/+Hu/67vK7uau7AEyikQA/zTCGjYvcz/zoj3XzbhcAMUEcK5h/So04EOAA5HepCnYGYFYYdSD2pMTqJXIggocyYIwRCDPIq2FWo8SkhogIYPUM9qwAAcpgKCtTJU+jooGqNU6UaayPfSG+tqNTP3ABDJQQ7uVhHvFBH/gB88HB4KLIAeRYWACwOiYIDJEPEWDIKRwrK8MzjHGaWacwJEYAhhixgLKAxSgM1AAQAwAKowxhCEOMMkBMxELKHPDjYHiBtUree/eTZINnm/4EFUX6nXi+n+f79zx//n5+/378/vR5nuT7O0/aPPFo8zQPFUJUqKDZnTvDYOYHKRhn4e7zUZ78SR/snlkBVvZs1Tmi1Bn1hlRFxEaOACUAHEjBZQjf+X2gKIoC38O9tlKWRNg7Yg4QDmoA5gD4JAAKo4aNEW9U2CNIKqQcEH7YacySGrLkJE1dabI4TVsiTjh4eE1/6HvS0pJPf09b30nT333//nt9x3ekT/2eRqTR0GjIlFSoWEu8WvWDtoU55MNDPcNTpKxUMhmAEUSt9LfuK0GRpn3ZWqPW1KxJwF4DccsX31/5tu9deh9f9O0MclFt7UPqNz1sjPm44B+sFpxAPABjnAS4kftuwsMaEkFRSUUiyThNxOdKrmY7nVotDiWri76ls/AjU/ngA3z15wNCJkK4p/lsmj7jCwROCPO0nmi/9Wnim5qmnj6h0mmoqOIRVKALccitsfYHGBhS8wjP9ljgsnTGqSF4S9Jp3V/1EyobnqbyOTX+6O7yR973FZ93xFk+T9Lgv/I76pVquxVbq0lIUKQEwb1N3f9L/EA9/7rvpknV0nmjBhATXEQbTr9fhBRcBlhP1f6Jrm+VWmvm0u7TLb17v58PxjqyikXs/sBlS+m7HvUJ2p90NrMqA/LgjxfgP2IRChaOtYKH1glPbEto0FCKaCgC3axx7jCMft1a//D4x1e8GGwluAgAAb7eK1tfg2u2CnfJb95b9tdMZ8XDPcsRzfd6gb3pTELxR34qxSaIEYqdAN6zMofGVa74Da47VqkuK2GjzKbqJCKY6b07D3GSQyuFFQhLfaRGc99qd+eSfO4n+6f6MvtcN5xbOZa17HGVwT42wa7dOfklnhkAC+cPFKqVuQSqAAsqeCgVGpoiqKCdCiWoXWcJTrxc9YNOnn/2H//nsD10xUWmKJPEl6nX7kOnZbSy369+uqOXYemXhl0f9LQTvROesmLcllB+4xeP9Sx5CRVOyauBspHyIZ5o7Uxou2KxUaFkZXl2UeMBjUaWnjXoB+xY6VpjnEvTJntllwxuKJeNXLD1vgfxzi+/5BXzh//4C+WeWcjBcgCrAxhQhSmdWAchAAxFIJAKNEqgglIC3SixVmxPzivr/BCn/vHf9o9UNDfgbmNyCOtGBFHm5+cbyo8ztHhIdeLU3vFrR7PPfheCPC7WfOajP8ZAt2jHsS+pbMwVlWofZ8LQ1Lprjhy7YELujQ3wq1vzc83axNou2Cef+GGdxKaRK2vIT6y9fesGL7P+XQ9+Dn7NZYln35z4n48dCgoQFOfIEFKAIQxhMKBgYSiCKlGCiqsGqtYogYp9c2R5vTPGF5tzAux+7IGyFFUkPhz36bvqxQHjTa3smO0fmuqbmI5OX1y2kLt9Xz/b7NSjZq/ztVMfcJK3PnHepq1Q9nim834b5x++f/fP/9/OnV6I0twEeAxEKNSJsGck/9nf8f//Rc43nT//k3/2//XOevn3fo/jXzr9u/7Pf1jjr0/+g4dGTtVUyIltAxWoQjTQ2D6oQDuFPAdRU7tCznuq1a86R0Nu6SFg8cxBpPTxvsHSdzZN5unwSRunqnP5QjW/6N/Wts6bmUv2nPVNveRqxD03Pu+ld8JoHIkb2d07alX21zn5Dph42eVeyFIW+b6FeaQAi8hB/8Z/Ec/5Rk2+/1IcevNNqyeuW/n7qqHpUIUIdEo2GmspQgUVa3OiBFprVA6hEDfEO2ugPwAG9s2wFxGKstnZDTUcf2whDzL+cWO1gKlyfiWWTLgPWWOLtfsm+iYDxc3m3Fg7Gsym3KEFnXbUmBIykCTF80RTLj36mK1b5+etq1zpojv/bOtgzmLHNp7vf/kngu8jHI+ayIsX+U7jPCbICbE+TlCyrFUIFSonUESJtZZQBDrNiZeO3Cnjhw0zTcB5ciGdWj926BlobT9YZKT/FgPTttdXn4+bT+IuMGsasYrppsKVA79KEDPvfs8b7KXu6JGrNE5jy0X6+4MGadUtbFhYyajuWhVGtm6ISOLZHf5/fhpBocAKhxR/pB0VBLUGNSXWoogidEpQAiWINc4mthXXm3hn6de0PQdFcwQU3Ehtfnr81qOFyNYtooMWTdRb3RGkZaWzY/m2846nsf/C/pXNlLPhD58bAODxGu5FpzUvj1w14Ptmq9bnCiCbegCoZTZtKTMQuuEbLUINQFhZ8I0ERexLnNh2kxMlJ2oNNFCCqjW2j325UWJ/cm86NW/rsjfQHBK4Nbx6xX7DBbIsUrPKNEuulVQWsjc3IWkUazZSQTZXEwNqPKslQfl6my9+kZEyn1sxxPVGQRqPpzA8hIMXBjME59wz6SyEAmBUgQRFoKaxr24QFIHn5IiKbQU1sc9J53HZqbgRV3KrtvOmuxrKCthkSdS/ebFROJtKNm1X7BfKhnE9jXv5wcHuTeNebFP2Kh4KwCkRMm39wxjd6nnZNeufdsPJxIl9Gk8EqmAIg6FGlQEBA2oNpS4ZDCVQxLbT2mapnNg2thVriW3VGorYF3FZ4vLEi1OqX1AYaPWSVoAwf8QjHX/GExIXrbLd35g7+7PQ0Cimuo0H1lWHctsnaYdTeKMAs2UiwBSvO57QS+0fby/L0YPOvrV2n9/TbwUFM6CKc2QFcA5Q1BoOBgNQBCrWUlNrljIVFLGt2BaBqjXUGuiouNu4PnG/vnxAwXtPVguIcG0mWFdzrHFl6Mz6CUfMA6U/++N//4/+xb9z1JWPPS6zYI/ogyGOEMUE+PW1xfXSGzj2mMdcmlr2zKSaCKJTBO0iTnKI/XNCEWsVwomO5xBrR8X+OYJOzcMJVWuoNbYlnFzUiyd3Sr9oMAxvefwBqwokea/tY24mzkk37DpqascNyBZ/PI//91/+Pf/D9c77jMd2YgGPPEDJQvKehZpRP/N212jFQ+WhJx8rhcB4T210Yal9cmLbOFnwWFtTa2pqDXS6CHSJtRBrrZtnOpoT+0K894j7M754rH9odsZEHXGfNb7ZPGDTfhwBTgfm5+BW3XqiR98P+af/yf8xeNJ5D5kSEGkehwEQo5eCMVk9dsOHurR32qbi1FfeEosqq5QUtSYbSpxAp8RatQZFXBdxXWtQa+yXIlBiX9t48exOvFjmi7ZTv3xp7GXsfCco0pUXdB2xzKwWYgS7sroQjX85Ulv07CzSeHjOASQ9ciqNjScedoER61q3eIe/me6SGDBXtAjiBCW2ZSq2hRIosS1yxGURl4XYdkrto+KypojLGodYT7xeP+I5fzN/bVaEYuORa4LK8TdfOhSl3qhVo+Rsw0H6LdovUIKS3y0FQLBpvxWI3wN9rUSXT7j6thWlsKoiWhH7xwl0Ki67qTVK7LvEvktOXHYRl1X7LBX7WuO6hro88XqHfl3FETlzEuquWN/KGFuf7KhtbJQVIIZxxG3aJgAzk3I1Gspwldh2bKZeLon6q6fp8oPT3adaIhgDbSVQgZpCbKuuQ8V1ybItxN2aEmvVZU6odVeI+x11doGTe0X9iP/pf7u2rKcDaJnUwyWCra1dK8YVAByTwugjkVAlIlY88fAAWNOT1oyB1cvmC2z+E+dpwxZe+/8pwMwqQeOyiH3VdfC42bjsEkdcF+LmnZzQKYJOp29Qrt46Uz/kX//3/5v6grXkyA8E5VTSxFc3j861y8KyEsBpJX2EyIKUeRqhQJHfcqIaLAP+WrJfICrL/todxQorODTWEpdFp9ag1qCmiDs5cbNTxM2qbaAQa21zwsmmoxiF47znBzWoHJKNC7ZtagUbByNzN5wMpEh9GqctjnvtoqhPjVdUoJp4mj6PaJ9IefKX6ffJeYx4/q3/9R/9j//2f/vdRKVMY1tdtkF3l4+7RU5cd5S4X7XmRKemxPVU3CxTmCKc2J/c6LT9MVCPj9fufHUNB082It8ZOmVsd0wpJ6pGJTBFxjaus6lQRhn00SJCgkzlSKe+/+b73/xL+02jQq21fzbidpGLQuy7EzfLtG7GtojLjtsd2xJHvLej6I9gMDeSqfSt7w34WG0AOqF61DNHRcWGLBeGDz5IWHn+mSFR65BG2+RpEkqlUwKt9buhQS8QCrEvslx2EXdLTqwdOrXWPidQxL5TPPd0upBDnLyjpn5UU7/10epw0PqsFXPqITxcGTju9Cv7stg2G813I9O1aTm3eTENTJpCWyip8shBqhCi0VAKQcV1l7jsFHHZXU4OOYG6WddRa1x2UK/XPgfBkauTHZ0fxABjccJRcDNNZ+JUM0nral3x1BdPpfMpB3Wg7OE9EJwnS4E2SeX7ESkS2wiVQ3i0EEpcFnHdBbHtIkfcLfVylkK8WK/XzZwcxDtruszXqUlPWuqh3Se+48kzpWdk0t/w1hbzNxZxuvE6q1o2Ash6a4mVKqlEGxKVKr4XFWicaHmI6+cQl93lYlvkxO267K24rBy5VVNyq6ZLHPH+Gh1Mv86Y/lvP+NBq+MGaqxAk4aIAxTa8XA7ALJ6wcbjF4hnMTKzwTX1LaUr5hgqUoBUaaxH7jhI3a0pOXNfIbDq65Fiz6SwVd7uTE9ddrnPii2s7X6e8R40xdvVFw0jFRhpFsJ5sTAMvSU0kNtFV20bH2+2iHpuIiYimUQnnKb7RoIjqVBRRcbfEvowiTlz24vW4LqZL3KzLOPHOcG4ceUeno8sPaHDoo3ltJZWDeq41ABNcYCgRg9LK+k4onVeU/X2Tw6tGK065Ud/RtE+e+kZDCarkpAgVa3Nk2Rbx1qKmXn/+EN3EGzu6icuaq6lwEOuJ+71Qd+eL1Jy+lg2cjl9j9ugZ6/IAhnqQuMgdeErZbRTUHNAIabn6vHNGD9Fa2+9vFRo6pRAeeE6sFTebP+qFooPOcpndkeOZjs6O3Ogocshys5RZxCEn3jybTk1/GCTnV2O1cpzU4GwUddmTAgxEgaaO/Kirp72OH4ycrzgXQdlalRYaFUohiqCBim0v4rqbemfc7ug0TnDEvkwRh3jnUDm28e7aj/qRBw+ObRl1ZjMCIpcNqGdPxGRMKHr571/sxHT4Zntqrt4qKqWhc6gHFRoVZEqoQIkKdGi82E5Nl5eDDorhcYiX625e66gccjjED9j6oc2W7cppOlrUjBInXaQSW0tKmg/U65QOXuT4cu59fj/AwzgmQuSpRNOHUqIEJZScQONml07NvdwocogvL9Mp8XIxRQ5y4ountPWj7z5Egvg2qASJiSpz3UYMZWZIJY1B134+Wlm5xCkkKVn2ZNCisQahOVFxAs2JEvtO1ctxAh3dXL+lplPZbU9OcHKjmCLnyDk5OeR9xfhT1JVdkVyOmIjm0SusSff8/kYAyg7S87B62IsDW/iUy1FEIOYelUQ0tIgHKid4rI2brdu5qHXUdHqR5eW6jo6aLozbZZ6zmcchji9si1b/FMy84SRPtq9N81MXLjlGNHuF/iaIGYI2pxaH3Xiqb91I8iJv2YqImWOIWltSQgUqqLgshTjkBB2dTm3jjcXoDVNxcuJ+c2bTzXUOEWtu9cao6+qfAGbA7MfrtYkumxCVRD5LvDcUwP1gEFl/w0N/JVmypSBiz+poiCIeVKACnQbaUWvOEs2B8fzxnOxe7uio6ywnbnaooTC1hpOTk4N4Z90ff+oj4Ewq9enl46PV+ZotScV4rwT4OSFYGxOudcqv0XLU2XtvX900SqCBEmtchkKObby1o6MuwyEn3lprjji2sT3Ee+uN8ycV5ZDqdK3MOtsOWDjxxDK1njhlKDcnZxMC2bhRyl//njXLKfXWCxrI09CgsVZQdRlqG19YiBM/Ym2n5MCg4siJd9eLo/7EOUfvIPlXlGLD/Az10npK5NnI0CnbhrsEn2o8HOK3nsWGJIZn69EiVDoVqKDUGmofr3d0ycnJCY448kV1mZODHGscceIgL9XLo/7UNYE7s88c3jP771tccZTZcEjqmeHRfrcyIwV39owPI+mdtmrl2ElWz2FiaCA01DRQCjmhEC8XOTlZDjnxxb2xZtkf5EDgiNfrp2wMmnlfkneGBg/FnGw/5mqtuhqj3lkBEUvlwjFMmtWv85v//kvQ1FrbRgUl0IVQyHKzuxwIJ97ZQZlucrwaONnhECfeXC9ODf0ZwIfx5bUp4bLd4/2XZPFQ4VQBMFiJldX6QEoan3ZgFZaUkVlIUEGpbSjEzU5NySFH/IA7pi8gJzjZvLXLvOUnqhGGI3Ti/RcmUO3VeqsWixSGlYmUmUCAeCVWOMfkeayl4aBibW2j1rgscQSOeHt3010uHMIRR5YfsRjovenPA55Hr3bYTWRrOpqcPnYCWirTAoVoSNGkDhGv11q1RuVkWUuO5Uu7u5vz2hGXJ468r6Nzo+5O/UwD9ctV9ty6Vj2g70aHH5Dfav8rH7O8zZo2Gutfxv6gZFNU0NpGufUca3Byq7Pp7uZ0t8b+2ObI7vbJSx066Fjv/WQjnt5v7xHD/asS9/uD+y7Z2rd7speVJkOHQ8YxjmA4trGtfYq4LjnE6x21zebkxCEc4Wxk9wPX3YHOvelPxQgOWbbtRguzthn1pScvDB8gu6luoU3jIVAc60GWm0UKcVk5xN0aXdw6wYkvPfJj1Dq7fd0c9VN1gbOJPWFLOTBRydTVJ6+xQk5GD4xWHGIEBwlHN6GUsMS24n4xOvUKcoif4lf9dCWvlDdPrr+Rt9xqS3nmlXq3bu+42X7jyk+jfRwOHPuj9rGWHBrbIueFDtQ+fs71Uqd+4ixp3/b63PxgZXH7umX9CVXSapsNy1TVQDAb42Zb6yOui3i57uZs4uQnUpejs3SK0Z8U0ua+Rv9uU9m5adeh6yYGDz/m9OWBFGmkfcZwQl1P6MEgVFyWuFmmy3WObTjxp97dUG8e9dMWGTytckbD7rzZtomTB2dndl5zSd0anlZMk6cizji7g6BQ11XiurY5yMnmJ9lZ6v0zzBg/c+pO/tLkzMWW+AtdMjri8MqFfn315sIA0WqbaprGmN22CKbZVF0Wc4U48ZPsgkHfNf5KJBd0MMk37LmJb1aWX335ttGKglFdSYTYZmkYyxmPte7W3Zxw4k+w5g11PTp6NWaZZZjNzE8NaXLwusl3vnVZlQH09m3IvGMPJSbaJEJV/9A5ju05WjeToKOjyJETOPLj1Tq7FnV/atALhhl3x09O87NWbwqN0CNkoVjdIMtQ9Jk+o6FpakzPNOOoIeGg5nFdccghTk58eW9MTYd6dWi9OpTZrYMX6qdO2cjUntreDNnIwOyZPvbEeg5aTSWhzrEer5fHzeDIydl4f2fp1PXoeNeMV6emMMu4nDs/e85q3S0j4IHuAA7cRAkUagCdGKKaGkNCUI6RZZ7j1ZND/KD31FCvlhqmm6nfgGpgalu7lb722FT/ZOGIDbNCq9pJkiYc4xyOQXIaawna5Wy2R36Eujsd6ytDXU+X6TL9qwwME8zsLSan2v2UKKsyYJT7pJqkQnAGsY/dc6x1GY5DfGWngw69RU0ZwxgzM7azu5zxV75adlHUv0htgFOCI3Ee6NEnRcX53TrHeqigyII49vHVw5TpdHQ3HR11c9wcvzUZ2oibp15lvzNnfVoneIZH8PCdSPJIidkwu1gb17FkeXsxC2bUfrowdNSYW7P8BjWmvatTO5oXF4sWoYjLxnD/FM6xsW08Nce6cFCImpID8TOf3xTi8jUXrjcVsz1lj9xOxbL+Y4qgPMp5OMM5F2N9rKN+5JkxM0a/ZpZZZplZ5jdEinjqwEv0JbvXbKS83mlPDdddnZBCTlJJ47g8U9sKlBxHvqZzUdNh6Nf9lq3HBeLRyXjDwpmrF9tVa32jLYAmjbRVzB/DLJ2zedw8OeIHHYzf/GxYDZo7hn65tnHq1lOVekG5K5iSQohahqm1sS9CfGVH58KYzm899XARQjbRXZHsPfViV2+008X1c9YiRGispRXZ5GRT5IgfdXyEhlRFfX3h6N8/arB95OZulKL/wGXyJEIJJSjUiTpxO97dKUbn4kNUGBNZAifFps6S7p4xW9j5tM8WqbQihSIIObZFznHyrn29PPMbD3DZQOIypO64mw4tufpkpQGZukZVD4qqqce00aAnuzgQl533KObWb3+V7kwNbJXM2dczh606bqo3tmM4JWRacdnSoOJmiK/s6NCr+QwMh/kBlJGP1ay+dYIDLnRaNVKP8Mw8J9H0hNjHzRBv70B9oAqwxrFjJoqw2Z469veXQFQZTWmbKvMU3cRanBzx9lrnYj4JVkE+s7Kos9qUkt4tb77Ov/9V0+TPqbiMhiLU/Xhzp4NOfabEa2+wNuaYIOV4dIqobW6dqIeqCo5oRfzANZ36UAXSXDtMa3upuno/7ajMtrvTG3b/3oxUNIIZil70y+jUhyoAyrFiamibZUOzVKzeYcVj3//0N3mqalQ1DdT9fElHTT8SOAa1ZcdNNzpofmRn3++flGDY5v/iqTXWWBtrqC7x5o6O4lNhVQi1++esgJP+6y+5w80Cje8Y/e/O0AmPlKHOEqoh8QXqo2VFmO4VDiwO86srr/hLUtQ7p/3rf5BRFCpCodZ4d0fNZ+OYkS20eimcAYTbu4Z9Wk/T//KPp1r7tkGI/fH+Ysrox6IKSG7rlgAiYgqOvff6T4OGNg0UdS7eX1OjPlsCozs4ZODUKvRp0/TJ05QITF0mm8gbOpjxGQuaeZkhUlLm9JEklRaFFslyHV898+EYjZZMpOzABI55IlLkERHEcdnl9ZqL2Xy8hsNv/GvaBnsYSPn2UKoKdRoktnmptZ2aT4gdI6msmqCKqCpBU6qZxLYqD9Q+Xmxdjs85qVy10mk5hUKDb2s11bh9dq/Wfuh8SMY4Qa25d+dZ2gpAtZqmxTyOdBA62eSF2g/qMxaQ9wvP5G91+HXXtVOHbUQ98UhqXNYabx41nY8IwmUZTSTVXWMbagQWoQhVaDXL/rytQ33EJqtU4z1H3ro93btFI2KhKUpECOIgWZp3MbWfT8dlZR9oaNf1r3Dhy0OUCbKoUqVC0Xq5N6Y+ZdettOv77987rl4ArFBNlVLbmlAYXzv9kOBsddv8r77wRCOwV2ia0Ho0E43S42a+wnxIAkvLdtljXlA8oIxCyIQSRhKEUl87GPPpgFqY2tRonP/wfgEUa5VHbFu/HA2Uo3iqyJazKoCGVKhSa+/kXUM/KiY4H2Q6VwOw2BbSLAm6qTePzXxKYO9czcUIABhKaZpqoOVQwXjzWDv9mBSQJHh4QAGE2oZSt+uNXbY1uswHZFhlOhNfJaPKShJNA6HyRDf6hm1RHzWxqRm0VimYFVoCDVov5pV2Qwe6zCekYDQRVW8dqQoQ+zEaSG+9eaZMh+7m01F2MBFhbNF5sPpSTR83c5DQ17qM/aiPWZ0gEUzVHUMBSa19lopDXR65hRmj47M26lilGw3bwAxGkIhRiiYmuzjeOT5tBZxEMPNRC1BATT2UbF7NO+rzikUS4/lP/25ABay042jQkU3PMvHGMob5qOAl35rZ+sCdttfBgFCBUKeLLCXnJcb4uCkMbh/MAg64dcYASlJiH2ugXu3F+MCjmZm5E6I3fpN2xAymFdVu7taaO9NNfeAc5dmOd5T/63OeoUjFNlq583rN5hNnkjyeLTIGKZSVoOF4eV7o+NzVSuZ7CD2EaFVIFBUtqi9QMx8aM0fOq5emoYYePepyHJgXxlDzkYHZWwZSqFpDIJ0gYfSFtTM+tDSdXqmsQsojFAa1b723n5nCDBULHse31Fohqi7PYd5Q6jM3kDWXT3NKVBAca13WF85nBkIzSQm1bSoi1hBM8paOmX5mYvwZV1luuWkogdK67jmUvDCoz9wkvZjHSaCoqsuzI95Yaj40ybDjry+cIYjGNrvsEkVuFMPohxZMTBe9ZOZJFVI9iujmYMTNoVo1H1rwtcGmRWptekQoh6CYzrmDQX3qZLyPLBhRJGMY14V648zQzwyAV69YK3E8Skd0GXSmr1HMfGoMcFNrg2g5sY9RudNNZ6hPXBXEqoioitpWbBvU/dHqtD50BoQNoOqx7cIh1HtnKDOfGYhZFWqbEpepr2wZ7YemEDBzo8Ep0Qpy1TcMjA9dlbsZGFRJAkUa1/NKraMfG9nmSgGihFIdr/aV2ahP3TizeRWLqlBj7ZKlm3llHR+93dYHQilRta99UHHuVT+5wL3z77TgaZIekSyxrZu5Nx3mYxMdO/OSEaMcUqjbQYVzr2N87q41fv1RKKoR+wrZodbcW+dzMxaBlCHRI2pfN2cczp1+empD4hjMkRS6cW6okDtj5qNjdQaqSOMYDaRN7mzPnWJ88p59rIbFE4+1LttbN2uYj44ssi4zqscP3BrmYwOX0yNkNBJVWnqV3MjV6AyfnFI51okUegiBENS+m3N183Nj8u0KGBI06m6y1Ouj89HBkoKUe7TWUkHdzL1qxxgfu3qLc0wgWnfPZmbcH/SzAymYGUeTWhNBk2xaa67KGJ+8kiUAFCFab30Q+xr64YEUBECpfYPuWhycXaet8eGnjPM0tc1mG45tx8yM+ezmn//N46nGE60c+7MZFS+3/fC+//z0pDi2Sajb59yo+gXYpxGJJ0r0QG8lNy7n00uUo0dts5Abdzvd9MPz3T5tCErtY23JjTKq5tPL87hshdCKm+csHWsN+vE1STxhOPXGZNnWTP0CjLUHlcgbXu+vgO9CCGqfTftCpxi/Aiihw7HWvsgtnWp/BbSNQnkEc8GQG53C/ApIKEoygd6o45aivwCSBtq6rDhng3PRoX4VJm1iRrTHNkI3sls7+kugjwRtIJtz4p316zCF1hr7oEuSGzr9VWCDo0GXu8f9Mb8Gqjt1v5uTqzJ+GUaq9WScWzNCzsWMdX4R9CFl+iTL2bVOyIUy9YswjQwErbtxexa/DENJeo717Mp5gfbXQftoDsLYd5DcYsyvg0StQXdjPX5drOnzQN0cQm7pr4O2D0Os2VWt596vxAR1UJclCfJCfxkESqhkh+N4sczMLwK1BuO4nXfQXwRpI9A4V3HcbdWvxdQ+kk0ht2YwvxIeuukfzllqPbfo1C9EVlA4IJwZAADQYQCdASo0AcAAPkkkj0WioiERfASUKASEs7drnvw8Y/iyDk/suMXUsL3YryAzc7orfYB/AGpj5u0xwIlC/Ns5vsTQh6uflvI/sAfHv0X/2zdgeZX9c/1V94/8YPer/YfUA/TnrXfQS/XX07f2j+FX+4/9H9s/gH/lf9b/7nsAf/TSAPknZB5/fk/tXyXYmve/+u4ieAp67/0v5ee+LDicKe2H0T/bei52o9J/tL9Ev2AfzL+ff771p/53+c8h71b2A/5H/Wf9d/mPyP+Uv+/+873JfVn/c/0H5HfYJ/Lf6L/t/8V/h/2a+cn2Hft/7Gn6p/f+BU/f03Fltl7X9X+QTGXsse75WcsshJ8Ke/cu0TFi9Fe+wiKDiyqarw6h5k1ye/WHe760cz1TrdYSUxqxiarc0QMU8GSWQEL++SK7fI/Q8bOLdoDn1hRxutEEbeDbFw/c8mNWcG7/L9pqyQIGOkQ0u0+K2b3RoazP1zioBoBMF1m4sBfGsy9kTrRpt77PW9frLbYspet0OfOrATw9/eTEnQVsYZDoqyVJNZKs5P4P/1Ua8dbPT8oV4Jdwd3YjNERyL0L0sNuBW/+skrgoIAaidTtQtGXvEf0TNffmiligrtXPYWDXVle7FO898pyGfqWD5ScZQL3hmDHVtDmEanfdXwNB5FaDUZbqydf3Oo/aYmvq21jp4p8Ml1X83iZBFtWeYTdBpv/ca0oOVQoUNueay71Jo1ANj5io4iPyucDpEXbnLZekphmcCJw2mX+Sf/FCOkA5TmJAa9WuoL77dMqUk9MRXQrZ2Z0NsFOb67p3pTfItKYnMFkFWzBoT0RbPITRdbq02UXJcmtY3WjPyOT58+0cOTj9Bf8dDbtRI2jne7sDbL03ydF5ARgr5VobfYpXDKJbOpYEHIybB8nReTovJ4rzPk5+wE+zx2dmoGAiHQy9N8nReO1ddiaZDCJR6qGJyVJmS7mTS0LTuN1rG61jdTfB/XkOyieodVrWunBSu+P/Dc+oIfUEPqAcu7bPxFS0khDCp2Iho3+JDZElya1jdaxqgAD+12S1xeF4FokFUu4/CTPi8ntONWUepNJ1PlSWAnuAmZp50Gp0Vx4DNxG33mb1F5lwIuV1D9ej0ubPCbuPeoR/9V6Qn5cYEuBYB/BqKGH4NA8tZpOOQMHWFnVq1JmTqpVEKbHWBEWbrEutOKP/4z/uv9Plu9RG12Gq7//HPl/svneEZV+BZPGp5osVLtJQD4Sbpn8Gpi8slXKoOLlR3/Y/8KR+NvRjmTdDJhTvOaZrEbXhxDHTqF/XUNQgYmf99Bgn3EyT0Yp527pUSN0MJZJK/U4KpRcM+2k0XTaXe2Yg/FLVCWlD8fVWj/Jr5K34cbcV0MVRE+6gPj+gX/8dvhjKJ/p8v1X53wrhAu1IfoE+eNGoRwDk537mNmfioNwjDxdSDpiVsAnxWDn3ABryTen0vCefMVoQhnuIgaUK2ZEZZtyt4tWi7WN+vfBBfhBBhXuVKczHLOTf/IjIHUG1iDkVPGAr36kB3mhAPirge3g7LUKQdAAc29swoH0pi2vV+TH4k3nAQoNfPxvpCVwIw4UdbjNFBoIHjnYKJ/TAC5yOGNq4Xh2rTS+renpAHavgmgIP6UlV6kWXUp2aFIFRHOwNGm7L/Bvf/o9JXhMJnW1YUPsL5z3MvZKY85h5PNqdYiXbFrbe4dcBINBG+x39Y+4rmoFEtsDjMeOHSWLuAbBT95m8CD93Oa1fOUKLWO9137Ee6nQkdBywSVQg8H+p+vzV2YdQS1Uw8cQzb2f5u3Q2/F/w4WQOM2Ksz+QaiDKsvZybCwZAHIF1DtUnCSjyz2fUFBRKyY3N+W1qfx3pdW8Pqei+oFT0GG3UH0AywjXR/7dKgPbpcZJayeFBgTNw/7Vz+9+w0sAQ4uuqcw+yXn2cvzIRIz3d6pBeu4W8Fyzar+dkQxkCG+O+vMhBZkzew0/nfOqvJPK3YSym8k9elInkHBfGD39YCkhR925bTy9by+5jKv97rh9iNq3dWK6nGamv+H7TIMQ1UmZVfcugGGy3saFuOZnJQJhKkHc7BHmZz1YOq6MA1UJM4jyhG+Wrrjmvp5AMk5HuJREuOrzlfRvmfMi8nmK5vGAhFBqNO+57VWqmGkuGMxrtrsuLlLLxKbH0qTpBvVRbsICWO9Asj+wfLtqWExulZ4igpZ+fmuctqw3/VfJ5qxPltP9DNf+JDNj56Cr1jGg+V0b1NXTvtt3fmsbNCgFsUvv3TpImRQZmOjlarg2MnBfQ6p/YQ5VnVGbiddV4rzYeRSvHBjE+UgBERz16p7XEH3kvaZ2OvauMLH6StBuCJirP4eH/Rnc1FGl6IE1TwywUxbF/n3ZUUHNWvSc0wtz/stq0kPS/AQxWowJxL7S180MaFiUtrPPI9I+4Qi8Lrlwfd9B801VnDTTOGzD+gpOWrhAPCTc1pi8ngA6fDnK9iMT9W78+pChnagmIjnwH+kso1DUpV3yN666tLrJpAnosE+vI27KpKDdu6iMxF1HqNpUnVQahsY+YGK7mH6WR/i3dp/4JHjoQ/b/zFH46gFhUOfiCnzCrzKD+BrAccpqOqxqXaFaDsGZgw+ghMLW2jSsJJPyvwh+mAU1ZCjc6jtQHLRWGQqdNBvBtWors3FMp5QOOhq2iNd08TDaFDeOEiaTjoVoYm49BByIFCVfzNBde6FZ4gvyb7wdwPLxe8iw4SAaPVu8vvlKjy4CXu8UbqUyRVc0A4RC+X7fUVTgRToP7s12AKnaj8DLCwMI/QMqhKUXwtJrcY1Bu+ApDpJepMPg1cEl7Tmw/oZEqdKdNfEf+naUJd5tEtuHEOt76L9x89x4Ot4QjDHcXTmoRiu0upR/0Ss1o4c4oNwfVaFlLaPsePhHty9BlCGsIaDDa5r3F3ESWKqFtJNmJTDrUYnd/Fh01n0oXAvcFulYI48BVUS5sZ98xFm9x4FL78fiCy+4DRShMg22JBnTHycWTlXdJd3tiyidUAvSgYvW/j+6RE4EEBmWRYgiEvUjuIIDvIcVy4JQozQ9rRKulJLHcWIXDftGA70xaxAKg2Ymlx7jBGKcXMn7H5PzMaxa28iiEe+cou/cglORAJce/OYgbFANatLzIRTFXdBHLRdSnrlRWpSb/jv4NtZc4wvG6Ds3+eX1haGtMWRoRIexc7EdoWoQ7fNsOjufuT5P4NGVkAraQwVj3iXNt4Qf/pBuHB1lB59+afOISbIgTFR5WsnAEqqi/xaftMydYvCk9QTMu4klcAWk6XXDh9SbMCTN7Ckn9QqHSJbircbLwV54RADO5BVaDeqIpwlHExt8ZdO1UyYr3tPLSO9JVyOyuDbK6WC0QeSOZyZROWehm36Fcl+T/qJavUe7vqwTIWwYhhaFnAh5N7+vPbJW3sRJPCGh/5bBGTvhnsyZFSt2p6IFDRCHVfuHcA2KM2c2YbjTfdNJAkcC2n9hqTc8TNT85vGzCybxFj+U+T+QfXkArAX5FDR+LvQw2aH4YihgUYmH/kqOHDbmG05k8SUiiSwoEyLz0c7hqrgP+P8sh78hBbdAQWGsZ0Q6exJ3aENO6LFYVgmp//h5zshTrLf3V7gT7blf+vHhIKRUw3SPcbhhi7CzR0jBYVxRW322CN62wxq89PBaEQaufuGm79yME929/53uBleHTZalw5DuimGaMHx2Ee8KJaU0TlDHkm3VExTTbyx0lvv4WbAaA8zEod73g6CskFfKy3DO8ibKsji3H7c98NPWi7bY+8nVFj4t2jyTwUQkLJXSzcsSX130wi5iAPFdzRYjnBWhtGqF+DrhZ0Q2MXuJwNOITV6D1409WGuD1rBwo/7yUtLVC45R/iNIQo+XhgGHDgxaU08zmbJT8zSVCEeED6ZsUm9kauwNG4Rwe9Ds761fFdAxSe+xDl02AIjywU7K4Y1ztSt9rwK6wWAOHHz3cmEqEoOfxWoiNz5Qqmu3I6T2HGLtry4pdwTJMaFyLn+aOieqCkL+teyMCgACuIhl9/SosPnlXKa3XtD2rV/L8GEHVZABtQRODtIHoo37RqKVJXf2Zh9DQ8msu53ipkoeuKvg4Pp0zJBgJTzGAP24YLfxedrgGzN/OnG0PR3p6UaXKUnOUUwROgrfoehkTWRymHrqUnVGegndIBc4zKroVBqiU8GCESolqBBoolLkWmmpHQ6VIN4afWRBwXTgwm00gsF12HGSSKf3euojmGdRF3izl83ArYgWTx1+ElgAN4/FxVUa4jGMHlzY1hF40WUdejMkMEPQXTAByOQFGV8BHcAoHkQnaqj1XD4q1sW5OdSPt6JW9XTBblZmYvHuitjQmBGm+IAHr9a/R6uUsJuQwLlsip26tBdvbcfOLX0GTVJuaDpRfaDmoSPk95tiWQOJs5BogUKoJcnYErFb1Bx+42Be3Dkd4d0o0E6i3ONighqpls28t/9U8Op7e7+T2/SfKX4h1AfzAlbk2JVJyuk3BVBTuSDGCjn6MhvYUJZA+qIeUXdJsk24otlUwO3wdnoQ2SVo+PBbGEytzird371hsgUWt9+g5nd3HDEHCvnet/wlJAO4b+uYWdPrtBZS/9gAw7Na4P6OeHP8ZBKzhJcYXILRXRifJRdkU7yrd22FzTPVJZ9dFR4yzDVTdQmafAe6QD2Rcy6FMqBPPn6dXYf+pY7LvQIrRlDaWXfkzQyiaMAamSkyUBkVGuuzLiyBw4EwIsU8fnJyl7P3yR19/oULRAubw21UVufWW7/eLbzp92zz2No5+vCRg0aN0RI+XzsRuZjzER0lgdoz73nDnKk8FpVBGCnCLf0WL3RUa8fT42/v1hqyW7ao2tb9ZgB/S0+n23G4sZ4uBie77j2z5vcCHieFKF/g2QAC8Qp41B50Nq+U7W4nemqWUT7x59QkTv5sp+cb8fo94ViqNeAxM0cerwzRfCg/rt/gBRhdL34OZDNGdh9LliCFDfdZP1vL6MR4+2nEG/Zl5PprBP3C4yL0AG4bUwMBdqFzcXEfGMoOcSTAS8ZGPcpXuZ2yBGff/uQ6e0R8K6WGZJaeBtCxf+XF3Vn/RpnUE5IQh5EZQ+f6+/UK86gMQ6n7MCNJX7xEjulfdiuW7RLx9JDK6LiestQhTBnK4+xas7hS1FMQXHXDZQG0gEh2aYatoK+63iBkT8TyUcuhEUay4oVVxBfmrnNGX2NUe//4xZpBpaLo1SDZ4Xzp0ltZGYMzAba3McPyYH/jPvEWIErkBk3FFzoS4J3XgfBBUOfLU0LCel4lkxabptg0Tf9GnaaY+RdzDGNnuEPzw1gnZQi5lrb0POfgHnP2/4V2ljJMNZAKiBX4qMepGjPClPm8aapPXrQCypKv9043sXfsEUobB9qseTAlYuQcvAY3MyptPisGmkF90zyK00nIzNC3Rp+5ZtV7By5qGJbGATUlsmHRE+hZmXQOBDEuVnEj33h9GIWUUGYz49Qrpe/d3SComzVNZSlhmGzzZId8ORCx2aYcfEwnorTKGJgawChTKQkQvpGmTv6F/jKju5QNgjcWbnmZMh97+birUwP+hEB/EexmfE/ZlcPoZ6joIVHxwqo9nCwbzWOjuuDSmInBJlVjZNV3V2vdbtAwntyLfTsLfP1+TvkOW0jmHNS7vJd5sidxRhgWzL55OD2gXMiQTNlnWZr05SYx2g45fQjKAOlAPrUFD+by9EouTo21aVmoqR3z9IODMEK4CrMraorpmGYptbHoysgq8QRWQ405CaRBfPKCT5c0oX54QvfX9hU9W/ISuxqnW7S1ddjN+r++1YzHcyRWCpUleUzjVjq/zuvt49mV6bJ+MQxfBt32urHBJj4OXftclLBOCtoN8MT9Yn+8uR+k1Va+s1PtUHgf9pq/56DVUy2FpeXyONZpaabUsDe/Xbt4doN/CohzpejU2s04kyu4i9vfYDDCS0Azw90MDr7Xj3eJ6zNHUcTM13DKfBQ0uuM5JVZ2Xg5gAFFH0d7f0pTL6ZPw5C2TePFgu+7G7dDGvvl2cej5dKlr03V3NMU2IKB6sCEWUwSJ76/ESIOYJZ6lRnv0TzYpN/PY1+356V42d7Pj0ki9QAA0dyh62gJ47/Egjwrc+IBYFv/74Xe00OCw4AAAfIrd///9xQprFUQXGiF13qVa5rb3DEBc4jApB6DDOh97svmsYA3MaId8ItQOaJvKVPFqcyVUw9OP4etyMAjmIn9cMx2r7cRvgn/z91U4BMAdcg+3sLvAZUwBfJfUX80THZAO2nXVWrxvNaUryyJi1pgDy85NRcauPTZIhodYkx4Kt+fSpbu8YUAHwZgDa+R4sa9HQQ82j04tZBOEIRwP5mUxo4aov08YYBItKd6S7UZPlZR5wn6Sn177hZf1Ts+TBEeuaT4dZugCLIV32a0+yv9yo6FZQ8VKCMKt2eeSksmR5ChJ3zO8LW0ODVoZkA5xoiMI7N/H+pp+hF8rwheBLFmxp+y6R02Y3NVHUqsMZCNtuqGf9HRnEKz9vGku3btj5KmfHBpCXaGOocmRSYOOTk16GD+aC8Yw1je9Mur1iWuHC7mlzLeq12mWcslZb5IQ33RTOtZaC4RWDuBv0a6mn4n8kr/Bv/+AK44L0qfhK3BbYuuUMVhx2TzIFDje80a/DiVJCn1N2J6cxsR7eqJxJB85zwCpMJb/+dygAcP/53KAAXTau1u9KNMVbIuZlbuBLj03VhKvjKU6BFts/MFd9TKAzReykJZRVXgJtqa8yKK/npISaTRVSKJewwShJG3OtfsUdibZfYhcutjjJckpNTqhQ56mVdBvy1Xab109FrF235sXWgUM+arKEn1OhNjJ+yBVKxKmb2awpP5yFNJq7bBtg89f1FzMYTpWP6kRFcNMaLiY8od2XYLFbwEOml6b9l9leFT3pIKnSsOSfJy+clcrcu7CzY8LZvYvZerRvz71/gEst5LnJ7P7m4TIae0vIwXjGf6AcTnFbEPyUC+On4id4edu8xZsxhM4W2o/O6VroW5I3Y0YNRoFS3jca934zpZ8oABlBiIK3dRpANZ9ViBiVAgsdOSdsmwzJHm8j3Px2oITbzwEtd3tGs/BAnlN67wCoODj3RznWRxQPGHSOMADLr/okzyQpCdeFBB2DIv6uGSsR2JrJONWxzD2km893fKD7pSpdX9RrMa5Pg5YDKTfaApKDwoBBy9iXWPVU0UXHHKTpXEY7tgG2WLiew/6i+u6QbVdXXAu2f2e9jStxSr7gRTLobmSex+/rKah7oSSGn7cTTlUHUyhGqoae9Dr09vaOnIPxc8c11jVVR/D07L7KGhh/mXasuvAtoqm+55JmU3n5cAuXZdpEDxUBBm/iv//3F6ACW+PoybL5DCb2L1iyC9EqugxJcHlDBkbl+Ru2GQGpxEwo6a9pBeG7jf2Eu6Ul9BzAM419uj3LcTViH+S9CvmKQyrQ38EtDfFr+63iXFKYnGeH0KW8QjGFwLJdFO5uxWLhyymOF9x8ULmbHuDUTjZ7ZvZ3LQWuel58rHN3iVs7u46oIWzAtfNDIUp7XuF3cflF3CaZH0wdOLMp2GPQ+/1XvMWXi97WhdTI33eDqlre+n7y8ql506CSNUgx7FPmsoO54NJrhpWoGuncQUOqMI6Mv+fD07//O5UJ/+gegGCOUKBJi9jZ5IjIBhPFFIVL0PHpxBr4MEP0L8SlXyKP3sf6zpQUNxUCTDnvamMEhlvVwQOufBBHr1InjBvAeVBgRZ1AxXJbJwmayCeX0UjE+f/I3cZP2K9YITvwo9jk0e/xD4eZTLW7ReRdyP9Y1k5i1Ro/nuyEMVs53V5eaQ2rs5Ot5Ih6vP3jXLZMh/KQm6ALJe/lzMCt18aPsnCEJ3B/IXO35qad3g7Tf802xsAY+jV637ZfuqPB9SYUjvmDkiENkVyKixVMQ/B8GEBoI//8Ef//3tb//3rQAGJzYAzsuwpvo9K5rnjvDWg4JHlLYVoeYZQ4tlVuU8g2uSxe0SotkoeWgctFA2m4EpQGzJQNYMhmePHKbsABz8o06yj7umG27Oo/ZuBExEXWp9EofFNbHfVMYi6Kf7pccIkSUKiyZSeCfdLMjoKGa8DNZuSqoO+Ry8RoJPxdvvQSZIUUNm2sweJQH3Aq8SbHvSfEzdQUPKP8rf0klIZrcrKxofHuGri7sF6S6F53rtrwlLTd9yCdYalHu3ngCkqdiNAz96IS7ANOUAAHXk+gvuGP2QyKHkyOk8uHzQwXYWPDTUk/jGzRZo7+FWkdhKCYWiPDhNVYItewhqOAMCfr7w9Y91jA/rzegCavx/QCgqv4QgOC+xBVmxykrXIoBsxMZg7r9dN/SBPQBPSDJrCWM4mBqSYUp5on9FbmfaRYmq1RJsQGDLo9cDihFnFyziLm/SnfHu4t3KCpj4dutzuZjyr6/YGbnSK9H0awu+L/y0JSFLdyVYtfy+xff/G1uR0D6O4RTA//uL0AAEDhqnYghCEm0FQo5uGhKLIlMqOVheN3b1siKGnohUHetyAw6RcOoAQ3TENXtF8/p+oYgKJ6gsV+Fh8abG87PP1fFBNzNHIBui+DH2R2Py88935TC9QXruU6gvizAKP42MM4qBrqadzt35FXMf+IAXll5l4Nh4DaAVlFGbBi1KOFc/a8Z8ASAM3mHsHX3Ft7aPFsI6NJ/I6VBg8/CHMoaA21W+55osJyHPjysPmaNhAZ4qH6nop4UEGEpCMa6+T/Quay5fZ8iirquBqf//53KAAAAAAA) left top/154px 96px no-repeat,url(data:image/webp;base64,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) right top/154px 96px no-repeat;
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
:host([theme=winter]) .card{background:var(--w-fb),var(--w-ft),var(--panel);border:1px solid var(--w-rim);border-radius:22px;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 0 26px rgba(150,205,255,.07),0 22px 44px -24px rgba(0,0,0,.75)}
:host([theme=winter][xmas]) .card{background:var(--w-fb),var(--panel)}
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