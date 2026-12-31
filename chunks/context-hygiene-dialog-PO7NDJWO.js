import{e as W}from"./chunk-Y5HZTOY5.js";import{a as lt}from"./chunk-3K53PZHF.js";import{a as at,c as nt,f as ot,i as rt,l as st}from"./chunk-RN5N2CQU.js";import"./chunk-R27DIDL5.js";import{a as et,b as it}from"./chunk-7OF7KJT6.js";import{a as r,c as tt}from"./chunk-56LVAL7P.js";import{a as l}from"./chunk-C5J664ED.js";var dt=String.raw`
.tt-hygiene-layer{
  --tt-hygiene-accent:#246da0;
  --tt-hygiene-accent-soft:rgba(36,109,160,.12);
  --tt-hygiene-success:#1f7a4c;
  --tt-hygiene-success-soft:rgba(31,122,76,.13);
  --tt-hygiene-warn:#9a5b08;
  --tt-hygiene-warn-soft:rgba(196,120,12,.14);
  --tt-hygiene-danger:#b53830;
  --tt-hygiene-danger-soft:rgba(181,56,48,.13);
  --tt-hygiene-muted:var(--tt-dialog-muted,#68758a);
  height:var(--tt-dialog-viewport-height,100dvh);
  padding:16px;
}
.tt-hygiene-layer[data-theme="dark"]{
  --tt-hygiene-accent:#6db8f7;
  --tt-hygiene-accent-soft:rgba(109,184,247,.16);
  --tt-hygiene-success:#77dbae;
  --tt-hygiene-success-soft:rgba(119,219,174,.16);
  --tt-hygiene-warn:#f2b863;
  --tt-hygiene-warn-soft:rgba(242,184,99,.16);
  --tt-hygiene-danger:#ff8b82;
  --tt-hygiene-danger-soft:rgba(255,139,130,.16);
}
@media(prefers-color-scheme:dark){
  .tt-hygiene-layer[data-theme="auto"]{
    --tt-hygiene-accent:#6db8f7;
    --tt-hygiene-accent-soft:rgba(109,184,247,.16);
    --tt-hygiene-success:#77dbae;
    --tt-hygiene-success-soft:rgba(119,219,174,.16);
    --tt-hygiene-warn:#f2b863;
    --tt-hygiene-warn-soft:rgba(242,184,99,.16);
    --tt-hygiene-danger:#ff8b82;
    --tt-hygiene-danger-soft:rgba(255,139,130,.16);
  }
}
.tt-hygiene-layer[data-theme="ink"]{
  --tt-hygiene-accent:#183f53;
  --tt-hygiene-accent-soft:#e2e8ea;
  --tt-hygiene-success:#173d29;
  --tt-hygiene-success-soft:#e4ece6;
  --tt-hygiene-warn:#5b3800;
  --tt-hygiene-warn-soft:#f0e8da;
  --tt-hygiene-danger:#6d1e19;
  --tt-hygiene-danger-soft:#f2e2e0;
}
.tt-hygiene-layer [hidden]{display:none!important}
.tt-hygiene-layer .tt-hygiene-dialog{
  container-type:inline-size;
  container-name:tt-hygiene;
  display:flex;
  flex-direction:column;
  width:640px;
  max-width:calc(100vw - 32px);
  max-height:min(720px,calc(var(--tt-dialog-viewport-height,100dvh) - 32px),85dvh);
  min-width:0;
  min-height:0;
  padding:0!important;
  overflow:hidden!important;
  background:var(--tt-dialog-bg);
  color:var(--tt-dialog-text);
  border-radius:18px;
}
.tt-hygiene-head{
  flex:none;
  display:flex;
  align-items:flex-start;
  justify-content:space-between;
  gap:12px;
  padding:16px 18px 10px;
  background:var(--tt-dialog-bg);
}
.tt-hygiene-head-copy{min-width:0;flex:1}
.tt-hygiene-head h3{margin:0;font-size:17px;line-height:1.3;color:var(--tt-dialog-text)}
.tt-hygiene-subtitle{margin:3px 0 0!important;font-size:11.5px!important;line-height:1.4;color:var(--tt-hygiene-muted)!important}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-close{
  flex:none;
  width:36px!important;
  height:36px!important;
  min-width:36px!important;
  min-height:36px!important;
  padding:0!important;
  border-radius:50%!important;
  display:grid;
  place-items:center;
  font-size:15px!important;
  line-height:1!important;
}
.tt-hygiene-tabs{
  flex:none;
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:6px;
  padding:0 18px 12px;
  border-bottom:1px solid var(--tt-dialog-line);
  background:var(--tt-dialog-bg);
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-tabs button[role="tab"]{
  position:relative;
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:5px;
  min-height:38px;
  padding:6px 10px!important;
  border-radius:10px!important;
  border:1px solid var(--tt-dialog-line)!important;
  background:var(--tt-dialog-field)!important;
  color:var(--tt-hygiene-muted)!important;
  font-size:12.5px!important;
  font-weight:600;
  white-space:nowrap;
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-tabs button[role="tab"].active{
  background:var(--tt-hygiene-accent-soft)!important;
  border-color:var(--tt-hygiene-accent)!important;
  color:var(--tt-hygiene-accent)!important;
}
.tt-hygiene-dirty-dot{
  width:7px;
  height:7px;
  border-radius:50%;
  background:var(--tt-hygiene-warn);
  flex:none;
}
.tt-hygiene-scroll{
  flex:1;
  min-height:0;
  min-width:0;
  overflow-y:auto;
  overflow-x:hidden;
  overscroll-behavior:contain;
  padding:14px 18px 16px;
  display:flex;
  flex-direction:column;
  gap:14px;
}
.tt-hygiene-note{
  display:flex;
  align-items:center;
  gap:8px;
  padding:9px 11px;
  border:1px solid var(--tt-dialog-line);
  border-radius:10px;
  background:var(--tt-dialog-field);
  font-size:11.5px;
  line-height:1.5;
  color:var(--tt-hygiene-muted);
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-note-toggle{
  flex:none;
  width:28px!important;
  height:28px!important;
  min-width:28px!important;
  min-height:28px!important;
  padding:0!important;
  border-radius:50%!important;
  font-size:13px!important;
  display:grid;
  place-items:center;
}
.tt-hygiene-note-body{margin:0!important;min-width:0;flex:1;font-size:11.5px!important;line-height:1.5;color:var(--tt-hygiene-muted)!important}
.tt-hygiene-section{display:flex;flex-direction:column;gap:8px;min-width:0}
.tt-hygiene-section-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap}
.tt-hygiene-section-head h4{margin:0;font-size:12.5px;font-weight:650;color:var(--tt-dialog-text)}
.tt-hygiene-section-head small{font-size:11px;color:var(--tt-hygiene-muted)}
.tt-hygiene-builtin-grid{
  display:grid;
  grid-template-columns:1fr;
  gap:7px;
}
@container tt-hygiene (min-width:460px) and (max-width:599px){
  .tt-hygiene-builtin-grid{display:flex;flex-wrap:wrap;gap:7px}
}
@container tt-hygiene (min-width:600px){
  .tt-hygiene-builtin-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-chip{
  display:inline-flex;
  align-items:center;
  gap:6px;
  min-width:0;
  max-width:100%;
  min-height:36px;
  padding:6px 10px!important;
  border-radius:10px!important;
  font-size:12px!important;
  line-height:1.35!important;
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-chip.is-locked{
  justify-content:flex-start;
  text-align:left;
  background:var(--tt-dialog-field)!important;
  border:1px solid var(--tt-dialog-line)!important;
  color:var(--tt-dialog-text)!important;
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-chip.is-locked.selected{
  border-color:var(--tt-hygiene-accent)!important;
  background:var(--tt-hygiene-accent-soft)!important;
}
.tt-hygiene-chip .tt-chip-icon{flex:none;font-size:12px}
.tt-hygiene-chip .tt-chip-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-hygiene-builtin-explain{
  margin:0!important;
  padding:8px 10px;
  border-radius:9px;
  border:1px solid var(--tt-dialog-line);
  background:var(--tt-hygiene-accent-soft);
  color:var(--tt-dialog-text)!important;
  font-size:11.5px!important;
  line-height:1.45;
}
.tt-hygiene-input-row{
  display:flex;
  align-items:stretch;
  gap:8px;
  min-width:0;
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-input-row input{
  flex:1;
  min-width:0;
  min-height:40px;
  padding:8px 10px!important;
  font-size:14px!important;
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-add-btn{
  flex:none;
  min-width:64px;
  min-height:40px;
  padding:8px 14px!important;
  font-size:13px!important;
  font-weight:600;
}
.tt-hygiene-feedback{
  font-size:11.5px;
  line-height:1.45;
  color:var(--tt-hygiene-muted);
  overflow-wrap:anywhere;
}
.tt-hygiene-feedback:empty{display:none}
.tt-hygiene-feedback[data-tone="error"]{color:var(--tt-hygiene-danger)}
.tt-hygiene-feedback[data-tone="warn"]{color:var(--tt-hygiene-warn)}
.tt-hygiene-feedback[data-tone="info"]{color:var(--tt-hygiene-muted)}
.tt-hygiene-chip-list{
  display:flex;
  flex-wrap:wrap;
  gap:7px;
  min-width:0;
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-chip.is-custom{
  padding:0 4px 0 10px!important;
  border:1px solid var(--tt-dialog-line);
  background:var(--tt-dialog-field);
  color:var(--tt-dialog-text);
  gap:4px;
}
.tt-hygiene-chip.is-custom .tt-chip-label{
  max-width:190px;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
  font-family:ui-monospace,SFMono-Regular,Consolas,monospace;
  font-size:12px;
}
.tt-hygiene-chip.is-custom .tt-chip-count{
  flex:none;
  font-size:11px;
  color:var(--tt-hygiene-muted);
  font-variant-numeric:tabular-nums;
}
.tt-hygiene-chip.is-custom .tt-chip-count.is-zero{opacity:.78}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-chip.is-custom .tt-chip-remove{
  flex:none;
  width:30px!important;
  height:30px!important;
  min-width:30px!important;
  min-height:30px!important;
  padding:0!important;
  border:0!important;
  border-radius:7px!important;
  background:transparent!important;
  color:var(--tt-hygiene-muted)!important;
  font-size:15px!important;
  line-height:1!important;
  display:grid;
  place-items:center;
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-chip.is-custom .tt-chip-remove:hover{
  background:var(--tt-hygiene-danger-soft)!important;
  color:var(--tt-hygiene-danger)!important;
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-chip.is-suggestion{
  border:1px dashed var(--tt-hygiene-accent)!important;
  background:transparent!important;
  color:var(--tt-hygiene-accent)!important;
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-chip.is-suggestion:hover{
  background:var(--tt-hygiene-accent-soft)!important;
}
.tt-hygiene-empty{
  margin:0!important;
  padding:11px 12px;
  border:1px dashed var(--tt-dialog-line);
  border-radius:10px;
  font-size:12px!important;
  line-height:1.5;
  color:var(--tt-hygiene-muted)!important;
}
.tt-hygiene-preview-bar{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:10px;
  flex-wrap:wrap;
  padding:10px 12px;
  border:1px solid var(--tt-dialog-line);
  border-radius:11px;
  background:var(--tt-dialog-field);
}
.tt-hygiene-preview-bar span{
  min-width:0;
  flex:1;
  font-size:12px;
  line-height:1.4;
  color:var(--tt-dialog-text);
  overflow-wrap:anywhere;
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-preview-bar button{
  flex:none;
  min-height:36px;
  padding:6px 12px!important;
  font-size:12px!important;
}
.tt-hygiene-active-summary{
  padding:10px 12px;
  border:1px solid var(--tt-hygiene-accent);
  border-radius:11px;
  background:var(--tt-hygiene-accent-soft);
  color:var(--tt-dialog-text);
  font-size:12.5px;
  line-height:1.45;
  font-weight:600;
}
.tt-hygiene-summary-list{
  list-style:none;
  margin:0;
  padding:0;
  display:flex;
  flex-direction:column;
  gap:8px;
}
.tt-hygiene-summary-row{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  min-width:0;
  padding:11px 12px;
  border:1px solid var(--tt-dialog-line);
  border-radius:11px;
  background:var(--tt-dialog-field);
}
.tt-hygiene-summary-row.is-active{border-color:var(--tt-hygiene-accent)}
.tt-hygiene-summary-copy{
  display:flex;
  flex-direction:column;
  gap:3px;
  min-width:0;
  flex:1;
}
.tt-hygiene-summary-copy strong{font-size:13px;color:var(--tt-dialog-text)}
.tt-hygiene-summary-copy small{font-size:11.5px;line-height:1.45;color:var(--tt-hygiene-muted);overflow-wrap:anywhere}
.tt-hygiene-lock,.tt-hygiene-dash{
  flex:none;
  min-width:34px;
  text-align:center;
  font-size:14px;
  color:var(--tt-hygiene-muted);
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-switch{
  flex:none;
  display:inline-grid;
  place-items:center;
  width:46px!important;
  height:36px!important;
  min-width:46px!important;
  min-height:36px!important;
  padding:0!important;
  border:0!important;
  border-radius:999px!important;
  background:transparent!important;
}
.tt-hygiene-switch .tt-switch-track{
  position:relative;
  display:block;
  width:42px;
  height:24px;
  border-radius:14px;
  border:1px solid var(--tt-dialog-line);
  background:var(--tt-dialog-button);
  transition:background .18s,border-color .18s;
}
.tt-hygiene-switch .tt-switch-thumb{
  position:absolute;
  top:2px;
  left:2px;
  width:18px;
  height:18px;
  border-radius:50%;
  background:#fff;
  box-shadow:0 1px 3px rgba(0,0,0,.22);
  transition:transform .18s;
}
.tt-hygiene-switch.on .tt-switch-track{
  background:var(--tt-hygiene-success);
  border-color:var(--tt-hygiene-success);
}
.tt-hygiene-switch.on .tt-switch-thumb{transform:translateX(18px)}
.tt-hygiene-inj-list{
  display:flex;
  flex-direction:column;
  gap:9px;
}
.tt-hygiene-inj-card{
  display:flex;
  flex-direction:column;
  gap:6px;
  padding:11px 12px;
  border:1px solid var(--tt-dialog-line);
  border-radius:11px;
  background:var(--tt-dialog-field);
  min-width:0;
}
.tt-hygiene-inj-head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
  flex-wrap:wrap;
}
.tt-hygiene-inj-title{display:inline-flex;align-items:center;gap:6px;min-width:0;font-size:13px;font-weight:650;color:var(--tt-dialog-text)}
.tt-hygiene-pill{
  display:inline-flex;
  align-items:center;
  gap:4px;
  padding:3px 9px;
  border-radius:999px;
  font-size:11px;
  font-weight:600;
  border:1px solid var(--tt-dialog-line);
  background:var(--tt-dialog-button);
  color:var(--tt-dialog-text);
  white-space:nowrap;
}
.tt-hygiene-pill[data-state="verified"]{background:var(--tt-hygiene-success-soft);border-color:var(--tt-hygiene-success);color:var(--tt-hygiene-success)}
.tt-hygiene-pill[data-state="waiting"]{background:var(--tt-hygiene-accent-soft);border-color:var(--tt-hygiene-accent);color:var(--tt-hygiene-accent)}
.tt-hygiene-pill[data-state="degraded"]{background:var(--tt-hygiene-warn-soft);border-color:var(--tt-hygiene-warn);color:var(--tt-hygiene-warn)}
.tt-hygiene-pill[data-state="failed"]{background:var(--tt-hygiene-danger-soft);border-color:var(--tt-hygiene-danger);color:var(--tt-hygiene-danger)}
.tt-hygiene-inj-meta{margin:0!important;font-size:11.5px!important;line-height:1.45;color:var(--tt-hygiene-muted)!important;overflow-wrap:anywhere}
.tt-hygiene-shifted{font-size:11px;color:var(--tt-hygiene-warn)}
.tt-hygiene-inj-diag{
  margin-top:2px;
  border-top:1px solid var(--tt-dialog-line);
  padding-top:6px;
}
.tt-hygiene-inj-diag summary{
  cursor:pointer;
  font-size:11.5px;
  font-weight:600;
  color:var(--tt-hygiene-accent);
  min-height:30px;
  display:flex;
  align-items:center;
}
.tt-hygiene-diag-log{
  list-style:none;
  margin:6px 0 0;
  padding:0;
  display:flex;
  flex-direction:column;
  gap:5px;
}
.tt-hygiene-diag-log li{
  padding:6px 8px;
  border-radius:8px;
  background:var(--tt-dialog-bg);
  border:1px solid var(--tt-dialog-line);
  font-size:11px;
  line-height:1.45;
  overflow-wrap:anywhere;
}
.tt-hygiene-diag-log time{color:var(--tt-hygiene-muted);margin-right:6px;font-variant-numeric:tabular-nums}
.tt-hygiene-diag-log b{font-weight:600;margin-right:6px}
.tt-hygiene-inj-pause-banner{
  display:flex;
  flex-direction:column;
  gap:4px;
  padding:11px 13px;
  border-radius:12px;
  border:1px solid var(--tt-hygiene-warn);
  background:var(--tt-hygiene-warn-soft);
  color:var(--tt-dialog-text);
}
.tt-hygiene-inj-pause-copy{
  min-width:0;
  display:flex;
  flex-direction:column;
  gap:4px;
}
.tt-hygiene-inj-pause-copy strong{
  font-size:12.5px;
  line-height:1.35;
  font-weight:700;
  color:var(--tt-hygiene-warn);
}
.tt-hygiene-inj-pause-copy p{
  margin:0!important;
  font-size:11.5px!important;
  line-height:1.5;
  color:var(--tt-dialog-text)!important;
  overflow-wrap:anywhere;
}
.tt-hygiene-inj-actions{
  display:flex;
  justify-content:flex-end;
  gap:8px;
  padding-top:2px;
}
.tt-hygiene-footer{
  flex:none;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:10px;
  flex-wrap:wrap;
  padding:10px 18px max(10px,env(safe-area-inset-bottom));
  border-top:1px solid var(--tt-dialog-line);
  background:var(--tt-dialog-bg);
}
.tt-hygiene-save-error{
  min-width:0;
  flex:1;
  font-size:11.5px;
  line-height:1.4;
  color:var(--tt-hygiene-danger);
  overflow-wrap:anywhere;
}
.tt-hygiene-footer-actions{
  display:flex;
  gap:8px;
  margin-left:auto;
}
.tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-footer-actions button{
  min-height:38px;
  padding:7px 16px!important;
  font-size:13px!important;
}
/* Tablet tier: 600–1023px */
@media(max-width:1023px) and (min-width:600px){
  .tt-hygiene-layer .tt-hygiene-dialog{
    width:min(560px,calc(100vw - 32px));
    max-height:min(720px,calc(var(--tt-dialog-viewport-height,100dvh) - 32px));
  }
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-input-row input,
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-add-btn{min-height:38px}
}
/* Mobile tier: <600px */
@media(max-width:599px){
  .tt-hygiene-layer{padding:8px}
  .tt-hygiene-layer .tt-hygiene-dialog{
    width:calc(100vw - 16px);
    max-width:calc(100vw - 16px);
    max-height:calc(var(--tt-dialog-viewport-height,100dvh) - 16px);
    border-radius:16px;
  }
  .tt-hygiene-head{padding:12px 14px 8px}
  .tt-hygiene-tabs{padding:0 14px 10px;gap:5px}
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-tabs button[role="tab"]{padding:6px 6px!important;font-size:12px!important}
  .tt-hygiene-scroll{padding:12px 14px 14px;gap:12px}
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-input-row input{font-size:16px!important;min-height:42px}
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-add-btn{min-width:64px;min-height:42px;padding:8px 12px!important}
  .tt-hygiene-footer{padding:9px 14px max(9px,env(safe-area-inset-bottom))}
  .tt-hygiene-chip.is-custom .tt-chip-label{max-width:160px}
}
/* Coarse touch targets */
@media(pointer:coarse){
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-tabs button[role="tab"],
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-chip,
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-add-btn,
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-preview-bar button,
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-footer-actions button,
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-inj-actions button{min-height:44px!important}
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-close,
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-note-toggle{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important}
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-chip.is-custom .tt-chip-remove{width:36px!important;height:36px!important;min-width:36px!important;min-height:36px!important}
  .tt-hygiene-layer .tt-hygiene-dialog .tt-hygiene-switch{width:52px!important;height:44px!important;min-width:52px!important;min-height:44px!important}
  .tt-hygiene-switch .tt-switch-track{width:48px;height:28px}
  .tt-hygiene-switch .tt-switch-thumb{width:22px;height:22px}
  .tt-hygiene-switch.on .tt-switch-thumb{transform:translateX(20px)}
  .tt-hygiene-summary-row{min-height:56px}
}
/* Soft keyboard / short viewport compact mode (<=480px visual height or landscape short) */
.tt-hygiene-layer[data-compact-height="true"] .tt-hygiene-subtitle,
.tt-hygiene-layer[data-compact-height="true"] .tt-hygiene-note{display:none!important}
.tt-hygiene-layer[data-compact-height="true"] .tt-hygiene-head{padding:9px 14px 6px}
.tt-hygiene-layer[data-compact-height="true"] .tt-hygiene-tabs{padding:0 14px 8px}
.tt-hygiene-layer[data-compact-height="true"] .tt-hygiene-scroll{padding:9px 14px 10px;gap:9px}
.tt-hygiene-layer[data-compact-height="true"] .tt-hygiene-preview-bar{padding:7px 10px;flex-wrap:nowrap}
.tt-hygiene-layer[data-compact-height="true"] .tt-hygiene-preview-bar span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media(max-height:480px){
  .tt-hygiene-subtitle,.tt-hygiene-note{display:none!important}
  .tt-hygiene-head{padding:9px 14px 6px}
  .tt-hygiene-tabs{padding:0 14px 8px}
  .tt-hygiene-scroll{padding:9px 14px 10px;gap:9px}
  .tt-hygiene-preview-bar{padding:7px 10px;flex-wrap:nowrap}
  .tt-hygiene-preview-bar span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
}
@media(max-height:559px) and (min-width:600px){
  .tt-hygiene-layer .tt-hygiene-dialog{max-height:calc(var(--tt-dialog-viewport-height,100dvh) - 16px)}
}
/* Ink theme: zero shadow/motion, high-contrast borders, solid vs dashed chips */
.tt-hygiene-layer[data-theme="ink"] .tt-hygiene-dialog{border:1.5px solid var(--tt-dialog-line)!important;box-shadow:none!important}
.tt-hygiene-layer[data-theme="ink"] .tt-hygiene-dialog button.primary{background:#183f53!important;border-color:#183f53!important;color:#fff!important}
.tt-hygiene-layer[data-theme="ink"] .tt-hygiene-inj-pause-banner{border-width:1.5px!important}
.tt-hygiene-layer[data-theme="ink"] .tt-hygiene-dialog .tt-hygiene-chip.is-locked{border-style:solid!important;border-width:1.5px!important}
.tt-hygiene-layer[data-theme="ink"] .tt-hygiene-dialog .tt-hygiene-chip.is-suggestion{border-style:dashed!important;border-width:1.5px!important}
.tt-hygiene-layer[data-theme="ink"] .tt-hygiene-switch .tt-switch-track{border-width:1.5px;border-color:#171715;background:#d5d1c6}
.tt-hygiene-layer[data-theme="ink"] .tt-hygiene-switch.on .tt-switch-track{background:#183f53;border-color:#183f53}
.tt-hygiene-layer[data-theme="ink"] .tt-hygiene-switch .tt-switch-thumb{border:1px solid #171715}
.tt-hygiene-layer[data-theme="ink"] *{animation:none!important;transition:none!important;box-shadow:none!important}
`;var gt=Object.freeze({idle:Object.freeze({icon:"\u25CB",label:"\u672A\u542F\u7528"}),waiting:Object.freeze({icon:"\u25F7",label:"\u7B49\u5F85\u8BF7\u6C42"}),verified:Object.freeze({icon:"\u2713",label:"\u5DF2\u786E\u8BA4"}),degraded:Object.freeze({icon:"\u26A0",label:"\u90E8\u5206\u964D\u7EA7"}),failed:Object.freeze({icon:"\u2715",label:"\u672A\u751F\u6548"})}),kt=Object.freeze({outfit:"\u{1F457}","advisor-guidance":"\u{1F9ED}"});function pt(d){let g=String(d||"").trim();if(!g)return"";let x=new Date(g);if(Number.isNaN(x.getTime()))return g;let m=l(z=>String(z).padStart(2,"0"),"pad");return`${m(x.getHours())}:${m(x.getMinutes())}:${m(x.getSeconds())}`}l(pt,"formatTimestamp");function ct(d){return JSON.stringify((Array.isArray(d)?d:[]).map(g=>[g.name,g.enabled!==!1]))}l(ct,"serializeCustomTags");function Lt(d){d?.styles?.ensure?.("context-hygiene",dt);let g=d.host.document,x=g.defaultView||d.host.window||globalThis,m=d.contextHygiene,z=d.mainChatInjections,p=g.createElement("div");p.className="tt-dialog-layer tt-hygiene-layer",lt(g,p),p.innerHTML=`<section class="tt-dialog tt-hygiene-dialog" role="dialog" aria-modal="true" aria-label="\u4E0A\u4E0B\u6587\u4E0E\u6CE8\u5165">
    <header class="tt-hygiene-head">
      <div class="tt-hygiene-head-copy">
        <h3>\u4E0A\u4E0B\u6587\u4E0E\u6CE8\u5165</h3>
        <p class="tt-hygiene-subtitle">\u53EA\u5F71\u54CD\u5DE5\u5177\u7BB1\u8BFB\u53D6\u5386\u53F2\uFF0C\u4E0D\u4FEE\u6539\u9152\u9986\u697C\u5C42</p>
      </div>
      <button type="button" class="tt-hygiene-close" data-hygiene-close aria-label="\u5173\u95ED" title="\u5173\u95ED">\u2715</button>
    </header>
    <div class="tt-hygiene-tabs" role="tablist" aria-label="\u4E0A\u4E0B\u6587\u4E0E\u6CE8\u5165\u5206\u7C7B">
      <button type="button" role="tab" data-tab="tags" aria-selected="true" class="active"><span>\u51C0\u6C34\u6807\u7B7E</span><i class="tt-hygiene-dirty-dot" data-dirty-dot hidden aria-label="\u6709\u672A\u4FDD\u5B58\u6539\u52A8"></i></button>
      <button type="button" role="tab" data-tab="summary" aria-selected="false"><span>\u6458\u8981\u6765\u6E90</span></button>
      <button type="button" role="tab" data-tab="injections" aria-selected="false"><span>\u6CE8\u5165\u72B6\u6001</span></button>
    </div>
    <div class="tt-hygiene-scroll" role="tabpanel" data-hygiene-panel></div>
    <footer class="tt-hygiene-footer" data-hygiene-footer hidden>
      <span class="tt-hygiene-save-error" data-save-error role="alert" hidden></span>
      <div class="tt-hygiene-footer-actions">
        <button type="button" data-hygiene-discard>\u53D6\u6D88</button>
        <button type="button" class="primary" data-hygiene-save>\u4FDD\u5B58</button>
      </div>
    </footer>
  </section>`,g.body.appendChild(p),tt(p);let o=p.querySelector("[data-hygiene-panel]"),ht=p.querySelector("[data-hygiene-footer]"),A=p.querySelector("[data-save-error]"),yt=p.querySelector("[data-dirty-dot]"),mt=ot(g,p,{heightProperty:"--tt-dialog-viewport-height",scrollSelector:".tt-hygiene-scroll"}),H=l(()=>{},"revealInputAndFeedback"),X=l(()=>{let{height:i}=et(g);p.dataset.compactHeight=i<=480?"true":"false";let e=o.querySelector("[data-tag-input]");e&&g.activeElement===e&&H()},"syncCompactHeight"),ut=it(g.defaultView,X);X();let v="tags",C=m?.getSettings?.().customTags||[],h=structuredClone(C),T="",N="",j=!0,f="",q=null,b=null,k=null,$=!1,M=!1,B=new Set,R=typeof AbortController=="function"?new AbortController:null,G=l(()=>{try{return d.tavernApi?.getTavernContext?.()||null}catch{return null}},"readLiveTavernContext"),xt=l(()=>{try{return String(d.tavernApi?.getCurrentChatId?.()||"").trim()}catch{return""}},"readLiveChatKey"),V=l(()=>ct(h)!==ct(C),"isTagsDirty"),L=l(()=>{let i=V();yt.hidden=!i,ht.hidden=!(v==="tags"&&(i||f)),f?(A.textContent=f,A.hidden=!1):(A.textContent="",A.hidden=!0)},"updateFooterVisibility"),D=l(()=>m?.previewForChat?(q=m.previewForChat(G(),{draftCustomTags:h,maxFloors:50}),q):(q={scannedFloors:0,hitFloors:0,removedChars:0,latestHitSample:null,tagHitCounts:{},suggestions:[]},q),"computePreviewNow"),P=l(()=>{b&&x.clearTimeout(b),b=x.setTimeout(()=>{b=null,!$&&(D(),v==="tags"&&S())},200)},"schedulePreviewRecompute");H=l(()=>{let i=o.querySelector("[data-tag-input]"),e=o.querySelector("[data-tag-feedback]");if(!i?.getBoundingClientRect||!o?.getBoundingClientRect)return;let s=o.getBoundingClientRect(),a=i.getBoundingClientRect(),n=!!(e&&e.textContent)?Math.max(a.bottom,e.getBoundingClientRect().bottom):a.bottom+24;n>s.bottom-8?o.scrollTop+=Math.ceil(n-s.bottom+8):a.top<s.top+8&&(o.scrollTop-=Math.ceil(s.top+8-a.top))},"revealInputAndFeedback");let I=l(i=>{let e=o.querySelector("[data-tag-feedback]");if(!e)return;let s=String(i??"").trim();if(!s){e.textContent="",e.dataset.tone="";return}let a=W(s,{existingNames:h.map(n=>n.name)});if(a.errors.length){let n=a.additions.length?`\u53EF\u6DFB\u52A0 ${a.additions.length} \u4E2A\uFF1B`:"";e.dataset.tone="error",e.textContent=`${n}${a.errors[0].message}`}else if(a.warnings.length){let n=a.additions.length?`\u53EF\u6DFB\u52A0 ${a.additions.length} \u4E2A\uFF1B`:"";e.dataset.tone="warn",e.textContent=`${n}${a.warnings[0].message}`}else if(a.normalizedNotes.length){e.dataset.tone="info";let n=a.normalizedNotes.map(c=>c.normalized).join("\u3001");e.textContent=`\u5C06\u6309 ${n} \u6DFB\u52A0`}else e.dataset.tone="info",e.textContent=a.additions.length>1?`\u5C06\u6279\u91CF\u6DFB\u52A0 ${a.additions.length} \u4E2A\u6807\u7B7E`:"";let t=o.querySelector("[data-tag-input]");e.textContent&&g.activeElement===t&&H()},"renderFeedback"),S=l(()=>{let i=q||D(),e=o.querySelector("[data-added-tags]"),s=o.querySelector("[data-added-count]"),a=o.querySelector("[data-suggested-section]"),t=o.querySelector("[data-suggested-tags]"),n=o.querySelector("[data-tags-empty]"),c=o.querySelector("[data-preview-bar]");s&&(s.textContent=`${h.length}/${32}`),e&&(e.innerHTML=h.map(y=>{let w=Number(i.tagHitCounts?.[y.name])||0;return`<span class="tt-hygiene-chip is-custom" data-custom-tag="${r(y.name)}" title="${r(`<${y.name}> \xB7 \u6700\u8FD1 50 \u697C\u547D\u4E2D ${w} \u6B21`)}">
          <span class="tt-chip-label">&lt;${r(y.name)}&gt;</span>
          <span class="tt-chip-count${w===0?" is-zero":""}">\xB7 ${w}</span>
          <button type="button" class="tt-chip-remove" data-remove-tag="${r(y.name)}" aria-label="${r(`\u79FB\u9664 ${y.name}`)}">\xD7</button>
        </span>`}).join(""),e.hidden=h.length===0);let u=i.suggestions||[];if(a&&t&&(t.innerHTML=u.map(y=>`<button type="button" class="tt-hygiene-chip is-suggestion" data-suggest-tag="${r(y.name)}" title="${r(`\u6DFB\u52A0 <${y.name}>\uFF08\u6700\u8FD1 50 \u697C\u51FA\u73B0 ${y.count} \u6B21\uFF09`)}">\uFF0B &lt;${r(y.name)}&gt; \xD7${y.count}</button>`).join(""),a.hidden=u.length===0),n&&(n.hidden=h.length>0||u.length>0),c){let y=i.hitFloors>0?`\u6700\u8FD1 ${i.scannedFloors} \u697C\uFF1A\u547D\u4E2D ${i.hitFloors} \u697C\uFF0C\u9690\u53BB\u7EA6 ${i.removedChars.toLocaleString("zh-CN")} \u5B57`:`\u6700\u8FD1 ${i.scannedFloors} \u697C\uFF1A\u6682\u65E0\u547D\u4E2D\u6807\u7B7E`,w=c.querySelector("[data-preview-stats]"),E=c.querySelector("[data-view-preview]");w&&(w.textContent=y),E&&(E.disabled=!i.latestHitSample)}L()},"updateTagsDynamicSections"),U=l(()=>{let i=m?.inspectSanitizers?.().builtins||[],e=o.querySelector("[data-builtin-explain]");if(o.querySelectorAll("[data-builtin-id]").forEach(t=>{let n=t.dataset.builtinId===N;t.classList.toggle("selected",n),t.setAttribute("aria-expanded",String(n))}),!e)return;let a=i.find(t=>t.id===N);a?(e.textContent=a.description,e.hidden=!1):(e.textContent="",e.hidden=!0)},"renderBuiltinExplanation"),Q=l(()=>{let i=o.querySelector("[data-tag-input]");if(!i)return;let e=W(i.value,{existingNames:h.map(a=>a.name)});if(!e.additions.length){I(i.value),i.focus?.({preventScroll:!0});return}for(let a of e.additions)h.push({name:a,enabled:!0});f="",i.value="",T="";let s=o.querySelector("[data-tag-feedback]");if(s)if(e.errors.length||e.warnings.length){let a=e.errors[0]||e.warnings[0];s.dataset.tone=e.errors.length?"error":"warn",s.textContent=`\u5DF2\u6DFB\u52A0 ${e.additions.length} \u4E2A\u6807\u7B7E\uFF1B\u5DF2\u8DF3\u8FC7\uFF1A${a.message}`}else s.dataset.tone="info",s.textContent=e.additions.length>1?`\u5DF2\u6DFB\u52A0 ${e.additions.length} \u4E2A\u6807\u7B7E\uFF0C\u70B9\u51FB\u53F3\u4E0B\u89D2\u201C\u4FDD\u5B58\u201D\u751F\u6548`:"";S(),P()},"commitInputAdditions"),_=l(()=>{let i=m?.inspectSanitizers?.()||{builtins:[],extensions:[]},e=i.builtins||[],s=i.extensions||[];o.innerHTML=`
      <div class="tt-hygiene-note">
        <button type="button" class="tt-hygiene-note-toggle" data-toggle-note aria-label="\u8BF4\u660E" title="\u5C55\u5F00\u6216\u6536\u8D77\u8BF4\u660E" aria-expanded="${j}">\u24D8</button>
        <p class="tt-hygiene-note-body" data-note-body${j?"":" hidden"}>\u5728\u5267\u60C5\u53C2\u8C0B\u3001\u56DE\u590D\u6821\u6B63\u53C2\u8003\u697C\u5C42\u4E0E\u4E16\u754C\u4E66\u547D\u4E2D\u626B\u63CF\u8BFB\u53D6\u5386\u53F2\u65F6\u9690\u53BB\u8FD9\u4E9B\u6807\u7B7E\u5757\uFF1B\u9152\u9986\u539F\u6587\u4E0E\u6B63\u6587\u53D1\u9001\u4E0D\u53D7\u5F71\u54CD\uFF1B\u56DE\u590D\u6821\u6B63\u7684\u76EE\u6807\u697C\u5C42\u4FDD\u6301\u539F\u6587\u3002</p>
      </div>
      <section class="tt-hygiene-section" aria-label="\u5185\u7F6E\u51C0\u6C34\u89C4\u5219">
        <div class="tt-hygiene-section-head"><h4>\u5185\u7F6E\u89C4\u5219\uFF08\u9501\u5B9A\uFF09</h4><small>\u70B9\u6309\u67E5\u770B\u8BF4\u660E</small></div>
        <div class="tt-hygiene-builtin-grid">
          ${e.map(t=>{let n=t.tags?.length?`${t.tagsDisplay} ${t.label}`:t.label;return`<button type="button" class="tt-hygiene-chip is-locked" data-builtin-id="${r(t.id)}" title="${r(t.description)}" aria-expanded="false">
              <span class="tt-chip-icon" aria-hidden="true">\u{1F512}</span>
              <span class="tt-chip-text">${r(n)}</span>
            </button>`}).join("")}
        </div>
        <p class="tt-hygiene-builtin-explain" data-builtin-explain hidden></p>
      </section>
      <section class="tt-hygiene-section" aria-label="\u6DFB\u52A0\u81EA\u5B9A\u4E49\u6807\u7B7E">
        <div class="tt-hygiene-section-head"><h4>\u81EA\u5B9A\u4E49\u6807\u7B7E</h4><small data-added-count>${h.length}/${32}</small></div>
        <div class="tt-hygiene-input-row">
          <input type="text" data-tag-input placeholder="\u6807\u7B7E\u540D\uFF0C\u5982 theater \u6216 <\u5C0F\u5267\u573A>" autocomplete="off" spellcheck="false" aria-label="\u8F93\u5165\u81EA\u5B9A\u4E49\u51C0\u6C34\u6807\u7B7E\u540D" value="${r(T)}">
          <button type="button" class="primary tt-hygiene-add-btn" data-tag-add>\u6DFB\u52A0</button>
        </div>
        <div class="tt-hygiene-feedback" data-tag-feedback aria-live="polite"></div>
        <div class="tt-hygiene-chip-list" data-added-tags></div>
        <p class="tt-hygiene-empty" data-tags-empty hidden>\u8FD8\u6CA1\u6709\u81EA\u5B9A\u4E49\u6807\u7B7E\u3002\u9884\u8BBE\u91CC\u7684\u9009\u9879\u3001\u5C0F\u5267\u573A\u7B49\u88C5\u9970\u6807\u7B7E\u53EF\u4EE5\u52A0\u5728\u8FD9\u91CC\u3002</p>
      </section>
      <section class="tt-hygiene-section" data-suggested-section aria-label="\u5EFA\u8BAE\u6807\u7B7E" hidden>
        <div class="tt-hygiene-section-head"><h4>\u5EFA\u8BAE\u6807\u7B7E</h4><small>\u5F53\u524D\u804A\u5929\u6700\u8FD1 50 \u697C\u9AD8\u9891\u6210\u5BF9\u6807\u7B7E\uFF0C\u70B9\u6309\u6DFB\u52A0</small></div>
        <div class="tt-hygiene-chip-list" data-suggested-tags></div>
      </section>
      ${s.length?`<section class="tt-hygiene-section" aria-label="\u6269\u5C55\u51C0\u6C34\u89C4\u5219">
        <div class="tt-hygiene-section-head"><h4>\u6269\u5C55\u6CE8\u518C\u89C4\u5219</h4></div>
        <div class="tt-hygiene-chip-list">${s.map(t=>`<span class="tt-hygiene-chip is-custom">${r(t.label)}</span>`).join("")}</div>
      </section>`:""}
      <div class="tt-hygiene-preview-bar" data-preview-bar>
        <span data-preview-stats>\u6B63\u5728\u7EDF\u8BA1\u2026</span>
        <button type="button" data-view-preview disabled>\u67E5\u770B\u6548\u679C</button>
      </div>`;let a=o.querySelector("[data-tag-input]");a&&(a.value=T,a.addEventListener("input",()=>{T=a.value,I(a.value)}),a.addEventListener("focus",()=>{a.scrollIntoView?.({block:"nearest"}),H()}),a.addEventListener("keydown",t=>{t.key==="Enter"&&!t.isComposing&&(t.preventDefault(),Q())})),o.querySelector("[data-tag-add]")?.addEventListener("click",Q),o.querySelector("[data-toggle-note]")?.addEventListener("click",()=>{j=!j;let t=o.querySelector("[data-note-body]"),n=o.querySelector("[data-toggle-note]");t&&(t.hidden=!j),n?.setAttribute("aria-expanded",String(j))}),o.querySelectorAll("[data-builtin-id]").forEach(t=>{t.addEventListener("click",()=>{N=N===t.dataset.builtinId?"":t.dataset.builtinId,U()})}),o.querySelector("[data-view-preview]")?.addEventListener("click",()=>{b&&(x.clearTimeout(b),b=null);let t=D().latestHitSample;S(),t&&st(g,{title:"\u51C0\u6C34\u6548\u679C\u9884\u89C8",message:`\u6700\u8FD1\u547D\u4E2D\u697C\u5C42\uFF08\u7B2C ${t.floorIndex+1} \u697C${t.name?` \xB7 ${t.name}`:""}\uFF09\uFF1A\u9690\u53BB\u7EA6 ${t.removedChars.toLocaleString("zh-CN")} \u5B57\u3002\u4EC5\u5F71\u54CD\u5DE5\u5177\u7BB1\u8BFB\u53D6\uFF0C\u4E0D\u4FEE\u6539\u9152\u9986\u539F\u6587\u3002`,content:t.sanitizedText||"\uFF08\u8BE5\u697C\u5C42\u51C0\u6C34\u540E\u4E3A\u7A7A\uFF0C\u5C06\u5728\u5FEB\u7167\u4E2D\u8DF3\u8FC7\uFF09",copyText:"\u590D\u5236\u51C0\u6C34\u6587\u672C",closeText:"\u5173\u95ED",signal:R?.signal})}),o.querySelector("[data-added-tags]")?.addEventListener("click",t=>{let n=t.target?.closest?.("[data-remove-tag]");if(!n)return;let c=n.dataset.removeTag;h=h.filter(u=>u.name!==c),f="",I(a?.value||""),S(),P()}),o.querySelector("[data-suggested-tags]")?.addEventListener("click",t=>{let n=t.target?.closest?.("[data-suggest-tag]");if(!n)return;let c=n.dataset.suggestTag;if(!(!c||h.some(u=>u.name===c))){if(h.length>=32){let u=o.querySelector("[data-tag-feedback]");u&&(u.dataset.tone="error",u.textContent=`\u81EA\u5B9A\u4E49\u6807\u7B7E\u6700\u591A\u652F\u6301 ${32} \u4E2A`);return}h.push({name:c,enabled:!0}),f="",I(a?.value||""),S(),P()}}),U(),D(),S(),T&&I(T)},"renderTagsTab"),J=l(()=>{let i=G(),e=xt()||String(i?.getCurrentChatId?.()??i?.chatId??i?.chat_id??"").trim(),s=m?.inspectSummaryProviders?.({context:i,chatKey:e,chatId:e})||{activeProviderId:"",activeProviderLabel:"",providers:[]},a=s.activeProviderLabel?`\u5F53\u524D\u751F\u6548\uFF1A${s.activeProviderLabel}`:"\u5F53\u524D\u751F\u6548\uFF1A\u65E0\uFF08\u5F53\u524D\u804A\u5929\u6682\u65E0\u53EF\u7528\u5267\u60C5\u6458\u8981\uFF09";o.innerHTML=`
      <div class="tt-hygiene-active-summary" role="status">${r(a)}</div>
      <ul class="tt-hygiene-summary-list">
        ${s.providers.map(t=>`<li class="tt-hygiene-summary-row${t.active?" is-active":""}" data-summary-provider="${r(t.id)}">
          <div class="tt-hygiene-summary-copy">
            <strong>${r(t.label)}</strong>
            <small>${r(t.statusText)}</small>
          </div>
          ${t.locked?'<span class="tt-hygiene-lock" aria-label="\u5185\u7F6E\u9501\u5B9A" title="\u5185\u7F6E\u56FA\u5B9A\u6765\u6E90">\u{1F512}</span>':`<button type="button" role="switch" class="tt-hygiene-switch${t.enabled?" on":""}" aria-checked="${t.enabled?"true":"false"}" aria-label="${r(`\u542F\u7528 ${t.label}`)}" data-toggle-summary="${r(t.id)}"><span class="tt-switch-track" aria-hidden="true"><span class="tt-switch-thumb"></span></span></button>`}
        </li>`).join("")}
        <li class="tt-hygiene-summary-row" data-summary-provider="shujuku-info">
          <div class="tt-hygiene-summary-copy">
            <strong>\u6570\u636E\u5E93\uFF08shujuku\uFF09</strong>
            <small>\u8BB0\u5FC6\u8868\u901A\u8FC7\u4E16\u754C\u4E66\u6761\u76EE\u8FDB\u5165\u4E0A\u4E0B\u6587\uFF0C\u65E0\u9700\u5728\u6B64\u542F\u7528</small>
          </div>
          <span class="tt-hygiene-dash" aria-hidden="true">\u2014</span>
        </li>
      </ul>`,o.querySelectorAll("[data-toggle-summary]").forEach(t=>{t.addEventListener("click",()=>{let n=t.dataset.toggleSummary,c=t.getAttribute("aria-checked")==="true";if(!m?.setSummaryProviderEnabled?.(n,!c)){let y=d.storage?.getLastError?.("context:hygiene:settings")||"";d.storage?.onError||d.notifications?.error?.(y||"\u6458\u8981\u6765\u6E90\u5F00\u5173\u4FDD\u5B58\u5931\u8D25\uFF0C\u539F\u72B6\u6001\u5DF2\u4FDD\u7559");return}J()})}),L()},"renderSummaryTab"),Y=l(()=>{let i=z?.list?.()||[],e=d.mainChatRequests?.getIsolationStatus?.()||null,s=e?.paused?`
      <div class="tt-hygiene-inj-pause-banner" role="alert">
        <div class="tt-hygiene-inj-pause-copy">
          <strong>\u4E3B\u804A\u5929\u6CE8\u5165\u4E0E\u4E16\u754C\u4E66\u89E6\u53D1\u6355\u83B7\u5DF2\u6682\u505C</strong>
          <p>${r(e.message||"\u68C0\u6D4B\u5230\u5916\u90E8\u526F\u8BF7\u6C42\u672A\u6536\u5230\u7ED3\u675F\u4FE1\u53F7\uFF08\u53EF\u80FD\u4ECD\u5728\u540E\u53F0\u7EC4\u88C5\uFF0C\u6216\u5728\u53D1\u9001\u524D\u5F02\u5E38\u4E2D\u65AD\uFF09\uFF1B\u4E3A\u9632\u63D0\u793A\u4E32\u5165\u526F\u8BF7\u6C42\uFF0C\u4E3B\u804A\u5929\u6CE8\u5165\u4E0E\u4E16\u754C\u4E66\u89E6\u53D1\u6355\u83B7\u5DF2\u6682\u505C\u3002\u82E5\u540E\u53F0\u4EFB\u52A1\u968F\u540E\u5B8C\u6210\u7EC4\u88C5\u5C06\u81EA\u52A8\u6062\u590D\uFF1B\u82E5\u786E\u8BA4\u5DF2\u65E0\u540E\u53F0\u4EFB\u52A1\u8FD0\u884C\uFF0C\u8BF7\u5237\u65B0\u6574\u4E2A\u9152\u9986\u9875\u9762\u6062\u590D\u3002")}</p>
        </div>
      </div>`:"",a=i.length?`
      <div class="tt-hygiene-inj-list">
        ${i.map(t=>{let n=t.status||{state:"idle"},c=gt[n.state]||gt.idle,u=kt[t.id]||"\u25C8",y=n.checkedAt?` \xB7 \u6700\u8FD1 ${pt(n.checkedAt)}`:"",w=B.has(t.id);return`<article class="tt-hygiene-inj-card" data-injection-card="${r(t.id)}">
            <header class="tt-hygiene-inj-head">
              <span class="tt-hygiene-inj-title"><span aria-hidden="true">${u}</span><span>${r(t.label)}</span></span>
              <span class="tt-hygiene-pill" data-state="${r(n.state)}"><span aria-hidden="true">${c.icon}</span><span>${r(c.label)}</span></span>
            </header>
            <p class="tt-hygiene-inj-meta">${r(n.detail||c.label)}${r(y)}</p>
            ${n.placement==="shifted"?`<small class="tt-hygiene-shifted">\u4F4D\u7F6E\u504F\u79FB\uFF08\u5B9E\u9645\u6DF1\u5EA6 ${r(n.actualDepth??"\u672A\u77E5")}\uFF09</small>`:""}
            ${t.diagnostics?.length?`<details class="tt-hygiene-inj-diag" data-diag-owner="${r(t.id)}"${w?" open":""}>
              <summary>\u6700\u8FD1\u8BCA\u65AD\uFF08${t.diagnostics.length}\uFF09</summary>
              <ul class="tt-hygiene-diag-log">
                ${t.diagnostics.map(E=>`<li><time>${r(pt(E.at))}</time><b>${r(E.phase)}</b><span>${r(E.message)}</span></li>`).join("")}
              </ul>
            </details>`:""}
          </article>`}).join("")}
      </div>
      <div class="tt-hygiene-inj-actions">
        <button type="button" data-copy-injection-diag>\u590D\u5236\u8BCA\u65AD</button>
      </div>`:'<p class="tt-hygiene-empty">\u5F53\u524D\u6CA1\u6709\u5DF2\u6CE8\u518C\u7684\u4E3B\u804A\u5929\u6CE8\u5165\u9879\u3002</p>';o.innerHTML=`${s}${a}`,o.querySelectorAll("[data-diag-owner]").forEach(t=>{t.addEventListener("toggle",()=>{t.open?B.add(t.dataset.diagOwner):B.delete(t.dataset.diagOwner)})}),o.querySelector("[data-copy-injection-diag]")?.addEventListener("click",async t=>{let n=t.currentTarget,c=z?.buildDiagnosticsPayload?.(d.runtimeVersion||"")||"{}";try{await at(g,c),n.textContent="\u5DF2\u590D\u5236",k&&x.clearTimeout(k),k=x.setTimeout(()=>{k=null,!$&&n.isConnected&&(n.textContent="\u590D\u5236\u8BCA\u65AD")},1600),d.notifications?.success?.("\u6CE8\u5165\u8BCA\u65AD\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F")}catch{d.notifications?.error?.("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")}}),L()},"renderInjectionsTab"),ft=l(i=>{["tags","summary","injections"].includes(i)&&(v=i,p.querySelectorAll("[data-tab]").forEach(e=>{let s=e.dataset.tab===v;e.classList.toggle("active",s),e.setAttribute("aria-selected",String(s))}),o.scrollTop=0,v==="tags"?_():v==="summary"?J():Y())},"switchTab");p.querySelectorAll("[data-tab]").forEach(i=>{i.addEventListener("click",()=>ft(i.dataset.tab))});let bt=l(()=>{if(!m?.saveCustomTags){f="\u51C0\u6C34\u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u65E0\u6CD5\u4FDD\u5B58",L();return}if(!m.saveCustomTags(h)){f=d.storage?.getLastError?.("context:hygiene:settings")||""||"\u4FDD\u5B58\u5931\u8D25\uFF1A\u8BBE\u7F6E\u672A\u80FD\u53EF\u9760\u843D\u76D8\uFF0C\u8349\u7A3F\u5DF2\u4FDD\u7559",L(),d.storage?.onError||d.notifications?.error?.(f);return}C=m.getSettings().customTags,h=structuredClone(C),f="",S(),d.notifications?.success?.("\u51C0\u6C34\u6807\u7B7E\u5DF2\u4FDD\u5B58")},"handleSave");p.querySelector("[data-hygiene-save]").addEventListener("click",bt);let K=l(()=>{$||($=!0,R?.abort(),b&&(x.clearTimeout(b),b=null),k&&(x.clearTimeout(k),k=null),mt(),ut(),g.removeEventListener("keydown",Z),vt(),wt(),p.remove())},"closeNow"),O=l(async()=>{if(!($||M)){if(!V()){K();return}M=!0;try{await rt(g,{title:"\u653E\u5F03\u672A\u4FDD\u5B58\u6539\u52A8",message:"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u6807\u7B7E\u6539\u52A8\uFF1F",confirmText:"\u653E\u5F03\u6539\u52A8",danger:!0,signal:R?.signal})===!0&&K()}finally{M=!1}}},"requestClose");p.querySelector("[data-hygiene-close]").addEventListener("click",()=>void O()),p.querySelector("[data-hygiene-discard]").addEventListener("click",()=>void O()),p.addEventListener("pointerdown",i=>{i.target===p&&O()});let Z=l(i=>{i.key==="Escape"&&nt(p)&&(i.preventDefault(),O())},"onKeyDown");g.addEventListener("keydown",Z);let vt=z?.subscribe?.(()=>{!$&&v==="injections"&&Y()})||(()=>{}),wt=m?.subscribe?.(({reason:i}={})=>{if(!$){if(i==="backup-restore"){let e=V();C=m.getSettings().customTags,e||(h=structuredClone(C)),v==="tags"&&_()}v==="summary"&&J()}})||(()=>{});return _(),K}l(Lt,"openContextHygieneDialog");export{Lt as openContextHygieneDialog};
