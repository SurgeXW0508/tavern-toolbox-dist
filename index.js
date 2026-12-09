var V=Object.defineProperty;var t=(e,l)=>V(e,"name",{value:l,configurable:!0});var P="__TAVERN_TOOLBOX__",U="\u68C0\u6D4B\u5230\u539F\u751F\u62D3\u5C55\u7248\u9152\u9986\u5DE5\u5177\u7BB1\u5DF2\u8FD0\u884C\uFF0C\u65E7\u811A\u672C\u672A\u52A0\u8F7D\uFF1B\u8BF7\u5728\u9152\u9986\u52A9\u624B\u4E2D\u5173\u95ED\u6216\u5220\u9664\u65E7\u300C\u9152\u9986\u5DE5\u5177\u7BB1\u300D\u811A\u672C";var L="\u68C0\u6D4B\u5230\u91CD\u590D\u5B89\u88C5\u9152\u9986\u5DE5\u5177\u7BB1\u539F\u751F\u62D3\u5C55",X=Symbol.for("tavern-toolbox:notify-legacy-intercepted");function F(e){try{return e?.[P]}catch{return}}t(F,"readInstanceSlot");function D(e,l){if(!e||typeof e!="object")return e;try{Object.defineProperty(e,X,{configurable:!0,enumerable:!1,writable:!0,value:l})}catch{}return e}t(D,"attachLegacyNotifier");function B(e,{onLegacyIntercepted:l=null}={}){let m=F(e);if(m?.hostMode==="native-extension")return{ok:!1,reason:"duplicate-native",existing:m};let s=m&&typeof m=="object"?m:null,x="booting",u=t(()=>Promise.resolve(),"activeDestroy"),n=null,b=!1,f=t(()=>{try{l?.()}catch{}},"notifyIntercepted"),c=t(()=>D({hostMode:"native-extension",get state(){return x},destroy:t(()=>u(),"destroy")},f),"makePlaceholder"),d=c(),y=t(()=>n||d,"getter"),p=t(()=>{throw f(),new Error(U)},"setter");Object.defineProperty(e,P,{configurable:!0,enumerable:!0,get:y,set:p});let g=t(()=>{if(b)return!1;try{let o=Object.getOwnPropertyDescriptor(e,P);return!!(o&&o.get===y&&o.set===p)}catch{return!1}},"isOwner");return{ok:!0,previous:s,slot:{hostMode:"native-extension",get previous(){return s},consumePrevious(){let o=s;return s=null,o},isOwner:g,setPlaceholderState(o,{destroy:_}={}){x=o,typeof _=="function"&&(u=_),n||(d=c())},publish(o){if(!g())throw new Error("\u9152\u9986\u5DE5\u5177\u7BB1\u539F\u751F\u5B9E\u4F8B\u69FD\u4F4D\u5DF2\u5931\u6548");return x="ready",n=D(o,f),typeof o?.destroy=="function"&&(u=t(()=>o.destroy(),"activeDestroy")),!0},clearRuntime(o="stopped"){n=null,x=o,u=t(()=>Promise.resolve(),"activeDestroy"),d=c()},release(){if(b)return;let o=g();if(b=!0,n=null,s=null,u=t(()=>Promise.resolve(),"activeDestroy"),o)try{delete e[P]}catch{}}}}}t(B,"claimNativeSlot");var a="tavern-toolbox-extension-drawer",M="tavern-toolbox-extension-drawer-style",J=`
#${a} {
  margin-bottom: 6px;
  color: var(--SmartThemeBodyColor, #e6edf3);
  font-size: 13px;
  line-height: 1.45;
  box-sizing: border-box;
}
#${a} *,
#${a} *::before,
#${a} *::after {
  box-sizing: border-box;
}
#${a} .inline-drawer-toggle.inline-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 36px;
  padding: 6px 10px;
  cursor: pointer;
}
#${a} .tt-ext-header-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex: 1 1 auto;
  min-width: 0;
}
#${a} .tt-ext-title {
  flex: 0 0 auto;
  font-weight: 700;
  color: var(--SmartThemeBodyColor, #e6edf3);
  white-space: nowrap;
}
#${a} .tt-ext-meta {
  flex: 0 1 auto;
  min-width: 0;
  font-size: 12px;
  font-weight: 400;
  color: var(--SmartThemeEmColor, #9aa4b2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#${a} .inline-drawer-content {
  border: 1px solid var(--SmartThemeBorderColor, rgba(255, 255, 255, 0.18));
  border-radius: 10px;
  background: var(--SmartThemeBlurTintColor, rgba(24, 27, 34, 0.72));
  padding: 10px 12px;
}
#${a} .tt-ext-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  container-type: inline-size;
}
#${a} .tt-ext-status {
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
#${a} .tt-ext-dot {
  flex: 0 0 auto;
  width: 9px;
  height: 9px;
  margin-top: 5px;
  border-radius: 999px;
  background: var(--SmartThemeEmColor, #8b949e);
}
#${a} .tt-ext-status[data-tt-ext-state="booting"] .tt-ext-dot {
  background: var(--SmartThemeEmColor, #8b949e);
}
#${a} .tt-ext-status[data-tt-ext-state="ready"] .tt-ext-dot {
  background: #3fb950;
}
#${a} .tt-ext-status[data-tt-ext-state="took-over"] .tt-ext-dot,
#${a} .tt-ext-status[data-tt-ext-state="stopped"] .tt-ext-dot {
  background: #d29922;
}
#${a} .tt-ext-status[data-tt-ext-state="missing-helper"] .tt-ext-dot {
  background: #f59e0b;
}
#${a} .tt-ext-status[data-tt-ext-state="failed"] .tt-ext-dot {
  background: #f85149;
}
#${a} .tt-ext-status-text {
  flex: 1 1 auto;
  min-width: 0;
}
#${a} .tt-ext-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}
#${a} .tt-ext-btn {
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
#${a} .tt-ext-btn:hover:not(:disabled) {
  background: rgba(127, 127, 127, 0.24);
  background: color-mix(in srgb, var(--SmartThemeBodyColor, #e6edf3) 16%, transparent);
}
#${a} .tt-ext-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  pointer-events: none;
}
@container (max-width: 339px) {
  #${a} .tt-ext-actions {
    flex-direction: column;
  }
  #${a} .tt-ext-btn {
    flex: 0 0 auto;
    width: 100%;
  }
}
`;function $(e){let l=String(e??"").replace(/\s+/g," ").trim();return l?l.length>140?`${l.slice(0,139)}\u2026`:l:"\u672A\u77E5\u9519\u8BEF"}t($,"sanitizeOneLineSummary");function K(e,l=""){switch(e){case"ready":return{text:"\u8FD0\u884C\u6B63\u5E38 \xB7 \u5DF2\u8FDE\u63A5\u9152\u9986\u52A9\u624B",enabled:!0};case"took-over":return{text:"\u8FD0\u884C\u6B63\u5E38 \xB7 \u5DF2\u62E6\u622A\u9152\u9986\u52A9\u624B\u4E2D\u7684\u65E7\u7248\u811A\u672C\uFF0C\u8BF7\u5173\u95ED\u6216\u5220\u9664\u5B83",enabled:!0};case"missing-helper":return{text:"\u25B2 \u672A\u68C0\u6D4B\u5230\u9152\u9986\u52A9\u624B\uFF08JS-Slash-Runner\uFF09\uFF0C\u8BF7\u542F\u7528\u540E\u5237\u65B0\u9875\u9762",enabled:!1};case"failed":return{text:`\u25B2 \u542F\u52A8\u5931\u8D25\uFF1A${$(l)}\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u8BD5`,enabled:!1};case"stopped":return{text:"\u9152\u9986\u8D26\u6237\u5DF2\u53D8\u5316\uFF0C\u5DE5\u5177\u7BB1\u5DF2\u505C\u6B62\uFF0C\u8BF7\u5237\u65B0\u9875\u9762",enabled:!1};case"booting":default:return{text:"\u6B63\u5728\u7B49\u5F85\u9152\u9986\u5C31\u7EEA\u2026",enabled:!1}}}t(K,"describeDrawerState");function H({document:e,version:l="0.63.1",runtimeHash:m="dev"}={}){let s="booting",x="",u=null,n=!1,b=e?.getElementById?.("extensions_settings2")||e?.getElementById?.("extensions_settings")||null;if(!b)return{mounted:!1,element:null,styleElement:null,getState:t(()=>({state:s,detail:x}),"getState"),setState(r,w=""){n||(s=r,x=w)},setHandle(r){n||(u=r||null)},destroy(){n=!0,u=null}};e.getElementById(M)?.remove();let f=e.createElement("style");f.id=M,f.textContent=J,(e.head||e.documentElement)?.appendChild(f),e.getElementById(a)?.remove();let c=e.createElement("div");c.id=a,c.className="extension_container";let d=e.createElement("div");d.className="inline-drawer";let y=e.createElement("div");y.className="inline-drawer-toggle inline-drawer-header";let p=e.createElement("div");p.className="tt-ext-header-main";let g=e.createElement("b");g.className="tt-ext-title",g.textContent="\u9152\u9986\u5DE5\u5177\u7BB1";let E=e.createElement("span");E.className="tt-ext-meta",E.textContent=`v${l} \xB7 \u539F\u751F \xB7 ${m}`,p.append(g,E);let o=e.createElement("div");o.className="inline-drawer-icon fa-solid fa-circle-chevron-down down",y.append(p,o);let _=e.createElement("div");_.className="inline-drawer-content";let N=e.createElement("div");N.className="tt-ext-body";let R=e.createElement("div");R.className="tt-ext-status",R.dataset.ttExtState=s;let I=e.createElement("span");I.className="tt-ext-dot",I.setAttribute("aria-hidden","true");let k=e.createElement("span");k.className="tt-ext-status-text",R.append(I,k);let T=e.createElement("div");T.className="tt-ext-actions";let v=e.createElement("button");v.type="button",v.className="tt-ext-btn tt-ext-btn-primary",v.dataset.ttExtOpen="",v.textContent="\u2726 \u6253\u5F00\u5DE5\u5177\u7BB1",v.disabled=!0;let h=e.createElement("button");h.type="button",h.className="tt-ext-btn",h.dataset.ttExtResetFab="",h.textContent="\u21BA \u91CD\u7F6E\u60AC\u6D6E\u7403\u4F4D\u7F6E",h.disabled=!0;let C=t(()=>{if(!(n||v.disabled))try{u?.open?.()}catch(r){console.error("[\u9152\u9986\u5DE5\u5177\u7BB1] \u6253\u5F00\u5DE5\u5177\u7BB1\u5931\u8D25",r)}},"onOpenClick"),O=t(()=>{if(!(n||h.disabled))try{u?.resetFabPosition?.()}catch(r){console.error("[\u9152\u9986\u5DE5\u5177\u7BB1] \u91CD\u7F6E\u60AC\u6D6E\u7403\u4F4D\u7F6E\u5931\u8D25",r)}},"onResetClick");v.addEventListener("click",C),h.addEventListener("click",O),T.append(v,h),N.append(R,T),_.append(N),d.append(y,_),c.append(d),b.appendChild(c);let i=t(()=>{let r=K(s,x);R.dataset.ttExtState=s,k.textContent=r.text;let w=!!(r.enabled&&u);v.disabled=!w,h.disabled=!w},"sync");return i(),{mounted:!0,element:c,styleElement:f,getState:t(()=>({state:s,detail:x}),"getState"),setState(r,w=""){n||(s=r,x=w,i())},setHandle(r){n||(u=r||null,i())},destroy(){n||(n=!0,u=null,v.removeEventListener("click",C),h.removeEventListener("click",O),c.remove(),f.remove())}}}t(H,"mountExtensionDrawer");var q="\u672A\u68C0\u6D4B\u5230\u9152\u9986\u52A9\u624B\uFF08JS-Slash-Runner\uFF09\uFF0C\u8BF7\u542F\u7528\u540E\u5237\u65B0\u9875\u9762";function A(e,l,m){try{let s=e?.toastr||globalThis.toastr;if(typeof s?.[l]=="function"){s[l](m);return}}catch{}l==="error"?console.error(`[\u9152\u9986\u5DE5\u5177\u7BB1] ${m}`):console.warn(`[\u9152\u9986\u5DE5\u5177\u7BB1] ${m}`)}t(A,"notifyToast");function Q(e,{intervalMs:l=250,timeoutMs:m=1e4,isCancelled:s=t(()=>!1,"isCancelled"),registerCancel:x=t(()=>()=>{},"registerCancel")}={}){return e?.TavernHelper?Promise.resolve(!0):s()?Promise.resolve(!1):new Promise(u=>{let n=Date.now()+Math.max(0,Number(m)||0),b=null,f=!1,c=t(()=>{},"unregisterCancel"),d=t(p=>{f||(f=!0,b!==null&&(clearTimeout(b),b=null),c(),u(!!p))},"finish");c=x(()=>d(!1));let y=t(()=>{if(f||s()){d(!1);return}if(e?.TavernHelper){d(!0);return}let p=n-Date.now();if(p<=0){d(!1);return}b=setTimeout(y,Math.min(Math.max(1,Number(l)||250),p))},"poll");y()})}t(Q,"waitForTavernHelper");function j({hostWindow:e=typeof window<"u"?window:globalThis,version:l="0.63.1",runtimeHash:m="dev",loadRuntime:s,pollIntervalMs:x=250,pollTimeoutMs:u=1e4}={}){let n=!1,b=!1,f=!1,c="booting",d=null,y=null,p=new Set,g=null,E=null,o=t((i,r,w="")=>{if(n)return;let S=i;S==="ready"&&f&&(S="took-over"),c=S,r!==void 0&&(y=r||null,g?.setHandle(y)),g?.setState(S,w),S!=="ready"&&S!=="took-over"&&E?.setPlaceholderState(S)},"applyState"),_=B(e,{onLegacyIntercepted:t(()=>{f=!0,!n&&c==="ready"&&o("took-over",y)},"onLegacyIntercepted")});if(!_.ok)return A(e,"warning",L),{accepted:!1,reason:_.reason,drawer:null,slot:null,teardown:t(()=>Promise.resolve(),"teardown")};E=_.slot,g=H({document:e.document,version:l,runtimeHash:m});let N=null,R=t(()=>{I()},"onPageHide"),I=t(()=>{if(N)return N;n=!0;for(let r of[...p])try{r()}catch{}p.clear();try{e.removeEventListener?.("pagehide",R)}catch{}let i=d;return d=null,y=null,N=(async()=>{try{await i?.destroy?.()}catch(r){console.warn("[\u9152\u9986\u5DE5\u5177\u7BB1] \u539F\u751F\u8FD0\u884C\u65F6\u9500\u6BC1\u5F02\u5E38",r)}finally{g?.destroy(),E?.release()}})(),N},"teardown");e.addEventListener?.("pagehide",R,{once:!0});let k=t(i=>(p.add(i),()=>p.delete(i)),"registerCancel"),T=null;try{T=e.SillyTavern?.getContext?.()||null}catch{T=null}let v=T?.eventSource||null,h=T?.eventTypes?.APP_READY||T?.event_types?.APP_READY||"";if(!T||typeof v?.once!="function"||!h)return o("failed",null,"\u65E0\u6CD5\u83B7\u53D6 SillyTavern \u4E0A\u4E0B\u6587"),{accepted:!0,drawer:g,slot:E,getState:t(()=>c,"getState"),teardown:I};let C=null,O=t(async()=>{if(!(n||b)){b=!0;try{let i=await Q(e,{intervalMs:x,timeoutMs:u,isCancelled:t(()=>n,"isCancelled"),registerCancel:k});if(n)return;if(!i){o("missing-helper",null),A(e,"warning",q);return}if(typeof s!="function")throw new Error("\u7F3A\u5C11\u8FD0\u884C\u65F6\u52A0\u8F7D\u5165\u53E3");let r=await s();if(n)return;if(typeof r?.start!="function")throw new Error("\u8FD0\u884C\u65F6\u6A21\u5757\u672A\u5BFC\u51FA start \u51FD\u6570");let w=await r.start({hostMode:"native-extension",slot:E,onOwned:t(S=>{d=S},"onOwned"),reportState:t((S,z,Y="")=>{o(S,z,Y)},"reportState")});if(n){await w?.destroy?.();return}d=w}catch(i){if(n)return;let r=$(i?.message||i);console.error("[\u9152\u9986\u5DE5\u5177\u7BB1] \u539F\u751F\u62D3\u5C55\u542F\u52A8\u5931\u8D25",i),o("failed",null,r),A(e,"error",`\u9152\u9986\u5DE5\u5177\u7BB1\u542F\u52A8\u5931\u8D25\uFF1A${r}`)}}},"onReady");try{v.once(h,()=>{C=O()})}catch(i){let r=$(i?.message||i);console.error("[\u9152\u9986\u5DE5\u5177\u7BB1] \u6CE8\u518C APP_READY \u5931\u8D25",i),o("failed",null,r)}return{accepted:!0,drawer:g,slot:E,getState:t(()=>c,"getState"),whenReadySettled:t(()=>C||Promise.resolve(),"whenReadySettled"),teardown:I}}t(j,"initNativeExtension");var Z="0.63.1",G="729e32b";j({version:Z,runtimeHash:G,loadRuntime:t(()=>import(new URL(`./runtime.js?v=${G}`,import.meta.url).href),"loadRuntime")});
