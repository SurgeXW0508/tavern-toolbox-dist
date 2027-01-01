import{a as k,b as z}from"./chunk-E64NTPYY.js";import{c as b}from"./chunk-VQRWGAZS.js";import"./chunk-Q3ECWKSI.js";import"./chunk-R27DIDL5.js";import"./chunk-56LVAL7P.js";import{a as s}from"./chunk-C5J664ED.js";var S=String.raw`
/* Genesis Account Mode (Single-Source Flattened Styles) */

/* Top Shell Spacing & SourceBar Aligned with Assets (Outfit) and Worldbook across 3 Form Factors */
#tavern-toolbox-root .tt-shell-main:has(>[data-genesis-source-host]):not(:has(.tt-genesis[data-genesis-page="studio"])){padding-top:10px;padding-bottom:10px;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y}
#tavern-toolbox-root[data-density="compact"] .tt-shell-main:has(>[data-genesis-source-host]):not(:has(.tt-genesis[data-genesis-page="studio"])){padding-top:8px}
#tavern-toolbox-root[data-density="comfortable"] .tt-shell-main:has(>[data-genesis-source-host]):not(:has(.tt-genesis[data-genesis-page="studio"])){padding-top:12px}
#tavern-toolbox-root[data-density="large"] .tt-shell-main:has(>[data-genesis-source-host]):not(:has(.tt-genesis[data-genesis-page="studio"])){padding-top:14px}
@media(max-width:480px){#tavern-toolbox-root .tt-shell-main:has(>[data-genesis-source-host]):not(:has(.tt-genesis[data-genesis-page="studio"])){padding-top:8px}}
.tt-genesis-source-bar{margin-bottom:8px;padding-inline:0;min-height:28px}
#tavern-toolbox-root .tt-genesis-source-bar .tt-seg{padding:2px;gap:2px;border:1px solid color-mix(in srgb,var(--tt-line-2) 62%,var(--tt-line));border-radius:9px;background:color-mix(in srgb,var(--tt-sunken) 62%,var(--tt-card))}
#tavern-toolbox-root[data-density] .tt-genesis-source-bar .tt-seg button,#tavern-toolbox-root .tt-genesis-source-bar .tt-seg button{height:22px;min-height:22px;padding:0 8px;border:1px solid transparent;border-radius:7px;font-size:11px;line-height:1;gap:3px}
#tavern-toolbox-root .tt-genesis-source-bar .tt-seg button[aria-pressed="true"]{border-color:color-mix(in srgb,var(--tt-line-2) 55%,transparent);background:var(--tt-raised,#fff);color:var(--tt-text);box-shadow:none}
#tavern-toolbox-root .tt-genesis-source-bar .tt-seg button[data-source-mode="account"][aria-pressed="true"]{border-color:color-mix(in srgb,var(--tt-accent,#268cf4) 26%,transparent);background:color-mix(in srgb,var(--tt-accent,#268cf4) 11%,var(--tt-raised,#fff));color:var(--tt-accent-ink,#1466c0);box-shadow:none}
#tavern-toolbox-root .tt-genesis-source-bar .tt-ibtn.sm{width:28px;height:28px;min-height:28px;border-radius:8px}
@media(max-width:599px),(pointer:coarse){
  #tavern-toolbox-root[data-density] .tt-genesis-source-bar .tt-seg button,#tavern-toolbox-root .tt-genesis-source-bar .tt-seg button{height:24px;min-height:24px;padding:0 8px;font-size:11px}
  #tavern-toolbox-root .tt-genesis-source-bar .tt-ibtn.sm{width:30px;height:30px;min-height:30px}
}
#tavern-toolbox-root[data-density="large"] .tt-genesis-source-bar .tt-seg button{height:26px;min-height:26px;padding:0 10px;font-size:12px}
#tavern-toolbox-root[data-density="large"] .tt-genesis-source-bar .tt-ibtn.sm{width:32px;height:32px;min-height:32px}
#tavern-toolbox-root[data-theme="dark"] .tt-genesis-source-bar .tt-seg button[data-source-mode="account"][aria-pressed="true"]{border-color:color-mix(in srgb,var(--tt-accent) 36%,transparent);background:color-mix(in srgb,var(--tt-accent) 22%,var(--tt-raised));color:var(--tt-accent-ink)}
@media(prefers-color-scheme:dark){#tavern-toolbox-root[data-theme="auto"] .tt-genesis-source-bar .tt-seg button[data-source-mode="account"][aria-pressed="true"]{border-color:color-mix(in srgb,var(--tt-accent) 36%,transparent);background:color-mix(in srgb,var(--tt-accent) 22%,var(--tt-raised));color:var(--tt-accent-ink)}}
#tavern-toolbox-root[data-theme="ink"] .tt-genesis-source-bar .tt-seg{border-width:1.5px;border-color:var(--tt-line-2);background:var(--tt-card)}
#tavern-toolbox-root[data-theme="ink"] .tt-genesis-source-bar .tt-seg button[aria-pressed="true"]{border-color:var(--tt-chip-on);background:var(--tt-chip-on);color:var(--tt-chip-on-text);box-shadow:none}

/* Account Root & Zero-Specificity Base Controls */
.tt-genesis-account{container-type:inline-size;min-width:0;color:var(--tt-text);overflow-wrap:anywhere;font-size:13px;line-height:1.45}
.tt-genesis-account [hidden],.tt-genesis-account select.tt-choice-native{display:none!important}
.tt-genesis-account h2,.tt-genesis-account h3,.tt-genesis-account p{margin:0}
.tt-genesis-account .tt-g-ic{width:14px;height:14px}
.tt-genesis-account .tt-choice{--tt-control:var(--genesis-raised)}
.tt-genesis-account-status{display:flex;flex-direction:column;gap:6px}
.tt-genesis-account-status:empty{display:none}
.tt-genesis-account-body{display:flex;flex-direction:column;gap:9px;min-width:0}
.tt-genesis-account-tip{margin:0;padding:7px 10px;border-radius:11px;gap:8px}
.tt-genesis-account-tip-text{flex:1;min-width:0;font-size:11.5px;line-height:1.4}
.tt-genesis-account-actions{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.tt-genesis-account :where(button[data-genesis-account]:not(.tt-genesis-home-app,.tt-genesis-acc-app-main,.tt-genesis-acc-app-edit,[data-genesis-account="toggle-settings"],.tt-link,.tt-ibtn,.tt-genesis-account-setbtn,.tt-genesis-notice-close)){display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:32px;margin:0;padding:0 11px;border:1px solid var(--tt-line);border-radius:9px;background:var(--genesis-raised);color:var(--tt-text);font:inherit;font-size:12px;font-weight:600;line-height:1;white-space:nowrap;cursor:pointer;transition:background .14s,border-color .14s,color .14s}
.tt-genesis-account :where(button[data-genesis-account]:not(.tt-genesis-home-app,.tt-genesis-acc-app-main,.tt-genesis-acc-app-edit,[data-genesis-account="toggle-settings"],.tt-link,.tt-ibtn,.tt-genesis-account-setbtn,.tt-genesis-notice-close)):hover:not(:disabled){border-color:color-mix(in srgb,var(--genesis-accent) 40%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 5%,var(--genesis-raised))}
.tt-genesis-account button[data-genesis-account]:focus-visible{outline:2px solid var(--genesis-accent);outline-offset:2px}
.tt-genesis-account button[data-genesis-account].primary:not(.tt-genesis-home-app){border-color:transparent;background:var(--genesis-accent);color:var(--genesis-on-accent,#fff);font-weight:700}
.tt-genesis-account button[data-genesis-account].primary:not(.tt-genesis-home-app):hover:not(:disabled){filter:brightness(1.06);background:var(--genesis-accent)}
.tt-genesis-account button[data-genesis-account].danger:not(.tt-genesis-home-app){border-color:color-mix(in srgb,var(--tt-bad,#c84b45) 42%,var(--tt-line));background:color-mix(in srgb,var(--tt-bad,#c84b45) 8%,var(--genesis-raised));color:var(--tt-bad,#c84b45);font-weight:650}
.tt-genesis-account button[data-genesis-account].danger:not(.tt-genesis-home-app):hover:not(:disabled){background:color-mix(in srgb,var(--tt-bad,#c84b45) 14%,var(--genesis-raised))}
.tt-genesis-account :where(input:not([type="checkbox"]),textarea,select){min-width:0;max-width:100%;min-height:34px;background:var(--genesis-raised);color:var(--tt-text)}
.tt-genesis-account :is(.tt-genesis-account-form,.tt-genesis-account-filters,.tt-genesis-account-migration) :is(input:not([type="checkbox"]),textarea,select){padding:6px 9px;border:1px solid var(--tt-line);border-radius:9px;font-family:var(--tt-font,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif);font-size:12.5px;font-weight:400;line-height:1.55;outline:0}
.tt-genesis-account :is(.tt-genesis-account-form,.tt-genesis-account-filters,.tt-genesis-account-migration) :is(input:not([type="checkbox"]),textarea,select):focus{border-color:var(--genesis-accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--genesis-accent) 18%,transparent)}
.tt-genesis-account textarea{width:100%;resize:vertical}

/* Dismissible Status & Report Banners */
.tt-genesis-account-notice{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 9px 7px 11px;background:var(--genesis-surface);border:1px solid var(--tt-line);border-radius:11px;font-size:11.5px;line-height:1.42}
.tt-genesis-account-notice>span,.tt-genesis-notice-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.tt-genesis-notice-copy strong{font-size:12px;font-weight:700;color:var(--tt-text)}
.tt-genesis-notice-copy span{color:var(--tt-muted);font-size:11px}
.tt-genesis-notice-copy details{margin-top:3px;font-size:11px;color:var(--tt-muted)}
.tt-genesis-notice-copy summary{cursor:pointer;color:var(--genesis-accent);font-weight:600}
.tt-genesis-notice-copy ul{margin:4px 0 0;padding-left:16px}
.tt-genesis-report-notice{border-color:color-mix(in srgb,var(--genesis-accent) 28%,var(--tt-line))}
.tt-genesis-account-notice[role="alert"]{border-color:color-mix(in srgb,var(--tt-bad,#c84b45) 45%,var(--tt-line));border-inline-start:3px solid var(--tt-bad,#c84b45);background:color-mix(in srgb,var(--tt-bad,#c84b45) 7%,var(--genesis-surface));color:var(--tt-text);font-weight:600}
.tt-genesis-notice-close{flex:none;display:grid;place-items:center;width:24px;height:24px;padding:0;border:0;border-radius:7px;background:transparent;color:var(--tt-muted);cursor:pointer;transition:background .14s,color .14s}
.tt-genesis-notice-close:hover{background:var(--genesis-subtle);color:var(--tt-text)}

/* Account Hero & Pure 2x2 / 4x1 Management Drawer */
.tt-genesis-home-status.tt-genesis-acc-hero{display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:14px}
.tt-genesis-acc-hero>.tt-genesis-acc-hero-mark{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:color-mix(in srgb,var(--genesis-accent) 13%,var(--genesis-surface));color:var(--genesis-accent)}
.tt-genesis-acc-hero-mark .tt-icon{font-size:18px;line-height:1}
.tt-genesis-acc-hero>.tt-genesis-acc-hero-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.tt-genesis-acc-hero-title{display:flex;align-items:center;gap:6px;min-width:0;flex-wrap:nowrap}
.tt-genesis-acc-kicker{flex:none;color:var(--genesis-accent);font-size:9.5px;font-weight:800;letter-spacing:.12em}
.tt-genesis-acc-hero-title strong{font-size:14px;font-weight:750;line-height:1.2;color:var(--tt-text);white-space:nowrap}
.tt-genesis-acc-mode-pill{flex:none;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,var(--genesis-accent) 12%,var(--genesis-surface));color:var(--genesis-accent);font-size:10px;font-weight:700;line-height:1.2;white-space:nowrap}
.tt-genesis-acc-hero-copy small{font-size:11px;color:var(--tt-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-genesis-acc-gear{flex:none;display:grid;place-items:center;width:32px;height:32px;padding:0;border:1px solid transparent;border-radius:9px;background:color-mix(in srgb,var(--genesis-accent) 11%,var(--genesis-surface));color:var(--genesis-accent);transition:background .14s,border-color .14s,color .14s}
.tt-genesis-acc-gear:hover{background:color-mix(in srgb,var(--genesis-accent) 18%,var(--genesis-surface))}
.tt-genesis-acc-gear.is-open{background:var(--genesis-accent);color:var(--genesis-on-accent,#fff)}
.tt-genesis-acc-gear .tt-icon{font-size:17px}
.tt-genesis-acc-settings{border-radius:14px;overflow:hidden}
.tt-genesis-acc-settings>header{padding:7px 10px}
.tt-genesis-acc-settings>header>div{flex-direction:row;align-items:baseline;gap:6px;flex-wrap:wrap}
.tt-genesis-acc-settings>.tt-genesis-acc-settings-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding:8px}
.tt-genesis-acc-settings>.tt-genesis-acc-settings-grid>button{display:grid;grid-template-columns:30px minmax(0,1fr);align-items:center;gap:8px;min-height:48px;padding:7px 9px;border:1px solid var(--tt-line);border-radius:10px;background:var(--genesis-raised);color:var(--tt-text);text-align:left}
.tt-genesis-acc-settings>.tt-genesis-acc-settings-grid>button>.tt-icon{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;font-size:15px;line-height:1;flex:none}
.tt-genesis-acc-settings>.tt-genesis-acc-settings-grid>button>.tt-icon svg{display:block;width:15px;height:15px}
.tt-genesis-acc-settings>.tt-genesis-acc-settings-grid>button>.tt-genesis-acc-setbtn-copy{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;min-width:0}
@container(min-width:560px){.tt-genesis-acc-settings>.tt-genesis-acc-settings-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
@container(max-width:420px){.tt-genesis-acc-kicker{display:none}}

/* Compact Migration Card & ST-Safe Checkbox */
.tt-genesis-account-migration{display:flex;flex-direction:column;gap:7px;padding:9px 11px;border:1px solid color-mix(in srgb,var(--genesis-accent) 32%,var(--tt-line));border-radius:14px;background:var(--genesis-surface)}
.tt-genesis-mig-head{display:flex;align-items:center;gap:8px;min-width:0}
.tt-genesis-mig-ic{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:color-mix(in srgb,var(--genesis-accent) 13%,var(--genesis-surface));color:var(--genesis-accent)}
.tt-genesis-mig-ic .tt-action-icon{width:14px;height:14px}
.tt-genesis-mig-title{flex:1;min-width:0;display:flex;flex-direction:column}
.tt-genesis-mig-title h3{font-size:12.5px;font-weight:700;line-height:1.25;color:var(--tt-text)}
.tt-genesis-mig-title small{font-size:10.5px;line-height:1.3;color:var(--tt-muted)}
.tt-genesis-mig-owner{flex:none;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:2px 7px;border-radius:999px;background:var(--tt-sunken);border:1px solid var(--tt-line);color:var(--tt-muted);font-size:10px;font-weight:650;font-family:ui-monospace,Consolas,monospace}
.tt-genesis-mig-stats{display:flex;flex-wrap:wrap;gap:4px}
.tt-genesis-mig-stat{display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border-radius:7px;border:1px solid var(--tt-line);background:var(--tt-sunken);color:var(--tt-muted);font-size:10.5px;line-height:1.25;font-variant-numeric:tabular-nums}
.tt-genesis-mig-stat b{font-weight:700;color:var(--tt-muted)}
.tt-genesis-mig-stat.is-active{border-color:color-mix(in srgb,var(--genesis-accent) 28%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 9%,var(--genesis-raised));color:var(--tt-text)}
.tt-genesis-mig-stat.is-active b{color:var(--genesis-accent)}
.tt-genesis-mig-bindings{display:flex;flex-direction:column;gap:5px;padding:7px 9px;border:1px solid var(--tt-line);border-radius:9px;background:var(--genesis-subtle)}
.tt-genesis-mig-subhead{font-size:11px;font-weight:600;color:var(--tt-text);line-height:1.35}
.tt-genesis-mig-binding-list{display:flex;flex-direction:column;gap:5px;max-height:min(34vh,220px);overflow:auto}
.tt-genesis-mig-binding{display:grid;grid-template-columns:minmax(0,1fr);gap:3px;font-size:11px;color:var(--tt-text)}
.tt-genesis-mig-binding>span{display:flex;align-items:baseline;gap:6px;min-width:0;flex-wrap:wrap}
.tt-genesis-mig-binding strong{font-size:11.5px;font-weight:650}
.tt-genesis-mig-binding small{font-size:10px;color:var(--tt-muted)}
.tt-genesis-mig-binding select{min-height:30px;height:30px;padding:0 8px;font-size:11.5px}
.tt-genesis-mig-note{padding:6px 8px;border-radius:8px;background:color-mix(in srgb,var(--genesis-accent) 7%,var(--genesis-surface));color:var(--tt-text);font-size:11px;line-height:1.4}
.tt-genesis-mig-note b{color:var(--genesis-accent)}
.tt-genesis-mig-hint{font-size:10.5px;color:var(--tt-muted);line-height:1.35}
.tt-genesis-mig-check{display:flex;align-items:center;gap:7px;font-size:11px;line-height:1.35;color:var(--tt-text);cursor:pointer;user-select:none}
.tt-genesis-mig-check input[type="checkbox"]{position:relative!important;display:block!important;box-sizing:border-box!important;appearance:none!important;-webkit-appearance:none!important;width:15px!important;height:15px!important;min-width:15px!important;min-height:15px!important;margin:0!important;padding:0!important;flex:none;border:1.5px solid var(--tt-line-2)!important;border-radius:4.5px!important;background:var(--genesis-raised)!important;background-image:none!important;box-shadow:none!important;filter:none!important;transform:none!important;cursor:pointer;transition:background .14s,border-color .14s}
.tt-genesis-mig-check input[type="checkbox"]::before{content:none!important;display:none!important}
.tt-genesis-mig-check input[type="checkbox"]:checked{border-color:var(--genesis-accent)!important;background:var(--genesis-accent)!important}
.tt-genesis-mig-check input[type="checkbox"]:checked::after{content:""!important;position:absolute!important;display:block!important;left:3.5px;top:1px;width:4px;height:7.5px;border:solid var(--genesis-on-accent,#fff);border-width:0 1.8px 1.8px 0;transform:rotate(42deg)!important;box-shadow:none!important}
.tt-genesis-mig-check input[type="checkbox"]:focus-visible{outline:2px solid var(--genesis-accent);outline-offset:1px}
.tt-genesis-mig-actions{justify-content:flex-end;gap:6px;padding-top:7px;border-top:1px solid var(--tt-line)}
.tt-genesis-mig-actions button{min-height:30px;height:30px;padding:0 13px;border-radius:8px;font-size:11.5px}
@container(max-width:420px){.tt-genesis-mig-actions{display:grid;grid-template-columns:1fr 1fr}.tt-genesis-mig-actions button{width:100%}}
@container(min-width:520px){.tt-genesis-mig-binding{grid-template-columns:minmax(0,1fr) minmax(170px,220px);align-items:center;gap:10px}}

/* Section Container, Header & Home App Cards */
.tt-genesis-acc-section{border-radius:14px;overflow:hidden}
.tt-genesis-acc-section>.tt-genesis-acc-section-head{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:38px;padding:9px 11px 6px;border-bottom:0}
.tt-genesis-acc-section>.tt-genesis-acc-section-head>.tt-genesis-acc-section-title{display:flex;flex-direction:row;align-items:center;gap:7px;min-width:0}
.tt-genesis-acc-section-title strong{font-size:13.5px;font-weight:700;line-height:1.2;color:var(--tt-text);white-space:nowrap}
.tt-genesis-account-count{flex:none;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,var(--genesis-accent) 12%,var(--genesis-surface));color:var(--genesis-accent);font-size:10.5px;font-weight:700;line-height:1.25;font-variant-numeric:tabular-nums;white-space:nowrap}
.tt-genesis-acc-section>.tt-genesis-acc-section-head .tt-genesis-account-actions{flex-direction:row;flex-wrap:nowrap;align-items:center;gap:5px;flex:none}
.tt-genesis-acc-section>.tt-genesis-acc-section-head button.tt-genesis-acc-head-btn{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:0;min-height:28px;height:28px;padding:0 10px;border:1px solid var(--tt-line);border-radius:8px;background:var(--genesis-raised);color:var(--tt-text);font-size:11.5px;font-weight:600;line-height:1;white-space:nowrap;flex:none}
.tt-genesis-acc-section>.tt-genesis-acc-section-head button.tt-genesis-acc-head-btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--genesis-accent) 44%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 6%,var(--genesis-raised));color:var(--genesis-accent)}
.tt-genesis-acc-section>.tt-genesis-acc-section-head button.tt-genesis-acc-head-btn.primary{border-color:transparent;background:var(--genesis-accent);color:var(--genesis-on-accent,#fff);font-weight:700}
.tt-genesis-acc-section>.tt-genesis-acc-section-head button.tt-genesis-acc-head-btn.primary:hover:not(:disabled){filter:brightness(1.06);background:var(--genesis-accent);color:var(--genesis-on-accent,#fff)}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-back-btn,.tt-genesis-acc-section>.tt-genesis-acc-section-head button.tt-genesis-acc-back-btn{flex:none;display:grid;place-items:center;width:30px;height:30px;min-width:30px;min-height:30px;padding:0;border:1px solid var(--tt-line);border-radius:8px;background:var(--genesis-raised);color:var(--tt-text);line-height:1}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-back-btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--genesis-accent) 42%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 5%,var(--genesis-raised))}
.tt-genesis-acc-section.is-rail>.tt-genesis-acc-section-head{padding:8px 9px 6px;gap:5px}
.tt-genesis-acc-section.is-rail>.tt-genesis-acc-section-head .tt-genesis-acc-section-title strong{font-size:12.5px}
.tt-genesis-acc-section.is-rail>.tt-genesis-acc-section-head button.tt-genesis-acc-head-btn{min-height:26px;height:26px;padding:0 7px;font-size:11px;gap:3px}

.tt-genesis-account .tt-genesis-home-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:4px 11px 11px}
.tt-genesis-account .tt-genesis-home-app{position:relative;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:7px;min-height:0;padding:10px 11px;border:1px solid var(--tt-line);border-radius:12px;background:var(--genesis-raised);color:var(--tt-text);text-align:left;transition:border-color .14s,background .14s}
.tt-genesis-account article.tt-genesis-home-app{padding:0;gap:0;overflow:hidden}
.tt-genesis-account .tt-genesis-home-app:hover{border-color:color-mix(in srgb,var(--genesis-accent) 48%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 5%,var(--genesis-raised))}
.tt-genesis-account .tt-genesis-acc-app-main{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:7px;width:100%;height:100%;min-height:0;margin:0;padding:10px 11px;border:0;border-radius:inherit;background:transparent;color:var(--tt-text);font:inherit;text-align:left;white-space:normal;cursor:pointer}
.tt-genesis-account article.tt-genesis-home-app .tt-genesis-acc-app-top{padding-right:26px}
.tt-genesis-account .tt-genesis-acc-app-edit{position:absolute;top:7px;right:7px;z-index:2;display:grid;place-items:center;width:24px;height:24px;min-width:24px;min-height:24px;margin:0;padding:0;border:1px solid transparent;border-radius:7px;background:transparent;color:var(--tt-muted);opacity:.68;cursor:pointer;transition:opacity .14s,background .14s,border-color .14s,color .14s}
.tt-genesis-account .tt-genesis-acc-app-edit .tt-g-ic{width:13px;height:13px}
.tt-genesis-account article.tt-genesis-home-app:hover .tt-genesis-acc-app-edit,.tt-genesis-account .tt-genesis-acc-app-edit:focus-visible{opacity:1}
.tt-genesis-account .tt-genesis-acc-app-edit:hover{opacity:1;border-color:color-mix(in srgb,var(--genesis-accent) 36%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 11%,var(--genesis-surface));color:var(--genesis-accent)}
@media(pointer:coarse){.tt-genesis-account .tt-genesis-acc-app-edit{opacity:.88;background:color-mix(in srgb,var(--genesis-subtle) 70%,transparent)}}
.tt-genesis-account .tt-genesis-acc-app-top{display:flex;align-items:center;gap:8px;width:100%;min-width:0}
.tt-genesis-account .tt-genesis-home-app .tt-genesis-home-icon-wrap{flex:none;display:block}
.tt-genesis-account .tt-genesis-home-app .tt-genesis-app-icon{width:30px;height:30px;border-radius:9px;font-size:15px}
.tt-genesis-account .tt-genesis-home-app .tt-genesis-app-icon .tt-icon{font-size:16px}
.tt-genesis-account .tt-genesis-acc-app-name{flex:1;min-width:0;font-size:13px;font-weight:700;line-height:1.25;color:var(--tt-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-genesis-account .tt-genesis-acc-app-badge{flex:none;padding:1px 6px;border-radius:999px;background:color-mix(in srgb,var(--genesis-accent) 14%,var(--genesis-surface));color:var(--genesis-accent);font-size:9.5px;font-weight:700;font-style:normal;line-height:1.35}
.tt-genesis-account .tt-genesis-acc-app-desc{display:-webkit-box;width:100%;max-width:100%;margin:0;overflow:hidden;color:var(--tt-muted);font-size:11px;line-height:1.45;text-align:left;text-overflow:ellipsis;white-space:normal;-webkit-box-orient:vertical;-webkit-line-clamp:2}
.tt-genesis-account .tt-genesis-home-app.create{border-style:dashed;border-color:color-mix(in srgb,var(--genesis-accent) 36%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 2.5%,var(--genesis-raised))}
.tt-genesis-account .tt-genesis-home-app.create .tt-genesis-acc-app-name{color:var(--genesis-accent)}
.tt-genesis-account .tt-genesis-home-app.create .tt-genesis-app-icon{background:transparent;border:1px dashed color-mix(in srgb,var(--genesis-accent) 45%,var(--tt-line));color:var(--genesis-accent)}
@container(max-width:259px){.tt-genesis-account .tt-genesis-home-grid{grid-template-columns:minmax(0,1fr)}}
@container(min-width:560px){.tt-genesis-account .tt-genesis-home-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;padding:6px 12px 12px}}
@container(min-width:860px){.tt-genesis-account .tt-genesis-home-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;padding:6px 12px 12px}}

/* Layout, Catalog Lists, Favorites & Empty States */
.tt-genesis-account-layout{display:grid;gap:10px;min-width:0;align-items:start}
.tt-genesis-account-list{display:grid;grid-template-columns:minmax(0,1fr);gap:7px;align-content:start;min-width:0;padding:4px 10px 10px}
.tt-genesis-account-row{display:flex;flex-direction:column;gap:5px;padding:9px 10px;border:1px solid var(--tt-line);border-radius:12px;background:var(--genesis-raised);min-width:0;transition:border-color .14s,background .14s}
.tt-genesis-account-row:hover{border-color:color-mix(in srgb,var(--genesis-accent) 42%,var(--tt-line))}
.tt-genesis-account-row>button[data-genesis-account="open"]{display:flex;align-items:center;gap:8px;text-align:start;width:100%;white-space:normal;background:transparent;border:0;padding:0;min-height:30px;justify-content:flex-start}
.tt-genesis-account-row>button[data-genesis-account="open"]:hover{background:transparent;border-color:transparent}
.tt-genesis-account-row-head{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.tt-genesis-account-row-head strong{font-size:12.5px;font-weight:700;line-height:1.25;color:var(--tt-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-genesis-account-row-head small{color:var(--tt-muted);font-size:10.5px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-genesis-account-row>button[aria-current="page"] .tt-genesis-account-row-head strong,.tt-genesis-account-row>button[aria-current="page"] .tt-genesis-account-row-top strong{color:var(--genesis-accent)}
.tt-genesis-account-row:has(>button[aria-current="page"]){border-color:color-mix(in srgb,var(--genesis-accent) 50%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 6%,var(--genesis-raised))}
.tt-genesis-account-row-ic{width:30px;height:30px;flex:none;display:grid;place-items:center;border-radius:9px;background:color-mix(in srgb,var(--genesis-accent) 14%,var(--genesis-surface));color:var(--genesis-accent);font-size:15px}
.tt-genesis-account-row-ic.is-fav{width:26px;height:26px;border-radius:8px;font-size:13px}
.tt-genesis-account-row-chev{flex:none;display:grid;place-items:center;width:16px;height:16px;color:var(--tt-muted);opacity:.65}
.tt-genesis-account-row.is-template,.tt-genesis-account-row.is-favorite{padding:7px 9px;border-radius:11px;gap:0}
.tt-genesis-account-row.is-template>button[data-genesis-account="open"],.tt-genesis-account-row.is-favorite>button[data-genesis-account="open"]{min-height:34px;gap:8px}
.tt-genesis-account-row-body{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.tt-genesis-account-row-top{display:flex;align-items:center;gap:5px;min-width:0}
.tt-genesis-account-row-top strong{flex:1;min-width:0;font-size:12px;font-weight:700;line-height:1.25;color:var(--tt-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-genesis-account-row-tag{flex:none;max-width:44%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1px 6px;border-radius:999px;background:color-mix(in srgb,var(--genesis-accent) 10%,var(--genesis-surface));color:var(--genesis-accent);font-size:9.5px;font-style:normal;font-weight:650;line-height:1.35}
.tt-genesis-account-row-excerpt{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tt-muted);font-size:11px;font-weight:400;line-height:1.35}
.tt-genesis-account-row-src{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tt-muted);font-size:9.5px;font-weight:500;line-height:1.25;opacity:.85}
.tt-genesis-account-row p{white-space:pre-wrap;color:var(--tt-muted);font-size:11.5px;line-height:1.48;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.tt-genesis-account-empty{grid-column:1/-1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-height:112px;padding:18px 14px;border:1px dashed var(--tt-line);border-radius:12px;background:var(--genesis-subtle);text-align:center}
.tt-genesis-account-empty-ic{display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:color-mix(in srgb,var(--genesis-accent) 11%,var(--genesis-surface));color:var(--genesis-accent);font-size:17px}
.tt-genesis-account-empty strong{font-size:12.5px;font-weight:700;color:var(--tt-text)}
.tt-genesis-account-empty small{max-width:300px;font-size:11px;line-height:1.45;color:var(--tt-muted)}

.tt-genesis-acc-fav-bar{display:flex;flex-direction:column;gap:4px;padding:2px 10px 7px}
.tt-genesis-acc-fav-toolbar{display:flex;flex-wrap:nowrap;align-items:center;gap:6px;min-width:0}
.tt-genesis-acc-fav-search{box-sizing:border-box;flex:1 1 0;min-width:0;display:flex;align-items:center;gap:4px;height:32px;padding:0 5px 0 8px;border:1px solid var(--tt-line);border-radius:9px;background:var(--genesis-subtle);color:var(--tt-muted);transition:border-color .14s,background .14s,box-shadow .14s}
.tt-genesis-acc-fav-search:focus-within{border-color:var(--genesis-accent);background:var(--genesis-raised);box-shadow:0 0 0 2px color-mix(in srgb,var(--genesis-accent) 14%,transparent)}
.tt-genesis-acc-fav-search-ic{flex:none;display:grid;place-items:center}
.tt-genesis-account .tt-genesis-acc-fav-search>input{flex:1;min-width:0;height:100%;min-height:0;padding:0;border:0;background:transparent;color:var(--tt-text);font-size:11.5px;outline:0;box-shadow:none}
.tt-genesis-acc-fav-search-end{flex:none;display:inline-flex;align-items:center}
.tt-genesis-acc-fav-search-end:empty{display:none}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-fav-inline-btn{height:22px;min-height:22px;padding:0 7px;border:1px solid color-mix(in srgb,var(--genesis-accent) 30%,var(--tt-line));border-radius:6px;background:color-mix(in srgb,var(--genesis-accent) 10%,var(--genesis-raised));color:var(--genesis-accent);font-size:10px;font-weight:700}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-fav-inline-btn:hover{background:color-mix(in srgb,var(--genesis-accent) 17%,var(--genesis-raised))}
.tt-genesis-acc-fav-inline-tag{padding:2px 6px;border-radius:6px;background:color-mix(in srgb,var(--genesis-accent) 10%,var(--genesis-surface));color:var(--genesis-accent);font-size:10px;font-weight:700;white-space:nowrap}
.tt-genesis-acc-fav-source-wrap{flex:none;width:66px;min-width:60px}
.tt-genesis-acc-fav-source-wrap .tt-choice{width:100%;min-width:0;font-size:11.5px}
.tt-genesis-acc-fav-source-wrap .tt-choice .tt-choice-trigger{display:flex;align-items:center;justify-content:space-between;gap:3px;height:32px;min-height:32px;padding:0 6px 0 8px!important;border-radius:9px!important;font-size:11.5px;font-weight:600;line-height:1.2;white-space:nowrap}
.tt-genesis-acc-fav-source-wrap .tt-choice .tt-choice-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}
.tt-genesis-acc-fav-source-wrap .tt-choice-chevron svg{width:13px;height:13px}
.tt-genesis-acc-fav-status{display:flex;align-items:center;gap:6px;padding-left:2px}
.tt-genesis-acc-fav-status:empty{display:none}
.tt-genesis-acc-fav-status small{font-size:10.5px;color:var(--tt-muted)}
.tt-genesis-acc-section>.tt-genesis-acc-section-head button.tt-genesis-acc-fav-add-btn{display:grid;place-items:center;width:30px;height:30px;min-width:30px;min-height:30px;padding:0;border-radius:8px;flex:none}
.tt-genesis-account-filters,.tt-genesis-account-form{display:grid;gap:7px;min-width:0}
.tt-genesis-account-form label{display:grid;gap:4px;font-size:11.5px;font-weight:600;color:var(--tt-muted)}
.tt-genesis-account-more{grid-column:1/-1;justify-self:center;min-height:30px;height:30px;font-size:11.5px}
@container(min-width:520px){.tt-genesis-acc-fav-source-wrap{width:118px}}

/* Detail Toolbar, Profiles Manager & Paginated Scheme Sheet */
.tt-genesis-account-detail{min-width:0;display:grid;gap:10px;align-content:start}
.tt-genesis-acc-app-scope{display:grid;gap:9px;min-width:0;--genesis-accent-ink:var(--genesis-accent)}
.tt-genesis-account-detail-card{display:grid;gap:10px;padding:11px 12px;border:1px solid var(--tt-line);border-radius:14px;background:var(--genesis-surface)}
.tt-genesis-acc-detail-toolbar{display:flex;flex-direction:column;padding:7px 9px;border:1px solid var(--tt-line);border-radius:13px;background:var(--genesis-surface)}
.tt-genesis-acc-detail-head{display:flex;align-items:center;gap:7px;min-width:0}
.tt-genesis-acc-detail-ic{flex:none;display:block}
.tt-genesis-acc-detail-ic .tt-genesis-app-icon{width:26px;height:26px;border-radius:8px;font-size:13px}
.tt-genesis-acc-detail-ic .tt-genesis-app-icon .tt-icon{font-size:14px}
.tt-genesis-acc-detail-head-actions{display:flex;align-items:center;gap:5px;flex:none}
.tt-genesis-acc-detail-title{flex:1;min-width:0;font-size:13.5px;font-weight:700;color:var(--tt-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-studio-btn{flex:none;min-height:30px;height:30px;padding:0 11px;border-radius:8px;font-size:11.5px;gap:5px}

.tt-genesis-acc-doc-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
.tt-genesis-acc-doc-title-row{display:flex;align-items:center;gap:8px;min-width:0}
.tt-genesis-acc-doc-title-row>div{display:flex;flex-direction:column;gap:1px;min-width:0}
.tt-genesis-acc-doc-head strong{font-size:13.5px;font-weight:700;color:var(--tt-text);line-height:1.2}
.tt-genesis-acc-doc-head small{font-size:11px;color:var(--tt-muted);line-height:1.3}
.tt-genesis-acc-doc-name-row{display:flex;align-items:center;gap:6px;min-width:0;flex-wrap:wrap}
.tt-genesis-acc-dirty-pill{flex:none;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,#2f9e52 12%,var(--genesis-surface));color:#247d40;font-size:10px;font-weight:700;line-height:1.25;white-space:nowrap}
.tt-genesis-acc-dirty-pill.is-dirty{background:color-mix(in srgb,#d58a32 15%,var(--genesis-surface));color:#ad6718}
.tt-genesis-acc-prof-card{gap:9px;padding:11px 12px}
.tt-genesis-acc-prof-card>.tt-genesis-acc-doc-head{flex-wrap:nowrap;padding-bottom:9px;border-bottom:1px solid var(--tt-line)}
.tt-genesis-acc-prof-card .tt-genesis-acc-doc-title-row{flex:1;min-width:0}
.tt-genesis-acc-prof-card .tt-genesis-acc-doc-heading small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-genesis-acc-prof-head-actions{flex:none;flex-wrap:nowrap;gap:5px}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-icon-btn{display:grid;place-items:center;width:30px;height:30px;min-height:30px;padding:0;border-radius:8px;color:var(--tt-muted)}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-icon-btn:hover:not(:disabled){color:var(--tt-text)}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-save-btn{min-height:30px;height:30px;padding:0 13px;border-radius:8px;font-size:12px}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-save-btn.is-dirty{box-shadow:0 0 0 2px color-mix(in srgb,var(--genesis-accent) 26%,transparent)}
.tt-genesis-acc-prof-unified{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;align-items:end}
.tt-genesis-acc-prof-field{position:relative;display:flex;flex-direction:column;gap:4px;min-width:0}
.tt-genesis-acc-prof-label-row{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:18px}
.tt-genesis-acc-prof-label-left{display:inline-flex;align-items:baseline;gap:6px;min-width:0;flex:1}
.tt-genesis-acc-field-label{flex:none;font-size:11px;font-weight:650;color:var(--tt-muted);line-height:1.25}
.tt-genesis-acc-prof-status-group{flex:none;display:inline-flex;align-items:center;gap:5px;min-width:0}
.tt-genesis-acc-inline-meta{font-size:10px;font-weight:400;color:var(--tt-muted);opacity:.82;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-inline-state{display:inline-flex;align-items:center;gap:4px;min-height:18px;height:18px;padding:0 7px;border:1px solid color-mix(in srgb,var(--genesis-accent) 32%,var(--tt-line));border-radius:999px;background:color-mix(in srgb,var(--genesis-accent) 9%,var(--genesis-raised));color:var(--genesis-accent);font-size:10px;font-weight:700;line-height:1}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-inline-state.is-active{border-color:color-mix(in srgb,#2f9e52 38%,var(--tt-line));background:color-mix(in srgb,#2f9e52 11%,var(--genesis-raised));color:#247d40}
.tt-genesis-acc-prof-dot{flex:none;width:6px;height:6px;border-radius:50%;background:#2f9e52}
.tt-genesis-acc-mode-seg{box-sizing:border-box;display:grid;grid-template-columns:1fr 1fr;gap:3px;height:36px;padding:3px;border:1px solid var(--tt-line);border-radius:10px;background:var(--genesis-subtle)}
.tt-genesis-acc-mode-seg.is-disabled{opacity:.58}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-mode-opt{display:flex;align-items:center;justify-content:center;min-height:28px;height:28px;padding:0 8px;border:1px solid transparent;border-radius:7px;background:transparent;color:var(--tt-muted);font-size:11.5px;font-weight:650;line-height:1;white-space:nowrap}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-mode-opt:hover:not(:disabled){border-color:transparent;background:color-mix(in srgb,var(--genesis-accent) 6%,transparent);color:var(--tt-text)}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-mode-opt.is-active{border-color:color-mix(in srgb,var(--genesis-accent) 38%,var(--tt-line));background:var(--genesis-raised);color:var(--genesis-accent);font-weight:700;box-shadow:0 1px 2px rgba(18,24,38,.06)}
.tt-genesis-acc-prof-picker-row{display:flex;align-items:center;gap:6px;min-width:0;height:36px}
.tt-genesis-acc-prof-select-wrap{position:relative;flex:1;min-width:0;height:36px;border-radius:10px;transition:box-shadow .22s}
.tt-genesis-acc-prof-select-wrap.is-switched{animation:ttGenesisProfSwitch .7s ease-out}
@keyframes ttGenesisProfSwitch{0%{box-shadow:0 0 0 3px color-mix(in srgb,var(--genesis-accent) 34%,transparent)}100%{box-shadow:0 0 0 0 transparent}}
.tt-genesis-acc-prof-select-dot{position:absolute;left:11px;top:50%;z-index:2;width:7px;height:7px;border-radius:50%;border:1.5px solid var(--tt-line-2);background:transparent;transform:translateY(-50%);pointer-events:none;transition:background .14s,border-color .14s,box-shadow .14s}
.tt-genesis-acc-prof-select-wrap.is-active .tt-genesis-acc-prof-select-dot{border-color:#2f9e52;background:#2f9e52;box-shadow:0 0 0 2px color-mix(in srgb,#2f9e52 20%,transparent)}
.tt-genesis-acc-prof-select-wrap .tt-choice{width:100%;min-width:0;height:36px}
.tt-genesis-acc-prof-select-wrap .tt-choice .tt-choice-trigger{height:36px;min-height:36px;padding:0 9px 0 25px!important;border-radius:10px!important;font-size:12.5px;font-weight:650;line-height:1.2}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-prof-mgr-btn{flex:none;display:grid;place-items:center;width:36px;height:36px;min-height:36px;padding:0;border:1px solid var(--tt-line);border-radius:10px;background:var(--genesis-raised);color:var(--tt-muted)}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-prof-mgr-btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--genesis-accent) 44%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 6%,var(--genesis-raised));color:var(--genesis-accent)}
.tt-genesis-acc-prof-bar.is-empty{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:6px;height:36px;padding:3px 5px 3px 10px;border:1px solid var(--tt-line);border-radius:10px;background:var(--genesis-raised)}
.tt-genesis-acc-prof-bar-empty{font-size:11.5px;color:var(--tt-muted)}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-prof-bar-new-empty{min-height:26px;height:26px;padding:0 9px;border-color:color-mix(in srgb,var(--genesis-accent) 30%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 10%,var(--genesis-surface));color:var(--genesis-accent);font-size:11px}

.tt-genesis-editor-overlay.tt-genesis-pm-overlay{justify-content:center;align-items:center;padding:12px}
.tt-genesis-pm-sheet{display:flex;flex-direction:column;width:min(480px,100%);max-height:min(82%,560px);overflow:hidden;border-radius:16px}
.tt-genesis-pm-sheet>header{flex:none;padding:10px 12px}
.tt-genesis-pm-sheet>header strong{display:inline-flex;align-items:center;gap:6px;font-size:13.5px}
.tt-genesis-pm-sheet>header small{font-size:10.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-genesis-account button[data-genesis-account].tt-genesis-pm-close-btn{flex:none;display:grid;place-items:center;width:28px;height:28px;min-height:28px;padding:0;border-radius:8px;background:var(--genesis-subtle);color:var(--tt-muted)}
.tt-genesis-account button[data-genesis-account].tt-genesis-pm-close-btn:hover{color:var(--tt-text)}
.tt-genesis-pm-toolbar{flex:none;display:flex;flex-wrap:nowrap;align-items:center;gap:6px;padding:8px 11px;border-bottom:1px solid var(--tt-line);background:var(--genesis-modal)}
.tt-genesis-pm-search{flex:1;min-width:0;display:grid;grid-template-columns:28px minmax(0,1fr);align-items:center;height:32px;border:1px solid var(--tt-line);border-radius:9px;background:var(--genesis-subtle);color:var(--tt-muted);transition:border-color .14s,background .14s}
.tt-genesis-pm-search:focus-within{border-color:var(--genesis-accent);background:var(--genesis-raised)}
.tt-genesis-pm-search>span{display:grid;place-items:center}
.tt-genesis-account .tt-genesis-pm-search>input{width:100%;height:30px;min-height:30px;padding:0 8px 0 0;border:0;background:transparent;color:var(--tt-text);font-size:12px;outline:0;box-shadow:none}
.tt-genesis-account button[data-genesis-account].tt-genesis-pm-add-btn{flex:none;display:grid;place-items:center;width:32px;height:32px;min-height:32px;padding:0;border-color:color-mix(in srgb,var(--genesis-accent) 32%,var(--tt-line));border-radius:9px;background:color-mix(in srgb,var(--genesis-accent) 11%,var(--genesis-surface));color:var(--genesis-accent)}
.tt-genesis-account button[data-genesis-account].tt-genesis-pm-add-btn:hover{background:color-mix(in srgb,var(--genesis-accent) 18%,var(--genesis-surface))}
.tt-genesis-pm-list{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:5px;padding:9px 11px;background:var(--genesis-subtle)}
.tt-genesis-pm-row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:6px;padding:7px 8px 7px 10px;border:1px solid var(--tt-line);border-radius:10px;background:var(--genesis-raised);transition:border-color .14s,background .14s}
.tt-genesis-pm-row:hover{border-color:color-mix(in srgb,var(--genesis-accent) 40%,var(--tt-line))}
.tt-genesis-pm-row.is-selected{border-color:color-mix(in srgb,var(--genesis-accent) 52%,var(--tt-line));border-left:3px solid var(--genesis-accent);padding-left:8px;background:color-mix(in srgb,var(--genesis-accent) 7%,var(--genesis-raised))}
.tt-genesis-account button[data-genesis-account].tt-genesis-pm-select{display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-width:0;min-height:0;padding:0;border:0;border-radius:6px;background:transparent;color:var(--tt-text);text-align:left;white-space:normal}
.tt-genesis-account button[data-genesis-account].tt-genesis-pm-select:hover{background:transparent}
.tt-genesis-pm-row-title{display:flex;align-items:center;gap:5px;min-width:0;width:100%}
.tt-genesis-pm-row-title strong{display:-webkit-box;overflow:hidden;font-size:12px;font-weight:700;line-height:1.28;word-break:break-word;-webkit-box-orient:vertical;-webkit-line-clamp:2}
.tt-genesis-pm-row-meta{display:flex;align-items:center;flex-wrap:wrap;gap:4px;font-size:10px;color:var(--tt-muted)}
.tt-genesis-pm-row-meta em{padding:1px 5px;border-radius:999px;font-size:9.5px;font-style:normal;font-weight:700;line-height:1.3}
.tt-genesis-pm-row-meta em.is-active{background:color-mix(in srgb,#2f9e52 13%,var(--genesis-surface));color:#247d40}
.tt-genesis-pm-row-meta em.is-editing{background:color-mix(in srgb,var(--genesis-accent) 13%,var(--genesis-surface));color:var(--genesis-accent)}
.tt-genesis-pm-row-actions{display:flex;align-items:center;gap:4px;flex:none}
.tt-genesis-account button[data-genesis-account].tt-genesis-pm-ic-btn{display:grid;place-items:center;width:28px;height:28px;min-height:28px;padding:0;border-radius:7px;background:var(--genesis-subtle);color:var(--tt-muted)}
.tt-genesis-account button[data-genesis-account].tt-genesis-pm-ic-btn:hover{color:var(--tt-text)}
.tt-genesis-account button[data-genesis-account].tt-genesis-pm-ic-btn.is-toggle:hover{border-color:color-mix(in srgb,#2f9e52 40%,var(--tt-line));color:#247d40}
.tt-genesis-account button[data-genesis-account].tt-genesis-pm-ic-btn.is-toggle.is-active{border-color:color-mix(in srgb,#2f9e52 45%,var(--tt-line));background:color-mix(in srgb,#2f9e52 14%,var(--genesis-raised));color:#247d40}
.tt-genesis-pm-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:110px;padding:16px;text-align:center;color:var(--tt-muted)}
.tt-genesis-pm-empty strong{font-size:12.5px;color:var(--tt-text)}
.tt-genesis-pm-empty small{font-size:11px}
.tt-genesis-pm-sheet>footer{flex:none;display:flex;align-items:center;justify-content:center;gap:8px;padding:7px 11px;border-top:1px solid var(--tt-line);background:var(--genesis-modal)}
.tt-genesis-pm-pager{display:inline-flex;align-items:center;gap:8px;font-size:11px;color:var(--tt-muted);font-variant-numeric:tabular-nums}
.tt-genesis-account button[data-genesis-account].tt-genesis-pm-page-btn{display:grid;place-items:center;width:28px;height:28px;min-height:28px;padding:0;border-radius:7px;background:var(--genesis-subtle);color:var(--tt-text)}
@container(min-width:540px){.tt-genesis-acc-prof-unified{grid-template-columns:minmax(188px,.78fr) minmax(0,1.42fr);gap:10px}}
@container(max-width:420px){
  .tt-genesis-editor-overlay.tt-genesis-pm-overlay{padding:10px 8px}
  .tt-genesis-pm-list{padding:8px 9px}
  .tt-genesis-pm-row{gap:5px;padding:7px 7px 7px 9px}
  .tt-genesis-pm-row.is-selected{padding-left:7px}
  .tt-genesis-pm-row-actions{gap:3px}
  .tt-genesis-account button[data-genesis-account].tt-genesis-pm-ic-btn{width:26px;height:26px;min-height:26px}
  .tt-genesis-account button[data-genesis-account].tt-genesis-pm-ic-btn .tt-g-ic{width:13px;height:13px}
}
@container(max-width:340px){
  .tt-genesis-acc-prof-card>.tt-genesis-acc-doc-head{gap:5px}
  .tt-genesis-acc-prof-card .tt-genesis-acc-doc-title-row{gap:6px}
  .tt-genesis-acc-prof-card .tt-genesis-acc-doc-heading small{display:none}
  .tt-genesis-account button[data-genesis-account].tt-genesis-acc-save-btn{padding:0 10px}
}

/* Centered Template & Read-First Favorite Modals */
.tt-genesis-editor-overlay.tt-genesis-modal-overlay{justify-content:center;align-items:center;padding:12px}
.tt-genesis-tpl-sheet,.tt-genesis-fav-sheet{display:flex;flex-direction:column;width:min(480px,100%);max-height:min(86%,580px);overflow:hidden;border-radius:16px}
.tt-genesis-tpl-sheet>header,.tt-genesis-fav-sheet>header{flex:none;padding:10px 12px;gap:8px}
.tt-genesis-editor-sheet>header>.tt-genesis-modal-head-copy{display:flex;flex-direction:row;align-items:center;gap:8px;min-width:0;flex:1}
.tt-genesis-modal-ic{flex:none;display:block}
.tt-genesis-modal-ic .tt-genesis-app-icon{width:30px;height:30px;border-radius:9px;font-size:15px}
.tt-genesis-modal-ic .tt-genesis-app-icon .tt-icon{font-size:15px}
.tt-genesis-modal-title-wrap{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}
.tt-genesis-modal-title-wrap strong{font-size:13.5px;font-weight:750;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-genesis-modal-title-wrap small{font-size:10.5px;color:var(--tt-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-genesis-tpl-body{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:9px;padding:11px 12px;background:var(--genesis-modal);-webkit-overflow-scrolling:touch;touch-action:pan-y}
.tt-genesis-tpl-chips{display:flex;flex-wrap:wrap;gap:5px}
.tt-genesis-tpl-chips span{padding:2px 8px;border:1px solid var(--tt-line);border-radius:999px;background:var(--genesis-subtle);color:var(--tt-muted);font-size:10.5px;font-weight:600;line-height:1.35}
.tt-genesis-tpl-desc{padding:9px 11px;border:1px solid var(--tt-line);border-radius:10px;background:var(--genesis-subtle);color:var(--tt-text);font-size:12px;line-height:1.6;white-space:pre-wrap}
.tt-genesis-tpl-foot{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-top:1px solid var(--tt-line);background:var(--genesis-modal)}
.tt-genesis-account button[data-genesis-account].tt-genesis-tpl-create-btn{flex:none;height:29px;min-height:29px;padding:0 13px;border-radius:8px;font-size:11.5px;font-weight:700}
.tt-genesis-tpl-icon-actions{display:flex;align-items:center;gap:2px;flex:none}
.tt-genesis-foot-sep{display:block;width:1px;height:14px;margin:0 3px;background:var(--tt-line);flex:none}
.tt-genesis-account button[data-genesis-account].tt-genesis-modal-ic-btn{display:grid;place-items:center;width:28px;height:28px;min-width:28px;min-height:28px;padding:0;border:1px solid transparent;border-radius:7px;background:transparent;color:var(--tt-muted);transition:background .13s,color .13s,border-color .13s}
.tt-genesis-account button[data-genesis-account].tt-genesis-modal-ic-btn:hover:not(:disabled){border-color:var(--tt-line);background:var(--genesis-subtle);color:var(--tt-text)}
.tt-genesis-account button[data-genesis-account].tt-genesis-modal-ic-btn:disabled{opacity:.32;cursor:default}
.tt-genesis-account button[data-genesis-account].tt-genesis-modal-ic-btn.danger{border-color:transparent;background:transparent;color:var(--tt-muted)}
.tt-genesis-account button[data-genesis-account].tt-genesis-modal-ic-btn.danger:hover:not(:disabled){border-color:color-mix(in srgb,var(--tt-bad,#c84b45) 30%,var(--tt-line));background:color-mix(in srgb,var(--tt-bad,#c84b45) 9%,var(--genesis-raised));color:var(--tt-bad,#c84b45)}
.tt-genesis-fav-head-line{display:flex;align-items:center;gap:6px;min-width:0}
.tt-genesis-fav-mode-pill{flex:none;padding:1px 6px;border-radius:999px;background:var(--genesis-subtle);border:1px solid var(--tt-line);color:var(--tt-muted);font-size:9.5px;font-style:normal;font-weight:700;line-height:1.35}
.tt-genesis-fav-mode-pill.is-editing{border-color:color-mix(in srgb,var(--genesis-accent) 34%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 11%,var(--genesis-surface));color:var(--genesis-accent)}
.tt-genesis-fav-body{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:10px 12px;background:var(--genesis-modal);-webkit-overflow-scrolling:touch;touch-action:pan-y}
.tt-genesis-fav-form{gap:7px}
.tt-genesis-fav-form label{gap:3px;font-size:11px;font-weight:650;color:var(--tt-muted)}
.tt-genesis-fav-form input[data-favorite-field="title"]{height:32px;min-height:32px;padding:4px 9px;font-size:12.5px;font-weight:600}
.tt-genesis-fav-form textarea[data-favorite-field="content"]{box-sizing:border-box;min-height:44px;max-height:220px;padding:8px 10px;font-family:var(--tt-font,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif);font-size:12.5px;font-weight:400;line-height:1.58;resize:vertical;overflow-y:auto}
.tt-genesis-fav-form textarea[data-favorite-field="note"]{box-sizing:border-box;min-height:34px;max-height:96px;padding:6px 9px;font-family:var(--tt-font,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif);font-size:12px;font-weight:400;line-height:1.5;resize:vertical;overflow-y:auto}
.tt-genesis-account .tt-genesis-fav-sheet.is-reading .tt-genesis-fav-form :is(input,textarea)[readonly]{background:color-mix(in srgb,var(--tt-sunken) 78%,var(--genesis-modal));border-color:color-mix(in srgb,var(--tt-line) 90%,transparent);color:var(--tt-text);box-shadow:none;cursor:text;resize:none}
.tt-genesis-account .tt-genesis-fav-sheet.is-reading .tt-genesis-fav-form :is(input,textarea)[readonly]:focus{border-color:var(--tt-line-2);box-shadow:none}
.tt-genesis-fav-foot{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-top:1px solid var(--tt-line);background:var(--genesis-modal)}
.tt-genesis-fav-foot-left,.tt-genesis-fav-foot-right{display:flex;align-items:center;gap:5px;flex:none}
.tt-genesis-fav-foot-right{margin-left:auto}
.tt-genesis-account button[data-genesis-account].tt-genesis-fav-sec-btn,.tt-genesis-account button[data-genesis-account].tt-genesis-fav-pri-btn{height:28px;min-height:28px;padding:0 11px;border-radius:8px;font-size:11.5px}
.tt-genesis-account button[data-genesis-account].tt-genesis-fav-sec-btn{border:1px solid var(--tt-line);background:var(--genesis-raised);color:var(--tt-text)}
.tt-genesis-account button[data-genesis-account].tt-genesis-fav-sec-btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--genesis-accent) 42%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 6%,var(--genesis-raised))}
@container(max-width:420px){
  .tt-genesis-editor-overlay.tt-genesis-modal-overlay{padding:10px 8px}
  .tt-genesis-tpl-sheet,.tt-genesis-fav-sheet{max-height:min(90%,580px)}
  .tt-genesis-tpl-foot{gap:6px;padding:8px 10px}
  .tt-genesis-tpl-icon-actions{gap:4px}
  .tt-genesis-fav-body{padding:9px 10px}
  .tt-genesis-fav-form textarea[data-favorite-field="content"]{max-height:180px}
  .tt-genesis-fav-foot{padding:8px 10px}
}

/* Inline Account Node Library Host */
.tt-genesis-acc-lib-shell{display:flex;flex-direction:column;min-width:0;border:1px solid var(--tt-line);border-radius:14px;background:var(--genesis-modal);overflow:visible}
.tt-genesis-acc-lib-head{display:flex;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:6px;min-height:36px;padding:5px 9px;border-bottom:1px solid var(--tt-line);border-radius:13px 13px 0 0;background:var(--genesis-surface)}
.tt-genesis-acc-lib-head .tt-genesis-acc-doc-title-row{flex:1;min-width:0;gap:6px}
.tt-genesis-acc-lib-head .tt-genesis-acc-doc-title-row>.tt-genesis-acc-lib-title{display:flex;flex-direction:row;align-items:center;gap:5px;min-width:0;flex-wrap:nowrap}
.tt-genesis-account .tt-genesis-acc-lib-head button[data-genesis-account].tt-genesis-acc-back-btn{width:26px;height:26px;min-width:26px;min-height:26px;border-radius:7px}
.tt-genesis-acc-lib-head .tt-genesis-acc-prof-head-actions{gap:4px}
.tt-genesis-acc-lib-head button[data-genesis-account].tt-genesis-acc-icon-btn{width:26px;height:26px;min-height:26px;border-radius:7px}
.tt-genesis-acc-lib-head button[data-genesis-account].tt-genesis-acc-save-btn{min-height:26px;height:26px;padding:0 10px;border-radius:7px;font-size:11px}
.tt-genesis-acc-lib-add-btn{display:grid;place-items:center;width:26px;height:26px;min-height:26px;padding:0;border:1px solid color-mix(in srgb,var(--genesis-accent) 34%,var(--tt-line));border-radius:7px;background:color-mix(in srgb,var(--genesis-accent) 11%,var(--genesis-surface));color:var(--genesis-accent);cursor:pointer;transition:background .14s,border-color .14s}
.tt-genesis-acc-lib-add-btn:hover{background:color-mix(in srgb,var(--genesis-accent) 18%,var(--genesis-surface))}
.tt-genesis-acc-lib-title strong{flex:none;font-size:12.5px;font-weight:750;color:var(--tt-text);line-height:1.2;white-space:nowrap}
.tt-genesis-acc-lib-count{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;color:var(--tt-muted)}
@container(max-width:390px){.tt-genesis-acc-lib-count{display:none}}
.tt-genesis-account [data-account-detail] .tt-genesis-app-editor{max-width:100%}
.tt-genesis-account-library .tt-genesis-library-workspace{max-height:none;height:auto;min-height:0;width:100%;min-width:0;overflow:visible;border:0;border-radius:0 0 13px 13px;box-shadow:none}
.tt-genesis-acc-lib-shell.is-subview .tt-genesis-library-workspace{border-radius:13px}
.tt-genesis-account-library :is(.tt-genesis-library-node-detail,.tt-genesis-library-set-detail,.tt-genesis-library-detail){border-radius:13px}
.tt-genesis-account-library :is(.tt-genesis-library-node-detail,.tt-genesis-library-set-detail,.tt-genesis-library-detail)>footer{border-radius:0 0 13px 13px}
.tt-genesis-account-library .tt-genesis-library-layout{overflow:visible}
.tt-genesis-account-library .tt-genesis-library-rail{max-height:min(65vh,520px);position:sticky;top:8px;align-self:start;border-bottom-left-radius:13px}
.tt-genesis-account-library .tt-genesis-library-results{height:auto;overflow:visible;border-radius:0 0 13px 13px}
.tt-genesis-account-library .tt-genesis-library-list,.tt-genesis-account-library .tt-genesis-library-empty,.tt-genesis-account-library .tt-genesis-library-pager{border-radius:0 0 13px 13px}
.tt-genesis-account-library .tt-genesis-library-list{overflow:visible;overscroll-behavior:auto;touch-action:pan-y}

/* App Editor Collapsible Quick Commands Section */
.tt-genesis-account-commands{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--tt-line);border-radius:14px;background:var(--genesis-surface)}
.tt-genesis-acc-cmd-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 11px;border-bottom:1px solid var(--tt-line);background:linear-gradient(135deg,color-mix(in srgb,var(--genesis-accent) 7%,var(--genesis-surface)),var(--genesis-surface))}
.tt-genesis-acc-cmd-head>div{display:flex;flex-direction:column;gap:1px;min-width:0}
.tt-genesis-acc-cmd-head strong{display:inline-flex;align-items:center;gap:6px;font-size:13.5px;font-weight:750;color:var(--tt-text);line-height:1.25}
.tt-genesis-acc-cmd-head small{font-size:10.5px;color:var(--tt-muted);line-height:1.3}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-cmd-add-btn{flex:none;height:28px;min-height:28px;padding:0 10px;border:1px solid color-mix(in srgb,var(--genesis-accent) 26%,var(--tt-line));border-radius:8px;background:color-mix(in srgb,var(--genesis-accent) 10%,var(--genesis-surface));color:var(--genesis-accent);font-size:11.5px;font-weight:650;line-height:1}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-cmd-add-btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--genesis-accent) 48%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 16%,var(--genesis-surface))}
.tt-genesis-acc-cmd-list{display:flex;flex-direction:column;gap:6px;padding:8px}
.tt-genesis-acc-cmd-list.has-open .tt-genesis-acc-cmd-card:not(.is-open){opacity:.74}
.tt-genesis-acc-cmd-list.has-open .tt-genesis-acc-cmd-card:not(.is-open):hover{opacity:1}
.tt-genesis-acc-cmd-card{overflow:hidden;border:1px solid var(--tt-line);border-radius:11px;background:var(--genesis-raised);transition:border-color .15s,opacity .15s,box-shadow .16s}
.tt-genesis-acc-cmd-card.is-open{border-color:color-mix(in srgb,var(--genesis-accent) 52%,var(--tt-line));box-shadow:0 4px 16px color-mix(in srgb,var(--genesis-accent) 10%,rgba(18,24,38,.06))}
.tt-genesis-acc-cmd-card.is-highlight{animation:ttGenesisNodePulse 1.1s ease-out}
.tt-genesis-acc-cmd-card summary{display:grid;grid-template-columns:24px minmax(0,1fr) auto 16px;align-items:center;gap:7px;min-height:44px;padding:6px 9px;cursor:pointer;list-style:none;transition:background .14s}
.tt-genesis-acc-cmd-card summary::-webkit-details-marker{display:none}
.tt-genesis-acc-cmd-card summary:hover{background:color-mix(in srgb,var(--genesis-accent) 4%,transparent)}
.tt-genesis-acc-cmd-card.is-open>details>summary{background:color-mix(in srgb,var(--genesis-accent) 6%,var(--genesis-surface))}
.tt-genesis-acc-cmd-card summary .order{display:grid;width:24px;height:24px;place-items:center;border-radius:7px;background:var(--genesis-subtle);color:var(--tt-muted);font-size:10.5px;font-weight:800}
.tt-genesis-acc-cmd-card.is-open>details>summary .order{background:var(--genesis-accent);color:var(--genesis-on-accent,#fff)}
.tt-genesis-acc-cmd-summary-copy{display:flex;flex-direction:column;gap:1px;min-width:0}
.tt-genesis-acc-cmd-summary-copy strong{font-size:12px;font-weight:700;color:var(--tt-text);line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-genesis-acc-cmd-summary-copy small{font-size:10.5px;color:var(--tt-muted);line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-genesis-acc-cmd-star{grid-column:3;display:inline-flex;align-items:center;justify-content:center;gap:3px;height:20px;padding:0 6px;border-radius:6px;background:color-mix(in srgb,#d58a32 14%,var(--genesis-surface));color:#b06b17;font-size:10px;font-style:normal;font-weight:750;line-height:1;white-space:nowrap}
.tt-genesis-acc-cmd-star .tt-g-ic{display:inline-grid;place-items:center;width:10.5px;height:10.5px;flex:none;margin:0;transform:translateY(.5px)}
.tt-genesis-acc-cmd-star .tt-g-ic svg{display:block;width:100%;height:100%;margin:0}
.tt-genesis-acc-cmd-star>span:last-child{display:inline-flex;align-items:center;line-height:1}
.tt-genesis-acc-cmd-card summary .tt-genesis-editor-chevron{grid-column:4;justify-self:end}
.tt-genesis-acc-cmd-card details[open]>summary .tt-genesis-editor-chevron{transform:rotate(180deg);color:var(--genesis-accent)}
.tt-genesis-acc-cmd-body{display:flex;flex-direction:column;gap:7px;padding:6px 9px 9px;border-top:1px solid var(--tt-line);background:var(--genesis-raised)}
.tt-genesis-acc-cmd-toolbar{display:flex;align-items:center;justify-content:space-between;gap:6px}
.tt-genesis-acc-cmd-icon-actions{display:flex;align-items:center;gap:2px}
.tt-genesis-cmd-sep{display:block;width:1px;height:14px;margin:0 3px;background:var(--tt-line);flex:none}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-cmd-ic-btn{display:grid;place-items:center;width:28px;height:28px;min-width:28px;min-height:28px;padding:0;border:0;border-radius:7px;background:transparent;color:var(--genesis-accent);transition:background .13s,color .13s}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-cmd-ic-btn:hover:not(:disabled){background:var(--genesis-subtle)}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-cmd-ic-btn:disabled{opacity:.32;cursor:default}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-cmd-ic-btn.danger{border:0;background:transparent;color:var(--tt-bad,#c84b45)}
.tt-genesis-account button[data-genesis-account].tt-genesis-acc-cmd-ic-btn.danger:hover:not(:disabled){background:color-mix(in srgb,var(--tt-bad,#c84b45) 10%,transparent)}
.tt-genesis-acc-cmd-switch{position:relative;display:inline-flex;align-items:center;gap:6px;height:28px;min-height:28px;padding:0 7px;border-radius:7px;background:var(--genesis-subtle);color:var(--tt-text);cursor:pointer;user-select:none}
.tt-genesis-acc-cmd-switch>input{position:absolute;width:1px;height:1px;min-height:1px;opacity:0;pointer-events:none}
.tt-genesis-acc-cmd-switch>span{position:relative;flex:none;width:28px;height:16px;border-radius:999px;background:var(--tt-line);transition:background .18s}
.tt-genesis-acc-cmd-switch>span>i{position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:var(--genesis-raised);box-shadow:0 1px 2px rgba(0,0,0,.22);transition:transform .18s}
.tt-genesis-acc-cmd-switch>input:checked+span{background:#d58a32}
.tt-genesis-acc-cmd-switch>input:checked+span>i{transform:translateX(12px)}
.tt-genesis-acc-cmd-switch>input:focus-visible+span{outline:2px solid var(--genesis-accent);outline-offset:2px}
.tt-genesis-acc-cmd-switch>b{font-size:10.5px;font-weight:650;color:var(--tt-muted)}
.tt-genesis-acc-cmd-switch:has(input:checked)>b{color:#b06b17}
.tt-genesis-acc-cmd-fields{gap:6px}
.tt-genesis-acc-cmd-fields label{gap:3px;font-size:10.5px;font-weight:600;color:var(--tt-muted)}
.tt-genesis-account .tt-genesis-acc-cmd-fields input{height:31px;min-height:31px;padding:4px 8px;border-radius:8px;font-size:12px;font-weight:400;line-height:1.35}
.tt-genesis-account .tt-genesis-acc-cmd-fields textarea{box-sizing:border-box;min-height:34px;max-height:220px;padding:7px 9px;border-radius:8px;font-family:var(--tt-font,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif);font-size:12.5px;font-weight:400;line-height:1.55;resize:vertical;overflow-y:auto}
@container(max-width:520px){.tt-genesis-acc-cmd-fields textarea{max-height:180px}}
.tt-genesis-acc-cmd-empty{font-size:11.5px;color:var(--tt-muted);padding:12px;text-align:center}

/* Responsive Catalog & Master-Detail Breakpoints */
@container(min-width:540px){
  .tt-genesis-account-list.is-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:6px 12px 12px}
  .tt-genesis-account-filters{grid-template-columns:minmax(0,1fr) minmax(130px,200px)}
}
@container(min-width:600px){.tt-genesis-account-layout[data-detail="true"]{grid-template-columns:minmax(200px,31%) minmax(0,1fr)}}
@container(min-width:860px){
  .tt-genesis-account-list.is-grid[data-page="templates"]{grid-template-columns:repeat(3,minmax(0,1fr))}
  .tt-genesis-account-layout[data-detail="true"]{grid-template-columns:minmax(230px,27%) minmax(0,1fr)}
}
@container(max-width:599px){
  .tt-genesis-account-layout[data-detail="true"]>[data-account-list]{display:none}
  .tt-genesis-account-library .tt-genesis-library-workspace{min-height:0;border:0;border-radius:0 0 13px 13px;box-shadow:none}
  .tt-genesis-acc-lib-shell.is-subview .tt-genesis-library-workspace{border-radius:13px}
}

/* Account Studio: Story-Oracle-Aligned Proportions, App Accent Theming & Message Bubbles */
#tavern-toolbox-root .tt-shell-main:has(.tt-genesis.tt-genesis-account-studio[data-genesis-page="studio"]){padding:9px 10px 10px;gap:7px}
#tavern-toolbox-root .tt-shell-main:has(.tt-genesis.tt-genesis-account-studio[data-genesis-page="studio"]) .tt-genesis-source-bar{margin-bottom:0;padding-bottom:6px;border-bottom:1px solid var(--tt-line)}
@container(max-width:620px){#tavern-toolbox-root .tt-shell-main:has(.tt-genesis.tt-genesis-account-studio[data-genesis-page="studio"]){padding:8px 9px 10px;gap:6px}}
.tt-genesis-account-conversation{min-width:0;display:flex;flex:1;min-height:0;flex-direction:column}
.tt-genesis-account-studio{container-type:inline-size;min-width:0;overflow-wrap:anywhere;--genesis-accent-ink:var(--genesis-accent)}
.tt-genesis-account-studio select.tt-choice-native{display:none!important}
.tt-genesis-account-studio .tt-genesis-acc-studio-frame{border:0;border-radius:0;background:transparent;box-shadow:none;gap:7px}
.tt-genesis-account-studio .tt-genesis-acc-studio-head{display:grid;grid-template-columns:34px minmax(0,1.08fr) minmax(88px,.92fr) auto;align-items:center;gap:5px;min-height:34px;padding:0;border:0;background:transparent}
.tt-genesis-account-studio .tt-genesis-acc-studio-head .tt-genesis-acc-st-btn{box-sizing:border-box;display:grid;place-items:center;width:34px;min-width:34px;height:34px;min-height:34px;padding:0;border:1px solid var(--tt-line);border-radius:9px;background:var(--genesis-studio-raised);color:var(--tt-text);cursor:pointer;transition:border-color .14s,background .14s,color .14s}
.tt-genesis-account-studio .tt-genesis-acc-studio-head .tt-genesis-acc-st-btn .tt-g-ic{width:15px;height:15px}
.tt-genesis-account-studio .tt-genesis-acc-studio-head .tt-genesis-acc-st-btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--genesis-accent-ink) 44%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 7%,var(--genesis-studio-raised));color:var(--genesis-accent-ink)}
.tt-genesis-account-studio .tt-genesis-acc-studio-head .tt-genesis-acc-st-back{border-color:color-mix(in srgb,var(--genesis-accent) 26%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 10%,var(--genesis-studio-raised));color:var(--genesis-accent-ink)}
.tt-genesis-account-studio .tt-genesis-acc-studio-id{box-sizing:border-box;display:flex;align-items:center;gap:6px;min-width:0;height:34px;padding:0 9px 0 5px;border:1px solid var(--tt-line);border-radius:9px;background:var(--genesis-studio-raised);overflow:hidden}
.tt-genesis-account-studio .tt-genesis-acc-studio-ic{flex:none;display:block}
.tt-genesis-account-studio .tt-genesis-acc-studio-ic .tt-genesis-app-icon{width:23px;height:23px;border-radius:7px;font-size:12px}
.tt-genesis-account-studio .tt-genesis-acc-studio-ic .tt-genesis-app-icon .tt-icon{font-size:13px}
.tt-genesis-account-studio .tt-genesis-acc-studio-id-copy{display:flex;align-items:center;min-width:0;flex:1;overflow:hidden}
.tt-genesis-account-studio .tt-genesis-acc-studio-id-copy strong{font-size:12px;font-weight:650;line-height:1.2;color:var(--tt-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-genesis-account-studio .tt-genesis-account-thread-slot{min-width:0;height:34px;display:flex;align-items:center}
.tt-genesis-account-studio .tt-genesis-account-thread-slot .tt-choice{width:100%;min-width:0;height:34px;--tt-choice-accent:var(--genesis-accent-ink);--tt-control:var(--genesis-studio-raised)}
.tt-genesis-account-studio .tt-genesis-account-thread-slot .tt-choice .tt-choice-trigger{display:flex;align-items:center;justify-content:space-between;gap:4px;height:34px;min-height:34px;padding:0 7px 0 9px!important;border-radius:9px!important;font-size:12px;font-weight:600;line-height:1.2;white-space:nowrap;flex-wrap:nowrap}
.tt-genesis-account-studio .tt-genesis-account-thread-slot .tt-choice .tt-choice-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}
.tt-genesis-account-studio .tt-genesis-account-thread-slot .tt-choice-chevron svg{width:13px;height:13px}
.tt-genesis-account-studio .tt-genesis-account-thread-slot select:not(.tt-choice-native){box-sizing:border-box;width:100%;min-width:0;height:34px;min-height:34px;padding:0 8px;border:1px solid var(--tt-line);border-radius:9px;background:var(--genesis-studio-raised);color:var(--tt-text);font:inherit;font-size:12px;font-weight:600;cursor:pointer}
.tt-genesis-account-studio .tt-genesis-acc-studio-actions{display:flex;align-items:center;gap:4px;flex:none}
.tt-genesis-account-loading{font-size:11px;color:var(--tt-muted);padding-inline:8px;white-space:nowrap}
.tt-genesis-account-studio-top{grid-area:error;display:flex;flex-direction:column;min-width:0}
.tt-genesis-account-studio-top:empty,.tt-genesis-account-studio-banners:empty{display:none}
.tt-genesis-account-studio-banners{display:flex;flex-direction:column;gap:5px;padding:0}
.tt-genesis-account-studio-banners .tt-genesis-account-notice{margin:0;padding:7px 10px;border-radius:10px;background:var(--genesis-studio-surface)}
.tt-genesis-account-studio-banners button{min-height:26px;height:26px;padding:0 9px;border:1px solid var(--tt-line);border-radius:7px;background:var(--genesis-studio-raised);color:var(--tt-text);font-size:11px;font-weight:650;cursor:pointer;white-space:nowrap}
.tt-genesis-account-studio-banners button.primary{border-color:transparent;background:var(--genesis-accent);color:var(--genesis-on-accent,#fff)}
.tt-genesis-acc-banner-btns{display:inline-flex;align-items:center;gap:5px;flex:none}

.tt-genesis-account-studio .tt-genesis-messages.tt-genesis-account-log{display:flex;flex-direction:column;gap:9px;border:1px solid var(--tt-line);border-radius:14px;background:var(--genesis-studio-surface);padding:11px 11px 16px}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message{position:relative;display:flex;flex-direction:column;width:min(95%,680px);margin:0;padding:9px 11px 8px;border:1px solid var(--tt-line);border-radius:13px;background:var(--genesis-studio-assistant);font-family:var(--tt-font,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif);font-size:12.5px;line-height:1.62;overflow-wrap:anywhere}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message.user{align-self:flex-end;width:auto;max-width:min(86%,540px);margin-left:auto;border-radius:13px 13px 4px 13px;border-color:color-mix(in srgb,var(--genesis-accent) 28%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 9%,var(--genesis-studio-raised))}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message.assistant{align-self:flex-start;display:grid;grid-template-columns:auto minmax(0,1fr);border-radius:13px 13px 13px 4px}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message.assistant>:not(.tt-genesis-version-bar):not(.tt-genesis-message-actions){grid-column:1/-1;min-width:0}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message>header{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:5px}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message>header strong{font-size:11px;font-weight:700;color:var(--genesis-accent-ink);line-height:1.3}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message>header small{color:var(--tt-muted);font-size:10px;line-height:1.3;font-variant-numeric:tabular-nums;text-align:right}
.tt-genesis-account-studio .tt-genesis-account-log :is(.tt-genesis-plain-text,.tt-genesis-markdown){font-size:12.5px;line-height:1.65;color:var(--tt-text)}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-markdown p{margin:0 0 7px}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-markdown p:last-child{margin-bottom:0}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-markdown :is(h1,h2,h3){margin:9px 0 4px;font-weight:700;line-height:1.35;color:var(--tt-text)}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-markdown h1{font-size:14.5px}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-markdown h2{font-size:13.5px}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-markdown h3{font-size:12.5px}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-markdown blockquote{margin:6px 0;padding:5px 10px;border-left:3px solid color-mix(in srgb,var(--genesis-accent) 60%,var(--tt-line));border-radius:0 8px 8px 0;background:color-mix(in srgb,var(--genesis-accent) 5%,var(--genesis-studio-subtle));color:var(--tt-muted)}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-markdown code{padding:1px 4px;border-radius:4px;font-size:11.5px}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-markdown pre{padding:8px 10px;border-radius:9px;font-size:11.5px;line-height:1.55}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-card-output{padding:11px 12px;border:1px solid color-mix(in srgb,var(--genesis-accent) 26%,var(--tt-line));border-radius:11px;background:color-mix(in srgb,var(--genesis-accent) 5%,var(--genesis-studio-raised));box-shadow:none}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-card-output.theme-theater{padding:12px 13px;border-color:color-mix(in srgb,var(--genesis-accent) 40%,var(--tt-line));background:linear-gradient(180deg,color-mix(in srgb,var(--genesis-accent) 9%,var(--genesis-studio-raised)),var(--genesis-studio-raised) 44%)}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-card-output.theme-theater::before{margin-bottom:6px;font-size:9.5px;color:var(--genesis-accent-ink)}
.tt-genesis-account-studio .tt-genesis-account-log :is(.tt-genesis-rich-fallback,.tt-genesis-rich-live)>small{font-size:10.5px;color:var(--tt-muted)}
.tt-genesis-account-studio .tt-genesis-account-log :is(.tt-genesis-rich-fallback,.tt-genesis-rich-live)>pre{padding:8px 10px;border-radius:9px;font-size:11px;line-height:1.52}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-version-bar{grid-column:1;align-self:stretch;display:inline-grid;grid-template-columns:22px auto 22px;align-items:center;gap:2px;width:max-content;margin:7px 0 0;padding:6px 6px 0 0;border:0;border-top:1px solid color-mix(in srgb,var(--tt-line) 78%,transparent);border-radius:0;background:transparent}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-version-bar button{display:grid;place-items:center;width:22px;min-width:22px;height:22px;min-height:22px;margin:0;padding:0;border:1px solid transparent;border-radius:6px;background:transparent;color:var(--tt-muted);cursor:pointer;transition:background .12s,color .12s,border-color .12s}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-version-bar button:not(:disabled):hover{border-color:var(--tt-line);background:var(--genesis-studio-subtle);color:var(--genesis-accent-ink)}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-version-bar button:disabled{opacity:.28}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-version-bar span{display:inline-flex;align-items:center;justify-content:center;min-width:34px;padding:0 3px;color:var(--tt-muted);font-size:10.5px;font-weight:650;font-variant-numeric:tabular-nums}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-version-bar b{font-size:10.5px;font-weight:650}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-version-bar .tt-genesis-glyph,.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-version-bar .tt-genesis-glyph svg{width:13px;height:13px}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message-actions{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:2px;margin:7px 0 0;padding:6px 0 0;border-top:1px solid color-mix(in srgb,var(--tt-line) 78%,transparent)}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message.assistant .tt-genesis-message-actions{grid-column:2;align-self:stretch;min-width:0}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message-actions button{display:grid;place-items:center;width:25px;min-width:25px;height:25px;min-height:25px;margin:0;padding:0;border:1px solid transparent;border-radius:7px;background:transparent;color:var(--tt-muted);cursor:pointer;transition:background .12s,color .12s,border-color .12s}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message-actions button:hover:not(:disabled){border-color:color-mix(in srgb,var(--genesis-accent) 28%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 9%,var(--genesis-studio-subtle));color:var(--genesis-accent-ink)}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message-actions button.danger{color:var(--tt-muted)}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message-actions button.danger:hover:not(:disabled){border-color:color-mix(in srgb,#c84b45 30%,var(--tt-line));background:color-mix(in srgb,#c84b45 9%,var(--genesis-studio-subtle));color:#c84b45}
.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message-actions .tt-genesis-glyph,.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message-actions .tt-genesis-glyph svg{width:14px;height:14px}
@media(hover:hover) and (pointer:fine){
  .tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message-actions button{opacity:.66}
  .tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message:is(:hover,:focus-within) .tt-genesis-message-actions button{opacity:1}
}
.tt-genesis-account-studio .tt-genesis-chat-empty.tt-genesis-acc-empty{margin:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;max-width:300px;min-height:140px;padding:18px 14px;text-align:center}
.tt-genesis-account-studio .tt-genesis-acc-empty-ic .tt-genesis-app-icon{width:44px;height:44px;border-radius:13px;font-size:20px}
.tt-genesis-account-studio .tt-genesis-acc-empty-ic .tt-genesis-app-icon .tt-icon{font-size:22px}
.tt-genesis-account-studio .tt-genesis-acc-empty strong{font-size:14.5px;font-weight:700;color:var(--tt-text);line-height:1.3}
.tt-genesis-account-studio .tt-genesis-acc-empty>p{margin:0;font-size:12px;line-height:1.55;color:var(--tt-muted)}
.tt-genesis-account-log [data-conversation-live]{white-space:pre-wrap;overflow-wrap:anywhere;margin:0;padding:10px 12px;border:1px solid color-mix(in srgb,var(--genesis-accent),var(--tt-line) 50%);border-radius:12px;background:var(--genesis-studio-assistant);color:var(--tt-text);font:12px/1.6 inherit}

.tt-genesis-account-studio .tt-genesis-composer.tt-genesis-account-composer{display:flex;flex-direction:column;gap:5px;padding:0;border:0;border-radius:0;background:transparent;grid-area:composer}
.tt-genesis-acc-continue-row{display:flex;justify-content:flex-end}
.tt-genesis-acc-continue-btn{display:inline-flex;align-items:center;gap:5px;height:28px;min-height:28px;padding:0 10px;border:1px solid color-mix(in srgb,var(--genesis-accent) 34%,var(--tt-line));border-radius:8px;background:color-mix(in srgb,var(--genesis-accent) 9%,var(--genesis-studio-raised));color:var(--genesis-accent-ink);font-size:11px;font-weight:650;cursor:pointer}
.tt-genesis-account-studio .tt-genesis-composer>.tt-genesis-account-composer-main{display:flex;flex-direction:row;align-items:flex-end;gap:5px;width:100%;min-width:0;margin-top:0}
.tt-genesis-acc-composer-tools{display:flex;align-items:center;gap:4px;flex:none}
.tt-genesis-account-studio .tt-genesis-acc-tool-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:4px;width:34px;min-width:34px;height:34px;min-height:34px;padding:0;border:1px solid var(--tt-line);border-radius:9px;background:var(--genesis-studio-raised);color:var(--genesis-accent-ink);font-size:11.5px;font-weight:600;white-space:nowrap;cursor:pointer;transition:border-color .14s,background .14s}
.tt-genesis-account-studio .tt-genesis-acc-tool-btn .tt-g-ic{width:14.5px;height:14.5px}
.tt-genesis-account-studio .tt-genesis-acc-tool-btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--genesis-accent-ink) 45%,var(--tt-line));background:color-mix(in srgb,var(--genesis-accent) 6%,var(--genesis-studio-raised))}
.tt-genesis-account-studio .tt-genesis-acc-quick-label{display:none}
.tt-genesis-account-studio .tt-genesis-account-composer-main textarea{box-sizing:border-box;flex:1;min-width:0;height:34px;min-height:34px;max-height:124px;padding:6.5px 10px;border:1px solid var(--tt-line);border-radius:9px;background:var(--genesis-studio-raised);color:var(--tt-text);font-family:var(--tt-font,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif);font-size:12.5px;line-height:1.45;resize:none;overflow-y:auto;outline:0;scrollbar-width:thin}
.tt-genesis-account-studio .tt-genesis-account-composer-main textarea:placeholder-shown{overflow-y:hidden}
.tt-genesis-account-studio .tt-genesis-account-composer-main textarea:focus{border-color:color-mix(in srgb,var(--genesis-accent-ink) 55%,var(--tt-line));box-shadow:0 0 0 2px color-mix(in srgb,var(--genesis-accent) 14%,transparent)}
.tt-genesis-account-studio .tt-genesis-acc-send-btn{box-sizing:border-box;display:grid;place-items:center;width:34px;min-width:34px;height:34px;min-height:34px;padding:0;border:1px solid transparent;border-radius:9px;background:var(--genesis-accent);color:var(--genesis-on-accent,#fff);cursor:pointer;flex:none;transition:filter .14s,opacity .14s}
.tt-genesis-account-studio .tt-genesis-acc-send-btn .tt-g-ic{width:15px;height:15px}
.tt-genesis-account-studio .tt-genesis-acc-send-btn:hover:not(:disabled){filter:brightness(1.07)}
.tt-genesis-account-studio .tt-genesis-acc-send-btn.stop{background:#c84b45;color:#fff}
.tt-genesis-account-draft-err{margin:0;color:var(--tt-bad,#b43f39);font-size:11px;line-height:1.4}
.tt-genesis-account-draft-err:empty{display:none}
.tt-genesis-account-image-picker{position:relative;overflow:hidden;cursor:pointer}
.tt-genesis-account-image-picker:focus-within{outline:2px solid var(--genesis-accent);outline-offset:2px}
.tt-genesis-account-image-picker:has(input:disabled){opacity:.45;cursor:not-allowed}
.tt-genesis-account-image-picker input[type=file]{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.tt-genesis-account-studio .tt-genesis-composer>.tt-genesis-account-draft-images{margin:0}
.tt-genesis-account-attachment-actions{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.tt-genesis-account-attachment-actions button{min-height:28px;padding:3px 8px;border:1px solid var(--tt-line);border-radius:8px;background:var(--genesis-subtle);color:var(--tt-text);font-size:11px;cursor:pointer}
.tt-genesis-account-attachment-actions button:hover{border-color:color-mix(in srgb,var(--genesis-accent),var(--tt-line) 50%);color:var(--genesis-accent-ink)}
.tt-genesis-account-original{width:min(760px,95vw);max-height:90dvh;border:1px solid var(--tt-line);border-radius:12px;background:var(--genesis-modal);color:var(--tt-text)}
.tt-genesis-account-original button{min-height:32px;border:1px solid var(--tt-line);border-radius:8px;color:var(--tt-text);background:var(--genesis-raised);padding:5px 10px;cursor:pointer}
.tt-genesis-account-original img{display:block;margin:8px auto 0;max-width:100%;max-height:75dvh;object-fit:contain}
.tt-genesis-account-original::backdrop{background:rgba(10,15,24,.7)}
@container(min-width:560px){
  .tt-genesis-account-studio .tt-genesis-acc-tool-btn.tt-genesis-acc-quick-btn{width:auto;padding:0 10px}
  .tt-genesis-account-studio .tt-genesis-acc-quick-label{display:inline}
  .tt-genesis-account-studio .tt-genesis-acc-studio-head{grid-template-columns:34px minmax(0,1.08fr) minmax(120px,180px) auto;gap:6px}
}
@container(max-width:440px){
  .tt-genesis-account-studio .tt-genesis-acc-studio-frame{gap:6px}
  .tt-genesis-account-studio .tt-genesis-acc-studio-head{grid-template-columns:28px minmax(0,1.12fr) minmax(70px,.88fr) auto;gap:4px;min-height:30px}
  .tt-genesis-account-studio .tt-genesis-acc-studio-head .tt-genesis-acc-st-btn{width:28px;min-width:28px;height:30px;min-height:30px;border-radius:8px}
  .tt-genesis-account-studio .tt-genesis-acc-studio-head .tt-genesis-acc-st-btn .tt-g-ic{width:14px;height:14px}
  .tt-genesis-account-studio .tt-genesis-acc-studio-id{height:30px;padding:0 6px 0 4px;gap:4px;border-radius:8px}
  .tt-genesis-account-studio .tt-genesis-acc-studio-id-copy strong{font-size:11.5px}
  .tt-genesis-account-studio .tt-genesis-acc-studio-ic .tt-genesis-app-icon{width:20px;height:20px;border-radius:6px;font-size:11px}
  .tt-genesis-account-studio .tt-genesis-acc-studio-ic .tt-genesis-app-icon .tt-icon{font-size:12px}
  .tt-genesis-account-studio .tt-genesis-account-thread-slot,.tt-genesis-account-studio .tt-genesis-account-thread-slot .tt-choice{height:30px;min-height:30px;padding:0}
  .tt-genesis-account-studio .tt-genesis-account-thread-slot .tt-choice .tt-choice-trigger{height:30px;min-height:30px;padding:0 5px 0 7px!important;border-radius:8px!important;font-size:11.5px}
  .tt-genesis-account-studio .tt-genesis-acc-studio-actions{gap:3px}
  .tt-genesis-account-studio .tt-genesis-acc-tool-btn,.tt-genesis-account-studio .tt-genesis-acc-send-btn{width:32px;min-width:32px;height:32px;min-height:32px;border-radius:8px}
  .tt-genesis-account-studio .tt-genesis-acc-tool-btn .tt-g-ic,.tt-genesis-account-studio .tt-genesis-acc-send-btn .tt-g-ic{width:14px;height:14px}
  .tt-genesis-account-studio .tt-genesis-account-composer-main textarea{height:32px;min-height:32px;max-height:96px;padding:5.5px 9px;border-radius:8px;font-size:12px}
  .tt-genesis-account-studio .tt-genesis-messages.tt-genesis-account-log{padding:8px 8px 14px;gap:8px}
  .tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message{width:100%;padding:8px 9px 7px}
  .tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message.user{width:auto;max-width:90%}
  .tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-version-bar{grid-template-columns:20px auto 20px;gap:1px;padding:5px 4px 0 0}
  .tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-version-bar button{width:20px;min-width:20px;height:20px;min-height:20px}
  .tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-version-bar span{min-width:26px;padding:0 2px;font-size:10px}
  .tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message-actions{gap:1px;padding:5px 0 0}
  .tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message-actions button{width:23px;min-width:23px;height:23px;min-height:23px}
  .tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message-actions .tt-genesis-glyph,.tt-genesis-account-studio .tt-genesis-account-log .tt-genesis-message-actions .tt-genesis-glyph svg{width:13px;height:13px}
}

/* Dark & Ink Theme Harmony for Account & Studio */
#tavern-toolbox-root[data-theme="dark"] :is(.tt-genesis-acc-dirty-pill,.tt-genesis-account button[data-genesis-account].tt-genesis-acc-inline-state.is-active,.tt-genesis-pm-row-meta em.is-active,.tt-genesis-account button[data-genesis-account].tt-genesis-pm-ic-btn.is-toggle.is-active){color:#78d996}
#tavern-toolbox-root[data-theme="dark"] :is(.tt-genesis-acc-dirty-pill.is-dirty,.tt-genesis-acc-cmd-star,.tt-genesis-acc-cmd-switch:has(input:checked)>b){color:#f0b35e}
#tavern-toolbox-root[data-theme="dark"] :is(.tt-genesis-acc-app-scope,.tt-genesis-account-studio){--genesis-accent-ink:color-mix(in srgb,var(--genesis-app-accent,#c2b3ff) 72%,#ffffff)}
@media(prefers-color-scheme:dark){
  #tavern-toolbox-root[data-theme="auto"] :is(.tt-genesis-acc-dirty-pill,.tt-genesis-account button[data-genesis-account].tt-genesis-acc-inline-state.is-active,.tt-genesis-pm-row-meta em.is-active,.tt-genesis-account button[data-genesis-account].tt-genesis-pm-ic-btn.is-toggle.is-active){color:#78d996}
  #tavern-toolbox-root[data-theme="auto"] :is(.tt-genesis-acc-dirty-pill.is-dirty,.tt-genesis-acc-cmd-star,.tt-genesis-acc-cmd-switch:has(input:checked)>b){color:#f0b35e}
  #tavern-toolbox-root[data-theme="auto"] :is(.tt-genesis-acc-app-scope,.tt-genesis-account-studio){--genesis-accent-ink:color-mix(in srgb,var(--genesis-app-accent,#c2b3ff) 72%,#ffffff)}
}
#tavern-toolbox-root[data-theme="ink"] .tt-genesis-account :is(.tt-genesis-acc-hero,.tt-genesis-acc-settings,.tt-genesis-account-migration,.tt-genesis-acc-section,.tt-genesis-home-app,.tt-genesis-account-row,.tt-genesis-account-detail-card,.tt-genesis-acc-lib-shell,.tt-genesis-acc-detail-toolbar,.tt-genesis-account-commands,.tt-genesis-acc-mode-seg,.tt-genesis-acc-prof-mgr-btn,.tt-genesis-acc-prof-bar,.tt-genesis-pm-row,.tt-genesis-tpl-sheet,.tt-genesis-fav-sheet),#tavern-toolbox-root[data-theme="ink"] .tt-genesis-account-studio :is(.tt-genesis-acc-st-btn,.tt-genesis-acc-studio-id,.tt-genesis-account-log,.tt-genesis-acc-tool-btn,.tt-genesis-account-composer-main textarea,.tt-genesis-message){border-width:1.5px;box-shadow:none}
#tavern-toolbox-root[data-theme="ink"] :is(.tt-genesis-account button[data-genesis-account].tt-genesis-acc-mode-opt.is-active,.tt-genesis-pm-row.is-selected){border-color:var(--genesis-accent);background:var(--tt-card);color:var(--genesis-accent);box-shadow:none}
#tavern-toolbox-root[data-theme="ink"] .tt-genesis-mig-stat.is-active{border-color:var(--tt-text);background:var(--tt-card)}
#tavern-toolbox-root[data-theme="ink"] .tt-genesis-mig-check input[type="checkbox"]{border-color:var(--tt-text)!important;background:var(--tt-card)!important}
#tavern-toolbox-root[data-theme="ink"] .tt-genesis-mig-check input[type="checkbox"]:checked{background:var(--tt-text)!important}
#tavern-toolbox-root[data-theme="ink"] .tt-genesis-mig-check input[type="checkbox"]:checked::after{border-color:var(--tt-card)}

/* Oracle-Style Structured Context Preview Modal (Isolated to Account Genesis) */
.tt-shared-dialog-layer.tt-genesis-preview-layer,.tt-dialog-layer.tt-genesis-preview-layer{--tt-shared-dialog-limit:min(86dvh,720px);align-items:center;justify-content:center;padding:12px;--pv-accent:var(--tt-dialog-accent,#6447b5);--pv-on-accent:var(--tt-dialog-on-accent,#fff);--pv-ok:#2f7d58;--pv-warn:#a96817}
.tt-dialog-layer[data-theme="dark"].tt-genesis-preview-layer{--pv-accent:color-mix(in srgb,var(--tt-dialog-accent,#c2b3ff) 76%,#ffffff);--pv-ok:#72d89b;--pv-warn:#f0b35e}
.tt-dialog-layer[data-theme="ink"].tt-genesis-preview-layer{--pv-accent:#204e66;--pv-on-accent:#faf8f0;--pv-ok:#14523f;--pv-warn:#6b420e}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog{display:flex;flex-direction:column;gap:9px;width:min(700px,calc(100vw - 24px));max-height:min(86dvh,720px);padding:13px 15px 14px;border-radius:16px;overflow:hidden;font-family:var(--tt-font,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-head{flex:none;display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding-bottom:8px;border-bottom:1px solid var(--tt-dialog-line)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-head-copy{display:flex;flex-direction:column;gap:2px;min-width:0}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-title-row{display:flex;align-items:center;gap:6px;min-width:0}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-title-row strong{font-size:14.5px;font-weight:750;line-height:1.25;color:var(--tt-dialog-text)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-zero{flex:none;padding:1.5px 7px;border-radius:999px;background:color-mix(in srgb,var(--pv-accent) 12%,var(--tt-dialog-bg,#fff));color:var(--pv-accent);font-size:10px;font-weight:700;line-height:1.3;white-space:nowrap}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-head-copy small{color:var(--tt-dialog-muted);font-size:11px;line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog button.tt-genesis-pv-close{flex:none;display:grid;place-items:center;width:28px;min-width:28px;height:28px;min-height:28px;margin:-2px -3px 0 0;padding:0;border:0;border-radius:8px;background:transparent;color:var(--tt-dialog-muted);cursor:pointer;transition:background .13s,color .13s}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog button.tt-genesis-pv-close:hover{background:color-mix(in srgb,var(--tt-dialog-text) 7%,transparent);color:var(--tt-dialog-text)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-close .tt-g-ic{width:15px;height:15px}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-summary{flex:none;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:7px 12px;padding:8px 10px;border:1px solid var(--tt-dialog-line);border-radius:11px;background:color-mix(in srgb,var(--tt-dialog-button) 34%,var(--tt-dialog-field))}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-stats{display:flex;flex-direction:column;gap:2px;min-width:0;font-variant-numeric:tabular-nums}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-stat-top{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-stat-top strong{font-size:13.5px;font-weight:750;line-height:1.25;color:var(--tt-dialog-text)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-stat-top strong small{font-size:11px;font-weight:500;color:var(--tt-dialog-muted)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-stats>small{font-size:11px;color:var(--tt-dialog-muted);line-height:1.35}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog button.tt-genesis-pv-warn-chip{display:inline-flex;align-items:center;gap:3px;height:20px;min-height:20px;padding:0 7px;border:1px solid color-mix(in srgb,var(--pv-warn) 38%,var(--tt-dialog-line));border-radius:999px;background:color-mix(in srgb,var(--pv-warn) 11%,var(--tt-dialog-bg,#fff));color:var(--pv-warn);font-size:10.5px;font-weight:650;line-height:1;cursor:pointer;white-space:nowrap;transition:background .13s}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-warn-chip .tt-g-ic{width:11px;height:11px}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog button.tt-genesis-pv-warn-chip:hover,.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog button.tt-genesis-pv-warn-chip.is-open{background:color-mix(in srgb,var(--pv-warn) 19%,var(--tt-dialog-bg,#fff))}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-acts{display:inline-flex;align-items:center;gap:5px;flex:none;margin-left:auto}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog .tt-genesis-pv-acts button{display:inline-flex;align-items:center;justify-content:center;height:26px;min-height:26px;padding:0 9px;border:1px solid var(--tt-dialog-line);border-radius:7px;background:var(--tt-dialog-bg);color:var(--tt-dialog-text);font-size:11px;font-weight:600;line-height:1;white-space:nowrap;cursor:pointer;transition:background .13s,border-color .13s,color .13s}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog .tt-genesis-pv-acts button:hover{border-color:color-mix(in srgb,var(--pv-accent) 44%,var(--tt-dialog-line));color:var(--pv-accent)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog .tt-genesis-pv-acts button.is-on{border-color:color-mix(in srgb,var(--pv-accent) 48%,var(--tt-dialog-line));background:color-mix(in srgb,var(--pv-accent) 12%,var(--tt-dialog-bg,#fff));color:var(--pv-accent)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog .tt-genesis-pv-acts button.primary{border-color:transparent;background:var(--tt-dialog-accent,#6447b5);color:var(--pv-on-accent);font-weight:650}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog .tt-genesis-pv-acts button.primary:hover{filter:brightness(1.06);color:var(--pv-on-accent)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-warns{flex:none;padding:7px 10px;border:1px solid color-mix(in srgb,var(--pv-warn) 38%,var(--tt-dialog-line));border-radius:10px;background:color-mix(in srgb,var(--pv-warn) 7%,var(--tt-dialog-field));max-height:112px;overflow-y:auto}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-warns[hidden]{display:none}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-warns p{margin:2px 0;font-size:11px;line-height:1.48;color:var(--tt-dialog-text)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-scroll{flex:1;min-height:140px;overflow-y:auto;overscroll-behavior:contain;padding-right:1px}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-list{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--tt-dialog-line);border-radius:12px;background:var(--tt-dialog-field)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-row{border-top:1px solid var(--tt-dialog-line)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-row:first-child{border-top:0}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-row.is-omitted{opacity:.72;background:color-mix(in srgb,var(--tt-dialog-button) 30%,transparent)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-row>summary{display:grid;grid-template-columns:20px minmax(0,1fr) auto 15px;align-items:center;gap:8px;min-height:44px;padding:6px 10px;list-style:none;cursor:pointer;transition:background .12s}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-row>summary::-webkit-details-marker{display:none}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-row>summary:hover{background:color-mix(in srgb,var(--pv-accent) 4.5%,transparent)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-ord{color:var(--tt-dialog-muted);font-size:11px;font-weight:600;font-variant-numeric:tabular-nums;text-align:center}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-copy{display:flex;flex-direction:column;gap:2px;min-width:0}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-copy strong{font-size:12.5px;font-weight:650;line-height:1.3;color:var(--tt-dialog-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-copy small{display:inline-flex;align-items:center;gap:5px;min-width:0;font-size:11px;color:var(--tt-dialog-muted);line-height:1.25}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-copy small>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-layer{flex:none;display:inline-flex;align-items:center;height:15px;padding:0 5px;border-radius:4px;background:color-mix(in srgb,var(--pv-accent) 13%,var(--tt-dialog-bg,#fff));color:var(--pv-accent);font-size:9.5px;font-style:normal;font-weight:700;line-height:1}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-status{font-size:11px;font-style:normal;font-weight:600;white-space:nowrap}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-status.is-success{color:var(--pv-ok)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-status.is-warning{color:var(--pv-warn)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-status.is-neutral{color:var(--tt-dialog-muted)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-chev{display:inline-flex;align-items:center;justify-content:center;width:15px;height:15px;color:var(--tt-dialog-muted);transition:transform .12s ease}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-chev .tt-g-ic{width:14px;height:14px}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-row[open] .tt-genesis-pv-chev{transform:rotate(90deg);color:var(--pv-accent)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-body{display:flex;flex-direction:column;gap:6px;padding:8px 10px 10px;border-top:1px solid var(--tt-dialog-line);background:color-mix(in srgb,var(--tt-dialog-button) 30%,var(--tt-dialog-field))}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-body.is-compact{padding:7px 10px}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-empty-inline{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:28px;padding:5px 9px;border-radius:8px;border:1px solid color-mix(in srgb,var(--pv-warn) 26%,var(--tt-dialog-line));background:color-mix(in srgb,var(--pv-warn) 7%,var(--tt-dialog-bg))}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-empty-inline.is-muted{border-color:var(--tt-dialog-line);background:var(--tt-dialog-bg)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-empty-msg{display:inline-flex;align-items:center;gap:5px;min-width:0;font-size:11.5px;line-height:1.4;color:var(--pv-warn)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-empty-inline.is-muted .tt-genesis-pv-empty-msg{color:var(--tt-dialog-muted)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-empty-msg .tt-g-ic{width:13px;height:13px;flex:none}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-inline-card{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px 6px 10px;border:1px solid var(--tt-dialog-line);border-radius:8px;background:var(--tt-dialog-bg)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-inline-text{flex:1;min-width:0;font-size:12px;line-height:1.5;color:var(--tt-dialog-text);overflow-wrap:anywhere;user-select:text}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-inline-text.is-placeholder{color:var(--tt-dialog-muted)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog button.tt-genesis-pv-copy-ic{flex:none;display:grid;place-items:center;width:24px;min-width:24px;height:24px;min-height:24px;padding:0;border:1px solid transparent;border-radius:6px;background:transparent;color:var(--tt-dialog-muted);cursor:pointer;transition:background .12s,color .12s,border-color .12s}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog button.tt-genesis-pv-copy-ic:hover{border-color:color-mix(in srgb,var(--pv-accent) 36%,var(--tt-dialog-line));background:color-mix(in srgb,var(--pv-accent) 9%,var(--tt-dialog-field));color:var(--pv-accent)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog button.tt-genesis-pv-copy-ic.is-copied{color:var(--pv-ok)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-copy-ic .tt-g-ic{width:13px;height:13px}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-detail-bar{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-detail-meta{display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px;min-width:0;font-size:10.5px;color:var(--tt-dialog-muted);font-variant-numeric:tabular-nums}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-kind{flex:none;padding:1.5px 6px;border-radius:5px;background:var(--tt-dialog-button);color:var(--tt-dialog-muted);font-size:10px;font-style:normal;font-weight:650;line-height:1.3;white-space:nowrap}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-kind.is-runtime{background:color-mix(in srgb,var(--pv-accent) 12%,var(--tt-dialog-bg));color:var(--pv-accent)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-kind.is-carrier{background:color-mix(in srgb,var(--pv-ok) 11%,var(--tt-dialog-bg));color:var(--pv-ok)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog button.tt-genesis-pv-copy-btn{flex:none;display:inline-flex;align-items:center;gap:4px;height:23px;min-height:23px;padding:0 7px;border:1px solid var(--tt-dialog-line);border-radius:6px;background:var(--tt-dialog-bg);color:var(--tt-dialog-muted);font-size:10.5px;font-weight:600;line-height:1;cursor:pointer;transition:border-color .12s,color .12s,background .12s}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog button.tt-genesis-pv-copy-btn:hover{border-color:color-mix(in srgb,var(--pv-accent) 44%,var(--tt-dialog-line));color:var(--pv-accent)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog button.tt-genesis-pv-copy-btn.is-copied{border-color:color-mix(in srgb,var(--pv-ok) 44%,var(--tt-dialog-line));color:var(--pv-ok)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-copy-btn .tt-g-ic{width:11.5px;height:11.5px}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-node-warn{display:flex;align-items:flex-start;gap:5px;margin:0;padding:5px 8px;border-radius:7px;background:color-mix(in srgb,var(--pv-warn) 9%,var(--tt-dialog-bg));color:var(--pv-warn);font-size:11px;line-height:1.45}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-node-warn .tt-g-ic{width:12.5px;height:12.5px;margin-top:2px;flex:none}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-prose{margin:0;max-height:280px;overflow:auto;padding:9px 11px;border:1px solid var(--tt-dialog-line);border-radius:8px;background:var(--tt-dialog-bg);color:var(--tt-dialog-text);font-family:var(--tt-font,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif);font-size:12px;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-code{margin:0;max-height:280px;overflow:auto;padding:9px 11px;border:1px solid var(--tt-dialog-line);border-radius:8px;background:var(--tt-dialog-bg);color:var(--tt-dialog-text);font:11.5px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-turns{display:flex;flex-direction:column;gap:5px;max-height:280px;overflow:auto}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-turn{display:flex;flex-direction:column;gap:2px;padding:7px 10px;border:1px solid var(--tt-dialog-line);border-radius:8px;background:var(--tt-dialog-bg)}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-turn b{font-size:11px;font-weight:700;color:var(--pv-accent);line-height:1.3}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-turn p{margin:0;font-size:12px;line-height:1.6;color:var(--tt-dialog-text);white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}
.tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-empty{margin:20px auto;color:var(--tt-dialog-muted);font-size:12px}
.tt-dialog-layer[data-theme="ink"].tt-genesis-preview-layer :is(.tt-genesis-preview-dialog,.tt-genesis-pv-list){border-width:1.5px;box-shadow:none}
@media(max-width:440px){
  .tt-shared-dialog-layer.tt-genesis-preview-layer,.tt-dialog-layer.tt-genesis-preview-layer{padding:8px}
  .tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-preview-dialog{width:calc(100vw - 16px);padding:11px 11px 12px;gap:7px}
  .tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-summary{padding:7px 8px;gap:6px}
  .tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-row>summary{padding:6px 8px;gap:6px}
  .tt-dialog-layer.tt-genesis-preview-layer .tt-genesis-pv-body{padding:7px 8px 8px}
}

/* New-App Picker & 3-Choice Unsaved Draft Leave Dialog */
.tt-genesis-new-app-dialog .tt-action-group>button{padding:9px 11px;border-radius:11px;transition:border-color .14s,background .14s}
.tt-genesis-new-app-dialog .tt-action-group>button:hover{border-color:color-mix(in srgb,var(--tt-dialog-accent,#6447b5) 45%,var(--tt-dialog-line));background:color-mix(in srgb,var(--tt-dialog-accent,#6447b5) 5%,var(--tt-dialog-field))}
.tt-genesis-new-app-dialog .tt-action-group>button>.tt-action-choice-icon{width:30px;height:30px;border-radius:9px;background:color-mix(in srgb,#6447b5 12%,var(--tt-dialog-bg,#fff));color:#6447b5}
.tt-genesis-new-app-dialog .tt-action-group>button>.tt-action-choice-icon svg{width:16px;height:16px}
.tt-genesis-new-app-dialog .tt-action-group:nth-of-type(2)>button>.tt-action-choice-icon{background:color-mix(in srgb,#268cf4 12%,var(--tt-dialog-bg,#fff));color:#196fd0}
.tt-genesis-new-app-dialog .tt-action-group:nth-of-type(3)>button>.tt-action-choice-icon{background:color-mix(in srgb,#2b9b5f 12%,var(--tt-dialog-bg,#fff));color:#1e7a48}
.tt-genesis-new-app-dialog .tt-action-group>button:not(.danger)>i:not(.tt-action-choice-icon){color:var(--tt-dialog-accent,#6447b5);background:color-mix(in srgb,var(--tt-dialog-accent,#6447b5) 12%,var(--tt-dialog-bg,#fff));font-weight:700;white-space:nowrap}
.tt-dialog-layer[data-theme="dark"].tt-genesis-new-app-dialog .tt-action-group:nth-of-type(1)>button>.tt-action-choice-icon{color:#c2b3ff}
.tt-dialog-layer[data-theme="dark"].tt-genesis-new-app-dialog .tt-action-group:nth-of-type(2)>button>.tt-action-choice-icon{color:#7cc0ff}
.tt-dialog-layer[data-theme="dark"].tt-genesis-new-app-dialog .tt-action-group:nth-of-type(3)>button>.tt-action-choice-icon{color:#72d89b}

.tt-genesis-leave-layer{--tt-dialog-accent:#6447b5;--tt-dialog-on-accent:#fff}
.tt-dialog-layer[data-theme="dark"].tt-genesis-leave-layer{--tt-dialog-accent:#c2b3ff;--tt-dialog-on-accent:#18132b}
.tt-dialog-layer[data-theme="ink"].tt-genesis-leave-layer{--tt-dialog-accent:#204e66;--tt-dialog-on-accent:#faf8f0}
.tt-dialog-layer.tt-genesis-leave-layer .tt-genesis-leave-dialog{container-type:inline-size;width:min(376px,calc(100vw - 24px))}
.tt-dialog-layer.tt-genesis-leave-layer .tt-genesis-leave-actions{grid-column:1/-1;width:100%;display:flex;flex-wrap:nowrap;align-items:center;justify-content:flex-end;gap:6px;margin-top:14px}
.tt-dialog-layer.tt-genesis-leave-layer .tt-genesis-leave-actions button{flex:0 0 auto;height:32px;min-height:32px;padding:0 11px;border-radius:9px;font-size:12px;font-weight:650;white-space:nowrap}
.tt-dialog-layer.tt-genesis-leave-layer .tt-genesis-leave-actions button[data-cancel]{margin-right:auto}
.tt-dialog-layer.tt-genesis-leave-layer .tt-genesis-leave-actions button.tt-genesis-leave-discard{border:1px solid color-mix(in srgb,var(--tt-dialog-danger-text,#c84b45) 34%,var(--tt-dialog-line));background:color-mix(in srgb,var(--tt-dialog-danger-text,#c84b45) 10%,var(--tt-dialog-bg,#fff));color:var(--tt-dialog-danger-text,#c84b45)}
.tt-dialog-layer.tt-genesis-leave-layer .tt-genesis-leave-actions button.tt-genesis-leave-discard:hover{background:color-mix(in srgb,var(--tt-dialog-danger-text,#c84b45) 16%,var(--tt-dialog-bg,#fff))}
@container(max-width:320px){
  .tt-dialog-layer.tt-genesis-leave-layer .tt-genesis-leave-actions{display:grid;grid-template-columns:1fr 1fr;gap:6px}
  .tt-dialog-layer.tt-genesis-leave-layer .tt-genesis-leave-actions button{width:100%}
  .tt-dialog-layer.tt-genesis-leave-layer .tt-genesis-leave-actions button[data-confirm]{grid-column:1/-1;order:-1}
  .tt-dialog-layer.tt-genesis-leave-layer .tt-genesis-leave-actions button[data-cancel]{margin-right:0}
}
`;var j="genesis:storage-mode:v1";function I(a){let n,o,d,i,p,g=a.storage.get(j,"local")==="account"?"account":"local",r=0,x=!1,v,f,l=null;function u(){return i?.hasActiveBackgroundWork?.()?(a.notifications.warning("\u8BF7\u7B49\u521B\u4E16\u5DE5\u574A\u5F53\u524D\u64CD\u4F5C\u7ED3\u675F"),!1):!0}s(u,"canLeave");function w(){n?.closest("[data-shell-state]")?.dataset.shellState!=="suspended"||g!=="account"||i?.hasActiveBackgroundWork?.()||i?.canSuspend?.()!==!1&&(++r,i?.unmount(),i=null,o?.replaceChildren())}s(w,"suspendAccountIfIdle");function y(){if(!d)return;p?.();let t=g==="account",e=t?l||{}:{},c=typeof e.menuItems=="function"?e.menuItems():e.menuItems||[];d.innerHTML=k({mode:t?"account":"local",sync:t?e.sync||"synced":"local",statusLong:t?e.statusLong||"\u8D26\u6237\u8D44\u6599\u5DF2\u540C\u6B65":"\u4EC5\u4FDD\u5B58\u5728\u672C\u8BBE\u5907",statusShort:t?e.statusShort||"\u5DF2\u540C\u6B65":"\u4EC5\u672C\u8BBE\u5907",action:t&&e.action||null,showRefresh:t&&!!e.onRefresh,refreshAttr:t?e.refreshAttr||'data-genesis-account="sync"':"",refreshDisabled:!!e.refreshDisabled,refreshTitle:e.refreshTitle||"\u540C\u6B65\u8D26\u6237\u521B\u4E16\u8D44\u6599",hasMenu:t&&c.length>0,localAttr:'data-genesis-source="local"',accountAttr:'data-genesis-source="account"',barClass:"tt-genesis-source-bar"}),p=z(d,a.host.document,{mode:t?"account":"local",onSelectMode:s(m=>void A(m==="account"?"account":"local"),"onSelectMode"),onAction:s(()=>e.onAction?.(),"onAction"),onRefresh:e.onRefresh?()=>e.onRefresh?.():null,menuItems:s(()=>typeof e.menuItems=="function"?e.menuItems():e.menuItems||[],"menuItems")})}s(y,"renderBar");async function h(t){let e=++r;i?.unmount(),i=null,g=t,l=null,y(),o.innerHTML='<p class="tt-genesis-account-notice" role="status">\u6B63\u5728\u6253\u5F00\u521B\u4E16\u5DE5\u574A\u2026</p>';let c=t==="local"?(await b(()=>import("./app-TXZTQAQI.js"))).createGenesisApp:(await b(()=>import("./app-ZFMSE3IE.js"))).createGenesisAccountApp;!n||e!==r||(o.replaceChildren(),i=c(a,{onIdle:w,onSourceBarUpdate:s(m=>{!n||e!==r||(l=m||null,y())},"onSourceBarUpdate")}),await i.mount(o))}s(h,"show");async function A(t){if(!t||!n||x||t===g||!u())return;x=!0;let e=r;try{if(i?.beforeSourceChange&&!await i.beforeSourceChange()||!n||e!==r||!u())return;if(!a.storage.set(j,t))throw Error("\u6570\u636E\u6E90\u504F\u597D\u4FDD\u5B58\u5931\u8D25");await h(t)}catch(c){n&&e===r?a.notifications.error(c?.message||String(c)):n&&(o.textContent=c?.message||String(c))}finally{x=!1}}return s(A,"switchSourceTo"),{hasActiveBackgroundWork:s(()=>!!i?.hasActiveBackgroundWork?.(),"hasActiveBackgroundWork"),beforeLeave:s(()=>u()&&(i?.beforeLeave?.()??!0),"beforeLeave"),async mount(t){n=t,a.styles?.ensureMany?.([["genesis-account",S]]),n.innerHTML="<div data-genesis-source-host></div><div data-genesis-source-content></div>",d=n.querySelector("[data-genesis-source-host]"),o=n.querySelector("[data-genesis-source-content]"),v=a.bus?.on("shell:closed",w),f=a.bus?.on("shell:opened",()=>{g!=="account"||i||!n||h(g).catch(e=>{n&&(o.textContent=e?.message||String(e))})}),await h(g)},unmount(){++r,p?.(),p=null,v?.(),f?.(),i?.unmount(),n=o=d=i=l=null}}}s(I,"createGenesisWorkbench");export{I as createGenesisWorkbench};
