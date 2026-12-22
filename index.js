var F=Object.defineProperty;var t=(e,s)=>F(e,"name",{value:s,configurable:!0});var L="__TAVERN_TOOLBOX__",J="\u68C0\u6D4B\u5230\u539F\u751F\u62D3\u5C55\u7248\u9152\u9986\u5DE5\u5177\u7BB1\u5DF2\u8FD0\u884C\uFF0C\u65E7\u811A\u672C\u672A\u52A0\u8F7D\uFF1B\u8BF7\u5728\u9152\u9986\u52A9\u624B\u4E2D\u5173\u95ED\u6216\u5220\u9664\u65E7\u300C\u9152\u9986\u5DE5\u5177\u7BB1\u300D\u811A\u672C";var z="\u68C0\u6D4B\u5230\u91CD\u590D\u5B89\u88C5\u9152\u9986\u5DE5\u5177\u7BB1\u539F\u751F\u62D3\u5C55",K=Symbol.for("tavern-toolbox:notify-legacy-intercepted");function q(e){try{return e?.[L]}catch{return}}t(q,"readInstanceSlot");function j(e,s){if(!e||typeof e!="object")return e;try{Object.defineProperty(e,K,{configurable:!0,enumerable:!1,writable:!0,value:s})}catch{}return e}t(j,"attachLegacyNotifier");function G(e,{onLegacyIntercepted:s=null}={}){let b=q(e);if(b?.hostMode==="native-extension")return{ok:!1,reason:"duplicate-native",existing:b};let l=b&&typeof b=="object"?b:null,h="booting",v=t(()=>Promise.resolve(),"activeDestroy"),o=null,d=!1,i=t(()=>{try{s?.()}catch{}},"notifyIntercepted"),E=t(()=>j({hostMode:"native-extension",get state(){return h},destroy:t(()=>v(),"destroy")},i),"makePlaceholder"),u=E(),p=t(()=>o||u,"getter"),m=t(()=>{throw i(),new Error(J)},"setter");Object.defineProperty(e,L,{configurable:!0,enumerable:!0,get:p,set:m});let y=t(()=>{if(d)return!1;try{let n=Object.getOwnPropertyDescriptor(e,L);return!!(n&&n.get===p&&n.set===m)}catch{return!1}},"isOwner");return{ok:!0,previous:l,slot:{hostMode:"native-extension",get previous(){return l},consumePrevious(){let n=l;return l=null,n},isOwner:y,setPlaceholderState(n,{destroy:w}={}){h=n,typeof w=="function"&&(v=w),o||(u=E())},publish(n){if(!y())throw new Error("\u9152\u9986\u5DE5\u5177\u7BB1\u539F\u751F\u5B9E\u4F8B\u69FD\u4F4D\u5DF2\u5931\u6548");return h="ready",o=j(n,i),typeof n?.destroy=="function"&&(v=t(()=>n.destroy(),"activeDestroy")),!0},clearRuntime(n="stopped"){o=null,h=n,v=t(()=>Promise.resolve(),"activeDestroy"),u=E()},release(){if(d)return;let n=y();if(d=!0,o=null,l=null,v=t(()=>Promise.resolve(),"activeDestroy"),n)try{delete e[L]}catch{}}}}}t(G,"claimNativeSlot");var r="tavern-toolbox-extension-drawer",Y="tavern-toolbox-extension-drawer-style",Q=`
#${r} {
  margin-bottom: 6px;
  color: var(--SmartThemeBodyColor, #e6edf3);
  font-size: 13px;
  line-height: 1.45;
  box-sizing: border-box;
}
#${r} *,
#${r} *::before,
#${r} *::after {
  box-sizing: border-box;
}
#${r} .inline-drawer-toggle.inline-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 36px;
  padding: 6px 10px;
  cursor: pointer;
}
#${r} .tt-ext-header-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex: 1 1 auto;
  min-width: 0;
}
#${r} .tt-ext-title {
  flex: 0 0 auto;
  font-weight: 700;
  color: var(--SmartThemeBodyColor, #e6edf3);
  white-space: nowrap;
}
#${r} .tt-ext-meta {
  flex: 0 1 auto;
  min-width: 0;
  font-size: 12px;
  font-weight: 400;
  color: var(--SmartThemeEmColor, #9aa4b2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#${r} .inline-drawer-content {
  border: 1px solid var(--SmartThemeBorderColor, rgba(255, 255, 255, 0.18));
  border-radius: 10px;
  background: var(--SmartThemeBlurTintColor, rgba(24, 27, 34, 0.72));
  padding: 10px 12px;
}
#${r} .tt-ext-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  container-type: inline-size;
}
#${r} .tt-ext-status {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  color: var(--SmartThemeBodyColor, #e6edf3);
  font-size: 13px;
  line-height: 1.45;
  overflow-wrap: anywhere;
  word-break: break-word;
}
#${r} .tt-ext-dot {
  flex: 0 0 auto;
  width: 9px;
  height: 9px;
  margin-top: 5px;
  border-radius: 999px;
  background: var(--SmartThemeEmColor, #8b949e);
}
#${r} .tt-ext-status[data-tt-ext-state="booting"] .tt-ext-dot {
  background: var(--SmartThemeEmColor, #8b949e);
}
#${r} .tt-ext-status[data-tt-ext-state="ready"] .tt-ext-dot {
  background: #3fb950;
}
#${r} .tt-ext-status[data-tt-ext-state="took-over"] .tt-ext-dot,
#${r} .tt-ext-status[data-tt-ext-state="stopped"] .tt-ext-dot {
  background: #d29922;
}
#${r} .tt-ext-status[data-tt-ext-state="missing-helper"] .tt-ext-dot {
  background: #f59e0b;
}
#${r} .tt-ext-status[data-tt-ext-state="failed"] .tt-ext-dot {
  background: #f85149;
}
#${r} .tt-ext-status-text {
  flex: 1 1 auto;
  min-width: 0;
}
#${r} .tt-ext-server {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--SmartThemeEmColor, #9aa4b2);
}
#${r} .tt-ext-server[hidden] { display: none; }
#${r} .tt-ext-sdot {
  flex: 0 0 auto;
  width: 7px;
  height: 7px;
  margin-left: 1px;
  border-radius: 999px;
  background: var(--SmartThemeEmColor, #8b949e);
}
#${r} .tt-ext-server[data-tt-server-tone="ok"] .tt-ext-sdot { background: #3fb950; }
#${r} .tt-ext-server[data-tt-server-tone="warn"] .tt-ext-sdot { background: #d29922; }
#${r} .tt-ext-server[data-tt-server-tone="bad"] .tt-ext-sdot { background: #f85149; }
#${r} .tt-ext-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}
#${r} .tt-ext-btn {
  appearance: none;
  -webkit-appearance: none;
  flex: 1 1 140px;
  min-width: 0;
  min-height: 36px;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--SmartThemeBorderColor, rgba(255, 255, 255, 0.22));
  background: rgba(127, 127, 127, 0.14);
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #e6edf3) 9%, transparent);
  color: var(--SmartThemeBodyColor, #e6edf3);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.25;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  text-align: center;
  transition: opacity 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
}
#${r} .tt-ext-btn:hover:not(:disabled) {
  background: rgba(127, 127, 127, 0.24);
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #e6edf3) 16%, transparent);
}
#${r} .tt-ext-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  pointer-events: none;
}
@container (max-width: 339px) {
  #${r} .tt-ext-actions {
    flex-direction: column;
  }
  #${r} .tt-ext-btn {
    flex: 0 0 auto;
    width: 100%;
  }
}
`;function B(e){let s=String(e??"").replace(/\s+/g," ").trim();return s?s.length>140?`${s.slice(0,139)}\u2026`:s:"\u672A\u77E5\u9519\u8BEF"}t(B,"sanitizeOneLineSummary");function Z(e,s=""){switch(e){case"ready":return{text:"\u8FD0\u884C\u6B63\u5E38 \xB7 \u5DF2\u8FDE\u63A5\u9152\u9986\u52A9\u624B",enabled:!0};case"took-over":return{text:"\u8FD0\u884C\u6B63\u5E38 \xB7 \u5DF2\u62E6\u622A\u9152\u9986\u52A9\u624B\u4E2D\u7684\u65E7\u7248\u811A\u672C\uFF0C\u8BF7\u5173\u95ED\u6216\u5220\u9664\u5B83",enabled:!0};case"missing-helper":return{text:"\u25B2 \u672A\u68C0\u6D4B\u5230\u9152\u9986\u52A9\u624B\uFF08JS-Slash-Runner\uFF09\uFF0C\u8BF7\u542F\u7528\u540E\u5237\u65B0\u9875\u9762",enabled:!1};case"failed":return{text:`\u25B2 \u542F\u52A8\u5931\u8D25\uFF1A${B(s)}\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u8BD5`,enabled:!1};case"stopped":return{text:"\u9152\u9986\u8D26\u6237\u5DF2\u53D8\u5316\uFF0C\u5DE5\u5177\u7BB1\u5DF2\u505C\u6B62\uFF0C\u8BF7\u5237\u65B0\u9875\u9762",enabled:!1};case"booting":default:return{text:"\u6B63\u5728\u7B49\u5F85\u9152\u9986\u5C31\u7EEA\u2026",enabled:!1}}}t(Z,"describeDrawerState");function V({document:e,version:s="0.65.1",runtimeHash:b="dev"}={}){let l="booting",h="",v="idle",o="",d=null,i=!1,E=e?.getElementById?.("extensions_settings2")||e?.getElementById?.("extensions_settings")||null;if(!E)return{mounted:!1,element:null,styleElement:null,getState:t(()=>({state:l,detail:h}),"getState"),setState(f,N=""){i||(l=f,h=N)},setServerStatus(f="idle",N=""){i||(v=f,o=N)},setHandle(f){i||(d=f||null)},destroy(){i=!0,d=null}};e.getElementById(Y)?.remove();let u=e.createElement("style");u.id=Y,u.textContent=Q,(e.head||e.documentElement)?.appendChild(u),e.getElementById(r)?.remove();let p=e.createElement("div");p.id=r,p.className="extension_container";let m=e.createElement("div");m.className="inline-drawer";let y=e.createElement("div");y.className="inline-drawer-toggle inline-drawer-header";let S=e.createElement("div");S.className="tt-ext-header-main";let n=e.createElement("b");n.className="tt-ext-title",n.textContent="\u9152\u9986\u5DE5\u5177\u7BB1";let w=e.createElement("span");w.className="tt-ext-meta",w.textContent=`v${s} \xB7 \u539F\u751F \xB7 ${b}`,S.append(n,w);let k=e.createElement("div");k.className="inline-drawer-icon fa-solid fa-circle-chevron-down down",y.append(S,k);let C=e.createElement("div");C.className="inline-drawer-content";let R=e.createElement("div");R.className="tt-ext-body";let $=e.createElement("div");$.className="tt-ext-status",$.dataset.ttExtState=l;let T=e.createElement("span");T.className="tt-ext-dot",T.setAttribute("aria-hidden","true");let I=e.createElement("span");I.className="tt-ext-status-text",$.append(T,I);let _=e.createElement("div");_.className="tt-ext-server",_.dataset.ttServerTone=v,_.hidden=!0;let O=e.createElement("span");O.className="tt-ext-sdot",O.setAttribute("aria-hidden","true");let D=e.createElement("span");D.className="tt-ext-server-text",_.append(O,D);let c=e.createElement("div");c.className="tt-ext-actions";let a=e.createElement("button");a.type="button",a.className="tt-ext-btn tt-ext-btn-primary",a.dataset.ttExtOpen="",a.textContent="\u2726 \u6253\u5F00\u5DE5\u5177\u7BB1",a.disabled=!0;let g=e.createElement("button");g.type="button",g.className="tt-ext-btn",g.dataset.ttExtResetFab="",g.textContent="\u21BA \u91CD\u7F6E\u60AC\u6D6E\u7403\u4F4D\u7F6E",g.disabled=!0;let x=t(()=>{if(!(i||a.disabled))try{d?.open?.()}catch(f){console.error("[\u9152\u9986\u5DE5\u5177\u7BB1] \u6253\u5F00\u5DE5\u5177\u7BB1\u5931\u8D25",f)}},"onOpenClick"),P=t(()=>{if(!(i||g.disabled))try{d?.resetFabPosition?.()}catch(f){console.error("[\u9152\u9986\u5DE5\u5177\u7BB1] \u91CD\u7F6E\u60AC\u6D6E\u7403\u4F4D\u7F6E\u5931\u8D25",f)}},"onResetClick");a.addEventListener("click",x),g.addEventListener("click",P),c.append(a,g),R.append($,_,c),C.append(R),m.append(y,C),p.append(m),E.appendChild(p);let A=t(()=>{let f=Z(l,h);$.dataset.ttExtState=l,I.textContent=f.text;let N=!!(f.enabled&&d);a.disabled=!N,g.disabled=!N;let H=!!(f.enabled&&o);_.hidden=!H,_.dataset.ttServerTone=v,H&&(D.textContent=o)},"sync");return A(),{mounted:!0,element:p,styleElement:u,getState:t(()=>({state:l,detail:h,serverTone:v,serverText:o}),"getState"),setState(f,N=""){i||(l=f,h=N,A())},setServerStatus(f="idle",N=""){i||(v=f,o=N,A())},setHandle(f){i||(d=f||null,A())},destroy(){i||(i=!0,d=null,a.removeEventListener("click",x),g.removeEventListener("click",P),p.remove(),u.remove())}}}t(V,"mountExtensionDrawer");var W="\u672A\u68C0\u6D4B\u5230\u9152\u9986\u52A9\u624B\uFF08JS-Slash-Runner\uFF09\uFF0C\u8BF7\u542F\u7528\u540E\u5237\u65B0\u9875\u9762";function M(e,s,b){try{let l=e?.toastr||globalThis.toastr;if(typeof l?.[s]=="function"){l[s](b);return}}catch{}s==="error"?console.error(`[\u9152\u9986\u5DE5\u5177\u7BB1] ${b}`):console.warn(`[\u9152\u9986\u5DE5\u5177\u7BB1] ${b}`)}t(M,"notifyToast");function ee(e,{intervalMs:s=250,timeoutMs:b=1e4,isCancelled:l=t(()=>!1,"isCancelled"),registerCancel:h=t(()=>()=>{},"registerCancel")}={}){return e?.TavernHelper?Promise.resolve(!0):l()?Promise.resolve(!1):new Promise(v=>{let o=Date.now()+Math.max(0,Number(b)||0),d=null,i=!1,E=t(()=>{},"unregisterCancel"),u=t(m=>{i||(i=!0,d!==null&&(clearTimeout(d),d=null),E(),v(!!m))},"finish");E=h(()=>u(!1));let p=t(()=>{if(i||l()){u(!1);return}if(e?.TavernHelper){u(!0);return}let m=o-Date.now();if(m<=0){u(!1);return}d=setTimeout(p,Math.min(Math.max(1,Number(s)||250),m))},"poll");p()})}t(ee,"waitForTavernHelper");function U({hostWindow:e=typeof window<"u"?window:globalThis,version:s="0.65.1",runtimeHash:b="dev",loadRuntime:l,pollIntervalMs:h=250,pollTimeoutMs:v=1e4}={}){let o=!1,d=!1,i=!1,E="booting",u=null,p=null,m=new Set,y=null,S=null,n=t((c,a,g="")=>{if(o)return;let x=c;x==="ready"&&i&&(x="took-over"),E=x,a!==void 0&&(p=a||null,y?.setHandle(p)),y?.setState(x,g),x!=="ready"&&x!=="took-over"&&S?.setPlaceholderState(x)},"applyState"),w=G(e,{onLegacyIntercepted:t(()=>{i=!0,!o&&E==="ready"&&n("took-over",p)},"onLegacyIntercepted")});if(!w.ok)return M(e,"warning",z),{accepted:!1,reason:w.reason,drawer:null,slot:null,teardown:t(()=>Promise.resolve(),"teardown")};S=w.slot,y=V({document:e.document,version:s,runtimeHash:b});let k=null,C=t(()=>{R()},"onPageHide"),R=t(()=>{if(k)return k;o=!0;for(let a of[...m])try{a()}catch{}m.clear();try{e.removeEventListener?.("pagehide",C)}catch{}let c=u;return u=null,p=null,k=(async()=>{try{await c?.destroy?.()}catch(a){console.warn("[\u9152\u9986\u5DE5\u5177\u7BB1] \u539F\u751F\u8FD0\u884C\u65F6\u9500\u6BC1\u5F02\u5E38",a)}finally{y?.destroy(),S?.release()}})(),k},"teardown");e.addEventListener?.("pagehide",C,{once:!0});let $=t(c=>(m.add(c),()=>m.delete(c)),"registerCancel"),T=null;try{T=e.SillyTavern?.getContext?.()||null}catch{T=null}let I=T?.eventSource||null,_=T?.eventTypes?.APP_READY||T?.event_types?.APP_READY||"";if(!T||typeof I?.once!="function"||!_)return n("failed",null,"\u65E0\u6CD5\u83B7\u53D6 SillyTavern \u4E0A\u4E0B\u6587"),{accepted:!0,drawer:y,slot:S,getState:t(()=>E,"getState"),teardown:R};let O=null,D=t(async()=>{if(!(o||d)){d=!0;try{let c=await ee(e,{intervalMs:h,timeoutMs:v,isCancelled:t(()=>o,"isCancelled"),registerCancel:$});if(o)return;if(!c){n("missing-helper",null),M(e,"warning",W);return}if(typeof l!="function")throw new Error("\u7F3A\u5C11\u8FD0\u884C\u65F6\u52A0\u8F7D\u5165\u53E3");let a=await l();if(o)return;if(typeof a?.start!="function")throw new Error("\u8FD0\u884C\u65F6\u6A21\u5757\u672A\u5BFC\u51FA start \u51FD\u6570");let g=await a.start({hostMode:"native-extension",slot:S,onOwned:t(x=>{u=x},"onOwned"),reportState:t((x,P,A="")=>{n(x,P,A)},"reportState"),reportServerStatus:t((x,P)=>{o||y?.setServerStatus?.(x,P)},"reportServerStatus")});if(o){await g?.destroy?.();return}u=g}catch(c){if(o)return;let a=B(c?.message||c);console.error("[\u9152\u9986\u5DE5\u5177\u7BB1] \u539F\u751F\u62D3\u5C55\u542F\u52A8\u5931\u8D25",c),n("failed",null,a),M(e,"error",`\u9152\u9986\u5DE5\u5177\u7BB1\u542F\u52A8\u5931\u8D25\uFF1A${a}`)}}},"onReady");try{I.once(_,()=>{O=D()})}catch(c){let a=B(c?.message||c);console.error("[\u9152\u9986\u5DE5\u5177\u7BB1] \u6CE8\u518C APP_READY \u5931\u8D25",c),n("failed",null,a)}return{accepted:!0,drawer:y,slot:S,getState:t(()=>E,"getState"),whenReadySettled:t(()=>O||Promise.resolve(),"whenReadySettled"),teardown:R}}t(U,"initNativeExtension");var te="0.65.1",X="6b3d107";U({version:te,runtimeHash:X,loadRuntime:t(()=>import(new URL(`./runtime.js?v=${X}`,import.meta.url).href),"loadRuntime")});
