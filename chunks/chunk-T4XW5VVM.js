import{a as ct}from"./chunk-452OQGYO.js";import{a as st,b as pt,c as gt,e as xt,i as mt,j as ut}from"./chunk-RN5N2CQU.js";import{b as h}from"./chunk-R27DIDL5.js";import{a as x,b as W}from"./chunk-56LVAL7P.js";import{a as g}from"./chunk-C5J664ED.js";var ft=String.raw`
/* Oracle uses opaque, theme-specific surfaces so the SillyTavern transcript never shows through. */
.tt-oracle{
--tt-oracle-accent:var(--app-accent,#a83fd8);
--tt-oracle-on-accent:var(--app-on-accent,#fff);
--tt-oracle-page:#f3f5f8;
--tt-oracle-surface:#fbfcfe;
--tt-oracle-raised:#fff;
--tt-oracle-subtle:#edf1f5;
--tt-oracle-muted:#586579;
display:flex;flex-direction:column;gap:10px;min-width:0;min-height:100%;
padding:1px;color:var(--tt-text);background:var(--tt-oracle-page);
}
.tt-oracle-context-load-state{display:flex;gap:8px;align-items:center;flex:0 0 auto;padding:7px 12px;border-bottom:1px solid color-mix(in srgb,var(--app-accent,var(--tt-oracle-accent)) 25%,transparent);background:color-mix(in srgb,var(--app-accent,var(--tt-oracle-accent)) 9%,var(--tt-oracle-surface));font-size:12px;line-height:1.35}
.tt-oracle-context-load-state strong{white-space:nowrap;color:var(--app-accent,var(--tt-oracle-accent))}
.tt-oracle-context-load-state small{min-width:0;color:var(--tt-oracle-muted)}
.tt-oracle-context-load-state.error{border-bottom-color:color-mix(in srgb,#ff453a 34%,transparent);background:color-mix(in srgb,#ff453a 8%,var(--tt-oracle-surface))}
.tt-oracle-context-load-state.error strong{color:#d63d33}
#tavern-toolbox-root:has(.tt-oracle){--tt-bg:#f3f5f8;backdrop-filter:none}
#tavern-toolbox-root .tt-shell-main:has(.tt-oracle){background:#f3f5f8}
#tavern-toolbox-root[data-theme="paper"] .tt-oracle{--tt-oracle-page:#f5f3ed;--tt-oracle-surface:#fffefa;--tt-oracle-raised:#fff;--tt-oracle-subtle:#ece8df;--tt-oracle-muted:#5b5954}
#tavern-toolbox-root[data-theme="paper"]:has(.tt-oracle),#tavern-toolbox-root[data-theme="paper"] .tt-shell-main:has(.tt-oracle){--tt-bg:#f5f3ed;background:#f5f3ed}
#tavern-toolbox-root[data-theme="dark"] .tt-oracle{--tt-oracle-page:#20252e;--tt-oracle-surface:#2a303b;--tt-oracle-raised:#323945;--tt-oracle-subtle:#373f4d;--tt-oracle-muted:#bdc6d3;--tt-oracle-accent:var(--app-accent,#c56aef);--tt-oracle-on-accent:var(--app-on-accent,#fff)}
#tavern-toolbox-root[data-theme="dark"]:has(.tt-oracle),#tavern-toolbox-root[data-theme="dark"] .tt-shell-main:has(.tt-oracle){--tt-bg:#20252e;background:#20252e}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle{--tt-oracle-page:#f7f7f5;--tt-oracle-surface:#ffffff;--tt-oracle-raised:#ffffff;--tt-oracle-subtle:#f0f0ec;--tt-oracle-muted:#454440;--tt-oracle-accent:var(--app-accent,#204e66);--tt-oracle-on-accent:var(--app-on-accent,#fff)}
#tavern-toolbox-root[data-theme="ink"]:has(.tt-oracle),#tavern-toolbox-root[data-theme="ink"] .tt-shell-main:has(.tt-oracle){--tt-bg:#f7f7f5;background:#f7f7f5}
@media(prefers-color-scheme:dark){
#tavern-toolbox-root[data-theme="auto"] .tt-oracle{--tt-oracle-page:#20252e;--tt-oracle-surface:#2a303b;--tt-oracle-raised:#323945;--tt-oracle-subtle:#373f4d;--tt-oracle-muted:#bdc6d3;--tt-oracle-accent:var(--app-accent,#c56aef);--tt-oracle-on-accent:var(--app-on-accent,#fff)}
#tavern-toolbox-root[data-theme="auto"]:has(.tt-oracle),#tavern-toolbox-root[data-theme="auto"] .tt-shell-main:has(.tt-oracle){--tt-bg:#20252e;background:#20252e}
}

.tt-oracle-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 13px;border:1px solid var(--tt-line);border-radius:15px;background:var(--tt-oracle-surface)}
.tt-oracle-head>div{display:flex;flex-direction:column;gap:3px;min-width:0}
.tt-oracle-head strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;line-height:1.3}
.tt-oracle-head small{color:var(--tt-oracle-muted);font-size:11px;line-height:1.4}
.tt-oracle-head button{flex:none;width:38px;height:38px;padding:0;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-oracle-subtle);color:var(--tt-text);font-size:19px;cursor:pointer}
.tt-oracle-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;border:1px solid var(--tt-line);border-radius:13px;background:var(--tt-oracle-subtle)}
.tt-oracle-tabs button{min-height:38px;border:0;border-radius:9px;padding:8px;background:transparent;color:var(--tt-oracle-muted);font-size:12px;font-weight:650;cursor:pointer}
.tt-oracle-tabs button.active{background:var(--tt-oracle-accent);color:#fff}
.tt-oracle-body,.tt-oracle-chat-panel,.tt-oracle-context-panel,.tt-oracle-prompt-panel{display:flex;flex-direction:column;gap:10px;min-width:0}
#tavern-toolbox-root .tt-shell-main:has(.tt-oracle-chat-panel){display:flex;flex-direction:column;overflow:hidden}
#tavern-toolbox-root .tt-shell-main:has(.tt-oracle-focus){padding:9px 10px}
#tavern-toolbox-root:has(.tt-oracle-focus) .tt-module-nav,#tavern-toolbox-root:has(.tt-oracle-settings) .tt-module-nav{display:none}
.tt-oracle:has(.tt-oracle-chat-panel),.tt-oracle:has(.tt-oracle-chat-panel) .tt-oracle-body,.tt-oracle-chat-panel{flex:1;min-height:0}

.tt-oracle button,.tt-error button{min-height:38px;border:1px solid var(--tt-line);border-radius:10px;padding:8px 12px;background:var(--tt-oracle-subtle);color:var(--tt-text);font-size:12px;font-weight:600;cursor:pointer}
.tt-oracle button.primary{border-color:var(--tt-oracle-accent);background:var(--tt-oracle-accent);color:var(--tt-oracle-on-accent,#fff)}
.tt-oracle button:disabled{opacity:.48;cursor:not-allowed}
.tt-oracle button:focus-visible,.tt-oracle input:focus-visible,.tt-oracle select:focus-visible,.tt-oracle textarea:focus-visible,.tt-oracle summary:focus-visible{outline:2px solid var(--tt-oracle-accent);outline-offset:2px}

/* Keep the Oracle viewport temporary. The WindowManager still owns the
   user's saved position and size, which are restored when the keyboard closes. */
#tavern-toolbox-root:has(.tt-oracle){
  --tt-oracle-safe-top:calc(var(--tt-window-visual-top,0px) + env(safe-area-inset-top));
  --tt-oracle-safe-bottom:calc(var(--tt-window-visual-top,0px) + var(--tt-window-visual-height,100dvh) - env(safe-area-inset-bottom));
  --tt-oracle-window-limit:max(0px,min(calc(100dvh - 16px),calc(var(--tt-oracle-safe-bottom) - var(--tt-oracle-safe-top))));
  --tt-oracle-safe-left:calc(var(--tt-window-visual-left,0px) + env(safe-area-inset-left));
  --tt-oracle-safe-right:calc(var(--tt-window-visual-left,0px) + var(--tt-window-visual-width,100vw) - env(safe-area-inset-right));
  --tt-oracle-window-width:max(0px,min(calc(100vw - 16px),calc(var(--tt-oracle-safe-right) - var(--tt-oracle-safe-left))));
  min-height:0;max-height:var(--tt-oracle-window-limit);
  min-width:0;max-width:var(--tt-oracle-window-width);
  left:clamp(var(--tt-oracle-safe-left),var(--tt-window-left,0px),calc(var(--tt-oracle-safe-right) - min(var(--tt-window-width,500px),var(--tt-oracle-window-width))))!important;
  top:clamp(var(--tt-oracle-safe-top),var(--tt-window-top,0px),calc(var(--tt-oracle-safe-bottom) - min(var(--tt-window-height,760px),var(--tt-oracle-window-limit))))!important;
}
@media(max-width:599px),(pointer:coarse){
  #tavern-toolbox-root .tt-oracle :is(textarea,input:not([type="checkbox"],[type="radio"]),select){font-size:16px!important}
}

/* The launcher stays usable outside the open shell without sitting over its actions. */
body:has(>#tavern-toolbox-root:not([hidden]) .tt-oracle)>#tavern-toolbox-fab{z-index:2147482998}

/* Chat page */
.tt-oracle-focus{gap:7px;height:100%;min-height:0}
.tt-oracle-focus>.tt-oracle-body{flex:1;min-height:0}
.tt-oracle-focusbar{position:relative;z-index:9;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr) 34px 34px;align-items:center;gap:5px;flex:none}
.tt-oracle-focusbar>button{display:inline-flex;align-items:center;justify-content:center;width:34px;min-width:34px;height:34px;min-height:34px;padding:0;border-radius:8px;background:var(--tt-oracle-raised);color:var(--tt-text);font-size:16px;line-height:1}
.tt-oracle-focusbar>button:hover:not(:disabled){background:var(--tt-oracle-subtle)}
.tt-oracle-focusbar>button :is(.tt-action-icon,svg){display:block;width:16px;height:16px;pointer-events:none}
.tt-oracle-focusbar [data-oracle-settings]{font-size:15px}
.tt-oracle-connection-picker,.tt-oracle-quick-picker{position:relative;min-width:0}
.tt-oracle-focusbar .tt-oracle-connection-picker{position:static}
.tt-oracle-picker-current{display:flex!important;align-items:center;justify-content:space-between;gap:6px;width:100%!important;height:34px;min-height:34px!important;min-width:0;padding:0 8px 0 10px!important;border-radius:8px!important;background:var(--tt-oracle-raised)!important;font-size:12px!important;line-height:1.2;text-align:left}
.tt-oracle-picker-current span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-oracle-picker-current em{display:inline-flex;align-items:center;justify-content:center;flex:none;color:var(--tt-oracle-muted);font-size:11px;font-style:normal;line-height:1}
.tt-oracle-connection-picker.is-invalid .tt-oracle-picker-current{border-color:#b84a43!important;color:#b13d37}
.tt-oracle-picker-menu{position:absolute;z-index:30;display:flex;flex-direction:column;gap:6px;overflow:hidden;padding:8px;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-surface,var(--tt-oracle-raised));box-shadow:var(--tt-window-shadow,0 12px 30px rgba(0,0,0,.2))}
.tt-oracle-connection-menu{top:calc(100% + 6px);right:0;left:0;overflow:auto;overscroll-behavior:contain;max-height:min(var(--tt-oracle-menu-space,440px),440px)}
.tt-oracle-picker-menu>header{display:flex;flex:none;align-items:flex-start;justify-content:space-between;gap:8px;padding:2px 3px 4px}.tt-oracle-picker-menu>header strong{font-size:11px}.tt-oracle-picker-menu>header small{color:var(--tt-oracle-muted);font-size:9px;line-height:1.4}
.tt-oracle-picker-warning{flex:none;margin:0;padding:7px 8px;border-radius:8px;background:color-mix(in srgb,#b84a43,var(--tt-oracle-raised) 90%);color:#a83d37;font-size:10px;line-height:1.45}
.tt-oracle-picker-menu>input{flex:none;width:100%;min-height:36px;padding:7px 9px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-surface);color:var(--tt-text);font:inherit;font-size:11px}
.tt-oracle-picker-list{display:flex;min-height:min(48px,100%);flex-direction:column;gap:4px;overflow:auto}
.tt-oracle-picker-list>button{display:flex;flex:none;align-items:center;justify-content:space-between;gap:8px;width:100%!important;height:auto!important;min-height:44px!important;padding:7px 9px!important;background:transparent!important;text-align:left}
.tt-oracle-picker-list>[hidden]{display:none!important}
.tt-oracle-picker-list>button.active{border-color:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-line) 45%);background:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-oracle-surface) 90%)!important}
.tt-oracle-picker-list>button>span{display:flex;min-width:0;flex-direction:column;gap:2px}.tt-oracle-picker-list strong{display:-webkit-box;overflow:hidden;font-size:11px;overflow-wrap:anywhere;-webkit-box-orient:vertical;-webkit-line-clamp:2}.tt-oracle-picker-list small{display:-webkit-box;overflow:hidden;color:var(--tt-oracle-muted);font-size:9px;font-weight:450;line-height:1.35;-webkit-box-orient:vertical;-webkit-line-clamp:2}.tt-oracle-picker-list em{flex:none;color:var(--tt-oracle-accent);font-size:13px;font-style:normal}
.tt-oracle-picker-list>p{margin:10px;padding:10px;color:var(--tt-oracle-muted);font-size:10px;text-align:center}
.tt-thread-switcher{position:relative;z-index:8;display:grid;grid-template-columns:minmax(0,1fr) 42px;gap:7px;flex:none}
.tt-thread-switcher.without-new{grid-template-columns:minmax(0,1fr)}
.tt-thread-switcher.without-new .tt-thread-menu{right:0}
.tt-oracle-focusbar .tt-thread-switcher.compact{position:static;z-index:auto;display:block;min-width:0}
.tt-oracle-focusbar .tt-thread-switcher.compact .tt-thread-current{box-sizing:border-box;width:100%;height:34px;min-height:34px;padding:0 8px 0 10px;border-radius:8px;background:var(--tt-oracle-raised)}
.tt-oracle-focusbar .tt-thread-switcher.compact .tt-thread-current small{display:none}
.tt-oracle-focusbar .tt-thread-switcher.compact .tt-thread-current strong{font-size:12px;font-weight:600}
.tt-oracle-focusbar .tt-thread-switcher.compact .tt-thread-current em{display:inline-flex;align-items:center;justify-content:center;line-height:1}
.tt-oracle-focusbar .tt-thread-switcher.compact .tt-thread-current em>.tt-thread-count{display:none}
.tt-oracle-focusbar .tt-thread-switcher.compact .tt-thread-menu{top:calc(100% + 6px);right:0;left:0;max-height:min(var(--tt-oracle-menu-space,410px),410px)}
@container(min-width:460px){.tt-oracle-focusbar .tt-thread-switcher.compact .tt-thread-menu{left:auto;min-width:256px;max-width:min(320px,calc(100vw - 16px))}.tt-oracle-focusbar .tt-oracle-connection-menu{right:auto;min-width:260px;max-width:min(340px,calc(100vw - 16px))}}
.tt-thread-current{display:flex;align-items:center;justify-content:space-between;gap:9px;min-width:0;text-align:left}
.tt-thread-current>span{display:flex;flex-direction:column;gap:1px;min-width:0}.tt-thread-current small{color:var(--tt-oracle-muted);font-size:9px;font-weight:500}.tt-thread-current strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px}.tt-thread-current em{display:inline-flex;align-items:center;justify-content:center;gap:2px;flex:none;color:var(--tt-oracle-muted);font-size:9px;font-style:normal;font-weight:550;line-height:1}
.tt-thread-new{width:34px;min-height:34px;padding:0!important;font-size:16px!important}
.tt-thread-menu{position:absolute;top:calc(100% + 5px);left:0;right:49px;z-index:20;display:flex;flex-direction:column;gap:4px;max-height:min(var(--tt-oracle-menu-space,390px),390px);overflow:auto;padding:8px;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-surface,var(--tt-oracle-raised));box-shadow:var(--tt-window-shadow,0 12px 30px rgba(0,0,0,.2))}
.tt-thread-menu>header{display:flex;flex:none;align-items:center;justify-content:space-between;gap:8px;padding:1px 3px 4px}.tt-thread-menu>header strong{font-size:12px;font-weight:650}.tt-thread-menu>header small{color:var(--tt-oracle-muted);font-size:10.5px;font-variant-numeric:tabular-nums}
.tt-thread-menu-new{display:flex;flex:none;align-items:center;justify-content:center;gap:5px;width:100%!important;min-height:32px!important;height:32px!important;padding:0 10px!important;border:1px dashed color-mix(in srgb,var(--app-accent,var(--tt-oracle-accent)) 55%,var(--tt-line))!important;border-radius:8px!important;background:color-mix(in srgb,var(--app-accent,var(--tt-oracle-accent)) 8%,transparent)!important;color:var(--app-accent,var(--tt-oracle-accent))!important;font-size:12px!important;font-weight:650!important;margin-bottom:2px}
.tt-thread-menu-new:hover:not(:disabled){background:color-mix(in srgb,var(--app-accent,var(--tt-oracle-accent)) 15%,transparent)!important}
.tt-thread-menu-actions{display:flex;flex:none;justify-content:flex-end;margin-top:2px;padding:6px 2px 0;border-top:1px solid var(--tt-line)}
.tt-thread-menu-actions button{width:auto!important;min-height:30px!important;height:auto!important;padding:4px 10px!important;border-radius:8px!important;background:transparent!important;color:#b43c35;font-size:11px!important}
.tt-thread-menu-actions button:hover:not(:disabled){background:color-mix(in srgb,#b43c35 9%,transparent)!important}
.tt-thread-capacity{margin:0;padding:7px 8px;border-radius:8px;background:color-mix(in srgb,#ff9f0a,var(--tt-oracle-surface) 86%);color:var(--tt-text);font-size:9px;line-height:1.4}
.tt-thread-row{display:grid;flex:none;grid-template-columns:minmax(0,1fr) 32px 32px;align-items:center;gap:2px;padding:2px 2px 2px 4px;border-radius:8px}.tt-thread-row.active{background:color-mix(in srgb,var(--app-accent,var(--tt-oracle-accent)),transparent 90%)}
.tt-thread-row>button{min-height:32px;height:32px;border:0!important;border-radius:7px!important;background:transparent!important}
.tt-thread-row>button:not(.tt-thread-select){display:inline-flex;align-items:center;justify-content:center;width:32px;min-width:32px;padding:0;color:var(--tt-oracle-muted)}
.tt-thread-row>button:not(.tt-thread-select):hover:not(:disabled){background:var(--tt-oracle-subtle)!important;color:var(--tt-text)}
.tt-thread-row>button:last-child{color:#b43c35}
.tt-thread-select{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%!important;min-width:0;padding:4px 6px!important;text-align:left}.tt-thread-select strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:600;color:var(--tt-text)}.tt-thread-select small{flex:none;color:var(--tt-oracle-muted);font-size:10.5px;font-weight:500;font-variant-numeric:tabular-nums}
.tt-oracle-picker-label{display:inline-flex;align-items:center;gap:4px;min-width:0;flex:1;overflow:hidden}
.tt-oracle-picker-provider{flex:0 2 auto;max-width:40%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tt-oracle-muted);font-weight:500}
.tt-oracle-picker-sep{flex:none;color:var(--tt-oracle-muted)}
.tt-oracle-picker-model{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tt-text);font-weight:650}
.tt-oracle-connection-picker.is-invalid .tt-oracle-picker-model{color:inherit}
.tt-oracle-picker-chevron,.tt-oracle-picker-check{display:inline-flex;align-items:center;justify-content:center;flex:none}
.tt-oracle-picker-chevron svg{display:block;width:14px;height:14px;transition:transform .12s ease}
.tt-oracle-picker-current[aria-expanded="true"] .tt-oracle-picker-chevron svg,.tt-thread-current[aria-expanded="true"] .tt-oracle-picker-chevron svg{transform:rotate(180deg)}
.tt-oracle-picker-check svg{display:block;width:16px;height:16px}
.tt-thread-switcher.is-icon-only{position:relative;flex:none;display:inline-flex}
.tt-thread-current.is-icon-only{position:relative;display:inline-flex!important;align-items:center;justify-content:center;gap:0;width:34px!important;min-width:34px!important;height:34px!important;min-height:34px!important;padding:0!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important}
.tt-thread-current.is-icon-only.has-count,.tt-thread-current.is-icon-only:has(.tt-thread-badge){width:auto!important;min-width:34px!important;padding:0 7px!important;gap:4px}
.tt-thread-ico{display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;flex:none}
.tt-thread-ico svg{display:block;width:17px;height:17px}
.tt-thread-badge{position:static;flex:none;color:var(--tt-oracle-accent);font-size:11.5px;font-weight:700;line-height:1;font-variant-numeric:tabular-nums;pointer-events:none}
.tt-thread-menu-head>div{display:flex;flex-direction:column;gap:2px;min-width:0}
.tt-thread-menu-head strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px}
.tt-thread-menu-head small{font-size:11px;color:var(--tt-oracle-muted);font-variant-numeric:tabular-nums}
.tt-thread-row-ico,.tt-thread-new-ico{display:inline-flex;align-items:center;justify-content:center}
.tt-thread-row-ico svg,.tt-thread-new-ico svg{display:block;width:15px;height:15px}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-picker-chevron svg{transition:none}
@media(prefers-reduced-motion:reduce){.tt-oracle-picker-chevron svg{transition:none}}
.tt-oracle-connection{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:10px;padding:9px 11px;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-oracle-surface);color:var(--tt-oracle-muted);font-size:11px}
.tt-oracle-connection select,.tt-oracle-settings-grid input,.tt-oracle-settings-grid select,.tt-oracle-preset-select select{width:100%;min-width:0;min-height:38px;padding:8px 10px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:12px}
.tt-oracle-warning{margin:0;padding:10px 11px;border-left:4px solid #d97800;border-radius:8px;background:color-mix(in srgb,#ff9f0a,var(--tt-oracle-surface) 88%);color:var(--tt-text);font-size:11px;line-height:1.5}
.tt-oracle-log-wrap{position:relative;display:flex;flex:1;min-height:0}
.tt-oracle-log{display:flex;flex:1;flex-direction:column;gap:8px;min-height:0;max-height:none;overflow:auto;padding:11px;border:1px solid var(--tt-line);border-radius:14px;background:var(--tt-oracle-surface)}
.tt-oracle-log article{max-width:94%;padding:10px 12px;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-oracle-raised);font-size:12px;line-height:1.62;overflow-wrap:anywhere}
.tt-oracle-log article.user{align-self:flex-end;border-color:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-line) 70%);background:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-oracle-raised) 88%)}
.tt-oracle-log article small{display:block;margin-bottom:5px;color:var(--tt-oracle-muted);font-size:10px;font-weight:650}
.tt-oracle-log article em{display:block;margin-top:8px;padding-top:7px;border-top:1px solid var(--tt-line);color:var(--tt-oracle-muted);font-size:10px;font-style:normal}
.tt-oracle-log article.live{border-style:dashed;border-color:var(--tt-oracle-accent);white-space:pre-wrap}
.tt-oracle-log article.live.waiting{border-color:color-mix(in srgb,var(--tt-oracle-accent) 55%,var(--tt-line));background:color-mix(in srgb,var(--tt-oracle-accent) 4%,var(--tt-oracle-raised))}
.tt-oracle-log article.live.waiting>div{color:var(--tt-oracle-muted);font-size:11.5px}
.tt-oracle-message-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:5px;margin-top:8px;padding-top:7px;border-top:1px solid var(--tt-line)}
.tt-oracle-message-actions button{min-height:30px;padding:4px 8px;border-radius:8px;font-size:10px;font-weight:550}
.tt-oracle-message-actions button[data-message-delete]{color:#b43c35}
.tt-oracle-empty{display:flex;flex:1;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:0;padding:10px;color:var(--tt-oracle-muted);text-align:center}
.tt-oracle-empty p{max-width:430px;margin:0;font-size:11px;line-height:1.55}
.tt-oracle-empty>div{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}
.tt-oracle-empty button{min-height:34px;padding:6px 9px;font-size:10px;font-weight:550}
.tt-oracle-latest{position:absolute;left:50%;bottom:9px;z-index:3;min-height:31px!important;padding:5px 10px!important;opacity:0;pointer-events:none;transform:translate(-50%,8px);box-shadow:0 5px 16px rgba(0,0,0,.18);transition:opacity .15s ease,transform .15s ease}
.tt-oracle-latest.visible{opacity:1;pointer-events:auto;transform:translate(-50%,0)}
@media(hover:hover) and (pointer:fine){
.tt-oracle-message-actions{opacity:0;transition:opacity .15s ease}
.tt-oracle-log article:hover .tt-oracle-message-actions,.tt-oracle-log article:focus-within .tt-oracle-message-actions{opacity:1}
}
.tt-oracle-composer{position:relative;display:flex;flex:none;flex-direction:column;gap:5px;padding:6px;border:1px solid var(--tt-line);border-radius:13px;background:var(--tt-oracle-surface)}
.tt-oracle-composer textarea,.tt-oracle-prompt-editor textarea{box-sizing:border-box;width:100%;min-width:0;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised);color:var(--tt-text);font-family:inherit;font-size:12px;line-height:1.5;outline:0}
.tt-oracle-composer textarea{min-height:42px;max-height:112px;resize:none;overflow-y:auto;padding:9px 10px;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--tt-muted) 42%,transparent) transparent}
.tt-oracle-composer textarea:placeholder-shown{overflow-y:hidden}
.tt-oracle-prompt-editor textarea{min-height:180px;resize:vertical;padding:11px}
.tt-oracle-compose-row{display:grid;grid-template-columns:36px minmax(0,1fr) 40px;align-items:end;gap:6px}
.tt-oracle-compose-row textarea{width:100%}
.tt-oracle-compose-row .tt-oracle-submit{position:relative;z-index:21;width:40px;height:42px;min-height:42px;padding:0;border-radius:10px;font-size:17px;touch-action:manipulation}
.tt-oracle-compose-row .tt-oracle-submit.stop{border-color:#d63d36;background:color-mix(in srgb,#d63d36,var(--tt-oracle-surface) 89%);color:#b4231d}
.tt-oracle-quick-trigger{width:36px!important;height:42px!important;min-height:42px!important;padding:0!important;color:var(--tt-oracle-accent)!important;font-size:19px!important}
.tt-oracle-quick-picker{position:static}
.tt-oracle-quick-menu{right:0;bottom:calc(100% + 6px);left:0;max-height:min(58vh,430px)}
.tt-oracle-quick-menu footer{display:flex;justify-content:flex-end;padding-top:5px;border-top:1px solid var(--tt-line)}.tt-oracle-quick-menu footer button{width:auto!important;height:auto!important;min-height:34px!important;padding:6px 9px!important;font-size:10px!important}
.tt-oracle-context-chip{align-self:flex-start;max-width:100%;overflow:hidden;padding:3px 7px;border-radius:999px;background:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-oracle-surface) 90%);color:var(--tt-text);font-size:9px;line-height:1.35;text-overflow:ellipsis;white-space:nowrap}
.tt-oracle-actions{display:flex;align-items:center;justify-content:space-between;gap:10px}
.tt-oracle-actions>span{color:var(--tt-oracle-muted);font-size:10px;line-height:1.4}
.tt-oracle-actions>div{display:flex;gap:7px}

/* Story-chat settings stay inside the Oracle module; global appearance remains in the shell settings. */
.tt-oracle-settings-head{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:8px;padding:8px 9px;border:1px solid var(--tt-line);border-radius:13px;background:var(--tt-oracle-surface)}
.tt-oracle-settings-head>div{display:flex;flex-direction:column;gap:2px;min-width:0}.tt-oracle-settings-head strong{font-size:12px}.tt-oracle-settings-head small{overflow:hidden;color:var(--tt-oracle-muted);font-size:9px;text-overflow:ellipsis;white-space:nowrap}
.tt-oracle-settings-head>button{min-height:34px;padding:6px 9px}.tt-oracle-settings-head>button:last-child{display:inline-flex;width:auto;align-items:center;justify-content:center;gap:4px;padding:5px 8px;font-size:10px;white-space:nowrap}.tt-oracle-settings-refresh>span:first-child{font-size:14px;line-height:1}.tt-oracle-settings-back{white-space:nowrap}
.tt-oracle-reread-note{margin:0;padding:6px 9px;border-left:3px solid var(--tt-oracle-accent);border-radius:7px;background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted);font-size:9px;line-height:1.45}
.tt-oracle-settings-tabs{grid-template-columns:repeat(2,1fr)}

/* Context page */
.tt-oracle-context-layout,.tt-oracle-config{display:flex;flex-direction:column;gap:10px;min-width:0}
.tt-oracle-card,.tt-oracle-preview{border:1px solid var(--tt-line);border-radius:15px;background:var(--tt-oracle-surface)}
.tt-oracle-card>header{padding:12px 13px 0}
.tt-oracle-card>header>div,.tt-oracle-preview>header>div{display:flex;flex-direction:column;gap:2px;min-width:0}
.tt-oracle-card>header strong,.tt-oracle-preview>header strong{font-size:13px;line-height:1.35}
.tt-oracle-card>header small,.tt-oracle-preview>header small{color:var(--tt-oracle-muted);font-size:10px;line-height:1.4}
.tt-oracle-settings-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px 13px 13px}
.tt-oracle-settings-grid label{display:flex;flex-direction:column;gap:5px;min-width:0;color:var(--tt-oracle-muted)}
.tt-oracle-settings-grid label>span{color:var(--tt-text);font-size:11px;font-weight:650}
.tt-oracle-settings-grid label.wide{grid-column:1/-1}
.tt-oracle-settings-grid label small{min-height:2.8em;font-size:10px;line-height:1.4}
.tt-oracle-settings-grid label small{color:var(--tt-oracle-muted)}
.tt-oracle-sources{padding-bottom:2px}
.tt-oracle-checks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;padding:11px 13px 13px}
.tt-oracle-checks label{display:flex;align-items:center;gap:7px;min-height:38px;padding:7px 9px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised);color:var(--tt-text);font-size:11px;cursor:pointer}
.tt-oracle-checks input,.tt-oracle-source input,.tt-oracle-preset-rows input{width:17px;height:17px;margin:0;accent-color:var(--tt-oracle-accent);flex:none}
.tt-oracle-setting-actions{display:flex;justify-content:flex-end}
.tt-oracle-setting-actions button{min-width:150px}
.tt-oracle-context-state{margin:0;padding:9px 11px;border-left:3px solid #34a853;border-radius:8px;background:color-mix(in srgb,#34a853,var(--tt-oracle-surface) 91%);color:var(--tt-text);font-size:10px;line-height:1.5}
.tt-oracle-context-state.dirty{border-left-color:#ff9f0a;background:color-mix(in srgb,#ff9f0a,var(--tt-oracle-surface) 90%)}
.tt-oracle-context-state.stale{border-left-color:var(--tt-oracle-accent);background:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-oracle-surface) 91%)}
.tt-oracle-preview{display:flex;flex-direction:column;gap:10px;padding:13px;border-color:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-line) 55%)}
.tt-oracle-preview>header{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding-bottom:9px;border-bottom:1px solid var(--tt-line)}
.tt-oracle-preview>header>span{flex:none;color:var(--tt-oracle-accent);font-size:11px;font-weight:700;white-space:nowrap}
.tt-oracle-preview .warning{margin:0;padding:9px;border-radius:8px;background:color-mix(in srgb,#ff9f0a,var(--tt-oracle-surface) 88%);color:var(--tt-text);font-size:11px;line-height:1.45}
.tt-oracle-section-list{display:flex;flex-direction:column;gap:6px;max-height:min(47vh,430px);overflow:auto;overscroll-behavior:contain;scrollbar-gutter:stable;-webkit-overflow-scrolling:touch}
.tt-oracle-section-list details{flex:0 0 auto;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-raised);overflow:hidden}
.tt-oracle-section-list summary{display:flex;align-items:center;justify-content:space-between;gap:9px;min-height:40px;padding:8px 10px;color:var(--tt-text);cursor:pointer;font-size:11px;font-weight:650}
.tt-oracle-section-list summary small{color:var(--tt-oracle-muted);font-size:10px;font-weight:400;white-space:nowrap}
.tt-oracle-section-list pre{max-height:min(32vh,240px);overflow:auto;margin:0;padding:10px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-subtle);color:var(--tt-text);font:11px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}.tt-oracle-section-list details[open] pre{min-height:120px}
.tt-oracle-footnote{margin:0;color:var(--tt-oracle-muted);font-size:10px;line-height:1.5}

/* Prompt page */
.tt-oracle-source{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.tt-oracle-source label{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:8px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-surface);color:var(--tt-oracle-muted);font-size:11px;font-weight:600;text-align:center;cursor:pointer}
.tt-oracle-source label:has(input:checked){border-color:var(--tt-oracle-accent);color:var(--tt-text);background:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-oracle-surface) 91%)}
.tt-oracle-source-note{margin:0;padding:10px 11px;border-left:3px solid var(--tt-oracle-accent);border-radius:8px;background:var(--tt-oracle-surface);color:var(--tt-oracle-muted);font-size:10px;line-height:1.55}
.tt-oracle-voice-picker{padding:11px 12px;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-oracle-surface)}
.tt-oracle-voice-picker label{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:6px 10px;color:var(--tt-text);font-size:11px;font-weight:650}
.tt-oracle-voice-picker select{width:100%;min-width:0;min-height:38px;padding:8px 10px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:12px}
.tt-oracle-persona-control{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;min-width:0}.tt-oracle-persona-control>button{min-height:38px;padding:7px 10px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised);color:var(--tt-oracle-accent);font-size:10px;font-weight:700;cursor:pointer}
.tt-oracle-voice-picker small{grid-column:1/-1;color:var(--tt-oracle-muted);font-size:10px;font-weight:400;line-height:1.5}
.tt-oracle-voice-picker details{margin-top:9px;border-top:1px solid var(--tt-line);padding-top:8px}
.tt-oracle-voice-picker summary{color:var(--tt-oracle-accent);font-size:10px;font-weight:650;cursor:pointer}
.tt-oracle-voice-picker pre{max-height:210px;overflow:auto;margin:8px 0 0;padding:9px;border-radius:9px;background:var(--tt-oracle-subtle);color:var(--tt-text);font:10px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-oracle-prompt-editor,.tt-oracle-preset{display:flex;flex-direction:column;gap:10px;padding:13px;border:1px solid var(--tt-line);border-radius:15px;background:var(--tt-oracle-surface)}
.tt-oracle-prompt-editor header{display:flex;align-items:center;justify-content:space-between;gap:10px}
.tt-oracle-prompt-editor header strong{font-size:13px}
.tt-oracle-prompt-editor header small,.tt-oracle-preset>p{margin:0;color:var(--tt-oracle-muted);font-size:10px;line-height:1.55}
.tt-oracle-prompt-editor>button,.tt-oracle-preset>button{align-self:flex-end}
.tt-oracle-preset-select{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:end;gap:7px}
.tt-oracle-preset-select label{display:flex;flex-direction:column;gap:5px;min-width:0;color:var(--tt-oracle-muted);font-size:10px}
.tt-oracle-preset-select label>span{color:var(--tt-text);font-size:11px;font-weight:650}
.tt-oracle-preset-editor{display:flex;flex-direction:column;gap:9px;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-oracle-raised);overflow:hidden}
.tt-oracle-preset-editor>summary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:42px;padding:8px 10px;cursor:pointer;list-style:none}
.tt-oracle-preset-editor>summary::-webkit-details-marker{display:none}
.tt-oracle-preset-editor>summary>span{display:flex;flex-direction:column;gap:2px;min-width:0}
.tt-oracle-preset-editor>summary strong{font-size:11px}.tt-oracle-preset-editor>summary small,.tt-oracle-preset-editor>summary em{color:var(--tt-oracle-muted);font-size:9px;font-style:normal}
.tt-oracle-preset-editor>.tt-oracle-preset-rows{margin:0 9px}
.tt-oracle-preset-editor>[data-preset-save]{align-self:flex-end;margin:0 9px 9px}
.tt-oracle-preset-rows{display:flex;flex-direction:column;gap:6px;max-height:min(48vh,440px);overflow:auto}
.tt-oracle-preset-rows>label{display:grid;grid-template-columns:18px minmax(0,1fr) auto;align-items:center;gap:9px;min-height:48px;padding:8px 10px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-raised);cursor:pointer}
.tt-oracle-preset-rows span{display:flex;flex-direction:column;gap:3px;min-width:0}
.tt-oracle-preset-rows strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px}
.tt-oracle-preset-rows small,.tt-oracle-preset-rows em{color:var(--tt-oracle-muted);font-size:10px;font-style:normal}
.tt-oracle-preset-rows em{white-space:nowrap}
.tt-oracle-preset>footer{display:flex;align-items:center;justify-content:flex-end;gap:9px;flex-wrap:wrap}.tt-oracle-preset>footer small{margin-right:auto;color:var(--tt-oracle-muted);font-size:10px}.tt-oracle-preset>footer button{min-height:34px;padding:7px 10px;background:var(--app-accent);color:#fff;border-color:transparent}

.tt-dialog-layer[data-theme="dark"] .tt-guidance-dialog-error{color:#f5a39b!important}
@media(prefers-color-scheme:dark){.tt-dialog-layer[data-theme="auto"] .tt-guidance-dialog-error{color:#f5a39b!important}}
.tt-dialog-layer[data-theme="ink"] .tt-guidance-dialog-error{color:#141413!important}
.tt-dialog-layer.tt-oracle-persona-layer{--tt-oracle-dialog-accent:#2674a8}
.tt-dialog-layer.tt-oracle-persona-layer[data-theme="paper"]{--tt-oracle-dialog-accent:#315f88}
.tt-dialog-layer.tt-oracle-persona-layer[data-theme="dark"]{--tt-oracle-dialog-accent:#3a89c9}
.tt-dialog-layer.tt-oracle-persona-layer[data-theme="ink"]{--tt-oracle-dialog-accent:#204e66}
@media(prefers-color-scheme:dark){.tt-dialog-layer.tt-oracle-persona-layer[data-theme="auto"]{--tt-oracle-dialog-accent:#3a89c9}}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog{border:1px solid var(--tt-dialog-line);border-radius:18px;padding:16px 18px}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog :is(button,input,select,textarea):focus-visible{outline:2px solid var(--tt-oracle-dialog-accent)!important;outline-offset:2px!important}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog button:hover:not(:disabled){outline:0}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog-actions{flex:none;gap:8px;margin-top:12px}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog .tt-dialog-actions button{min-height:36px;padding:0 15px;border:1px solid var(--tt-dialog-line)!important;border-radius:10px!important;background:var(--tt-dialog-button)!important;color:var(--tt-dialog-text)!important;font:inherit;font-size:12.5px;font-weight:600;transition:background .15s,filter .15s}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog .tt-dialog-actions button:hover:not(:disabled){filter:brightness(.97)}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog .tt-dialog-actions button.primary{border-color:transparent!important;background:var(--tt-oracle-dialog-accent)!important;color:#fff!important}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog .tt-dialog-actions button.danger{border-color:transparent!important;background:#b64339!important;color:#fff!important}
.tt-oracle-persona-dialog{display:flex;flex-direction:column;gap:10px;width:min(580px,calc(var(--tt-host-width,100vw) - 24px),calc(100vw - 24px));overflow:auto}
.tt-oracle-persona-head{display:flex;flex:none;align-items:flex-start;justify-content:space-between;gap:12px}
.tt-oracle-persona-heading{display:flex;min-width:0;flex-direction:column;gap:4px}
.tt-oracle-persona-heading h3{margin:0;font-size:16px;font-weight:700;line-height:1.25}
.tt-oracle-persona-heading p{margin:0;color:var(--tt-dialog-muted);font-size:11.5px;line-height:1.45}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog button.tt-oracle-persona-add{flex:none;display:inline-flex;align-items:center;justify-content:center;height:34px;min-height:34px;padding:0 13px;border:1px solid var(--tt-dialog-line)!important;border-radius:10px!important;background:var(--tt-dialog-field)!important;color:var(--tt-dialog-text)!important;font:inherit;font-size:12px;font-weight:650;white-space:nowrap;cursor:pointer;transition:background .15s}
.tt-oracle-persona-toolbar{display:flex;flex:none;align-items:center;justify-content:space-between;flex-wrap:nowrap;gap:8px;padding:7px 11px;border:1px solid var(--tt-dialog-line);border-radius:11px;background:color-mix(in srgb,var(--tt-dialog-button) 45%,var(--tt-dialog-bg))}
.tt-oracle-persona-note{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tt-dialog-muted);font-size:11px;line-height:1.35}
.tt-oracle-persona-note b{color:var(--tt-dialog-text);font-weight:650;font-variant-numeric:tabular-nums}
.tt-oracle-persona-toggle{position:relative;flex:none;display:inline-flex!important;flex-direction:row!important;align-items:center;gap:7px;margin-left:auto;color:var(--tt-dialog-text)!important;font-size:11.5px!important;font-weight:550;line-height:1;white-space:nowrap;cursor:pointer;user-select:none}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog .tt-oracle-persona-toggle>input[type="checkbox"]{position:absolute!important;appearance:none!important;-webkit-appearance:none!important;width:1px!important;height:1px!important;min-width:0!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;opacity:0!important;pointer-events:none!important}
.tt-oracle-persona-switch{position:relative;flex:none;width:36px;height:20px;border-radius:999px;background:#c6cbd4;transition:background .18s ease}
.tt-dialog-layer[data-theme="dark"] .tt-oracle-persona-switch{background:#495160}
@media(prefers-color-scheme:dark){.tt-dialog-layer[data-theme="auto"] .tt-oracle-persona-switch{background:#495160}}
.tt-dialog-layer[data-theme="ink"] .tt-oracle-persona-switch{border:1.5px solid #24231f;background:#d5d1c6}
.tt-oracle-persona-switch>i{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.24);transition:transform .18s cubic-bezier(.2,.8,.2,1)}
.tt-dialog-layer[data-theme="ink"] .tt-oracle-persona-switch>i{top:1px;left:1px;width:15px;height:15px}
.tt-oracle-persona-toggle>input:checked+.tt-oracle-persona-switch{background:#30d158}
.tt-dialog-layer[data-theme="ink"] .tt-oracle-persona-toggle>input:checked+.tt-oracle-persona-switch{background:#204e66}
.tt-oracle-persona-toggle>input:checked+.tt-oracle-persona-switch>i{transform:translateX(16px)}
.tt-oracle-persona-toggle>input:focus-visible+.tt-oracle-persona-switch{outline:2px solid var(--tt-oracle-dialog-accent,#9e4d30);outline-offset:2px}
.tt-oracle-persona-dialog-list{display:flex;flex-direction:column;gap:7px;min-height:min(64px,100%);overflow:auto;margin:0;padding:1px;scrollbar-gutter:stable}
.tt-oracle-persona-dialog-list article{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--tt-dialog-line);border-radius:12px;background:var(--tt-dialog-field);transition:border-color .15s,background .15s}
.tt-oracle-persona-dialog-list article.is-selected{border-color:color-mix(in srgb,var(--tt-dialog-success,#21784e) 45%,var(--tt-dialog-line));background:color-mix(in srgb,var(--tt-dialog-success,#21784e) 6%,var(--tt-dialog-field))}
.tt-oracle-persona-copy{display:flex;min-width:0;flex-direction:column;gap:4px}
.tt-oracle-persona-title-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px;min-width:0}
.tt-oracle-persona-title-row strong{font-size:13px;font-weight:650;color:var(--tt-dialog-text);line-height:1.3}
.tt-oracle-persona-badge{flex:none;padding:2px 6px;border-radius:6px;background:var(--tt-dialog-button);color:var(--tt-dialog-muted);font-size:10px;font-style:normal;font-weight:600;line-height:1.2}
.tt-oracle-persona-badge.custom{background:color-mix(in srgb,var(--tt-oracle-dialog-accent,#9e4d30) 14%,var(--tt-dialog-field));color:var(--tt-oracle-dialog-accent,#9e4d30)}
.tt-oracle-persona-copy small{display:-webkit-box;overflow:hidden;color:var(--tt-dialog-muted);font-size:11.5px;line-height:1.45;white-space:normal;-webkit-box-orient:vertical;-webkit-line-clamp:2}
.tt-oracle-persona-actions{display:flex;align-items:center;gap:5px;flex:none}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog button.tt-oracle-persona-use{box-sizing:border-box;width:auto!important;min-width:58px;height:32px;min-height:32px;padding:0 12px;border:1px solid var(--tt-dialog-line)!important;border-radius:9px!important;background:var(--tt-dialog-bg)!important;color:var(--tt-dialog-text)!important;font:inherit;font-size:12px;font-weight:600;line-height:1!important;white-space:nowrap;cursor:pointer;transition:background .15s,border-color .15s,color .15s}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog button.tt-oracle-persona-use.active{border-color:color-mix(in srgb,var(--tt-dialog-success,#21784e) 48%,var(--tt-dialog-line))!important;background:color-mix(in srgb,var(--tt-dialog-success,#21784e) 15%,var(--tt-dialog-field))!important;color:var(--tt-dialog-success,#21784e)!important;font-weight:650}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog button.tt-oracle-persona-icon{box-sizing:border-box;display:inline-grid;place-items:center;width:32px;height:32px;min-width:32px;min-height:32px;padding:0;border:1px solid var(--tt-dialog-line)!important;border-radius:9px!important;background:var(--tt-dialog-bg)!important;color:var(--tt-dialog-muted)!important;cursor:pointer;transition:background .15s,color .15s,border-color .15s}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog button.tt-oracle-persona-icon:not(:disabled):hover,.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog button.tt-oracle-persona-use:not(.active):not(:disabled):hover,.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog button.tt-oracle-persona-add:hover{background:var(--tt-dialog-button)!important;color:var(--tt-dialog-text)!important}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog button.tt-oracle-persona-icon:disabled{opacity:.35!important;cursor:not-allowed}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog button.tt-oracle-persona-icon.danger{border-color:color-mix(in srgb,#b64339 26%,var(--tt-dialog-line))!important;background:color-mix(in srgb,#b64339 6%,var(--tt-dialog-bg))!important;color:#b64339!important}
.tt-dialog-layer.tt-oracle-persona-layer .tt-dialog button.tt-oracle-persona-icon.danger:not(:disabled):hover{border-color:color-mix(in srgb,#b64339 45%,var(--tt-dialog-line))!important;background:color-mix(in srgb,#b64339 14%,var(--tt-dialog-field))!important;color:#a33229!important}

@container(min-width:620px){
.tt-oracle-context-layout{display:grid;grid-template-columns:minmax(270px,.9fr) minmax(0,1.1fr);align-items:start}
.tt-oracle-preview{position:sticky;top:0}
}
@container(max-width:440px){
.tt-oracle{gap:7px}
.tt-oracle-focusbar{grid-template-columns:minmax(0,1fr) minmax(0,.9fr) 32px 32px;gap:4px}
.tt-oracle-focusbar>button{width:32px;min-width:32px;height:32px;min-height:32px}
.tt-oracle-focusbar .tt-oracle-picker-current{height:32px!important;min-height:32px!important;padding:0 7px!important}
.tt-oracle-focusbar .tt-thread-switcher.compact .tt-thread-current{height:32px;min-height:32px;padding:0 7px}
.tt-oracle-settings-head{grid-template-columns:auto minmax(0,1fr) 34px;padding:6px}
.tt-oracle-settings-head small{display:none}
.tt-oracle-settings-head>button.tt-oracle-settings-refresh{box-sizing:border-box;width:34px;height:34px;min-height:34px;padding:0}
.tt-oracle-settings-refresh-label{display:none}
.tt-oracle-head{padding:7px 9px}
.tt-oracle-head small{display:none}
.tt-oracle-head button{width:34px;height:34px}
.tt-oracle-tabs button{min-height:34px;padding:6px}
.tt-oracle-connection{gap:7px;padding:5px 7px}
.tt-oracle-connection select{min-height:34px;padding-top:6px;padding-bottom:6px}
.tt-oracle-chat-panel{gap:7px}
.tt-thread-menu{right:0;max-height:min(var(--tt-oracle-menu-space,390px),390px)}
.tt-thread-current{min-height:34px;padding-top:5px;padding-bottom:5px}
.tt-thread-new{width:38px;min-height:34px}.tt-thread-switcher{grid-template-columns:minmax(0,1fr) 38px;gap:5px}
.tt-oracle-composer{padding:5px}.tt-oracle-composer textarea{min-height:40px;max-height:104px;padding:7px 8px}
.tt-oracle-compose-row{grid-template-columns:35px minmax(0,1fr) 38px;gap:5px}.tt-oracle-compose-row .tt-oracle-submit{width:38px;height:40px;min-height:40px}.tt-oracle-quick-trigger{width:35px!important;height:40px!important;min-height:40px!important}
.tt-oracle-message-actions{opacity:1}
.tt-oracle-settings-grid{grid-template-columns:1fr}
.tt-oracle-settings-grid label.wide{grid-column:auto}
.tt-oracle-settings-grid label small{min-height:0}
.tt-oracle-section-list{max-height:45vh}
.tt-oracle-preset-select{grid-template-columns:1fr 1fr}
.tt-oracle-preset-select label{grid-column:1/-1}
.tt-oracle-source{grid-template-columns:1fr}
.tt-oracle-source label{justify-content:flex-start;min-height:40px}
}
@container(max-width:340px){
.tt-oracle-focusbar{grid-template-columns:minmax(0,1fr) minmax(0,.82fr) 32px 32px}
.tt-oracle-focusbar>button{width:32px;min-width:32px}
.tt-oracle-settings-head{grid-template-columns:auto minmax(0,1fr) auto}.tt-oracle-settings-head>div strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tt-oracle-settings-back{padding-left:7px!important;padding-right:7px!important}
.tt-oracle-actions{align-items:stretch;flex-direction:column}
.tt-oracle-actions>div{width:100%}
.tt-oracle-actions button{flex:1}
.tt-oracle-checks{grid-template-columns:1fr}
.tt-oracle-preview>header{flex-direction:column}
.tt-oracle-preset-rows>label{grid-template-columns:18px minmax(0,1fr)}
.tt-oracle-preset-rows em{display:none}
}
@media(max-width:520px){.tt-dialog-layer.tt-oracle-persona-layer .tt-oracle-persona-dialog{padding:14px}.tt-oracle-persona-dialog-list article.custom{grid-template-columns:1fr}.tt-oracle-persona-dialog-list article.custom>.tt-oracle-persona-actions{justify-content:flex-end;padding-top:6px;border-top:1px dashed var(--tt-dialog-line)}}
#tavern-toolbox-root[data-density="large"] .tt-oracle-head small,#tavern-toolbox-root[data-density="large"] .tt-oracle-actions>span,#tavern-toolbox-root[data-density="large"] .tt-oracle-card>header small,#tavern-toolbox-root[data-density="large"] .tt-oracle-preview>header small,#tavern-toolbox-root[data-density="large"] .tt-oracle-settings-grid label small,#tavern-toolbox-root[data-density="large"] .tt-oracle-footnote,#tavern-toolbox-root[data-density="large"] .tt-oracle-preset>p{font-size:12px}
#tavern-toolbox-root[data-density="large"] .tt-oracle button,#tavern-toolbox-root[data-density="large"] .tt-oracle input,#tavern-toolbox-root[data-density="large"] .tt-oracle select,#tavern-toolbox-root[data-density="large"] .tt-oracle textarea,#tavern-toolbox-root[data-density="large"] .tt-oracle-log article{font-size:14px}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-card,#tavern-toolbox-root[data-theme="ink"] .tt-oracle-preview,#tavern-toolbox-root[data-theme="ink"] .tt-oracle-head,#tavern-toolbox-root[data-theme="ink"] .tt-oracle-tabs{border-width:1.5px;box-shadow:none}

/* MVU diagnosis is a separate Oracle application; selectors stay under .tt-diagnosis. */

.tt-diagnosis{--app-accent:#2f8f78;--app-on-accent:#fff;--tt-oracle-accent:var(--app-accent);--tt-oracle-on-accent:var(--app-on-accent)}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis{--app-accent:#4cc4a6;--app-on-accent:#0d241e}
#tavern-toolbox-root[data-theme="ink"] .tt-diagnosis{--app-accent:#204e66;--app-on-accent:#fff}
@media(prefers-color-scheme:dark){#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis{--app-accent:#4cc4a6;--app-on-accent:#0d241e}}
.tt-diagnosis-tabs{grid-template-columns:repeat(2,1fr)}
#tavern-toolbox-root .tt-shell-main:has(.tt-diagnosis-audit){display:flex;flex-direction:column;overflow:hidden}
.tt-oracle:has(.tt-diagnosis-audit),.tt-oracle:has(.tt-diagnosis-audit) .tt-oracle-body,.tt-diagnosis-audit{flex:1;min-height:0}
.tt-diagnosis-audit{display:flex;flex-direction:column;flex:1;gap:9px;min-height:0}
.tt-diagnosis-notices{display:grid;flex:0 1 auto;gap:4px;min-height:0;max-height:25%;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere}
.tt-diagnosis-notices .tt-oracle-warning{padding:5px 8px}
.tt-diagnosis-notices p{margin:2px 0 0}
.tt-diagnosis-audit>textarea{width:100%;min-width:0;resize:vertical;padding:11px;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-oracle-raised);color:var(--tt-text);font-family:inherit;font-size:12px;line-height:1.55;outline:0}
.tt-diagnosis-readiness{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-oracle-surface)}
.tt-diagnosis-readiness span,.tt-diagnosis-readiness button.ok{padding:4px 8px;border-radius:999px;background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted);font-size:10px;font-weight:650}
.tt-diagnosis-readiness span.ok,.tt-diagnosis-readiness button.ok{color:#176b58;background:color-mix(in srgb,#34c796,var(--tt-oracle-surface) 84%)}
.tt-diagnosis-readiness button.ok{min-height:auto;border:0;line-height:1.35;cursor:pointer}
.tt-diagnosis-readiness span.warn{color:#985e00;background:color-mix(in srgb,#ffb340,var(--tt-oracle-surface) 84%)}
.tt-diagnosis-readiness span.bad{color:#a13732;background:color-mix(in srgb,#ff6b63,var(--tt-oracle-surface) 86%)}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-readiness :is(span.ok,button.ok){color:#7ee2b8}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-readiness span.warn{color:#ffd07a}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-readiness span.bad{color:#ff9b94}
@media(prefers-color-scheme:dark){
#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-readiness :is(span.ok,button.ok){color:#7ee2b8}
#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-readiness span.warn{color:#ffd07a}
#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-readiness span.bad{color:#ff9b94}
}
.tt-diagnosis-log article{max-width:100%;width:100%}
.tt-diagnosis-log article.user{width:auto;max-width:94%}
.tt-diagnosis-patch{display:flex;flex-direction:column;gap:8px;margin-top:10px;padding:10px;border:1px solid color-mix(in srgb,var(--tt-oracle-accent),var(--tt-line) 50%);border-radius:10px;background:var(--tt-oracle-subtle)}
.tt-diagnosis-patch.invalid{border-color:#d9625a}.tt-diagnosis-patch.clean{border-color:#5b9d77}.tt-diagnosis-patch.pending,.tt-diagnosis-patch.partial{border-color:#d98b26}
.tt-diagnosis-patch header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.tt-diagnosis-patch header strong{font-size:11px}.tt-diagnosis-patch header span{color:var(--tt-oracle-muted);font-size:9px;font-weight:600}
.tt-diagnosis-patch.invalid header span{color:#a13732}
.tt-diagnosis-patch.pending header span,.tt-diagnosis-patch.partial header span{color:#9a5b00}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-patch.invalid header span{color:#ff9b94}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-patch.pending header span,#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-patch.partial header span{color:#f5b553}
.tt-diagnosis-patch>p{margin:0;color:#a13732;font-size:10px;line-height:1.5}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-patch>p{color:#ff8a82}
.tt-diagnosis-patch-note{margin:0;padding:6px 8px;border-left:3px solid var(--tt-oracle-accent);border-radius:6px;background:var(--tt-oracle-raised);color:var(--tt-text);font-size:10px;line-height:1.45}
.tt-diagnosis-patch-norms{display:flex;flex-direction:column;gap:3px;padding:6px 8px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-oracle-raised);font-size:9.5px;line-height:1.45}
.tt-diagnosis-patch-norms strong{color:var(--tt-oracle-muted);font-size:9.5px}
.tt-diagnosis-patch-norms ul{margin:0;padding-left:15px;color:var(--tt-text)}
.tt-diagnosis-unauthorized{display:flex;flex-direction:column;gap:4px;padding:7px 9px;border:1px solid color-mix(in srgb,#d9625a 55%,var(--tt-line));border-radius:7px;background:color-mix(in srgb,#ff6b63,var(--tt-oracle-raised) 90%);font-size:9.5px;line-height:1.45}
.tt-diagnosis-unauthorized strong{color:#a13732;font-size:9.5px}
.tt-diagnosis-unauthorized ul{margin:0;padding-left:15px;color:var(--tt-text)}
.tt-diagnosis-unauthorized code{font:9.5px/1.4 ui-monospace,Consolas,monospace;overflow-wrap:anywhere}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-unauthorized strong{color:#ff9b94}
.tt-diagnosis-unverifiable,.tt-diagnosis-host-reject{display:flex;flex-direction:column;gap:3px;padding:7px 9px;border:1px solid color-mix(in srgb,#d98b26 50%,var(--tt-line));border-radius:7px;background:color-mix(in srgb,#ffb340,var(--tt-oracle-raised) 90%);font-size:9.5px;line-height:1.45}
.tt-diagnosis-unverifiable strong,.tt-diagnosis-host-reject>strong{color:#985e00;font-size:9.5px}
.tt-diagnosis-unverifiable p{margin:0;color:var(--tt-text)}
.tt-diagnosis-unverifiable ul,.tt-diagnosis-host-reject ul{margin:0;padding-left:15px;color:var(--tt-text)}
.tt-diagnosis-unverifiable code,.tt-diagnosis-host-reject code{font:9.5px/1.4 ui-monospace,SFMono-Regular,Consolas,monospace;overflow-wrap:anywhere;word-break:break-all}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-unverifiable strong,#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-host-reject>strong{color:#ffd07a}
.tt-diagnosis-op-results{display:flex;flex-direction:column;gap:5px;margin:0;padding:0;list-style:none}
.tt-diagnosis-op-results li{display:flex;flex-direction:column;gap:3px;padding:6px 8px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-oracle-raised);font-size:10px;line-height:1.4}
.tt-diagnosis-op-results li>div{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;min-width:0}
.tt-diagnosis-op-results code{min-width:0;font:10px/1.4 ui-monospace,SFMono-Regular,Consolas,monospace;overflow-wrap:anywhere;word-break:break-all}
.tt-diagnosis-op-results small{margin:0;color:var(--tt-oracle-muted);font-size:9.5px;line-height:1.4}
.tt-diagnosis-op-badge{flex:none;padding:2px 6px;border-radius:999px;background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted);font-size:9px;font-weight:650}
.tt-diagnosis-op-results li.is-applied .tt-diagnosis-op-badge{color:#176b58;background:color-mix(in srgb,#34c796,var(--tt-oracle-surface) 82%)}
.tt-diagnosis-op-results li.is-rejected{border-color:color-mix(in srgb,#d9625a 45%,var(--tt-line))}
.tt-diagnosis-op-results li.is-rejected .tt-diagnosis-op-badge{color:#a13732;background:color-mix(in srgb,#ff6b63,var(--tt-oracle-surface) 84%)}
.tt-diagnosis-op-results li.is-deviated{border-color:color-mix(in srgb,#d98b26 50%,var(--tt-line))}
.tt-diagnosis-op-results li.is-deviated .tt-diagnosis-op-badge{color:#985e00;background:color-mix(in srgb,#ffb340,var(--tt-oracle-surface) 80%)}
.tt-diagnosis-op-results li.is-uncertain,.tt-diagnosis-op-results li.is-unverifiable{border-color:color-mix(in srgb,#d98b26 35%,var(--tt-line))}
.tt-diagnosis-op-results li.is-uncertain .tt-diagnosis-op-badge,.tt-diagnosis-op-results li.is-unverifiable .tt-diagnosis-op-badge{color:#985e00;background:color-mix(in srgb,#ffb340,var(--tt-oracle-surface) 84%)}
.tt-diagnosis-host-reject,.tt-diagnosis-direct-fallback{gap:5px;padding:8px 10px;border-left:3px solid #d98b26;font-size:10px;color:var(--tt-text)}
.tt-diagnosis-direct-fallback{display:flex;flex-direction:column;border:1px solid color-mix(in srgb,#d98b26 50%,var(--tt-line));border-left:3px solid #d98b26;border-radius:7px;background:color-mix(in srgb,#ffb340,var(--tt-oracle-raised) 90%);line-height:1.45}
.tt-diagnosis-direct-fallback>strong{color:#985e00;font-size:10.5px}.tt-diagnosis-direct-fallback>p{margin:0}.tt-diagnosis-direct-fallback code{font:9.5px/1.4 ui-monospace,SFMono-Regular,Consolas,monospace;overflow-wrap:anywhere;word-break:break-all}
.tt-diagnosis-host-reject>strong{font-size:10.5px}.tt-diagnosis-host-reject>p{margin:0}
.tt-diagnosis-host-reject-path{display:flex;flex-direction:column;gap:3px;padding:6px 8px;border:1px solid var(--tt-line);border-radius:6px;background:var(--tt-oracle-surface)}
.tt-diagnosis-host-reject-path small,.tt-diagnosis-host-reject summary{color:var(--tt-oracle-muted);font-size:9.5px}
.tt-diagnosis-host-reject details{border-top:1px solid var(--tt-line);padding-top:5px}.tt-diagnosis-host-reject summary{cursor:pointer;font-weight:650}
.tt-diagnosis-host-reject ul{margin-top:4px;display:flex;flex-direction:column;gap:3px}
.tt-diagnosis-host-reject-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:2px}
.tt-oracle .tt-diagnosis-host-reject-btn{align-self:flex-start;min-height:34px;padding:5px 11px;border-color:color-mix(in srgb,var(--tt-oracle-accent) 55%,var(--tt-line));background:var(--tt-oracle-raised);color:var(--tt-oracle-accent);font-size:10px;font-weight:600}
.tt-oracle .tt-diagnosis-host-reject-btn.is-primary{background:var(--app-accent,var(--tt-oracle-accent));border-color:transparent;color:#fff}
.tt-diagnosis-companion{display:flex;flex-direction:column;gap:5px;padding:7px 9px;border:1px solid color-mix(in srgb,var(--tt-oracle-accent) 42%,var(--tt-line));border-radius:7px;background:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-oracle-raised) 92%);font-size:9.5px;line-height:1.45}
.tt-diagnosis-companion>strong{color:#176b58;font-size:9.5px}
.tt-diagnosis-companion ul{display:flex;flex-direction:column;gap:4px;margin:0;padding:0;list-style:none}
.tt-diagnosis-companion li{display:flex;flex-direction:column;gap:2px;padding:5px 7px;border:1px solid var(--tt-line);border-radius:6px;background:var(--tt-oracle-raised)}
.tt-diagnosis-companion li>div{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;min-width:0}
.tt-diagnosis-companion code{min-width:0;font:9.5px/1.4 ui-monospace,SFMono-Regular,Consolas,monospace;overflow-wrap:anywhere}
.tt-diagnosis-companion small{margin:0;color:var(--tt-oracle-muted);font-size:9px;line-height:1.4;overflow-wrap:anywhere}
.tt-diagnosis-companion-badge{flex:none;padding:1.5px 6px;border-radius:999px;background:color-mix(in srgb,#34c796,var(--tt-oracle-surface) 84%);color:#176b58;font-size:8.5px;font-weight:650}
.tt-diagnosis-companion li.is-removed .tt-diagnosis-companion-badge{color:#985e00;background:color-mix(in srgb,#ffb340,var(--tt-oracle-surface) 82%)}
.tt-diagnosis-companion-more{color:var(--tt-oracle-muted);font-size:9px}
.tt-diagnosis-confirm-layer .tt-dialog-body p{margin:0;white-space:pre-line;line-height:1.55;overflow-wrap:anywhere}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-op-results li.is-applied .tt-diagnosis-op-badge,#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-companion>strong,#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-companion-badge{color:#7ee2b8}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-companion li.is-removed .tt-diagnosis-companion-badge{color:#ffd07a}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-op-results li.is-rejected .tt-diagnosis-op-badge{color:#ff9b94}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-host-reject,#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-direct-fallback{border-left-color:#f5b553}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-direct-fallback>strong{color:#ffd07a}
#tavern-toolbox-root[data-theme="dark"] .tt-dv{--ok:#7ee2b8;--wn:#ffd07a;--bd:#ff9b94;--in:#8bc4ff;--ib:color-mix(in srgb,#4a9eff,var(--s) 84%)}
#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-op-results li.is-deviated .tt-diagnosis-op-badge,#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-op-results li.is-uncertain .tt-diagnosis-op-badge,#tavern-toolbox-root[data-theme="dark"] .tt-diagnosis-op-results li.is-unverifiable .tt-diagnosis-op-badge{color:#ffd07a}
@media(prefers-color-scheme:dark){
#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-patch.invalid header span{color:#ff9b94}
#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-patch.pending header span,#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-patch.partial header span{color:#f5b553}
#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-patch>p,#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-unauthorized strong{color:#ff9b94}
#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-host-reject,#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-direct-fallback{border-left-color:#f5b553}
#tavern-toolbox-root[data-theme="auto"] .tt-dv{--ok:#7ee2b8;--wn:#ffd07a;--bd:#ff9b94;--in:#8bc4ff;--ib:color-mix(in srgb,#4a9eff,var(--s) 84%)}
#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-unverifiable strong,#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-host-reject>strong,#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-direct-fallback>strong{color:#ffd07a}
#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-op-results li.is-applied .tt-diagnosis-op-badge,#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-companion>strong,#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-companion-badge{color:#7ee2b8}
#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-companion li.is-removed .tt-diagnosis-companion-badge{color:#ffd07a}
#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-op-results li.is-rejected .tt-diagnosis-op-badge{color:#ff9b94}
#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-op-results li.is-deviated .tt-diagnosis-op-badge,#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-op-results li.is-uncertain .tt-diagnosis-op-badge,#tavern-toolbox-root[data-theme="auto"] .tt-diagnosis-op-results li.is-unverifiable .tt-diagnosis-op-badge{color:#ffd07a}
}
.tt-diagnosis-patch pre{max-height:220px;overflow:auto;margin:0;padding:9px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised);color:var(--tt-text);font:10px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-diagnosis-patch footer{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.tt-diagnosis-patch footer button{flex:none}.tt-diagnosis-patch footer small{flex:1;min-width:160px;color:var(--tt-oracle-muted);font-size:9px;line-height:1.45}
.tt-diagnosis-settings,.tt-diagnosis-settings .tt-oracle-context-layout{min-width:0}
.tt-diagnosis-checks{display:flex;align-items:center;gap:5px;min-height:38px;padding:7px 9px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised);color:var(--tt-text);font-size:10px}
.tt-diagnosis-checks input{width:16px;height:16px;margin:0;accent-color:var(--tt-oracle-accent)}
.tt-diagnosis-lore{overflow:hidden}.tt-diagnosis-lore>header{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding-bottom:11px}
.tt-diagnosis-lore-switch{display:flex;align-items:center;gap:6px;min-height:32px;color:var(--tt-text);font-size:10px;font-weight:650;white-space:nowrap}.tt-diagnosis-lore-switch input,.tt-diagnosis-lore-hybrid input{width:16px;height:16px;margin:0;accent-color:var(--tt-oracle-accent)}
.tt-diagnosis-lore>p{margin:0;padding:0 13px 11px;color:var(--tt-oracle-muted);font-size:10px;line-height:1.5}
.tt-diagnosis-lore-controls{display:flex;flex-direction:column;gap:7px;padding:0 13px 9px}.tt-diagnosis-lore-controls>label:first-child{display:flex;flex-direction:column;gap:4px;color:var(--tt-oracle-muted);font-size:10px}.tt-diagnosis-lore-controls>label:first-child>small{font-size:9px;line-height:1.4}.tt-diagnosis-lore-book-row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:stretch;gap:7px}.tt-diagnosis-lore-controls select{box-sizing:border-box;width:100%;min-width:0;height:36px;padding:7px 9px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:11px}.tt-diagnosis-lore-book-row>button{box-sizing:border-box;min-height:36px;height:36px;padding:6px 9px;white-space:nowrap}.tt-diagnosis-lore-hybrid{display:grid;grid-template-columns:16px minmax(0,1fr);align-items:start;gap:7px;color:var(--tt-text);font-size:10px}.tt-diagnosis-lore-hybrid>span{display:flex;flex-direction:column;gap:2px}.tt-diagnosis-lore-hybrid strong{font-size:10px}.tt-diagnosis-lore-hybrid small{color:var(--tt-oracle-muted);font-size:9px;font-weight:400;line-height:1.4}
.tt-diagnosis-lore-tools{display:flex;flex-wrap:wrap;align-items:center;gap:5px;padding:9px 13px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-subtle)}.tt-diagnosis-lore-search{box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) 32px;overflow:hidden;flex:1 1 220px;height:34px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised)}.tt-diagnosis-lore-search:focus-within{border-color:var(--tt-oracle-accent);box-shadow:0 0 0 1px color-mix(in srgb,var(--tt-oracle-accent),transparent 65%)}.tt-diagnosis-lore-search input{box-sizing:border-box;width:100%;min-width:0;height:32px;margin:0;padding:6px 9px;border:0!important;border-radius:0!important;outline:0;background:transparent;color:var(--tt-text);font:inherit;font-size:10px}.tt-diagnosis-lore-search button{box-sizing:border-box;display:grid!important;place-items:center;width:32px!important;min-width:32px!important;height:32px!important;min-height:32px!important;margin:0;padding:0!important;border:0!important;border-left:1px solid var(--tt-line)!important;border-radius:0!important;background:transparent;font-size:15px!important;line-height:1!important}.tt-diagnosis-lore-tools>span{flex:none;color:var(--tt-oracle-muted);font-size:9px}.tt-diagnosis-lore-tools>button{min-height:32px;padding:5px 8px;font-size:9px}
.tt-diagnosis-lore-list{display:flex;flex-direction:column;gap:5px;max-height:330px;overflow:auto;padding:6px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-subtle)}.tt-diagnosis-lore-book-group{overflow:hidden;flex:0 0 auto;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-surface)}.tt-diagnosis-lore-book-group>summary{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 10px;cursor:pointer;list-style:none}.tt-diagnosis-lore-book-group>summary::-webkit-details-marker{display:none}.tt-diagnosis-lore-book-group>summary span{display:flex;min-width:0;flex-direction:column;gap:2px}.tt-diagnosis-lore-book-group>summary strong{overflow:hidden;font-size:10px;text-overflow:ellipsis;white-space:nowrap}.tt-diagnosis-lore-book-group>summary small,.tt-diagnosis-lore-book-group>summary em{color:var(--tt-oracle-muted);font-size:9px;font-style:normal}.tt-diagnosis-lore-book-group[open]>summary{border-bottom:1px solid var(--tt-line);background:var(--tt-oracle-raised)}
.tt-diagnosis-lore-entry{display:grid;grid-template-columns:17px 9px minmax(0,1fr);align-items:start;gap:8px;padding:8px 11px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-surface);cursor:pointer}.tt-diagnosis-lore-entry[hidden],.tt-diagnosis-lore-book-group[hidden]{display:none!important}.tt-diagnosis-lore-entry>input{width:16px;height:16px;margin:2px 0 0;accent-color:var(--tt-oracle-accent)}.tt-diagnosis-lore-entry .type{width:8px;height:8px;margin-top:6px;border-radius:50%;background:#999}.tt-diagnosis-lore-entry .type.blue{background:#4b8ee8}.tt-diagnosis-lore-entry .type.green{background:#43a96b}.tt-diagnosis-lore-entry .type.off{background:#8b8f98}.tt-diagnosis-lore-entry>span:last-child{display:flex;flex-direction:column;gap:3px;min-width:0}.tt-diagnosis-lore-entry strong{font-size:10px;line-height:1.4;overflow-wrap:anywhere}.tt-diagnosis-lore-entry small{color:var(--tt-oracle-muted);font-size:9px;line-height:1.35}.tt-diagnosis-lore-entry em{color:var(--tt-oracle-muted);font-size:9px;font-style:normal;line-height:1.4}
.tt-diagnosis.tt-oracle-focus>.tt-oracle-body{display:flex;flex:1;min-height:0}
.tt-diagnosis-audit{gap:7px}
.tt-diagnosis-focusbar{z-index:12}
.tt-diagnosis-readiness{flex:none;padding:5px 7px}
.tt-diagnosis-readiness :is(span,button.ok){padding:3px 7px}
.tt-diagnosis-audit>.tt-oracle-log-wrap{flex:1;min-height:0}
.tt-diagnosis-log{height:100%;min-height:0}
.tt-diagnosis-range-save,.tt-diagnosis-prompt-editor>footer{display:flex;align-items:center;justify-content:flex-end;gap:7px;flex-wrap:wrap;margin-top:10px;padding:10px 13px 0;border-top:1px solid var(--tt-border)}
.tt-diagnosis-range-save button,.tt-diagnosis-prompt-editor>footer button{min-height:32px;padding:6px 10px;background:var(--app-accent);color:#fff;border-color:transparent;font-size:10px}
.tt-diagnosis-range-save span,.tt-diagnosis-prompt-editor>footer span{padding:3px 7px;border-radius:999px;background:color-mix(in srgb,#43a96b,var(--tt-oracle-surface) 88%);color:#287655;font-size:9px;font-weight:650}.tt-diagnosis-range-save span.dirty,.tt-diagnosis-prompt-editor>footer span.dirty{background:color-mix(in srgb,#e9a23b,var(--tt-oracle-surface) 86%);color:#966000}
.tt-diagnosis-range-save small,.tt-diagnosis-prompt-editor>footer small{color:var(--tt-muted);font-size:9px;text-align:right}
.tt-diagnosis-prompt-editor>footer{margin-top:8px;padding:9px 0 0}.tt-diagnosis-prompt-editor>footer small{flex:1;min-width:160px}
.tt-diagnosis-composer{flex:none;padding:2px 0 0;border:0;border-radius:0;background:transparent;gap:3px}
.tt-diagnosis-composer .tt-oracle-compose-row{grid-template-columns:36px minmax(0,1fr) 36px;align-items:end;gap:5px}
.tt-diagnosis-composer .tt-oracle-quick-trigger{display:inline-flex;align-items:center;justify-content:center;width:36px!important;min-width:36px!important;height:36px!important;min-height:36px!important;padding:0!important;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised);color:var(--tt-oracle-accent)!important;cursor:pointer}
.tt-diagnosis-composer .tt-oracle-quick-trigger:hover:not(:disabled){background:var(--tt-oracle-subtle)}
.tt-diagnosis-composer .tt-oracle-quick-trigger :is(.tt-action-icon,svg){display:block;width:15px;height:15px;pointer-events:none}
.tt-diagnosis-composer textarea{grid-column:2;min-width:0;min-height:36px;max-height:min(22vh,148px);padding:7px 10px;border-radius:9px;background:var(--tt-oracle-raised);font-size:13px;line-height:1.45}
.tt-diagnosis-composer textarea:placeholder-shown{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.tt-diagnosis-composer .tt-oracle-submit{grid-column:3;width:36px;min-width:36px;height:36px;min-height:36px;border-radius:9px;padding:0}
.tt-diagnosis-settings-head{flex:none}
.tt-diagnosis-settings-group{overflow:hidden;border:1px solid var(--tt-line);border-radius:13px;background:var(--tt-oracle-surface)}
.tt-diagnosis-settings-group>summary{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 13px;cursor:pointer;list-style:none}
.tt-diagnosis-settings-group>summary::-webkit-details-marker{display:none}
.tt-diagnosis-settings-group>summary span{display:flex;flex-direction:column;gap:2px;min-width:0}
.tt-diagnosis-settings-group>summary strong{font-size:11px}.tt-diagnosis-settings-group>summary small,.tt-diagnosis-settings-group>summary em{color:var(--tt-oracle-muted);font-size:9px;font-style:normal}
.tt-diagnosis-settings-group[open]>summary{border-bottom:1px solid var(--tt-line);background:var(--tt-oracle-subtle)}
.tt-diagnosis-settings-group[open]>summary em{font-size:0}.tt-diagnosis-settings-group[open]>summary em::after{content:"收起";font-size:9px}
.tt-diagnosis-settings-group>div>.tt-oracle-card,.tt-diagnosis-settings-group>div>.tt-diagnosis-lore,.tt-diagnosis-settings-group>div>.tt-oracle-prompt-editor{border:0;border-radius:0}
.tt-diagnosis-settings .tt-oracle-config>section,.tt-diagnosis-settings .tt-oracle-config>.tt-oracle-prompt-editor{margin:0}
#tavern-toolbox-root[data-density="large"] .tt-diagnosis-readiness :is(span,button.ok){font-size:11px}
#tavern-toolbox-root[data-density="large"] .tt-diagnosis-range-save button,#tavern-toolbox-root[data-density="large"] .tt-diagnosis-prompt-editor>footer button{font-size:11px}
#tavern-toolbox-root[data-density="large"] .tt-diagnosis-range-save small,#tavern-toolbox-root[data-density="large"] .tt-diagnosis-range-save span,#tavern-toolbox-root[data-density="large"] .tt-diagnosis-prompt-editor>footer small,#tavern-toolbox-root[data-density="large"] .tt-diagnosis-prompt-editor>footer span{font-size:10px}
.tt-diagnosis-focusbar{grid-template-columns:minmax(0,1.1fr) minmax(0,.85fr) 34px 34px 34px}
.tt-diagnosis-vars-btn{position:relative}.tt-diagnosis-vars-btn svg,.tt-dv>header svg{width:16px;height:16px}
.tt-diagnosis-vars-dot{position:absolute;top:5px;right:5px;width:7px;height:7px;border-radius:50%;background:var(--tt-oracle-accent);box-shadow:0 0 0 1.5px var(--tt-oracle-surface);pointer-events:none}
#tavern-toolbox-root :is(.tt-shell-main,.tt-advisor-provider-body):has(.tt-dv){display:flex;flex-direction:column;overflow:hidden}
.tt-dv{--s:var(--tt-oracle-surface);--r:var(--tt-oracle-raised);--u:var(--tt-oracle-subtle);--m:var(--tt-oracle-muted);--a:var(--tt-oracle-accent);--l:var(--tt-line);--ok:#176b58;--wn:#985e00;--bd:#a13732;--in:#205c8a;--ob:color-mix(in srgb,#34c796,var(--s) 84%);--wb:color-mix(in srgb,#ffb340,var(--s) 86%);--bb:color-mix(in srgb,#ff6b63,var(--s) 88%);--ib:color-mix(in srgb,#3b82c4,var(--s) 88%);flex:1;gap:5px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei UI","Microsoft YaHei","Noto Sans SC",sans-serif;font-size:13px;line-height:1.45}
.tt-dv *{box-sizing:border-box}.tt-dv [hidden]{display:none!important}
.tt-dv :is(button,input,textarea){font-family:inherit}
.tt-dv button{min-height:28px;padding:3px 9px;border-radius:7px;font-size:12px;font-weight:500;line-height:1.2}
.tt-dv .tt-action-icon{display:inline-flex;align-items:center;justify-content:center;line-height:1;flex:none;pointer-events:none}
.tt-dv .tt-action-icon svg{display:block;width:100%;height:100%}
#tavern-toolbox-root .tt-oracle.tt-dv :is(input,textarea){font-size:13px;line-height:1.45}
#tavern-toolbox-root .tt-oracle.tt-dv :is(input,textarea)::placeholder{color:color-mix(in srgb,var(--m) 72%,transparent);font-size:12.5px}
#tavern-toolbox-root .tt-dv :is(.tt-dv-in,.tt-dv-sr input):focus-visible{outline:none}
.tt-dv :is(strong,small,.tt-dv-ro,.tt-dv-fm){overflow-wrap:anywhere}
.tt-dv-box{border:1px solid var(--l);border-radius:8px}
.tt-dv>*,.tt-dv-g,.tt-dv-sg,.tt-dv-a,.tt-dv-sr svg,.tt-dv-sw>span,.tt-dv-g>summary em,.tt-dv-sum-r,.tt-dv-sum-add,.tt-dv-chev{flex:none}
.tt-dv>header,.tt-dv>footer,.tt-dv-g{background:var(--s)}
.tt-dv>header{display:grid;grid-template-columns:30px minmax(0,1fr) 30px;align-items:center;gap:6px;padding:3px 2px 6px;border-bottom:1px solid var(--l);background:transparent}
.tt-dv>header>button{display:inline-flex;align-items:center;justify-content:center;width:30px;min-width:30px;height:30px;min-height:30px;padding:0;border-radius:8px}
.tt-dv>header>button .tt-action-icon{width:15px;height:15px}
.tt-dv button.tt-dv-act{display:inline-flex;align-items:center;justify-content:center;width:28px;min-width:28px;height:28px;min-height:28px;padding:0;border:1px solid transparent;border-radius:7px;background:transparent;color:var(--m)}
.tt-dv button.tt-dv-act:hover:not(:disabled){background:var(--u);color:var(--tt-text);border-color:var(--l)}
.tt-dv button.tt-dv-act.is-del:hover:not(:disabled){color:var(--bd);background:var(--bb);border-color:color-mix(in srgb,var(--bd) 25%,var(--l))}
.tt-dv button.tt-dv-act .tt-action-icon{width:14px;height:14px}
.tt-dv-hd-main{display:flex;align-items:center;gap:6px;min-width:0;flex-wrap:wrap}
.tt-dv-hd-main small{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-dv-col,.tt-dv-b,.tt-dv>footer{display:flex;flex-direction:column;min-width:0;gap:3px}
.tt-dv-fl,.tt-dv-t,.tt-dv-t-act,.tt-dv-bn,.tt-dv-sr{display:flex;align-items:center;flex-wrap:wrap;gap:4px}
.tt-dv>header strong{font-size:13.5px;font-weight:600;line-height:1.25;white-space:nowrap}
.tt-dv small,.tt-dv-g>summary em{font-size:11px;color:var(--m);line-height:1.35;font-style:normal;font-variant-numeric:tabular-nums}
.tt-dv .is-ok{color:var(--ok)}.tt-dv .is-warn{color:var(--wn)}.tt-dv .is-bad,.tt-dv .tt-dv-err{color:var(--bd)}
.tt-dv-tag{padding:1px 7px;border-radius:999px;font-size:10.5px;font-weight:600;background:var(--u);color:var(--m);white-space:nowrap}
.tt-dv-tag.is-ok{background:var(--ob)}.tt-dv-tag.is-warn{background:var(--wb)}.tt-dv-tag.is-bad{background:var(--bb)}.tt-dv-tag.is-diff{background:var(--ib);color:var(--in)}
.tt-dv-empty-tag{padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:500;background:var(--u);color:var(--m);white-space:nowrap;opacity:.85}
.tt-dv-g:not(.is-empty)>summary .tt-dv-empty-tag,.tt-dv-n:not(.is-empty)>summary .tt-dv-empty-tag{display:none}
.tt-dv-t{padding:0 1px;gap:5px 6px}
.tt-dv-t-act{flex:none;flex-wrap:nowrap;gap:5px}
.tt-dv-sr{flex:1 1 150px;flex-wrap:nowrap;min-width:0;height:32px;min-height:32px;padding:0 3px 0 9px;background:var(--r);transition:border-color .14s,box-shadow .14s}
.tt-dv-sr:focus-within,.tt-dv-in:focus{border-color:var(--app-accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--app-accent) 18%,transparent)}
.tt-dv-sr .tt-action-icon{width:14px;height:14px;color:var(--m)}
.tt-dv-sr input,.tt-dv-sr button,.tt-dv-sg button{border:0;background:0;color:var(--m)}
.tt-dv-sr input{flex:1;min-width:0;height:30px;min-height:30px;padding:0;outline:0;color:var(--tt-text)}
.tt-dv .tt-dv-sr button{display:inline-flex;align-items:center;justify-content:center;min-width:26px;width:26px;height:26px;min-height:26px;padding:0;border:0;background:transparent;color:var(--m)}
.tt-dv-sr button .tt-action-icon{width:13px;height:13px}
.tt-dv-sg{display:inline-flex;padding:2px;background:var(--u);gap:2px}
.tt-dv button[data-vars-filter]{height:26px;min-height:26px;padding:0 9px;border-radius:6px;font-size:11.5px;font-weight:500;white-space:nowrap}
.tt-dv button[data-vars-filter].active{background:var(--r);color:var(--tt-text);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.06)}
.tt-dv button[data-vars-filter="dirty"].has-dirty{color:var(--app-accent);font-weight:600}
.tt-dv button.tt-dv-collapse{display:inline-flex;align-items:center;justify-content:center;width:30px;min-width:30px;height:30px;min-height:30px;padding:0;border-radius:8px;color:var(--m);background:var(--r)}
.tt-dv button.tt-dv-collapse:hover:not(:disabled){background:var(--u);color:var(--tt-text)}
.tt-dv button.tt-dv-collapse .tt-action-icon{width:15px;height:15px}
.tt-dv-bn{justify-content:space-between;padding:7px 10px;border-left:3px solid var(--wn);background:var(--wb);font-size:11.5px;line-height:1.45}
.tt-dv-bn.is-bad{border-left-color:var(--bd);background:var(--bb)}.tt-dv-bn>div:first-child{flex:1 1 170px}.tt-dv-bn strong{color:var(--wn)}.tt-dv-bn.is-bad strong{color:var(--bd)}.tt-dv-bn button{background:var(--r)}
.tt-dv-b{flex:1;overflow-y:auto;overscroll-behavior:contain;gap:6px;padding:1px}
.tt-dv-empty{padding:14px;text-align:center;color:var(--m);font-size:12px}.tt-dv-empty.sub{padding:5px 8px;text-align:left;font-size:11.5px}.tt-dv-empty.trunc{background:var(--u)}
.tt-dv-g{overflow:hidden;border-color:color-mix(in srgb,var(--app-accent) 16%,var(--l))}.tt-dv-g.is-empty{border-color:var(--l)}
.tt-dv-b details>summary{display:flex;align-items:center;justify-content:space-between;gap:6px;cursor:pointer;list-style:none}
.tt-dv-b details>summary::-webkit-details-marker{display:none}
.tt-dv-g>summary{min-height:36px;padding:5px 8px;background:color-mix(in srgb,var(--app-accent) 5%,var(--s));transition:background .12s}
.tt-dv-g>summary strong{font-size:13px;font-weight:600;line-height:1.3}
.tt-dv-g.is-empty>summary{background:var(--s);color:var(--m)}
.tt-dv-g.is-empty>summary strong{font-weight:500;color:var(--m)}
.tt-dv-g[open]>summary{border-bottom:1px solid color-mix(in srgb,var(--app-accent) 18%,var(--l));background:color-mix(in srgb,var(--app-accent) 9%,var(--s))}
.tt-dv-g.is-empty[open]>summary{border-bottom-color:var(--l);background:var(--u)}
.tt-dv-tgr{min-width:0;flex:1 1 auto;flex-wrap:nowrap;overflow:hidden;gap:5px}.tt-dv-tgr strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-dv-chev{display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;color:color-mix(in srgb,var(--app-accent) 72%,var(--m));transition:transform .14s ease}
.tt-dv-chev .tt-action-icon{width:13px;height:13px}
.tt-dv-b details[open]>summary .tt-dv-chev{transform:rotate(90deg)}
.tt-dv-g.is-empty>summary .tt-dv-chev,.tt-dv-n.is-empty>summary .tt-dv-chev{color:var(--m);opacity:.55}
.tt-dv-sum-r{flex-wrap:nowrap;gap:6px}
.tt-dv button.tt-dv-sum-add{display:inline-flex;align-items:center;justify-content:center;gap:3px;height:24px;min-height:24px;padding:0 7px;border-radius:6px;border:1px solid color-mix(in srgb,var(--app-accent) 26%,var(--l));background:color-mix(in srgb,var(--app-accent) 8%,var(--s));color:color-mix(in srgb,var(--app-accent) 88%,var(--tt-text));font-size:11px;font-weight:500;white-space:nowrap}
.tt-dv button.tt-dv-sum-add .tt-action-icon{width:13px;height:13px}
.tt-dv button.tt-dv-sum-add:hover:not(:disabled){background:color-mix(in srgb,var(--app-accent) 15%,var(--s));border-color:color-mix(in srgb,var(--app-accent) 48%,var(--l))}
.tt-dv-gb,.tt-dv-nb{display:grid;grid-template-columns:minmax(0,1fr);gap:5px;padding:6px 7px}.tt-dv-nb{padding:5px 0 2px}
.tt-dv-n{border-left:2px solid color-mix(in srgb,var(--app-accent) 30%,var(--l));padding-left:7px;min-width:0}.tt-dv-n.is-empty{border-left-color:var(--l)}.tt-dv-n.has-diff{border-left-color:var(--in)}.tt-dv-n.dirty{border-left-color:var(--a)}.tt-dv-n.rejected{border-left-color:var(--wn)}
.tt-dv-n>summary{min-height:32px;padding:3px 6px;border-radius:7px;background:color-mix(in srgb,var(--app-accent) 4%,var(--u));border:1px solid color-mix(in srgb,var(--app-accent) 10%,transparent)}
.tt-dv-n>summary strong{font-size:12.5px;font-weight:600;line-height:1.3}
.tt-dv-n.is-empty>summary{background:var(--u);border-color:transparent}.tt-dv-n.is-empty>summary strong{font-weight:500;color:var(--m)}
.tt-dv-n[open]>summary{background:color-mix(in srgb,var(--app-accent) 8%,var(--u));border-color:color-mix(in srgb,var(--app-accent) 18%,var(--l))}
.tt-dv-r{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"k a" "c c" "m m";gap:4px 6px;align-items:center;padding:6px 8px;background:var(--r);min-width:0}
.tt-dv-r.is-inline{grid-template-columns:minmax(52px,auto) minmax(0,1fr) auto;grid-template-areas:"k c a" "m m m";gap:4px 8px;padding:4px 8px}
.tt-dv-r.is-inline .tt-dv-k{max-width:116px}
.tt-dv-r.is-inline.is-bool{grid-template-columns:minmax(0,1fr) auto auto}
.tt-dv-r.is-inline.is-bool .tt-dv-c{align-items:flex-end}
.tt-dv-r.is-inline.is-num-row .tt-dv-in{max-width:136px;margin-left:auto;text-align:right}
.tt-dv-r.has-diff{border-left:3px solid var(--in)}.tt-dv-r.dirty{border-left:3px solid var(--app-accent)}.tt-dv-b .removed{opacity:.56}.tt-dv-r.removed strong{text-decoration:line-through}
.tt-dv-r.rejected{border-left:3px solid var(--wn);background:var(--wb)}.tt-dv-r.invalid .tt-dv-in{border-color:var(--bd)}.tt-dv .is-highlight{box-shadow:0 0 0 2px var(--app-accent)}
.tt-dv-k{grid-area:k;min-width:0}.tt-dv-k strong{font-size:12.5px;font-weight:500;line-height:1.35;color:var(--tt-text)}
.tt-dv-c{grid-area:c;min-width:0}.tt-dv-a{grid-area:a;justify-content:flex-end;flex-wrap:nowrap;gap:2px}.tt-dv-m{grid-area:m;min-width:0;gap:3px;padding-top:1px}
.tt-dv-r:not(.has-meta):not(.dirty):not(.invalid)>.tt-dv-m{display:none}
.tt-dv-dot{display:none;width:6px;height:6px;border-radius:50%;background:var(--app-accent);flex:none}.dirty .tt-dv-dot{display:inline-block}
.tt-dv-origin{display:flex;align-items:flex-start;flex-wrap:wrap;gap:4px 5px;font-size:11px;color:var(--m);max-width:100%}
.tt-dv-origin>span{flex:none;opacity:.85;line-height:1.6}
.tt-dv-origin>code{padding:1px 6px;border-radius:5px;background:var(--u);color:var(--m);font-family:inherit;font-size:11px;line-height:1.45;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;min-width:0}
.tt-dv-origin.is-long{align-items:flex-start}
.tt-dv-origin.is-long>code{flex:1 1 160px}
.tt-dv-origin.is-long>code.is-clamped{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.tt-dv-origin.is-long.is-expanded>code{display:block;white-space:pre-wrap;max-height:120px;overflow-y:auto}
.tt-dv button.tt-dv-origin-toggle{flex:none;height:20px;min-height:20px;padding:0 6px;border:0;border-radius:5px;background:transparent;color:var(--app-accent);font-size:11px;font-weight:500}
.tt-dv button.tt-dv-origin-toggle:hover:not(:disabled){background:color-mix(in srgb,var(--app-accent) 10%,transparent)}
.tt-dv-path,.tt-dv-in.is-num,.tt-dv-ro{font-family:ui-monospace,Consolas,monospace}
.tt-dv-prev-origin{padding:2px 6px;border-radius:6px;background:var(--ib);color:var(--in);font-size:10.5px;line-height:1.35;overflow-wrap:anywhere}
.tt-dv button.tt-dv-rev-prev{min-height:24px;height:24px;padding:0 7px;border:1px solid color-mix(in srgb,var(--in) 45%,var(--l));background:var(--s);color:var(--in);font-size:11px;font-weight:600}
.tt-dv-removed-prev{padding:6px 8px;border:1px dashed var(--in);border-radius:8px;background:var(--ib)}
.tt-dv-rem-row{justify-content:space-between;align-items:flex-start;gap:6px}.tt-dv-rem-row>.tt-dv-k{flex:1 1 160px;min-width:0}
.tt-dv-in{width:100%;min-width:0;min-height:30px;padding:4px 8px;background:var(--s);color:var(--tt-text);outline:0;transition:border-color .14s,box-shadow .14s}
.tt-dv-in.is-num{font-variant-numeric:tabular-nums}
.tt-dv-in.is-auto{resize:none;min-height:30px;max-height:140px;overflow-y:auto;padding:4px 8px;line-height:1.45;word-break:break-word;display:block}
.tt-dv-in.is-multi{resize:vertical;min-height:54px;max-height:156px;padding:5px 8px;line-height:1.5}
.tt-dv-editor-layer{align-items:center;justify-content:center;padding:16px}
.tt-dv-editor-layer[data-presentation="sheet"]{align-items:flex-end;padding:0}
.tt-dv-editor{display:flex;flex-direction:column;gap:10px;width:min(720px,calc(100vw - 32px));height:min(72vh,600px);height:min(72dvh,600px);max-height:calc(var(--tt-dialog-viewport-height,100dvh) - 24px);padding:14px 16px;border-radius:16px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei UI","Microsoft YaHei","Noto Sans SC",sans-serif}
.tt-dv-editor-layer[data-presentation="sheet"] .tt-dv-editor{width:100%;height:min(78dvh,560px);max-height:calc(var(--tt-dialog-viewport-height,100dvh) - 8px);padding:8px 14px calc(12px + env(safe-area-inset-bottom));border-radius:16px 16px 0 0}
.tt-dv-editor-grab{display:none;width:36px;height:4px;margin:0 auto 2px;border-radius:999px;background:color-mix(in srgb,var(--tt-dialog-muted,#7c8799) 35%,transparent);flex:none}
.tt-dv-editor-layer[data-presentation="sheet"] .tt-dv-editor-grab{display:block}
.tt-dv-editor-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex:none}
.tt-dv-editor-title{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}
.tt-dv-editor-title h3{margin:0;font-size:15px;font-weight:600;line-height:1.3;color:var(--tt-dialog-text,#202632)}
.tt-dv-editor-meta{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;min-width:0;font-size:11.5px;color:var(--tt-dialog-muted,#68758a)}
.tt-dv-editor-meta code{padding:1px 6px;border:1px solid var(--tt-dialog-line,rgba(45,58,82,.14));border-radius:5px;background:var(--tt-dialog-button,#edf1f5);color:var(--tt-dialog-muted,#586579);font-family:ui-monospace,Consolas,monospace;font-size:11px;overflow-wrap:anywhere}
.tt-dv-editor-layer .tt-dv-editor-close{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;padding:0;border:0!important;border-radius:8px;background:transparent!important;color:var(--tt-dialog-muted,#68758a)!important;cursor:pointer;flex:none}
.tt-dv-editor-layer .tt-dv-editor-close:hover{background:var(--tt-dialog-button,#edf1f5)!important;color:var(--tt-dialog-text,#202632)!important}
.tt-dv-editor-close .tt-action-icon{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px}
.tt-dv-editor-close svg{width:16px;height:16px;display:block}
.tt-dv-editor-orig{display:flex;flex-direction:column;gap:4px;padding:7px 10px;border:1px solid var(--tt-dialog-line,rgba(45,58,82,.12));border-radius:9px;background:var(--tt-dialog-button,#edf1f5);flex:none}
.tt-dv-editor-orig-top{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;color:var(--tt-dialog-muted,#68758a)}
.tt-dv-editor-layer .tt-dv-editor-orig-top button{border:0!important;padding:2px 7px;border-radius:5px;background:transparent!important;color:var(--tt-dialog-accent,#2f8f78)!important;font:inherit;font-weight:600;cursor:pointer}
.tt-dv-editor-layer .tt-dv-editor-orig-top button:hover{background:color-mix(in srgb,var(--tt-dialog-accent,#2f8f78) 12%,transparent)!important}
.tt-dv-editor-orig pre{margin:0;max-height:68px;overflow-y:auto;font-family:inherit;font-size:12px;line-height:1.45;color:var(--tt-dialog-muted,#68758a);white-space:pre-wrap;overflow-wrap:anywhere}
.tt-dv-editor-body{display:flex;flex-direction:column;flex:1;min-height:0}
.tt-shared-dialog-layer.tt-dv-editor-layer .tt-dv-editor-ta{flex:1;width:100%;min-height:140px;padding:10px 12px;border:1px solid var(--tt-dialog-line,rgba(45,58,82,.14));border-radius:10px;background:var(--tt-dialog-field,#fff);color:var(--tt-dialog-text,#202632);font-family:inherit;font-size:13.5px;line-height:1.65;resize:none;outline:0;overflow-y:auto}
.tt-shared-dialog-layer.tt-dv-editor-layer .tt-dv-editor-ta:focus{border-color:var(--tt-dialog-accent,#2f8f78);box-shadow:0 0 0 2px color-mix(in srgb,var(--tt-dialog-accent,#2f8f78) 18%,transparent)}
.tt-dv-editor-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:4px;flex:none}
.tt-dv-editor-stats{font-size:11.5px;color:var(--tt-dialog-muted,#68758a);font-variant-numeric:tabular-nums}
.tt-dv-editor-acts{display:flex;align-items:center;gap:8px}
.tt-dv-editor-layer .tt-dv-editor-acts button{height:34px;padding:0 14px;border:1px solid var(--tt-dialog-line,rgba(45,58,82,.14))!important;border-radius:9px;background:var(--tt-dialog-button,#edf1f5)!important;color:var(--tt-dialog-text,#202632)!important;font-family:inherit;font-size:12.5px;font-weight:600;cursor:pointer}
.tt-dv-editor-layer .tt-dv-editor-acts button.primary{border-color:transparent!important;background:var(--tt-dialog-accent,#2f8f78)!important;color:var(--tt-dialog-on-accent,#fff)!important}
.tt-dv-editor-layer[data-theme="ink"] .tt-dv-editor{border:1.5px solid #3a3935;box-shadow:none}
.tt-dv-editor-layer[data-theme="ink"] .tt-dv-editor-ta{border-color:#3a3935}
.tt-dv-editor-layer[data-theme="ink"] .tt-dv-editor-acts button.primary{background:#204e66!important;color:#fff!important}
.tt-dv-ro{display:inline-block;padding:3px 7px;border-radius:6px;background:var(--u);color:var(--m);font-size:11.5px}
.tt-dv-mini{white-space:nowrap}.tt-dv-mini.active,.tt-dv-mini.primary,.tt-dv>footer button.primary{background:var(--app-accent);color:var(--app-on-accent,#fff);border-color:transparent}
.tt-dv button.tt-dv-sw{display:inline-flex;align-items:center;gap:7px;align-self:flex-start;min-height:28px;height:28px;padding:0 2px;border:0;border-radius:999px;background:transparent;color:var(--m);font-size:12px;font-weight:500}
.tt-dv button.tt-dv-sw>span{position:relative;width:34px;height:20px;border-radius:999px;background:color-mix(in srgb,var(--m) 30%,var(--u));transition:background .16s}
.tt-dv button.tt-dv-sw>span::after{content:"";position:absolute;inset:2px auto auto 2px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.22);transition:transform .16s}
.tt-dv button.tt-dv-sw[aria-checked="true"]>span{background:var(--app-accent)}.tt-dv button.tt-dv-sw[aria-checked="true"]>span::after{transform:translateX(14px)}
.tt-dv button.tt-dv-sw>em{font-style:normal;min-width:14px;text-align:right}.tt-dv button.tt-dv-sw[aria-checked="true"]>em{color:var(--app-accent);font-weight:600}
.tt-dv-add{gap:6px;padding:8px 9px;border:1px dashed var(--app-accent);border-radius:8px;background:color-mix(in srgb,var(--app-accent),var(--r) 94%)}
.tt-dv-add>div:first-child{justify-content:space-between}.tt-dv-add>div:first-child strong{color:var(--app-accent);font-size:12.5px}.tt-dv-end{justify-content:flex-end}
.tt-dv>footer{position:relative;z-index:21;gap:5px;padding:6px 8px calc(6px + env(safe-area-inset-bottom));border-top:1px solid var(--l);border-radius:0;background:var(--s)}
.tt-dv>footer[data-foot-mode="idle"]{padding:5px 8px calc(5px + env(safe-area-inset-bottom))}
.tt-dv>footer[data-foot-mode="idle"] .tt-dv-fb{flex-direction:row;align-items:center;justify-content:space-between;gap:8px}
.tt-dv>footer[data-foot-mode="idle"] .tt-dv-fm{font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tt-dv>footer[data-foot-mode="idle"] .tt-dv-fa{width:auto;flex:none}
.tt-dv>footer[data-foot-mode="idle"] .tt-dv-fa button{height:26px;min-height:26px;padding:0 10px;font-size:11px;flex:none;border-radius:6px}
.tt-dv-fb{gap:6px}.tt-dv-fm{font-size:11.5px;line-height:1.4;color:var(--m)}.tt-dv-fm strong{color:var(--tt-text)}.tt-dv-fm [class^="is-"] strong{color:inherit}
.tt-dv-fa{display:flex;gap:6px;width:100%}.tt-dv-fa button{height:34px;min-height:34px;padding:0 12px;font-size:12px;font-weight:600;flex:1;touch-action:manipulation}.tt-dv-fa button.primary{flex:1.4}
@media(max-width:599px),(pointer:coarse){
  .tt-dv>header{grid-template-columns:32px minmax(0,1fr) 32px}
  .tt-dv>header>button,.tt-dv .tt-dv-sr button,.tt-dv button.tt-dv-collapse,.tt-dv button.tt-dv-act{width:32px;min-width:32px;height:32px;min-height:32px}
  .tt-dv button[data-vars-filter],.tt-dv button.tt-dv-sum-add,.tt-dv button.tt-dv-rev-prev,.tt-dv>footer[data-foot-mode="idle"] .tt-dv-fa button{min-height:32px;height:32px}
}
#tavern-toolbox-root[data-theme="ink"] .tt-dv{--ok:#14523f;--wn:#6b420e;--bd:#7a2720;--in:#204e66;--ob:#f0f0ec;--wb:#f7f7f5;--bb:#f7f7f5;--ib:#ebf2f6}
#tavern-toolbox-root[data-theme="ink"] .tt-dv-g{border-color:#3a3935}
#tavern-toolbox-root[data-theme="ink"] .tt-dv-g>summary{background:#f3f3ef}
#tavern-toolbox-root[data-theme="ink"] .tt-dv-g[open]>summary{background:#e8eceb;border-bottom-color:#3a3935}
#tavern-toolbox-root[data-theme="ink"] .tt-dv-g.is-empty>summary,#tavern-toolbox-root[data-theme="ink"] .tt-dv-n.is-empty>summary{background:#ffffff}
#tavern-toolbox-root[data-theme="ink"] .tt-dv-n{border-left-color:#204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-dv-n>summary{background:#f5f5f2;border-color:#d4d4ce}
#tavern-toolbox-root[data-theme="ink"] .tt-dv button.tt-dv-sum-add{background:#ffffff;border-color:#204e66;color:#204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-dv button.tt-dv-sw>span{border:1px solid #3a3935;background:#f0f0ec}
#tavern-toolbox-root[data-theme="ink"] .tt-dv button.tt-dv-sw[aria-checked="true"]>span{background:#204e66;border-color:#204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-dv-chev{transition:none}
#tavern-toolbox-root[data-theme="ink"] .tt-dv-tag{border:1px solid var(--l)}
#tavern-toolbox-root[data-theme="ink"] .tt-dv-tag.is-diff,#tavern-toolbox-root[data-theme="ink"] .tt-dv button.tt-dv-rev-prev{border-color:#204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-dv-prev-origin{border:1px solid #204e66;background:#f7f7f5;color:#141413}
#tavern-toolbox-root[data-theme="ink"] .tt-dv-removed-prev{border-width:1.5px;border-color:#204e66;background:#ffffff}
#tavern-toolbox-root[data-theme="ink"] .tt-dv-add{border-width:1.5px;background:#ffffff}
#tavern-toolbox-root[data-theme="ink"] .tt-diagnosis-host-reject,#tavern-toolbox-root[data-theme="ink"] .tt-diagnosis-direct-fallback{background:#ffffff;border:1.5px solid #3a3935;border-left:3px solid #6b420e}
#tavern-toolbox-root[data-theme="ink"] .tt-diagnosis-host-reject>strong,#tavern-toolbox-root[data-theme="ink"] .tt-diagnosis-direct-fallback>strong{color:#6b420e}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle .tt-diagnosis-host-reject-btn{border:1.5px solid #204e66;background:#ffffff;color:#204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle .tt-diagnosis-host-reject-btn.is-primary,#tavern-toolbox-root[data-theme="ink"] .tt-dv-mini.active,#tavern-toolbox-root[data-theme="ink"] .tt-dv-mini.primary,#tavern-toolbox-root[data-theme="ink"] .tt-dv>footer button.primary{background:#204e66;border-color:#204e66;color:#ffffff}
#tavern-toolbox-root[data-density="large"] .tt-dv :is(strong,.tt-dv-in){font-size:13.5px}
#tavern-toolbox-root[data-density="large"] .tt-dv :is(small,.tt-dv-fm){font-size:12px}
@container(max-width:599px){.tt-diagnosis-host-reject-actions{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));width:100%}.tt-oracle .tt-diagnosis-host-reject-btn{width:100%;align-self:stretch;justify-content:center}.tt-dv-sr{flex:1 1 100%}.tt-dv-t-act{flex:1 1 100%;justify-content:space-between}.tt-dv-sg{flex:1 1 auto;min-width:0;max-width:100%;overflow-x:auto}.tt-dv-sg button{flex:1 0 auto}.tt-dv-hd-main{flex-direction:column;align-items:flex-start;gap:1px}.tt-dv-hd-main small{max-width:100%}}
@container(min-width:600px){.tt-dv>*{padding-inline:12px}.tt-dv-t{justify-content:space-between}.tt-dv-r:not(.span){grid-template-columns:minmax(120px,28%) minmax(0,1fr) auto;grid-template-areas:"k c a" "m m m";align-items:center}.tt-dv-r.is-auto-row:not(.span){align-items:start}.tt-dv-r.is-auto-row:not(.span) .tt-dv-k{padding-top:6px}.tt-dv-r.is-inline .tt-dv-k{max-width:none}.tt-dv-r.is-inline.is-bool{grid-template-columns:minmax(120px,28%) minmax(0,1fr) auto}.tt-dv-r.is-inline.is-bool .tt-dv-c{align-items:flex-start}.tt-dv-r.is-inline.is-bool button.tt-dv-sw{flex-direction:row-reverse}.tt-dv-r.is-inline.is-num-row .tt-dv-in{max-width:180px;margin-left:0;text-align:left}.tt-dv-fb{flex-direction:row;align-items:center;justify-content:space-between;gap:12px}.tt-dv-fa,.tt-dv-fa button{width:auto;flex:none}}
@container(min-width:1024px){.tt-dv-sr{max-width:440px}.tt-dv-gb{grid-template-columns:repeat(2,minmax(0,1fr))}.tt-dv-gb>.span,.tt-dv-gb>:only-child{grid-column:1/-1}.tt-dv-k{flex-direction:row;align-items:baseline;flex-wrap:wrap;gap:4px 8px}}
@container(max-width:440px){.tt-diagnosis-focusbar{grid-template-columns:minmax(0,1fr) minmax(0,.88fr) 32px 32px 32px;gap:4px}.tt-diagnosis-focusbar>button{width:32px;min-width:32px;height:32px;min-height:32px}.tt-diagnosis-focusbar .tt-oracle-picker-current,.tt-diagnosis-focusbar .tt-thread-switcher.compact .tt-thread-current{height:32px;min-height:32px!important;font-size:11.5px!important;padding:0 6px 0 8px!important}.tt-diagnosis-audit{gap:6px}.tt-diagnosis-composer .tt-oracle-compose-row{grid-template-columns:34px minmax(0,1fr) 34px;gap:5px}.tt-diagnosis-composer .tt-oracle-quick-trigger,.tt-diagnosis-composer .tt-oracle-submit{width:34px!important;min-width:34px!important;height:34px!important;min-height:34px!important}.tt-diagnosis-composer textarea{min-height:34px;max-height:96px;padding:6px 9px}.tt-diagnosis-patch footer{align-items:stretch;flex-direction:column}.tt-diagnosis-patch footer button{width:100%}.tt-diagnosis-patch footer small{min-width:0}.tt-diagnosis-readiness{flex-wrap:nowrap;overflow-x:auto;padding:5px 6px}.tt-diagnosis-readiness :is(span,button.ok){flex:none;padding:3px 6px;font-size:9px}.tt-diagnosis-audit .tt-oracle-actions>span{display:none}.tt-diagnosis-audit .tt-oracle-actions{justify-content:flex-end}.tt-oracle-prompt-editor header>div{display:flex;flex-direction:column;gap:2px;min-width:0}.tt-diagnosis-lore-list{max-height:280px}.tt-diagnosis-lore-tools input{flex-basis:100%}.tt-dv-sum-lbl{display:none}.tt-dv button.tt-dv-sum-add{width:24px;min-width:24px;padding:0}}
@container(max-width:380px){.tt-diagnosis-focusbar{grid-template-columns:minmax(0,1fr) minmax(0,.8fr) 32px 32px 32px}.tt-dv button[data-vars-filter]{padding:0 7px;font-size:11px}}

/* Shared pending replacement candidate card (regenerate / edit-resend preview before overwrite) */
.tt-oracle-repl-card{display:flex;flex-direction:column;gap:8px;margin-top:8px;padding:10px 12px;border:1.5px dashed color-mix(in srgb,var(--tt-oracle-accent),var(--tt-line) 35%);border-radius:12px;background:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-oracle-surface) 94%);color:var(--tt-text);min-width:0;max-width:100%;box-sizing:border-box}
.tt-oracle-repl-card.is-warn{border-color:color-mix(in srgb,#c97a16,var(--tt-line) 30%);background:color-mix(in srgb,#ffb340,var(--tt-oracle-surface) 92%)}
.tt-oracle-repl-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 10px;min-width:0}
.tt-oracle-repl-head-main{display:flex;align-items:center;flex-wrap:wrap;gap:6px;min-width:0}
.tt-oracle-repl-badge{display:inline-flex;align-items:center;padding:2px 8px;border-radius:999px;background:var(--tt-oracle-accent);color:var(--tt-oracle-on-accent,#fff);font-size:10.5px;font-weight:700;line-height:1.4;white-space:nowrap}
.tt-oracle-repl-card.is-warn .tt-oracle-repl-badge{background:#a5671a;color:#fff}
.tt-oracle-repl-impact{font-size:11.5px;color:var(--tt-oracle-muted);line-height:1.4;overflow-wrap:anywhere}
.tt-oracle-repl-meta{font-size:10.5px;color:var(--tt-oracle-muted);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.tt-oracle-repl-prompt{padding:6px 9px;border-radius:8px;background:var(--tt-oracle-raised);border:1px solid var(--tt-line);font-size:12px;line-height:1.45;color:var(--tt-text);overflow-wrap:anywhere}
.tt-oracle-repl-prompt strong{color:var(--tt-oracle-muted);font-weight:600}
.tt-oracle-repl-warn{padding:7px 9px;border-radius:8px;border-left:3px solid #c97a16;background:color-mix(in srgb,#ffb340,var(--tt-oracle-surface) 84%);color:var(--tt-text);font-size:11.5px;line-height:1.45;overflow-wrap:anywhere}
.tt-oracle-repl-body{display:flex;flex-direction:column;gap:8px;min-width:0;max-height:min(46vh,360px);overflow-y:auto;overscroll-behavior:contain;padding:8px 10px;border-radius:9px;border:1px solid var(--tt-line);background:var(--tt-oracle-surface)}
.tt-oracle-repl-empty{color:var(--tt-oracle-muted);font-size:12px}
.tt-oracle-repl-preview{display:flex;flex-direction:column;gap:5px;padding-top:6px;border-top:1px solid var(--tt-line);font-size:12px;min-width:0}
.tt-oracle-repl-preview-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;color:var(--tt-oracle-muted)}
.tt-oracle-repl-preview-head strong{color:var(--tt-text)}
.tt-oracle-repl-preview-row{display:flex;align-items:flex-start;gap:6px;padding:4px 6px;border-radius:7px;background:var(--tt-oracle-subtle);font-size:11.5px;line-height:1.4;min-width:0;overflow-wrap:anywhere}
.tt-oracle-repl-preview-row.is-err{background:color-mix(in srgb,#d9483b,var(--tt-oracle-surface) 90%);color:#9e2a20}
.tt-oracle-repl-item{border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised);min-width:0;overflow:hidden}
.tt-oracle-repl-item-sum{display:flex;align-items:center;gap:6px;padding:6px 8px;cursor:pointer;list-style:none;font-size:11.5px;line-height:1.35;min-width:0}
.tt-oracle-repl-item-sum::-webkit-details-marker{display:none}
.tt-oracle-repl-item-sum::before{content:"▸";flex:none;color:var(--tt-oracle-muted);font-size:10px}
.tt-oracle-repl-item[open]>.tt-oracle-repl-item-sum::before{content:"▾"}
.tt-oracle-repl-item[open]>.tt-oracle-repl-item-sum{border-bottom:1px solid var(--tt-line);background:var(--tt-oracle-subtle)}
.tt-oracle-repl-item-name{min-width:0;flex:1 1 auto;color:var(--tt-text);font-weight:600;overflow-wrap:anywhere}
.tt-oracle-repl-item-meta{flex:none;font-size:10.5px;color:var(--tt-oracle-muted);white-space:nowrap}
.tt-oracle-repl-item-body{display:flex;flex-direction:column;gap:6px;padding:7px 9px;min-width:0}
.tt-oracle-repl-sec{display:flex;flex-direction:column;gap:3px;min-width:0}
.tt-oracle-repl-sec+.tt-oracle-repl-sec{padding-top:6px;border-top:1px dashed var(--tt-line)}
.tt-oracle-repl-sec-head{display:flex;align-items:center;flex-wrap:wrap;gap:5px;font-size:11px;line-height:1.35}
.tt-oracle-repl-sec-head strong{color:var(--tt-text);font-weight:600;overflow-wrap:anywhere}
.tt-oracle-repl-sec-head span:not(.tt-evo-tag){color:var(--tt-oracle-muted);font-size:10px}
.tt-oracle-repl-sec-txt{font-size:11.5px;line-height:1.5;color:var(--tt-text);white-space:pre-wrap;overflow-wrap:anywhere}
.tt-oracle-repl-sec-txt.is-old{padding:5px 7px;border-radius:6px;background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted)}
.tt-oracle-repl-sec-err{font-size:11px;line-height:1.4;color:#9e2a20;overflow-wrap:anywhere}
.tt-oracle-repl-old{font-size:11px;min-width:0}
.tt-oracle-repl-old>summary{cursor:pointer;color:var(--tt-oracle-muted);font-size:10.5px;user-select:none;margin-bottom:3px}
.tt-oracle-repl-raw{margin-top:2px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-subtle);min-width:0;overflow:hidden}
.tt-oracle-repl-raw>summary{padding:5px 8px;cursor:pointer;font-size:11px;font-weight:600;color:var(--tt-oracle-muted);user-select:none}
.tt-oracle-repl-raw[open]>summary{border-bottom:1px solid var(--tt-line)}
.tt-oracle-repl-raw-pre{margin:0;padding:7px 9px;max-height:200px;overflow:auto;font:11px/1.45 ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--tt-text);white-space:pre-wrap;overflow-wrap:anywhere;background:var(--tt-oracle-raised)}
.tt-oracle-repl-foot{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding-top:2px}
.tt-oracle-repl-foot button{min-height:34px;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;line-height:1.2;touch-action:manipulation;white-space:nowrap}
.tt-oracle-repl-foot button:disabled{opacity:.55;cursor:not-allowed}
.tt-oracle-repl-foot .tt-oracle-repl-accept{border:1px solid transparent;background:var(--tt-oracle-accent);color:var(--tt-oracle-on-accent,#fff)}
.tt-oracle-repl-foot .tt-oracle-repl-accept.is-warn{background:#a5671a;color:#fff}
.tt-oracle-repl-foot .tt-oracle-repl-discard{border:1px solid var(--tt-line);background:var(--tt-oracle-raised);color:var(--tt-text)}
.tt-oracle-repl-foot .tt-oracle-repl-copy{margin-left:auto;border:1px solid var(--tt-line);background:transparent;color:var(--tt-oracle-muted)}
#tavern-toolbox-root[data-theme="dark"] .tt-oracle-repl-card.is-warn{border-color:color-mix(in srgb,#eeb274,var(--tt-line) 35%);background:color-mix(in srgb,#eeb274,var(--tt-oracle-surface) 90%)}
#tavern-toolbox-root[data-theme="dark"] .tt-oracle-repl-warn{border-left-color:#eeb274;background:color-mix(in srgb,#eeb274,var(--tt-oracle-surface) 84%)}
#tavern-toolbox-root[data-theme="dark"] .tt-oracle-repl-preview-row.is-err{background:color-mix(in srgb,#ff7a70,var(--tt-oracle-surface) 86%);color:#ffb4ad}
#tavern-toolbox-root[data-theme="dark"] .tt-oracle-repl-sec-err{color:#ffb4ad}
#tavern-toolbox-root[data-theme="dark"] .tt-oracle-repl-card.is-warn .tt-oracle-repl-badge,#tavern-toolbox-root[data-theme="dark"] .tt-oracle-repl-foot .tt-oracle-repl-accept.is-warn{background:#c5842e;color:#1b150e}
@media(prefers-color-scheme:dark){
  #tavern-toolbox-root[data-theme="auto"] .tt-oracle-repl-card.is-warn{border-color:color-mix(in srgb,#eeb274,var(--tt-line) 35%);background:color-mix(in srgb,#eeb274,var(--tt-oracle-surface) 90%)}
  #tavern-toolbox-root[data-theme="auto"] .tt-oracle-repl-warn{border-left-color:#eeb274;background:color-mix(in srgb,#eeb274,var(--tt-oracle-surface) 84%)}
  #tavern-toolbox-root[data-theme="auto"] .tt-oracle-repl-preview-row.is-err{background:color-mix(in srgb,#ff7a70,var(--tt-oracle-surface) 86%);color:#ffb4ad}
  #tavern-toolbox-root[data-theme="auto"] .tt-oracle-repl-sec-err{color:#ffb4ad}
  #tavern-toolbox-root[data-theme="auto"] .tt-oracle-repl-card.is-warn .tt-oracle-repl-badge,#tavern-toolbox-root[data-theme="auto"] .tt-oracle-repl-foot .tt-oracle-repl-accept.is-warn{background:#c5842e;color:#1b150e}
}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-repl-card{border-style:solid;border-width:1.5px;border-color:#204e66;background:#ffffff}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-repl-badge,#tavern-toolbox-root[data-theme="ink"] .tt-oracle-repl-foot .tt-oracle-repl-accept{background:#204e66;color:#ffffff;border-color:#204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-repl-card.is-warn{border-color:#6b420e;background:#ffffff}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-repl-card.is-warn .tt-oracle-repl-badge,#tavern-toolbox-root[data-theme="ink"] .tt-oracle-repl-foot .tt-oracle-repl-accept.is-warn{background:#6b420e;color:#ffffff;border-color:#6b420e}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-repl-warn{border:1px solid #6b420e;border-left-width:3px;background:#f7f7f5;color:#141413}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-repl-preview-row.is-err{border:1px solid #7a2720;background:#f7f7f5;color:#7a2720}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-repl-sec-err{color:#7a2720}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-repl-item,#tavern-toolbox-root[data-theme="ink"] .tt-oracle-repl-raw{border-color:#3a3a38;background:#ffffff}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-repl-raw-pre{background:#f7f7f5;color:#141413}
@container(max-width:460px){.tt-oracle-repl-card{padding:9px 10px}.tt-oracle-repl-foot{gap:6px}.tt-oracle-repl-foot button{flex:1 1 auto;padding:6px 9px}.tt-oracle-repl-foot .tt-oracle-repl-copy{margin-left:0;flex:0 0 auto}}
`;var ht=String.raw`
/* Shared quick-commands popover picker and upgraded manager dialog */
.tt-qc-picker,.tt-qc-picker *{box-sizing:border-box}
.tt-qc-picker{
  --tt-qc-accent:#a65332;
  --tt-qc-bg:#ffffff;
  --tt-qc-surface:#f5f6f8;
  --tt-qc-hover:#edf0f5;
  --tt-qc-text:#202632;
  --tt-qc-muted:#68758a;
  --tt-qc-line:rgba(45,58,82,.14);
  --tt-qc-star:var(--tt-qc-accent);
  --tt-qc-shadow:0 16px 38px rgba(18,30,52,.22),0 2px 8px rgba(18,30,52,.08);
  position:fixed;
  z-index:2147483620;
  display:flex;
  flex-direction:column;
  overflow:hidden;
  border:1px solid var(--tt-qc-line);
  border-radius:12px;
  background:var(--tt-qc-bg);
  color:var(--tt-qc-text);
  box-shadow:var(--tt-qc-shadow);
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;
  pointer-events:auto;
}
.tt-qc-picker[data-theme="paper"]{
  --tt-qc-bg:#fffefa;
  --tt-qc-surface:#f3efe7;
  --tt-qc-hover:#eae5db;
  --tt-qc-text:#20201e;
  --tt-qc-muted:#66645f;
  --tt-qc-line:rgba(49,47,43,.16);
}
.tt-qc-picker[data-theme="dark"]{
  --tt-qc-accent:#d69e43;
  --tt-qc-bg:#323945;
  --tt-qc-surface:#2a303b;
  --tt-qc-hover:#373f4d;
  --tt-qc-text:#f1f4f8;
  --tt-qc-muted:#aab3c2;
  --tt-qc-line:rgba(255,255,255,.14);
  --tt-qc-shadow:0 18px 44px rgba(0,0,0,.46);
}
.tt-qc-picker[data-theme="ink"]{
  --tt-qc-accent:#204e66;
  --tt-qc-bg:#ffffff;
  --tt-qc-surface:#f0f0ec;
  --tt-qc-hover:#e8e8e2;
  --tt-qc-text:#141413;
  --tt-qc-muted:#454440;
  --tt-qc-line:#3a3935;
  --tt-qc-shadow:none;
  border-width:1.5px;
}
@media(prefers-color-scheme:dark){
  .tt-qc-picker[data-theme="auto"]{
    --tt-qc-accent:#d69e43;
    --tt-qc-bg:#323945;
    --tt-qc-surface:#2a303b;
    --tt-qc-hover:#373f4d;
    --tt-qc-text:#f1f4f8;
    --tt-qc-muted:#aab3c2;
    --tt-qc-line:rgba(255,255,255,.14);
    --tt-qc-shadow:0 18px 44px rgba(0,0,0,.46);
  }
}
.tt-qc-svg-sm,.tt-qc-svg-sm svg{width:13px;height:13px;display:block}
.tt-qc-svg-star,.tt-qc-svg-star svg{width:13px;height:13px;display:block}
.tt-qc-picker-search{
  flex:none;
  display:flex;
  align-items:center;
  gap:7px;
  padding:8px 10px;
  border-bottom:1px solid var(--tt-qc-line);
  background:var(--tt-qc-surface);
}
.tt-qc-picker-search[hidden]{display:none}
.tt-qc-search-icon{display:inline-flex;flex:none;color:var(--tt-qc-muted)}
.tt-qc-picker-search input{
  flex:1 1 auto;
  min-width:0;
  min-height:32px;
  margin:0;
  padding:4px 6px;
  border:0;
  border-radius:8px;
  background:transparent;
  color:var(--tt-qc-text);
  font:inherit;
  font-size:13px;
  outline:0;
}
.tt-qc-picker-search input::placeholder{color:var(--tt-qc-muted)}
.tt-qc-picker[data-layout="mobile"] .tt-qc-picker-search input{font-size:16px}
.tt-qc-search-clear{
  flex:none;
  display:grid;
  place-items:center;
  width:28px;
  height:28px;
  padding:0;
  border:0;
  border-radius:999px;
  background:transparent;
  color:var(--tt-qc-muted);
  cursor:pointer;
}
.tt-qc-search-clear[hidden]{display:none}
.tt-qc-search-clear:hover{background:var(--tt-qc-hover);color:var(--tt-qc-text)}
.tt-qc-picker-list{
  flex:1 1 auto;
  min-height:0;
  overflow-y:auto;
  overscroll-behavior:contain;
  display:flex;
  flex-direction:column;
  gap:1px;
  padding:5px;
}
.tt-qc-picker-hint{
  margin:2px 4px 3px;
  padding:3px 7px;
  border-radius:7px;
  background:var(--tt-qc-surface);
  color:var(--tt-qc-muted);
  font-size:11px;
  line-height:1.35;
}
.tt-qc-picker-item{
  flex:none;
  display:flex;
  align-items:center;
  gap:7px;
  width:100%;
  min-height:40px;
  padding:5px 8px;
  border:1px solid transparent;
  border-radius:8px;
  background:transparent;
  color:var(--tt-qc-text);
  font:inherit;
  text-align:left;
  cursor:pointer;
  transition:background .12s ease,border-color .12s ease;
}
.tt-qc-picker-item:hover,.tt-qc-picker-item:focus-visible{
  background:var(--tt-qc-hover);
  border-color:color-mix(in srgb,var(--tt-qc-accent) 30%,var(--tt-qc-line));
  outline:none;
}
.tt-qc-star-slot{
  flex:none;
  width:15px;
  height:15px;
  display:inline-flex;
  align-items:center;
  justify-content:center;
  color:var(--tt-qc-star);
}
.tt-qc-picker-item-copy{display:flex;min-width:0;flex:1;flex-direction:column;gap:1px}
.tt-qc-picker-item-title{display:flex;align-items:center;gap:4px;min-width:0}
.tt-qc-picker-item-title strong{
  min-width:0;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
  font-size:12.5px;
  font-weight:650;
  line-height:1.3;
}
.tt-qc-picker-item-copy small{
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
  color:var(--tt-qc-muted);
  font-size:11px;
  line-height:1.35;
}
.tt-qc-picker-item-arrow{display:inline-flex;flex:none;color:var(--tt-qc-muted)}
.tt-qc-picker-empty{
  margin:14px 10px;
  text-align:center;
  color:var(--tt-qc-muted);
  font-size:12px;
  line-height:1.5;
}
.tt-qc-picker-toggle-wrap{
  flex:none;
  padding:4px 6px 6px;
  border-top:1px solid var(--tt-qc-line);
  background:var(--tt-qc-bg);
}
.tt-qc-picker-toggle-wrap[hidden]{display:none}
.tt-qc-picker-toggle{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:4px;
  width:100%;
  min-height:34px;
  padding:6px 10px;
  border:1px solid var(--tt-qc-line);
  border-radius:8px;
  background:var(--tt-qc-surface);
  color:var(--tt-qc-accent);
  font:inherit;
  font-size:12px;
  font-weight:650;
  cursor:pointer;
}
.tt-qc-picker-toggle:hover{background:var(--tt-qc-hover)}
.tt-qc-picker-footer{
  flex:none;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
  min-height:36px;
  padding:5px 8px;
  border-top:1px solid var(--tt-qc-line);
  background:var(--tt-qc-surface);
}
.tt-qc-picker-footer small{
  min-width:0;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
  color:var(--tt-qc-muted);
  font-size:10.5px;
}
.tt-qc-picker-manage{
  flex:none;
  display:inline-flex;
  align-items:center;
  gap:4px;
  min-height:28px;
  padding:3px 8px;
  border:1px solid var(--tt-qc-line);
  border-radius:7px;
  background:var(--tt-qc-bg);
  color:var(--tt-qc-text);
  font:inherit;
  font-size:11.5px;
  font-weight:650;
  cursor:pointer;
  white-space:nowrap;
}
.tt-qc-picker-manage:hover{border-color:color-mix(in srgb,var(--tt-qc-accent) 45%,var(--tt-qc-line));color:var(--tt-qc-accent)}

/* Form dialog checkbox row */
.tt-dialog-checkbox{
  display:grid!important;
  grid-template-columns:20px minmax(0,1fr);
  align-items:start;
  gap:9px!important;
  min-height:42px;
  padding:9px 11px;
  border:1px solid var(--tt-dialog-line);
  border-radius:11px;
  background:var(--tt-dialog-field);
  cursor:pointer;
}
.tt-dialog-checkbox input[type="checkbox"]{
  width:18px!important;
  height:18px!important;
  min-height:18px!important;
  margin:2px 0 0;
  padding:0!important;
  accent-color:var(--tt-dialog-accent,#a65332);
  cursor:pointer;
}
.tt-dialog-checkbox>span{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-dialog-checkbox strong{color:var(--tt-dialog-text);font-size:12.5px;font-weight:650;line-height:1.35}
.tt-dialog-checkbox small{color:var(--tt-dialog-muted);font-size:11px;line-height:1.4}

/* Upgraded quick-commands manager dialog (sticky header/footer + single list scroll, compact proportions shared by Oracle & Genesis) */
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog{
  --tt-qc-dialog-accent:var(--tt-dialog-accent,#a65332);
  --tt-qc-dialog-on-accent:var(--tt-dialog-on-accent,#fff);
  display:flex;
  flex-direction:column;
  overflow:hidden;
  width:min(460px,calc(100vw - 24px));
  height:min(500px,calc(var(--tt-dialog-viewport-height,100dvh) - 24px));
  max-height:min(620px,calc(var(--tt-dialog-viewport-height,100dvh) - 24px));
  padding:12px 14px;
  border-radius:16px;
  gap:7px;
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog>:not(.tt-oracle-quick-dialog-list){flex:none}
.tt-dialog-layer.tt-oracle-quick-layer[data-theme="dark"] .tt-oracle-quick-dialog{--tt-qc-dialog-accent:var(--tt-dialog-accent,#d69e43);--tt-qc-dialog-on-accent:var(--tt-dialog-on-accent,#211b14)}
.tt-dialog-layer.tt-oracle-quick-layer[data-theme="ink"]{
  --tt-dialog-bg:#f7f7f5;
  --tt-dialog-text:#141413;
  --tt-dialog-muted:#454440;
  --tt-dialog-line:#3a3935;
  --tt-dialog-field:#ffffff;
  --tt-dialog-button:#f0f0ec;
}
.tt-dialog-layer.tt-oracle-quick-layer[data-theme="ink"] .tt-oracle-quick-dialog{
  --tt-qc-dialog-accent:var(--tt-dialog-accent,#204e66);
  --tt-qc-dialog-on-accent:var(--tt-dialog-on-accent,#fff);
  border-width:1.5px;
  box-shadow:none;
}
@media(prefers-color-scheme:dark){
  .tt-dialog-layer.tt-oracle-quick-layer[data-theme="auto"] .tt-oracle-quick-dialog{--tt-qc-dialog-accent:var(--tt-dialog-accent,#d69e43);--tt-qc-dialog-on-accent:var(--tt-dialog-on-accent,#211b14)}
}
.tt-oracle-quick-dialog-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
.tt-oracle-quick-dialog-head-copy{display:flex;flex:1;min-width:0;flex-direction:column;gap:2px}
.tt-oracle-quick-dialog-head h3{margin:0;font-size:14.5px;font-weight:700;line-height:1.25}
.tt-oracle-quick-dialog-head p{margin:0;color:var(--tt-dialog-muted);font-size:11px;line-height:1.4}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-close svg{display:block;width:14px;height:14px;flex:none}
.tt-oracle-quick-dialog :is(.tt-oracle-quick-dialog-favorite,.tt-oracle-quick-dialog-more,.tt-oracle-quick-dialog-row-tools button) svg{
  display:block;
  width:13.5px;
  height:13.5px;
  flex:none;
}
.tt-oracle-quick-dialog-add svg{display:block;width:13px;height:13px;flex:none}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-close{
  flex:none;
  display:inline-grid;
  place-items:center;
  width:26px;
  height:26px;
  min-width:26px;
  min-height:26px;
  margin:-2px -3px 0 0;
  padding:0;
  border:1px solid transparent!important;
  border-radius:7px!important;
  --tt-dialog-action-bg:transparent;
  --tt-dialog-action-color:var(--tt-dialog-muted);
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-close:hover:not(:disabled){
  --tt-dialog-action-bg:var(--tt-dialog-button);
  --tt-dialog-action-color:var(--tt-dialog-text);
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-search-row{
  display:flex;
  align-items:center;
  gap:6px;
  min-height:32px;
  height:32px;
  margin:0;
  padding:0 9px;
  border:1px solid var(--tt-dialog-line);
  border-radius:9px;
  background:var(--tt-dialog-field);
  transition:border-color .15s ease,box-shadow .15s ease;
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-search-row:focus-within{
  border-color:var(--tt-qc-dialog-accent);
  box-shadow:0 0 0 2px color-mix(in srgb,var(--tt-qc-dialog-accent) 18%,transparent);
}
.tt-dialog-layer.tt-oracle-quick-layer[data-theme="ink"] .tt-oracle-quick-dialog .tt-oracle-quick-dialog-search-row{
  border-width:1.5px;
  transition:none;
}
.tt-dialog-layer.tt-oracle-quick-layer[data-theme="ink"] .tt-oracle-quick-dialog .tt-oracle-quick-dialog-search-row:focus-within{
  box-shadow:none;
}
.tt-oracle-quick-dialog-search-icon{
  flex:none;
  display:inline-flex;
  align-items:center;
  justify-content:center;
  color:var(--tt-dialog-muted);
  pointer-events:none;
}
.tt-oracle-quick-dialog-search-icon svg{display:block;width:13.5px;height:13.5px}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-search-row>[data-quick-dialog-search]{
  flex:1 1 auto;
  min-width:0;
  width:100%;
  min-height:30px;
  margin:0;
  padding:0;
  border:0;
  border-radius:0;
  background:transparent;
  color:var(--tt-dialog-text);
  font-size:12px;
  line-height:1.35;
  outline:0;
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-search-row>[data-quick-dialog-search]::placeholder{color:var(--tt-dialog-muted)}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-search-row>[data-quick-dialog-search]:focus-visible{
  outline:none!important;
  box-shadow:none!important;
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-commandbar{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:space-between;
  gap:6px;
  min-height:28px;
  padding:0;
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-filters{
  display:inline-flex;
  align-items:center;
  gap:2px;
  padding:2px;
  border:1px solid var(--tt-dialog-line);
  border-radius:8px;
  background:color-mix(in srgb,var(--tt-dialog-button) 65%,var(--tt-dialog-bg));
}
.tt-dialog-layer.tt-oracle-quick-layer[data-theme="ink"] .tt-oracle-quick-dialog .tt-oracle-quick-dialog-filters{
  border-width:1.5px;
  background:#f0f0ec;
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-filters button{
  height:24px;
  min-height:24px;
  padding:0 9px;
  border:0!important;
  border-radius:6px!important;
  --tt-dialog-action-bg:transparent;
  --tt-dialog-action-color:var(--tt-dialog-muted);
  font-size:11.5px;
  font-weight:600;
  line-height:1;
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-filters button.active{
  --tt-dialog-action-bg:var(--tt-dialog-field);
  --tt-dialog-action-color:var(--tt-dialog-text);
  box-shadow:0 1px 2px rgba(0,0,0,.08);
}
.tt-dialog-layer.tt-oracle-quick-layer[data-theme="ink"] .tt-oracle-quick-dialog .tt-oracle-quick-dialog-filters button.active{
  --tt-dialog-action-bg:var(--tt-qc-dialog-accent);
  --tt-dialog-action-color:var(--tt-qc-dialog-on-accent);
  box-shadow:none;
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-meta{
  display:flex;
  align-items:center;
  gap:7px;
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-meta>[data-quick-summary]{
  color:var(--tt-dialog-muted);
  font-size:11px;
  font-weight:600;
  font-variant-numeric:tabular-nums;
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-add{
  display:inline-flex;
  align-items:center;
  gap:3px;
  height:28px;
  min-height:28px;
  padding:0 10px;
  border:1px solid transparent!important;
  border-radius:8px!important;
  --tt-dialog-action-bg:var(--tt-qc-dialog-accent);
  --tt-dialog-action-color:var(--tt-qc-dialog-on-accent);
  font-size:11.5px;
  font-weight:650;
  line-height:1;
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-list{
  flex:1 1 auto;
  min-height:64px;
  display:flex;
  flex-direction:column;
  gap:5px;
  overflow-y:auto;
  overscroll-behavior:contain;
  padding:1px;
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-list article{
  display:grid;
  grid-template-columns:26px minmax(0,1fr) 26px;
  align-items:center;
  gap:4px;
  padding:5px 6px;
  border:1px solid var(--tt-dialog-line);
  border-radius:10px;
  background:var(--tt-dialog-field);
}
.tt-dialog-layer.tt-oracle-quick-layer[data-theme="ink"] .tt-oracle-quick-dialog .tt-oracle-quick-dialog-list article{border-width:1.5px}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-favorite,
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-more{
  display:inline-grid;
  place-items:center;
  width:26px;
  height:26px;
  min-width:26px;
  min-height:26px;
  margin:0;
  padding:0;
  border:1px solid transparent!important;
  border-radius:7px!important;
  --tt-dialog-action-bg:transparent;
  --tt-dialog-action-color:var(--tt-dialog-muted);
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-favorite:hover,
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-more:hover{
  --tt-dialog-action-bg:var(--tt-dialog-button);
  --tt-dialog-action-color:var(--tt-dialog-text);
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-favorite.active{--tt-dialog-action-color:var(--tt-qc-dialog-accent)}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-main{
  display:flex;
  min-width:0;
  min-height:0;
  flex-direction:column;
  align-items:flex-start;
  gap:1.5px;
  padding:2px 4px;
  border:0!important;
  border-radius:7px!important;
  --tt-dialog-action-bg:transparent;
  --tt-dialog-action-color:var(--tt-dialog-text);
  text-align:left;
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-main:focus:not(:focus-visible){outline:none!important}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-main:hover{--tt-dialog-action-bg:color-mix(in srgb,var(--tt-dialog-button) 55%,transparent)}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-main strong{
  max-width:100%;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
  color:var(--tt-dialog-text);
  font-size:12.5px;
  font-weight:650;
  line-height:1.28;
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-main small{
  display:-webkit-box;
  max-width:100%;
  overflow:hidden;
  white-space:normal;
  -webkit-box-orient:vertical;
  -webkit-line-clamp:2;
  color:var(--tt-dialog-muted);
  font-size:10.5px;
  font-weight:400;
  line-height:1.38;
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-row-tools{
  grid-column:1/-1;
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:flex-end;
  gap:4px;
  margin-top:2px;
  padding-top:5px;
  border-top:1px solid color-mix(in srgb,var(--tt-dialog-line) 75%,transparent);
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-row-lock-hint{
  margin-right:auto;
  color:var(--tt-dialog-muted);
  font-size:10.5px;
  line-height:1.3;
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-row-btns{
  display:inline-flex;
  flex-wrap:wrap;
  align-items:center;
  gap:3px;
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-row-tools button{
  display:inline-grid;
  place-items:center;
  width:26px;
  min-width:26px;
  height:26px;
  min-height:26px;
  margin:0;
  padding:0;
  border:1px solid transparent!important;
  border-radius:7px!important;
  --tt-dialog-action-bg:transparent;
  --tt-dialog-action-color:var(--tt-dialog-muted);
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-row-tools button:not(:disabled):hover{
  --tt-dialog-action-bg:var(--tt-dialog-button);
  --tt-dialog-action-color:var(--tt-dialog-text);
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-row-tools button.danger{--tt-dialog-action-color:var(--tt-dialog-danger-text,#b4372c)}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-row-tools button.danger:not(:disabled):hover{
  --tt-dialog-action-bg:color-mix(in srgb,var(--tt-dialog-danger-text,#b4372c) 11%,transparent);
  --tt-dialog-action-color:var(--tt-dialog-danger-text,#b4372c);
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-empty{
  margin:14px 10px;
  color:var(--tt-dialog-muted);
  font-size:11.5px;
  text-align:center;
}
.tt-oracle-quick-dialog-conflict{
  display:flex;
  flex-direction:column;
  gap:6px;
  margin-top:2px;
  padding:8px 10px;
  border:1px solid color-mix(in srgb,#c0473f 34%,var(--tt-dialog-line));
  border-radius:9px;
  background:color-mix(in srgb,#c0473f 8%,var(--tt-dialog-field));
  color:var(--tt-dialog-text);
}
.tt-oracle-quick-dialog-conflict[hidden]{display:none}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog-conflict p{margin:0!important;color:#9f322a!important;font-size:11px!important;line-height:1.45!important;overflow-wrap:anywhere}
.tt-dialog-layer[data-theme="dark"] .tt-oracle-quick-dialog-conflict p,.tt-dialog-layer.tt-oracle-quick-layer[data-theme="dark"] .tt-oracle-quick-dialog-conflict p{color:#f5a39b!important}
@media(prefers-color-scheme:dark){.tt-dialog-layer[data-theme="auto"] .tt-oracle-quick-dialog-conflict p,.tt-dialog-layer.tt-oracle-quick-layer[data-theme="auto"] .tt-oracle-quick-dialog-conflict p{color:#f5a39b!important}}
.tt-dialog-layer[data-theme="ink"] .tt-oracle-quick-dialog-conflict{border-width:1.5px;border-color:#3a3935;background:#ffffff}
.tt-dialog-layer[data-theme="ink"] .tt-oracle-quick-dialog-conflict p,.tt-dialog-layer.tt-oracle-quick-layer[data-theme="ink"] .tt-oracle-quick-dialog-conflict p{color:#141413!important}
.tt-oracle-quick-dialog-conflict-actions{display:flex;flex-wrap:wrap;gap:5px}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog-conflict-actions button{min-height:28px;padding:4px 9px;border:1px solid var(--tt-dialog-line)!important;border-radius:7px!important;background:var(--tt-dialog-bg)!important;color:var(--tt-dialog-text)!important;font-size:11px;font-weight:600;line-height:1.2!important;cursor:pointer}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog-conflict-actions button:disabled{opacity:.45;cursor:not-allowed}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-footer{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:space-between;
  gap:6px;
  padding-top:8px;
  border-top:1px solid var(--tt-dialog-line);
}
.tt-oracle-quick-dialog .tt-oracle-quick-dialog-tools{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  gap:5px;
  min-width:0;
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-tools button{
  height:28px;
  min-height:28px;
  padding:0 9px;
  border:1px solid var(--tt-dialog-line)!important;
  border-radius:7px!important;
  --tt-dialog-action-bg:var(--tt-dialog-field);
  --tt-dialog-action-color:var(--tt-dialog-muted);
  font-size:11px;
  font-weight:600;
  line-height:1;
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-tools button[hidden]{display:none}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-tools button:hover{--tt-dialog-action-bg:var(--tt-dialog-button);--tt-dialog-action-color:var(--tt-dialog-text)}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-tools button[data-quick-restore-missing]{
  border-color:color-mix(in srgb,var(--tt-qc-dialog-accent) 40%,var(--tt-dialog-line))!important;
  --tt-dialog-action-color:var(--tt-qc-dialog-accent);
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-footer>.tt-dialog-actions{
  display:flex;
  flex:none;
  gap:5px;
  margin:0 0 0 auto;
  padding-top:0;
  border-top:0;
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-footer>.tt-dialog-actions button{
  min-width:56px;
  height:30px;
  min-height:30px;
  padding:0 12px;
  border-radius:8px!important;
  font-size:12px;
  font-weight:650;
  line-height:1;
}
.tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-footer>.tt-dialog-actions button.primary{
  border-color:transparent!important;
  --tt-dialog-action-bg:var(--tt-qc-dialog-accent);
  --tt-dialog-action-color:var(--tt-qc-dialog-on-accent);
}
.tt-dialog-layer.tt-oracle-quick-layer[data-theme="ink"] .tt-oracle-quick-dialog .tt-oracle-quick-dialog-footer>.tt-dialog-actions button:not(.primary){
  border:1.5px solid var(--tt-dialog-line)!important;
  --tt-dialog-action-bg:var(--tt-dialog-field);
}
@media(max-width:599px){
  .tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog{padding:11px 12px}
}
@media(pointer:coarse){
  .tt-oracle-quick-dialog .tt-oracle-quick-dialog-search-row{min-height:34px;height:34px}
  .tt-oracle-quick-dialog .tt-oracle-quick-dialog-search-row>[data-quick-dialog-search]{font-size:16px}
  .tt-oracle-quick-dialog .tt-oracle-quick-dialog-list article{grid-template-columns:30px minmax(0,1fr) 30px}
  .tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-favorite,
  .tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-more,
  .tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-row-tools button{width:30px;height:30px;min-width:30px;min-height:30px}
  .tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-filters button{height:28px;min-height:28px}
  .tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-add,
  .tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-tools button,
  .tt-dialog-layer.tt-oracle-quick-layer .tt-oracle-quick-dialog .tt-oracle-quick-dialog-footer>.tt-dialog-actions button{height:32px;min-height:32px}
}
`;var O=50,Ct=h("star-solid"),Mt=h("star"),At=h("more"),Bt='<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 3h9M8 13V5.5M4.5 8.5L8 5l3.5 3.5"/></svg>',Lt=h("up"),Tt=h("down"),Ft='<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 13h9M8 3v7.5M4.5 7.5L8 11l3.5-3.5"/></svg>',Rt=h("copy"),Vt=h("trash"),Et=h("search"),Ot=h("x"),bt=h("plus"),vt=g(c=>`${String(c?.name||"").replace(/\s+/g," ").trim().toLocaleLowerCase()}\0${String(c?.content||"").trim()}`,"normalizeCommandKey");function Dt(c,j="",n=""){if(j)return{accent:String(j).trim(),onAccent:String(n||"").trim()};let b=c?.defaultView,y=c?.querySelector?.("#tavern-toolbox-root .tt-oracle");if(!b?.getComputedStyle||!y)return{accent:"",onAccent:""};try{let v=b.getComputedStyle(y),w=(v.getPropertyValue("--app-accent")||v.getPropertyValue("--tt-oracle-accent")||"").trim(),N=(v.getPropertyValue("--tt-oracle-on-accent")||v.getPropertyValue("--tt-dialog-on-accent")||"").trim();return{accent:w,onAccent:N}}catch{return{accent:"",onAccent:""}}}g(Dt,"resolveDialogAccent");function Gt(c){return(Array.isArray(c)?c:[]).filter(n=>n&&(String(n.name||"").trim()||String(n.content||"").trim())).map(n=>{let b=String(n.name||"").trim()||"\u672A\u547D\u540D\u5FEB\u6377\u6307\u4EE4",y=n.favorite?" [\u2605 \u5E38\u9A7B]":"",v=String(n.content||"").trim();return`### ${b}${y}
${v}`}).join(`

`)}g(Gt,"formatQuickCommandsDraft");function Ht(c,j){let n=Array.isArray(c)?c:[],b=Array.isArray(j)?j:[],y=new Set(n.map(w=>w?.id).filter(Boolean)),v=new Set(n.map(vt));return b.filter(w=>w&&!y.has(w.id)&&!v.has(vt(w)))}g(Ht,"findMissingDefaultQuickCommands");function Wt(c,j,{sanitize:n,defaults:b,idPrefix:y="quick",title:v="\u7BA1\u7406\u5FEB\u6377\u6307\u4EE4",description:w="\u70B9\u4EAE\u661F\u6807\u7F6E\u9876\u5230\u5FEB\u6377\u9762\u677F\u9996\u9875\uFF0C\u70B9\u9009\u4EC5\u586B\u5165\u4E0D\u53D1\u9001",exampleName:N="\u65B0\u7684\u5FEB\u6377\u6307\u4EE4",restoreName:D="\u5185\u7F6E\u793A\u4F8B",restoreButtonLabel:wt="",maxItems:X=O,accent:kt="",onAccent:yt="",signal:Y,onSave:Z=null,styles:qt=null}={}){return new Promise(tt=>{if(Y?.aborted){tt(null);return}(qt||ct(c))?.ensureMany?.([["oracle",ft],["quick-commands",ht]]);let s=Math.max(0,Math.min(O,Number.isFinite(Number(X))?Math.trunc(Number(X)):O)),S=new AbortController,o=n(j).slice(0,s),F="",L="all",$="",i=!1,G=null,H=null,q=Dt(c,kt,yt),l=pt(c,"tt-oracle-quick-layer",q);q.accent&&l.style.setProperty("--tt-qc-dialog-accent",q.accent),q.onAccent&&l.style.setProperty("--tt-qc-dialog-on-accent",q.onAccent);let zt=wt||`\u6062\u590D${D}`;l.innerHTML=`<div class="tt-dialog tt-oracle-quick-dialog" role="dialog" aria-modal="true">
      <header class="tt-oracle-quick-dialog-head">
        <div class="tt-oracle-quick-dialog-head-copy">
          <h3>${x(v)}</h3>
          ${w?`<p>${x(w)}</p>`:""}
        </div>
        <button type="button" class="tt-oracle-quick-dialog-close" data-quick-close aria-label="\u5173\u95ED" title="\u5173\u95ED">${Ot}</button>
      </header>
      <div class="tt-oracle-quick-dialog-search-row">
        <span class="tt-oracle-quick-dialog-search-icon" aria-hidden="true">${Et}</span>
        <input data-quick-dialog-search placeholder="\u641C\u7D22\u540D\u79F0\u6216\u5185\u5BB9\u2026" aria-label="\u641C\u7D22\u5FEB\u6377\u6307\u4EE4" autocomplete="off">
      </div>
      <div class="tt-oracle-quick-dialog-commandbar">
        <div class="tt-oracle-quick-dialog-filters" role="group" aria-label="\u7B5B\u9009\u5FEB\u6377\u6307\u4EE4">
          <button type="button" data-quick-filter="all" aria-pressed="true">\u5168\u90E8</button>
          <button type="button" data-quick-filter="favorite" aria-pressed="false">\u5E38\u9A7B</button>
        </div>
        <div class="tt-oracle-quick-dialog-meta">
          <span data-quick-summary aria-live="polite"></span>
          <button type="button" class="tt-oracle-quick-dialog-add" data-quick-add>${bt}<span>\u65B0\u5EFA</span></button>
        </div>
      </div>
      <div class="tt-oracle-quick-dialog-list"></div>
      <div class="tt-oracle-quick-dialog-conflict" data-quick-conflict role="alert" hidden>
        <p data-quick-conflict-text></p>
        <div class="tt-oracle-quick-dialog-conflict-actions">
          <button type="button" data-quick-copy-draft>\u590D\u5236\u5F53\u524D\u8349\u7A3F</button>
          <button type="button" data-quick-reload-remote hidden>\u52A0\u8F7D\u8FDC\u7AEF\u6700\u65B0\u5217\u8868</button>
        </div>
      </div>
      <footer class="tt-oracle-quick-dialog-footer">
        <div class="tt-oracle-quick-dialog-tools">
          <button type="button" data-quick-restore-missing hidden>\u8865\u56DE\u7F3A\u5931\u9ED8\u8BA4\u9879</button>
          <button type="button" data-quick-restore title="\u6062\u590D${x(D)}">${x(zt)}</button>
        </div>
        <div class="tt-dialog-actions"><button type="button" data-cancel>\u53D6\u6D88</button><button type="button" class="primary" data-confirm>\u4FDD\u5B58</button></div>
      </footer>
    </div>`;let k=l.querySelector(".tt-oracle-quick-dialog-list"),T=l.querySelector("[data-quick-add]"),jt=l.querySelector("[data-quick-summary]"),R=l.querySelector("[data-quick-dialog-search]"),M=l.querySelector("[data-quick-restore-missing]"),K=l.querySelector("[data-quick-restore]"),et=l.querySelector("[data-quick-conflict]"),ot=l.querySelector("[data-quick-conflict-text]"),C=l.querySelector("[data-quick-copy-draft]"),V=l.querySelector("[data-quick-reload-remote]"),I=l.querySelector("[data-quick-close]"),Q=l.querySelector("[data-cancel]"),P=l.querySelector("[data-confirm]"),J=[...l.querySelectorAll("[data-quick-filter]")],St=g(e=>String(e||"").replace(/\s+/g," ").trim().slice(0,180),"preview"),at=g(()=>!!(F.trim()||L!=="all"),"orderLocked"),_=g((e="",t=null)=>{let a=String(e||"").trim();G=t&&Array.isArray(t.latestCommands)?t:null,ot&&(ot.textContent=a),et&&(et.hidden=!a),C&&(C.textContent="\u590D\u5236\u5F53\u524D\u8349\u7A3F"),V&&(V.hidden=!G)},"setConflict"),rt=g(e=>{i=!!e,P&&(P.disabled=i,P.textContent=i?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58"),Q&&(Q.disabled=i),I&&(I.disabled=i),V&&(V.disabled=i),T&&(T.disabled=i||o.length>=O||o.length>=s),K&&(K.disabled=i),M&&(M.disabled=i),R&&(R.disabled=i),J.forEach(t=>{t.disabled=i}),i?k.querySelectorAll("button").forEach(t=>{t.disabled=!0}):m({preserveScroll:!0})},"setSaving"),it=g(()=>{if(typeof b!="function")return[];let e=n(b());return Ht(o,e)},"getMissingDefaults"),m=g(({preserveScroll:e=!1,scrollToId:t="",scrollEdge:a=""}={})=>{let d=e?k.scrollTop:null,p=F.trim().toLocaleLowerCase(),B=at(),u=o.map((r,f)=>({item:r,index:f})).filter(({item:r})=>L==="favorite"&&!r.favorite?!1:!p||`${r.name} ${r.content}`.toLocaleLowerCase().includes(p)),E=o.length>=O||o.length>=s;if(T.disabled=i||E,T.innerHTML=E?"<span>\u5DF2\u6EE1</span>":`${bt}<span>\u65B0\u5EFA</span>`,T.title=E?`\u6700\u591A\u53EA\u80FD\u4FDD\u5B58 ${s} \u6761\u5FEB\u6377\u6307\u4EE4`:"\u65B0\u5EFA\u5FEB\u6377\u6307\u4EE4",jt.textContent=u.length===o.length?`${o.length} / ${s}`:`${u.length} / ${o.length}`,J.forEach(r=>{let f=r.dataset.quickFilter===L;r.classList.toggle("active",f),r.setAttribute("aria-pressed",String(f))}),M){let r=it(),f=Math.max(0,s-o.length),z=Math.min(r.length,f);M.hidden=z===0,M.textContent=z>0?`\u8865\u56DE\u7F3A\u5931\u9ED8\u8BA4\u9879 (${z})`:"\u8865\u56DE\u7F3A\u5931\u9ED8\u8BA4\u9879",M.title=z>0?`\u5C06 ${z} \u6761\u7F3A\u5931\u7684\u5185\u7F6E\u9ED8\u8BA4\u9879\u8FFD\u52A0\u5230\u672B\u5C3E\uFF0C\u4E0D\u5220\u9664\u81EA\u5EFA\u9879`:""}k.innerHTML=u.length?u.map(({item:r,index:f})=>{let z=$===r.id;return`<article data-quick-row="${x(r.id)}" class="${z?"expanded":""}${r.favorite?" is-favorite":""}">
          <button type="button" class="tt-oracle-quick-dialog-favorite${r.favorite?" active":""}" data-quick-favorite="${x(r.id)}" title="${r.favorite?"\u53D6\u6D88\u5E38\u9A7B":"\u8BBE\u4E3A\u5E38\u9A7B"}" aria-label="${r.favorite?"\u53D6\u6D88\u5E38\u9A7B":"\u8BBE\u4E3A\u5E38\u9A7B"}" aria-pressed="${String(!!r.favorite)}">${r.favorite?Ct:Mt}</button>
          <button type="button" class="tt-oracle-quick-dialog-main" data-quick-edit="${x(r.id)}"><strong>${x(r.name)}</strong><small>${x(St(r.content))}</small></button>
          <button type="button" class="tt-oracle-quick-dialog-more" data-quick-more="${x(r.id)}" title="\u66F4\u591A\u64CD\u4F5C" aria-label="\u66F4\u591A\u64CD\u4F5C" aria-expanded="${z}">${At}</button>
          ${z?`<span class="tt-oracle-quick-dialog-row-tools">
            ${B?'<small class="tt-oracle-quick-dialog-row-lock-hint">\u6E05\u7A7A\u7B5B\u9009\u540E\u53EF\u8C03\u5E8F</small>':""}
            <span class="tt-oracle-quick-dialog-row-btns">
              ${B?"":`<button type="button" data-quick-top="${x(r.id)}" ${f===0?"disabled":""} title="\u7F6E\u9876" aria-label="\u7F6E\u9876">${Bt}</button>
              <button type="button" data-quick-up="${x(r.id)}" ${f===0?"disabled":""} title="\u4E0A\u79FB" aria-label="\u4E0A\u79FB">${Lt}</button>
              <button type="button" data-quick-down="${x(r.id)}" ${f===o.length-1?"disabled":""} title="\u4E0B\u79FB" aria-label="\u4E0B\u79FB">${Tt}</button>
              <button type="button" data-quick-bottom="${x(r.id)}" ${f===o.length-1?"disabled":""} title="\u7F6E\u5E95" aria-label="\u7F6E\u5E95">${Ft}</button>`}
              <button type="button" data-quick-copy="${x(r.id)}" ${E?"disabled":""} title="${E?`\u5DF2\u8FBE ${s} \u6761\u4E0A\u9650`:"\u590D\u5236"}" aria-label="\u590D\u5236">${Rt}</button>
              <button type="button" class="danger" data-quick-remove="${x(r.id)}" title="\u5220\u9664" aria-label="\u5220\u9664">${Vt}</button>
            </span>
          </span>`:""}
        </article>`}).join(""):'<p class="tt-oracle-quick-dialog-empty">\u6CA1\u6709\u5339\u914D\u7684\u5FEB\u6377\u6307\u4EE4\u3002</p>',a==="top"?(k.scrollTop=0,(t?k.querySelector(`[data-quick-row="${t.replace(/"/g,'\\"')}"]`):null)?.scrollIntoView?.({block:"nearest",behavior:"smooth"})):a==="bottom"?(k.scrollTop=k.scrollHeight,(t?k.querySelector(`[data-quick-row="${t.replace(/"/g,'\\"')}"]`):null)?.scrollIntoView?.({block:"nearest",behavior:"smooth"})):e&&d!=null&&(k.scrollTop=d)},"renderList"),nt=g(async(e="")=>{if(i)return;let t=o.find(u=>u.id===e);if(!t&&o.length>=s)return;let a=await ut(c,{signal:S.signal,accent:q.accent,onAccent:q.onAccent,title:t?"\u7F16\u8F91\u5FEB\u6377\u6307\u4EE4":"\u65B0\u5EFA\u5FEB\u6377\u6307\u4EE4",fields:[{label:"\u540D\u79F0\uFF08\u6700\u591A 60 \u5B57\uFF09",value:t?.name||"",placeholder:N,maxLength:60},{label:"\u6307\u4EE4\u5185\u5BB9\uFF08\u6700\u591A 8000 \u5B57\uFF09",type:"textarea",value:t?.content||"",maxLength:8e3},{label:"\u8BBE\u4E3A\u5E38\u9A7B\u5FEB\u6377\u9879",description:"\u52FE\u9009\u540E\u4F1A\u9ED8\u8BA4\u663E\u793A\u5728\u5FEB\u6377\u9762\u677F\u9996\u9875",type:"checkbox",value:t?!!t.favorite:!1}]});if(!a||S.signal.aborted)return;let[d,p,B]=a;if(!(!d||!p)){if(t)Object.assign(t,{name:d,content:p,favorite:!!B}),o=n(o).slice(0,s),m({preserveScroll:!0});else if(o.length<s){let u=`${y}-${W()}`;o.push({id:u,name:d,content:p,favorite:!!B}),o=n(o).slice(0,s),m({scrollToId:u,scrollEdge:"bottom"})}}},"editCommand"),U=g((e,t=0,a="")=>{if(i||at())return;let d=o.findIndex(u=>u.id===e);if(d<0)return;let p=a==="top"?0:a==="bottom"?o.length-1:d+t;if(p<0||p>=o.length||p===d)return;let[B]=o.splice(d,1);o.splice(p,0,B),m(a==="top"||a==="bottom"?{scrollToId:e,scrollEdge:a}:{preserveScroll:!0})},"move"),lt=g(()=>A(null),"abort"),A=g(e=>{S.signal.aborted||(clearTimeout(H),H=null,S.abort(),Y?.removeEventListener("abort",lt),c.removeEventListener("keydown",dt),$t(),l.remove(),tt(e))},"close"),dt=g(e=>{e.key==="Escape"&&!i&&gt(l)&&A(null)},"onKeyDown");T.onclick=()=>void nt(),R.oninput=e=>{i||(F=e.target.value,$="",m())},J.forEach(e=>{e.onclick=()=>{i||(L=e.dataset.quickFilter,$="",m())}}),k.onclick=e=>{if(i)return;let t=e.target.closest("button");if(!t)return;let a=t.dataset.quickFavorite||t.dataset.quickEdit||t.dataset.quickMore||t.dataset.quickTop||t.dataset.quickUp||t.dataset.quickDown||t.dataset.quickBottom||t.dataset.quickCopy||t.dataset.quickRemove,d=o.find(p=>p.id===a);if(d){if(t.dataset.quickFavorite)d.favorite=!d.favorite;else{if(t.dataset.quickEdit)return void nt(a);if(t.dataset.quickMore){$=$===a?"":a,m({preserveScroll:!0});return}else{if(t.dataset.quickTop)return void U(a,0,"top");if(t.dataset.quickUp)return void U(a,-1);if(t.dataset.quickDown)return void U(a,1);if(t.dataset.quickBottom)return void U(a,0,"bottom");if(t.dataset.quickCopy&&o.length<s){let p=o.indexOf(d);o.splice(p+1,0,{...d,id:`${y}-${W()}`,name:`${d.name} \u526F\u672C`,favorite:!1})}else t.dataset.quickRemove&&(o=o.filter(p=>p.id!==a),$="")}}o=n(o).slice(0,s),m({preserveScroll:!0})}},M.onclick=()=>{if(i)return;let e=it(),t=Math.max(0,s-o.length);!e.length||t<=0||(o=n([...o,...e.slice(0,t)]).slice(0,s),m({scrollEdge:"bottom"}))},K.onclick=async()=>{if(i)return;let e=n(b()).slice(0,s);await mt(c,{signal:S.signal,accent:q.accent,onAccent:q.onAccent,title:`\u6062\u590D${D}`,message:`\u7528 ${e.length} \u6761\u201C${D}\u201D\u66FF\u6362\u5F53\u524D\u5168\u90E8\u5FEB\u6377\u6307\u4EE4\uFF1F`,confirmText:"\u6062\u590D"})&&(S.signal.aborted||(o=e,F="",L="all",$="",R.value="",m()))},C.onclick=async()=>{let e=Gt(n(o).slice(0,s));if(!e){C.textContent="\u5F53\u524D\u5217\u8868\u4E3A\u7A7A";return}try{await st(c,e),C.textContent="\u5DF2\u590D\u5236\u8349\u7A3F"}catch{C.textContent="\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u9010\u6761\u70B9\u5F00\u590D\u5236"}clearTimeout(H),H=setTimeout(()=>{!S.signal.aborted&&C&&(C.textContent="\u590D\u5236\u5F53\u524D\u8349\u7A3F")},2500)},V.onclick=()=>{if(i||!G)return;let{latestCommands:e,onReloadApplied:t}=G;o=n(e).slice(0,s),F="",L="all",$="",R.value="",_("");try{t?.(o)}catch{}m()},I&&(I.onclick=()=>{i||A(null)}),Q.onclick=()=>{i||A(null)},P.onclick=async()=>{let e=n(o).slice(0,s);if(typeof Z!="function"){A(e);return}if(i)return;let t=JSON.stringify(e);rt(!0),_("");let a;try{a=await Z(e)}catch(d){a={ok:!1,error:d?.message||String(d)}}if(!S.signal.aborted){if(rt(!1),!a||a.ok!==!1){if(JSON.stringify(n(o).slice(0,s))!==t){_("\u521A\u624D\u70B9\u51FB\u65F6\u7684\u5FEB\u6377\u6307\u4EE4\u5217\u8868\u5DF2\u4FDD\u5B58\uFF0C\u68C0\u6D4B\u5230\u7B49\u5F85\u54CD\u5E94\u671F\u95F4\u5217\u8868\u53D1\u751F\u4E86\u65B0\u7684\u6539\u52A8\uFF1B\u8BF7\u518D\u6B21\u70B9\u51FB\u201C\u4FDD\u5B58\u201D\u63D0\u4EA4\u6700\u65B0\u5185\u5BB9");return}A(e);return}_(a.error||"\u5FEB\u6377\u6307\u4EE4\u4FDD\u5B58\u5931\u8D25\uFF0C\u4F60\u7684\u6539\u52A8\u5DF2\u4FDD\u7559\u5728\u5F53\u524D\u7A97\u53E3\u4E2D",Array.isArray(a.latestCommands)?{latestCommands:a.latestCommands,onReloadApplied:a.onReloadApplied}:null)}},l.addEventListener("pointerdown",e=>{e.target===l&&!i&&A(null)}),c.addEventListener("keydown",dt),Y?.addEventListener("abort",lt,{once:!0});let $t=xt(l,{scrollSelector:".tt-oracle-quick-dialog-list"});m()})}g(Wt,"quickCommandsDialog");export{ft as a,ht as b,Gt as c,Wt as d};
