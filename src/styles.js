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
  --w-fb:url(data:image/webp;base64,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) left bottom/202px 125px no-repeat,url(data:image/webp;base64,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) right bottom/202px 125px no-repeat;
  --w-ft:url(data:image/webp;base64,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) left top/202px 125px no-repeat,url(data:image/webp;base64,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) right top/202px 125px no-repeat;
  --w-snow:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cg fill='%23fff'%3E%3Ccircle cx='249' cy='246' r='0.6' fill-opacity='0.15'/%3E%3Ccircle cx='217' cy='191' r='1.2' fill-opacity='0.22'/%3E%3Ccircle cx='158' cy='158' r='1.1' fill-opacity='0.17'/%3E%3Ccircle cx='112' cy='102' r='1.2' fill-opacity='0.45'/%3E%3Ccircle cx='247' cy='141' r='0.9' fill-opacity='0.21'/%3E%3Ccircle cx='9' cy='7' r='1.0' fill-opacity='0.23'/%3E%3Ccircle cx='99' cy='232' r='1.0' fill-opacity='0.30'/%3E%3Ccircle cx='61' cy='6' r='0.8' fill-opacity='0.17'/%3E%3Ccircle cx='133' cy='260' r='1.2' fill-opacity='0.18'/%3E%3Ccircle cx='232' cy='207' r='1.2' fill-opacity='0.42'/%3E%3Ccircle cx='198' cy='205' r='0.9' fill-opacity='0.44'/%3E%3Ccircle cx='250' cy='42' r='1.3' fill-opacity='0.36'/%3E%3Ccircle cx='120' cy='138' r='1.0' fill-opacity='0.43'/%3E%3Ccircle cx='130' cy='216' r='0.9' fill-opacity='0.41'/%3E%3Ccircle cx='234' cy='120' r='1.1' fill-opacity='0.42'/%3E%3Ccircle cx='188' cy='127' r='0.7' fill-opacity='0.23'/%3E%3Ccircle cx='182' cy='43' r='1.4' fill-opacity='0.21'/%3E%3Ccircle cx='237' cy='80' r='1.5' fill-opacity='0.35'/%3E%3Ccircle cx='131' cy='135' r='1.2' fill-opacity='0.31'/%3E%3Ccircle cx='81' cy='54' r='1.0' fill-opacity='0.43'/%3E%3Ccircle cx='162' cy='20' r='1.3' fill-opacity='0.36'/%3E%3Ccircle cx='236' cy='50' r='1.2' fill-opacity='0.14'/%3E%3C/g%3E%3C/svg%3E")}
:host([theme=winter][wtone]){--bg:#5f819d;--panel:rgba(195,222,238,.24);--panel2:rgba(255,255,255,.1);--line:rgba(255,255,255,.28);--tx:#fff;--mu:#d7e5f0;--ink:255,255,255;--s1:96,130,156;--s2:96,130,156;--s3:104,138,164;--hi:#fff;--sheet:#5d819c;
  --teal:#86f0f4;--green:#7ef0b0;--amber:#fde047;--rose:#ffa3b1;--violet:#d4c8ff;--blue:#bfdbfe;
  --zb-ok:#86f0f4;--zb-ok2:#cfc6ff;--zb-warn:#fde047;--zb-bad:#ff6b85;--bt-ok:#5eea9a;--bt-mid:#facc15;--bt-low:#f43f5e;
  --w-rim:rgba(255,255,255,.5)}
/* the page: a night sky with a faint aurora and snow (dark), frosted blue-grey haze (light) */
:host([theme=winter]) .app:not(.solo){background:var(--w-snow) 0 0/260px 260px,radial-gradient(900px 520px at 50% -12%,rgba(56,189,248,.2),transparent 62%),radial-gradient(700px 520px at 100% 35%,rgba(45,212,191,.1),transparent 60%),radial-gradient(800px 620px at 0% 100%,rgba(37,78,140,.34),transparent 62%),var(--bg)}
:host([theme=winter][wtone]) .app:not(.solo){background:var(--w-snow) 0 0/260px 260px,radial-gradient(520px 360px at 100% 0%,rgba(215,236,248,.7),transparent 70%),radial-gradient(700px 520px at 0% 40%,rgba(40,70,98,.3),transparent 65%),radial-gradient(600px 300px at 20% 0%,rgba(225,240,250,.35),transparent 70%),radial-gradient(900px 600px at 100% 100%,rgba(200,222,234,.55),transparent 65%),linear-gradient(180deg,#6a8ca8 0%,#5e819e 45%,#94b1c4 100%)}
:host([theme=winter]) .a1{background:#0ea5e9}:host([theme=winter]) .a2{background:#14b8a6}:host([theme=winter]) .a3{background:#1e40af}
:host([theme=winter]) .aurora{opacity:.2}:host([theme=winter][wtone]) .aurora{display:none}
/* the header: plain white clock; white on the frosted sky in the light version too */
:host([theme=winter]) .clock #time{background:none;color:#fff;-webkit-text-fill-color:currentColor}
:host([theme=winter][wtone]) :is(.greet,.clock .date){text-shadow:0 1px 10px rgba(15,40,70,.25)}
:host([theme=winter][wtone]) .clock #time{background:linear-gradient(90deg,#fff 55%,#bfeaff);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 1px 6px rgba(15,40,70,.25))}
:host([theme=winter]) .chip{background:rgba(30,58,86,.48);border-color:var(--w-rim);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}
:host([theme=winter][wtone]) .chip{background:rgba(255,255,255,.18);box-shadow:inset 0 0 10px rgba(255,255,255,.18),0 6px 16px -12px rgba(20,50,80,.5)}
:host([theme=winter]) .chip.warn{background:color-mix(in srgb,var(--rose) 18%,transparent);border-color:color-mix(in srgb,var(--rose) 50%,transparent)}
:host([theme=winter]) .person{background:linear-gradient(135deg,#38bdf8,#a5b4fc);border-color:rgba(220,240,255,.75)}
:host([theme=winter]) .person i{border-color:var(--bg)}
/* the cards: frosted glass with an icy rim and frost in the corners */
:host([theme=winter]) .card{background:var(--w-fb),var(--w-ft),var(--panel);border:1px solid var(--w-rim);border-radius:22px;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 0 26px rgba(150,205,255,.07),0 22px 44px -24px rgba(0,0,0,.75)}
:host([theme=winter][xmas]) .card{background:var(--w-fb),var(--panel)}
:host([theme=winter][wtone]) .card{box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 0 34px rgba(255,255,255,.2),0 16px 32px -20px rgba(20,50,80,.55)}
:host([theme=winter]) .ch>ha-icon{--mdc-icon-size:20px;padding:8px;border-radius:12px;color:var(--teal);background:color-mix(in srgb,var(--teal) 9%,rgba(var(--ink),.04));border:1px solid color-mix(in srgb,var(--teal) 26%,transparent)}
:host([theme=winter][wtone]) .ch>ha-icon{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.4)}
:host([theme=winter]) .acard .ch>ha-icon{color:var(--rose)}
:host([theme=winter]) .ch h3{font-size:16px;font-weight:600}
/* status pills in ice (the green "Online" turns cyan), counters as round red badges */
:host([theme=winter]) .pill[style*="#34d399"]{--c:var(--teal)!important}
:host([theme=winter]) :is(.ch .pill.cnt,.alsec i){display:grid;place-items:center;min-width:24px;height:24px;padding:0 6px;border-radius:999px;border:0;font-size:12px;color:#fda4af;background:rgba(225,29,72,.32)}
:host([theme=winter]) .alsec i{min-width:18px;height:18px;font-size:10.5px;padding:0 5px}
:host([theme=winter][wtone]) :is(.ch .pill.cnt,.alsec i){color:#ffe1e5;background:rgba(232,93,108,.55)}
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
/* rows and tiles: their frost comes from --panel2 / --line; status rows keep their classic tint (light version: neutral frost,
   the coloured outline and words still tell the state) */
:host([theme=winter][wtone]) :is(.lrow,.mrow){background:rgba(255,255,255,.1)!important}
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
:host([theme=winter][wtone]) .zbgo{color:var(--teal);background:rgba(150,232,244,.18);border-color:rgba(150,232,244,.6)}
:host([theme=winter][wtone]) .pill{background:color-mix(in srgb,var(--c,#94a3b8) 18%,rgba(255,255,255,.08))}
:host([theme=winter][wtone]) .tlk.off{color:#ffb0b0}:host([theme=winter][wtone]) .tlk.on{color:#a6f4c5}
:host([theme=winter]) .foot{color:var(--mu);opacity:.8}
:host([theme=winter][wtone]) .foot{color:#eef4f9}
/* the pop-ups: the icy rim, frost on the sheets' bottom corners */
:host([theme=winter]) :is(.sheet,.toast){border-color:var(--w-rim)}
:host([theme=winter]) .sheet{background:var(--w-fb),var(--sheet)}
`;