import{a as ee}from"./chunk-MGKF44A2.js";import{a as re,b as oe}from"./chunk-JN7RVHLT.js";import{b as te}from"./chunk-TLDWDOXN.js";import{a as Jt,b as $t}from"./chunk-CCLAUYBY.js";import{c as _t,e as Wt,f as At,g as Vt,k as it,l as tt,o as Mt,p as vt,q as Dt,r as Kt,s as dt}from"./chunk-E3NTTJYT.js";import{b as et,e as Ut,f as Gt,j as Xt,k as Yt,l as Qt,n as Zt,p as st,q as mt,r as Rt,s as bt}from"./chunk-DA4WP7H7.js";import{a,j as f}from"./chunk-CKK4XOQW.js";var ie=a(t=>t.trim().toLocaleLowerCase(),"normalizeQuery"),Ee=a(t=>`${t.name} ${t.model||""}`.toLocaleLowerCase(),"searchableText");function Ue({profiles:t,connectionId:r,open:o=!1,query:e="",disabled:n=!1,invalid:i}){let p=t.find(l=>l.id===r),s=typeof i=="boolean"?i:!!r&&!p,g=p?`${p.name}${p.model?` \xB7 ${p.model}`:""}`:s?r?`\u8FDE\u63A5\u5DF2\u5931\u6548 \xB7 ${r}`:"\u8FDE\u63A5\u5DF2\u5931\u6548":"\u672A\u914D\u7F6E\u8FDE\u63A5",u=ie(e),b=!1,d=o?t.map(l=>{let c=Ee(l),w=c.includes(u);return b||(b=w),`<button data-connection-select="${f(l.id)}" data-connection-search-text="${f(c)}" title="${f(l.name)}" class="${l.id===r?"active":""}" ${w?"":"hidden"}><span><strong>${f(l.name)}</strong><small>${f(l.model||"\u8DDF\u968F\u9152\u9986\u5F53\u524D\u6A21\u578B")}</small></span><em>${l.id===r?"\u2713":""}</em></button>`}).join(""):"";return`<div class="tt-oracle-connection-picker ${s?"is-invalid":""}" data-oracle-menu-owner>
    <button class="tt-oracle-picker-current" data-oracle-menu-anchor data-connection-toggle aria-expanded="${o}" aria-invalid="${s}" title="${f(g)}" ${n?"disabled":""}><span>${f(g)}</span><em>\u2304</em></button>
    ${o?`<div class="tt-oracle-picker-menu tt-oracle-connection-menu" data-oracle-menu-content><header><strong>\u9009\u62E9\u8FDE\u63A5\u4E0E\u6A21\u578B</strong><small>${t.length} \u4E2A</small></header>${s?'<p class="tt-oracle-picker-warning">\u539F\u5148\u4FDD\u5B58\u7684\u8FDE\u63A5\u5F53\u524D\u4E0D\u53EF\u7528\u3002\u91CD\u65B0\u9009\u62E9\u524D\u4E0D\u4F1A\u53D1\u9001\u6A21\u578B\u8BF7\u6C42\u3002</p>':""}${t.length>7?`<input data-connection-search value="${f(e)}" placeholder="\u641C\u7D22 API \u6216\u6A21\u578B\u2026" aria-label="\u641C\u7D22\u8FDE\u63A5\u4E0E\u6A21\u578B">`:""}<div class="tt-oracle-picker-list">${d}<p data-connection-empty ${b?"hidden":""}>\u6CA1\u6709\u5339\u914D\u7684\u8FDE\u63A5\u6216\u6A21\u578B\u3002</p></div></div>`:""}
  </div>`}a(Ue,"renderOracleConnectionPicker");function Ge(t,r){let o=t.querySelector(".tt-oracle-connection-menu"),e=o?.querySelector("[data-connection-search]");if(!e)return;let n=[...o.querySelectorAll("[data-connection-search-text]")],i=o.querySelector("[data-connection-empty]"),p=!1,s=a(()=>{r(e.value);let g=ie(e.value),u=!1;for(let b of n)b.hidden=!b.dataset.connectionSearchText.includes(g),u||(u=!b.hidden);i.hidden=u},"filter");e.addEventListener("compositionstart",()=>{p=!0}),e.addEventListener("compositionend",()=>{p=!1,s()}),e.addEventListener("input",g=>{!p&&!g.isComposing&&s()})}a(Ge,"bindOracleConnectionSearch");function Qe({container:t,document:r,logSelector:o,messageAttr:e,messageCount:n,lastMessageId:i,messages:p=null,liveText:s="",assistantLabel:g="\u63A5\u6536\u4E2D",waitingPlaceholder:u=!1,waitingLabel:b="\u7B49\u5F85\u54CD\u5E94",waitingText:d="\u6B63\u5728\u7B49\u5F85\u6A21\u578B\u8FD4\u56DE\u5185\u5BB9\u2026",taskId:l="",clearTaskId:c=""}){let w=t?.querySelector(o);if(!w)return!1;let S=Array.isArray(p),$=Number.isInteger(n)?n:S?p.length:0;if(($>0||s||u)&&w.querySelector(".tt-oracle-empty"))return!1;if(e){let h=w.querySelectorAll(`[${e}]`),k=i!==void 0?String(i??""):S&&$>0?String(p[$-1]?.id??""):"",m=h.length>0?String(h[h.length-1].getAttribute(e)??""):"";if(h.length!==$||k!==m)return!1}let P=w.scrollHeight-w.scrollTop-w.clientHeight<48,j=Array.from(w.querySelectorAll("article.live"));if(!s&&!u){if(c)for(let h of j){let k=h.getAttribute("data-live-task")||"";(!k||k===c)&&h.remove()}else if(l)for(let h of j){let k=h.getAttribute("data-live-task")||"";(!k||k===l)&&h.remove()}else for(let h of j)h.remove();return!0}if(l)for(let h of j){let k=h.getAttribute("data-live-task")||"";k&&k!==l&&h.remove()}let L=j.find(h=>{if(!h.isConnected)return!1;let k=h.getAttribute("data-live-task")||"";return!l||!k||k===l})||null,N=!s&&!!u,E=N?b:g,O=N?d:s;if(L){L.classList.toggle("waiting",N),l&&L.setAttribute("data-live-task",l);let h=L.querySelector("small");h&&h.textContent!==E&&(h.textContent=E)}else{let h=r||w.ownerDocument;L=h.createElement("article"),L.className=N?"assistant live waiting":"assistant live",l&&L.setAttribute("data-live-task",l);let k=h.createElement("small");k.textContent=E,L.append(k,h.createElement("div")),w.appendChild(L)}let C=L.querySelector("div");return C&&C.textContent!==O&&(C.textContent=O),P&&(w.scrollTop=w.scrollHeight),!0}a(Qe,"updateOracleStreamLog");function Ze({container:t,logSelector:r,latestSelector:o,visibleClass:e="visible",onScroll:n=null}){let i=t?.querySelector(r),p=o?t?.querySelector(o):null,s=a(()=>{if(!i)return!0;let u=i.scrollHeight-i.scrollTop-i.clientHeight<48;return p?.classList.toggle(e,!u),u},"syncLatestVisibility");return i?.addEventListener("scroll",()=>{let g=s();n?.({atBottom:g,scrollTop:i.scrollTop,jumped:!1})},{passive:!0}),p?.addEventListener("click",()=>{i&&(i.scrollTo?.({top:i.scrollHeight,behavior:"smooth"}),i.scrollTop=i.scrollHeight,p.classList.remove(e),n?.({atBottom:!0,scrollTop:i.scrollTop,jumped:!0}))}),s(),{syncLatestVisibility:s}}a(Ze,"bindOracleChatLogScroll");function tr({container:t,inputSelector:r='[name="input"]',sendSelector:o="[data-send]",minHeight:e=40,maxHeight:n=112,getDraft:i,onDraftChange:p,onBlur:s=null,createSendGuard:g=null,onSend:u}){let b=t?.querySelector(r)||null,d=o?t?.querySelector(o):null,l=a(()=>{if(!b)return;b.style.height="auto";let C=Number(b.scrollHeight)||0;C>0?b.style.height=`${Math.min(n,Math.max(e,C))}px`:b.style.height=""},"resize");if(b&&typeof i=="function"){let C=String(i()??"");b.value!==C&&(b.value=C)}let c=a(C=>{p?.(C.target.value,{source:"input"}),l()},"handleInput"),w=a(C=>{p?.(C.currentTarget.value,{source:"compositionend"}),l()},"handleCompositionEnd"),S=s?C=>{s(C.currentTarget.value)}:null;b?.addEventListener("input",c),b?.addEventListener("compositionend",w),S&&b?.addEventListener("blur",S);let $=!1,P=a(async({settleIme:C=!1}={})=>{if($)return!1;$=!0;let h=g?.()||null;try{if(C&&(b?.blur(),await new Promise(v=>setTimeout(v,0))),h&&typeof h.current=="function"&&!h.current())return!1;let k=t?.querySelector(r),m=typeof i=="function"?String(i()??""):"",z=k?k.value:m;return z!==m&&p?.(z,{source:"submit"}),await u?.(z)}finally{$=!1}},"triggerSend"),j=a(()=>{if(!b)return;let C=typeof i=="function"?String(i()??""):"";b.value!==C&&p?.(b.value,{source:"pointerdown"})},"handleSendPointerDown"),L=a(()=>{P({settleIme:!0})},"handleSendClick"),N=a(C=>{if(C.key!=="Enter"||C.shiftKey||C.isComposing)return;C.preventDefault();let h=C.currentTarget.value,k=typeof i=="function"?String(i()??""):"";h!==k&&p?.(h,{source:"keydown"}),P({settleIme:!1})},"handleKeyDown");d?.addEventListener("pointerdown",j),d?.addEventListener("click",L),b?.addEventListener("keydown",N);let E=!1,O=a(()=>{E||(E=!0,b?.removeEventListener("input",c),b?.removeEventListener("compositionend",w),S&&b?.removeEventListener("blur",S),b?.removeEventListener("keydown",N),d?.removeEventListener("pointerdown",j),d?.removeEventListener("click",L))},"dispose");return l(),{input:b,resize:l,triggerSend:P,dispose:O}}a(tr,"bindOracleComposerInput");function er(t,r='[name="input"]'){if(!t)return null;let e=t.ownerDocument?.activeElement||null;if(!e||!t.contains?.(e))return null;let n=r?t.querySelector(r):null;return!n||e!==n?null:{selector:r,selectionStart:typeof n.selectionStart=="number"?n.selectionStart:null,selectionEnd:typeof n.selectionEnd=="number"?n.selectionEnd:null,selectionDirection:typeof n.selectionDirection=="string"?n.selectionDirection:void 0,scrollTop:typeof n.scrollTop=="number"?n.scrollTop:0}}a(er,"captureComposerFocus");function rr(t,r){if(!t||!r?.selector)return!1;let o=t.querySelector(r.selector);if(!o||o.disabled)return!1;try{o.focus?.({preventScroll:!0})}catch{try{o.focus?.()}catch{}}if(typeof o.setSelectionRange=="function"&&typeof r.selectionStart=="number"&&typeof r.selectionEnd=="number"){let e=typeof o.value=="string"?o.value.length:0,n=Math.max(0,Math.min(e,r.selectionStart)),i=Math.max(n,Math.min(e,r.selectionEnd));try{r.selectionDirection?o.setSelectionRange(n,i,r.selectionDirection):o.setSelectionRange(n,i)}catch{}}if(typeof r.scrollTop=="number")try{o.scrollTop=r.scrollTop}catch{}return!0}a(rr,"restoreComposerFocus");var pt=6,Nt=new WeakMap;function Le(t,r){let o=Ut(t.ownerDocument),e={top:o.top+pt,bottom:o.bottom-pt,left:o.left+pt,right:o.right-pt};for(let n=t.parentElement;n;n=n.parentElement){let i=r.getComputedStyle(n),p=/^(auto|scroll|hidden|clip)$/.test(i.overflowX),s=/^(auto|scroll|hidden|clip)$/.test(i.overflowY);if(!p&&!s)continue;let g=n.getBoundingClientRect(),u=g.top+n.clientTop,b=g.left+n.clientLeft;if(p&&(e.left=Math.max(e.left,b),e.right=Math.min(e.right,b+n.clientWidth)),s&&(e.top=Math.max(e.top,u),e.bottom=Math.min(e.bottom,u+n.clientHeight)),n.id==="tavern-toolbox-root")break}return e}a(Le,"clippingBounds");function ft(t,r,o="below"){let e=t?.ownerDocument?.defaultView;if(!t||!r||!e?.getComputedStyle||!e.requestAnimationFrame)return()=>{};let n=t.closest("#tavern-toolbox-root")||t.offsetParent,i=0,p=0,s=a(()=>{i=0;let d=t.offsetParent;if(!d||!r.isConnected||t.hidden)return;let l=Le(t,e),c=r.getBoundingClientRect(),w=c.bottom>l.top&&c.top<l.bottom&&l.right>l.left;if(t.style.visibility=w?"":"hidden",!w)return;let S=Math.max(0,l.bottom-c.bottom-pt),$=Math.max(0,c.top-l.top-pt),P=o==="above"?$:S,j=o==="above"?S:$,N=(P>=160||P>=j)===(o==="above"),E=N?$:S,O=d.getBoundingClientRect().top+d.clientTop-d.scrollTop;t.style.setProperty("--tt-oracle-menu-space",`${Math.floor(E)}px`),t.style.maxWidth=`${Math.floor(l.right-l.left)}px`,t.style.top=`${(N?c.top-pt:c.bottom+pt)-O}px`,t.style.bottom="auto";let C=t.getBoundingClientRect(),h=C.left-p;p=Math.max(l.left,Math.min(h,l.right-C.width))-h,t.style.translate=`${p}px ${N?"-100%":"0px"}`},"position"),g=a(()=>{i||(i=e.requestAnimationFrame(s))},"schedule");s();let u=Gt(e,g),b=e.ResizeObserver?new e.ResizeObserver(g):null;return b?.observe(r),n&&b?.observe(n),n?.addEventListener("scroll",g,!0),()=>{u(),b?.disconnect(),n?.removeEventListener("scroll",g,!0),i&&e.cancelAnimationFrame(i),t.style.removeProperty("--tt-oracle-menu-space");for(let d of["max-width","top","bottom","translate","visibility"])t.style.removeProperty(d)}}a(ft,"bindOracleAnchoredMenu");function Pe(t){Nt.get(t)?.forEach(r=>r()),Nt.delete(t)}a(Pe,"disposeOracleMenus");function nr(t){Pe(t);let r=[];for(let o of t.querySelectorAll("[data-oracle-menu-owner]")){let e=o.querySelector("[data-oracle-menu-content]");if(!e)continue;let n=o.querySelector("[data-oracle-menu-anchor]"),i=a(()=>ft(e,n,e.dataset.oracleMenuSide),"bind");if(o.localName!=="details"){r.push(i());continue}let p=o.open?i():null,s=a(()=>{p?.(),p=o.open?i():null},"toggle");o.addEventListener("toggle",s),r.push(()=>{o.removeEventListener("toggle",s),p?.()})}r.length&&Nt.set(t,r)}a(nr,"bindOracleMenus");function ae(t){if(!t?.querySelectorAll)return{closeAll(){},sync(){},destroy(){}};let r=ee(t);return{closeAll(o={focus:!1}){r?.closeAll?.(o)},sync(){r?.sync?.()},destroy(){r?.destroy?.(),r=null}}}a(ae,"mountOracleChoiceSelects");function br({title:t,back:r,backAttribute:o,refreshAttribute:e="data-refresh",iconOnly:n=!1}){return`<header class="tt-oracle-settings-head tt-prompt-head${n?" tt-prompt-head--icon-only":""}"><button type="button" ${o} ${n?`class="tt-prompt-head-icon" title="${f(r)}" aria-label="${f(r)}"`:""}>${n?et("back"):`\u2039 ${f(r)}`}</button><div><strong>${f(t)}</strong><small>Prompt \u5DE5\u4F5C\u533A \xB7 \u914D\u7F6E\u4E0E\u672C\u8F6E\u4E0A\u4E0B\u6587</small></div><button type="button" ${e} ${n?'class="tt-prompt-head-icon" aria-label="\u91CD\u8BFB"':""} title="\u91CD\u8BFB\uFF1A\u53EA\u91CD\u65B0\u8BFB\u53D6\u5B9E\u65F6\u4E0A\u4E0B\u6587\uFF0C\u4E0D\u4FEE\u6539\u8BBE\u7F6E\u3001\u8349\u7A3F\u6216\u8D44\u6599\u9009\u62E9">${n?et("refresh"):"\u21BB \u91CD\u8BFB"}</button></header>`}a(br,"renderPromptHeader");function fr(t,r,o="data-prompt-tab"){return`<nav class="tt-prompt-tabs" aria-label="Prompt \u5DE5\u4F5C\u533A">${t.map(([e,n])=>`<button ${o}="${e}" class="${e===r?"active":""}" aria-selected="${e===r}">${n}</button>`).join("")}</nav>`}a(fr,"renderPromptTabs");function hr(t,{officialLabel:r="\u{1F512} \u5B98\u65B9\u9ED8\u8BA4"}={}){let o=t.promptProfiles;if(!o)return"";let e=o.activeId==="official";return`<section class="tt-prompt-profile" data-prompt-profile-context="${f(o.activeId)}">
    <div class="tt-prompt-profile-current"><span><small>\u914D\u7F6E</small><strong>${e?f(r):f(dt(t))}</strong></span><small>${e?"\u53EA\u8BFB \xB7 \u968F\u7248\u672C\u7EF4\u62A4":"\u5F53\u524D\u4F7F\u7528 \xB7 \u4FEE\u6539\u540E\u4FDD\u5B58\u751F\u6548"}</small></div>
    <button type="button" data-prompt-manage>\u7BA1\u7406 <span aria-hidden="true">\u203A</span></button>
  </section>`}a(hr,"renderPromptProfile");function wt(t){return t?.enabled===!1||t?.status?.startsWith("\u5DF2\u505C\u7528")?{text:"\u5DF2\u505C\u7528",kind:"neutral"}:/尚未|未填写|未输入/.test(t?.status||"")?{text:"\u5C1A\u672A\u586B\u5199",kind:"warning"}:t?.warning?{text:t.status||"\u672A\u8BFB\u53D6",kind:"warning"}:t?.omitted?{text:t.status||"\u5F53\u524D\u4E3A\u7A7A\uFF0C\u4E0D\u53D1\u9001",kind:"warning"}:{text:"\u5DF2\u53D1\u9001",kind:"success"}}a(wt,"promptNodeStatus");var qt=a(t=>`~${Math.max(0,Number(t)||0).toLocaleString()}t`,"tokenText");function wr(t,r){let o=t?.sections||[],e=o.filter(u=>!u.omitted),n=[...e].sort((u,b)=>b.estimatedTokens-u.estimatedTokens),i=t?.estimatedTokens||0,p=n.slice(0,3),s=Math.max(0,i-p.reduce((u,b)=>u+b.estimatedTokens,0)),g=t?.warnings||[];return`<section class="tt-prompt-preview" data-prompt-preview>
    <header><div><strong>\u672C\u8F6E Prompt</strong><small>\u6309\u5F53\u524D\u914D\u7F6E\u8349\u7A3F\u9884\u89C8\uFF1B\u4FDD\u5B58\u540E\u7528\u4E8E\u8BF7\u6C42</small></div><button type="button" data-prompt-copy-all>\u590D\u5236\u5B8C\u6574 Prompt</button></header>
    <div class="tt-prompt-summary"><span class="profile"><small>\u914D\u7F6E</small><b>${f(dt(r))}</b></span><span><small>\u53C2\u4E0E\u8282\u70B9</small><b>${e.length} / ${o.length}</b></span><span><small>\u4E3B\u804A\u5929</small><b>${t?.historyCount??"\u2014"} \u6761</b></span>${t?.selectedEntryCount!=null?`<span><small>\u4E16\u754C\u4E66</small><b>${t.selectedEntryCount} \u6761</b></span>`:""}<span class="total"><small>\u9884\u8BA1</small><b>${i.toLocaleString()} tokens</b></span></div>
    ${p.length?`<section class="tt-prompt-breakdown"><strong>\u4E3B\u8981\u6765\u6E90</strong><p>${p.map(u=>`${f(u.title)} ${qt(u.estimatedTokens)}`).join(" \xB7 ")}${s?` \xB7 \u5176\u4ED6 ${qt(s)}`:""}</p></section>`:""}
    ${t?.blockedReason?`<p class="tt-prompt-blocked">${f(t.blockedReason)}</p>`:""}
    ${g.length?`<details class="tt-prompt-warning-list"><summary>\u26A0 \u672C\u8F6E\u4E0A\u4E0B\u6587\u5B58\u5728 ${g.length} \u9879\u9700\u8981\u6CE8\u610F</summary><div>${g.map(u=>`<p>${f(u)}</p>`).join("")}</div></details>`:""}
    <div class="tt-prompt-preview-list">${o.map((u,b)=>{let d=wt(u);return`<details class="${d.kind} ${u.omitted?"omitted":""}" data-prompt-section="${f(u.id)}"><summary><span class="tt-prompt-preview-index">${b+1}</span><div><strong>${u.protected?"\u{1F512} ":""}${f(u.title)}</strong><small>${f(u.role)} \xB7 ${qt(u.estimatedTokens)}</small>${u.scopeLabel?`<small data-prompt-section-scope>\u89C4\u5219\u8303\u56F4\uFF1A${f(u.scopeLabel)}</small>`:""}</div><em class="tt-prompt-${d.kind}">${f(d.text)}</em><span class="tt-prompt-chevron" aria-hidden="true">\u203A</span></summary><div class="tt-prompt-preview-body"><button type="button" data-prompt-edit="${f(u.id)}">\u67E5\u770B\u914D\u7F6E\u8282\u70B9</button><pre></pre></div></details>`}).join("")}</div>
  </section>`}a(wr,"renderPromptPreview");function pe(t){let r=t?.closest?.(".tt-oracle-settings")||t,o=t?.ownerDocument||r?.ownerDocument;return Number(r?.getBoundingClientRect?.().width||r?.clientWidth||o?.defaultView?.innerWidth||1024)}a(pe,"promptWorkspaceWidth");function Ct(t){let r=pe(t);return r<=620?"narrow":r<=920?"medium":"wide"}a(Ct,"promptLayoutMode");function yt(t){return pe(t)<=920?"compact":"wide"}a(yt,"promptNodeLayoutMode");function Te(t){let r=t?.closest?.(".tt-oracle-settings")||t,o=t?.ownerDocument||r?.ownerDocument;return Number(o?.documentElement?.clientWidth||o?.defaultView?.innerWidth||1024)<=620?"sheet":"dialog"}a(Te,"promptDialogPresentation");function lt(t,r,{contained:o=!1}={}){let n=[...t.querySelectorAll(".tt-prompt-dialog-layer")].at(-1);if(!n)return null;if(n.dataset.layoutWidth=Ct(r),n.dataset.presentation=Te(r),o){let i=r?.closest?.(".tt-oracle-settings")||r?.querySelector?.(".tt-oracle-settings");i&&(n.dataset.contained="true",i.append(n))}return n}a(lt,"markPromptDialogLayout");var xt=new WeakMap,Ae=0,le=a(t=>t?.querySelector?.(".tt-oracle-settings")||t?.closest?.(".tt-oracle-settings")||t,"detailWorkspace");function Ot(t,{backLabel:r="\u8FD4\u56DE",eyebrow:o="\u8BE6\u60C5",title:e="",meta:n=[],status:i=null,layerClass:p="",surfaceClass:s="",restoreTarget:g=null,onClose:u=null,observeResize:b=!0,backIconOnly:d=!1,modeResolver:l=Ct}={}){let c=le(t);if(!c?.ownerDocument)return null;xt.get(c)?.close({restoreFocus:!1});let w=c.ownerDocument,S=w.createElement("section"),$=`tt-prompt-detail-${++Ae}`;S.className=`tt-prompt-detail-layer ${p}`.trim(),S.innerHTML=`<button type="button" class="tt-prompt-detail-backdrop" data-detail-close aria-label="\u5173\u95ED${f(o)}" tabindex="-1"></button><section class="tt-prompt-detail-surface ${s}" role="dialog" aria-modal="true" aria-labelledby="${$}"><header><button type="button" class="${d?"icon-only":""}" data-detail-close aria-label="${f(r)}" title="${f(r)}">${d?et("back"):`\u2039 ${f(r)}`}</button><span>${f(o)}</span></header><div class="tt-prompt-detail-title"><strong id="${$}">${f(e)}</strong>${n.map(v=>`<small>${f(v)}</small>`).join("")}${i?`<em class="${f(i.className||"")}">${f(i.text||"")}</em>`:""}</div></section>`;let P=S.querySelector(".tt-prompt-detail-surface"),j=[...c.children].map(v=>({element:v,inert:v.hasAttribute("inert"),ariaHidden:v.getAttribute("aria-hidden")}));j.forEach(({element:v})=>{v.setAttribute("inert",""),v.setAttribute("aria-hidden","true")});let L=a(()=>{S.classList.remove("narrow","medium","compact","wide"),S.classList.add(l(c))},"applyMode");L();let N=w.defaultView?.ResizeObserver,E=b&&N?new N(L):null,O=w.defaultView;b&&O?.addEventListener?.("resize",L);let C=a(()=>j.forEach(({element:v,inert:T,ariaHidden:q})=>{T||v.removeAttribute("inert"),q==null?v.removeAttribute("aria-hidden"):v.setAttribute("aria-hidden",q)}),"restoreUnderlay"),h=!1,k=a(({restoreFocus:v=!0,notify:T=!0}={})=>h?!1:(h=!0,E?.disconnect(),b&&O?.removeEventListener?.("resize",L),w.removeEventListener("keydown",m),xt.get(c)?.layer===S&&xt.delete(c),S.remove(),c.classList.remove("tt-prompt-detail-open"),C(),u?.({layer:S,surface:P,notify:T}),v&&!xt.has(c)&&g?.isConnected&&g.focus?.({preventScroll:!0}),!0),"close"),m=a(v=>{if(w.querySelector(".tt-dialog-layer"))return;if(v.key==="Escape"){v.preventDefault(),k();return}if(v.key!=="Tab")return;let T=[...P.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]')];if(!T.length)return;let q=T[0],A=T.at(-1);v.shiftKey&&w.activeElement===q?(v.preventDefault(),A.focus()):!v.shiftKey&&w.activeElement===A&&(v.preventDefault(),q.focus())},"keydown");S.querySelectorAll("[data-detail-close]").forEach(v=>{v.onclick=()=>k()}),w.addEventListener("keydown",m),c.classList.add("tt-prompt-detail-open"),c.append(S),E?.observe(c);let z={layer:S,surface:P,workspace:c,close:k,applyMode:L};return xt.set(c,z),P.querySelector("[data-detail-close]")?.focus({preventScroll:!0}),z}a(Ot,"mountPromptDetailLayer");function ne(t,r){let o=le(t),e=o&&xt.get(o);return e?e.close(r):!1}a(ne,"closePromptDetail");var ht=new WeakMap;function Me(t){ht.get(t)?.close?.({restoreFocus:!1,notify:!1}),ht.delete(t)}a(Me,"disposePromptPreview");function De(t,r,o,e,n){let i=Ot(t,{backLabel:"\u672C\u8F6E\u9884\u89C8",eyebrow:"Prompt \u8282\u70B9\u8BE6\u60C5",title:r.title,meta:[`${r.protected?"\u53D7\u4FDD\u62A4\u534F\u8BAE \xB7 ":""}${r.role} \xB7 ${qt(r.estimatedTokens)}`,...r.scopeLabel?[`\u89C4\u5219\u8303\u56F4\uFF1A${r.scopeLabel}`]:[]],status:{text:o.text,className:`tt-prompt-${o.kind}`},layerClass:"tt-prompt-preview-layer",surfaceClass:"tt-prompt-preview-detail",restoreTarget:n,onClose:a(()=>{let g=ht.get(t);g&&(g.close=null)},"onClose")});if(!i)return;i.layer.dataset.promptDetailPanel=r.id;let p=t.ownerDocument.createElement("pre");if(p.textContent=r.content||"\u5F53\u524D\u4E3A\u7A7A\uFF0C\u4E0D\u53D1\u9001",i.surface.append(p),e){let g=t.ownerDocument.createElement("footer");g.innerHTML='<button type="button" data-detail-edit>\u67E5\u770B\u914D\u7F6E\u8282\u70B9</button>',g.querySelector("[data-detail-edit]").onclick=()=>{i.close({restoreFocus:!1}),e(r.id)},i.surface.append(g)}let s=ht.get(t);s&&(s.close=i.close)}a(De,"openPromptPreviewPanel");function yr(t,r,o,e){Me(t);let n=t.querySelector("[data-prompt-preview]");n&&(ht.set(t,{close:null}),n.querySelectorAll("[data-prompt-edit]").forEach(i=>{i.hidden=!e,i.onclick=()=>e?.(i.dataset.promptEdit)}),n.querySelectorAll("[data-prompt-section]").forEach(i=>{let p=r?.sections?.find(s=>s.id===i.dataset.promptSection);i.querySelector("summary").addEventListener("click",s=>{Ct(n)!=="wide"&&(s.preventDefault(),De(t,p,wt(p),e,i.querySelector("summary")))}),i.addEventListener("toggle",()=>{if(Ct(n)!=="wide"){i.open=!1;return}i.querySelector("pre").textContent=i.open?p?.content||"\u5F53\u524D\u4E3A\u7A7A\uFF0C\u4E0D\u53D1\u9001":""})}),n.querySelector("[data-prompt-copy-all]").onclick=async()=>{let i=(r?.messages||r?.sections?.flatMap(p=>p.messages||[])||[]).map(p=>`[${p.role}]
${p.content}`).join(`

`);try{await Xt(o.host.document,i),o.notifications.success("\u5DF2\u590D\u5236\u5B8C\u6574 Prompt")}catch{o.notifications.error("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u526A\u8D34\u677F\u6743\u9650")}})}a(yr,"bindPromptPreview");function Re(t,r,o=null){return new Promise(e=>{if(r?.aborted){e("cancel");return}let n=Yt(t,"tt-prompt-dialog-layer");n.innerHTML='<section class="tt-dialog tt-prompt-dialog" role="dialog" aria-modal="true"><h3>\u6709\u672A\u4FDD\u5B58\u4FEE\u6539</h3><p>\u4FDD\u5B58\u914D\u7F6E\u540E\u7EE7\u7EED\uFF0C\u6216\u653E\u5F03\u672C\u6B21\u8349\u7A3F\u3002</p><div class="tt-dialog-actions"><button data-cancel data-choice="cancel">\u53D6\u6D88</button><button data-choice="discard">\u653E\u5F03\u4FEE\u6539</button><button class="primary" data-choice="save">\u4FDD\u5B58\u4FEE\u6539</button></div></section>';let i=a(u=>{r?.removeEventListener("abort",p),t.removeEventListener("keydown",s),g(),n.remove(),e(u)},"close"),p=a(()=>i("cancel"),"abort");r?.addEventListener("abort",p,{once:!0});let s=a(u=>{u.key==="Escape"&&Qt(n)&&i("cancel")},"keydown");n.querySelectorAll("[data-choice]").forEach(u=>u.onclick=()=>i(u.dataset.choice)),t.addEventListener("keydown",s);let g=Zt(n);lt(t,o),n.querySelector("button")?.focus({preventScroll:!0})})}a(Re,"resolvePromptDraft");function kr({context:t,definition:r,getSaved:o,getDraft:e,apply:n,persist:i,render:p,reread:s,templates:g=null,copyIdPrefix:u=null,officialLabel:b="\u{1F512} \u5B98\u65B9\u9ED8\u8BA4"}){let d=!0,l=!1,c=new AbortController,w=null,S=null,$=null,P=a(()=>{let h=e(),k=o();if(!h||!k)return JSON.stringify(h)!==JSON.stringify(k);let m=h.promptProfiles?.activeId||"official";if(k.promptProfiles?.items&&m!=="official"){let z=k.promptProfiles.items.find(v=>v.id===m);return z?JSON.stringify(tt(h,r))!==JSON.stringify(tt(z.payload,r)):!0}return JSON.stringify(tt(h,r))!==JSON.stringify(tt(k,r))},"dirty"),j=a((h,k={})=>{let m=k?.op==="save-draft",z=h?.promptProfiles?.activeId||"official",v=m?JSON.stringify(tt(h,r)):"",T=Mt(h,r),q=a(B=>{if(!B)return d&&!c.signal.aborted&&t.notifications.error("\u914D\u7F6E\u4FDD\u5B58\u5931\u8D25\uFF0C\u8349\u7A3F\u5DF2\u4FDD\u7559"),!1;if(!d||c.signal.aborted)return!1;let F=it(o()||T);if(m){let W=e(),rt=W?.promptProfiles?.activeId||"official";if(rt===z&&JSON.stringify(tt(W,r))!==v){let G=it(tt(W,r)),J={...F,...G};return J.promptProfiles&&F?.promptProfiles?.items?.some(H=>H.id===rt)&&(J.promptProfiles={...it(F.promptProfiles),activeId:rt}),n(J,{editedDuringSave:!0}),!0}return n(F,{editedDuringSave:!1}),!0}return n(F,{editedDuringSave:!1}),!0},"finalize"),A=a(B=>{if(!d||c.signal.aborted)return!1;let F=String(B?.message||B);return t.notifications.error(F.includes("\u8349\u7A3F\u5DF2\u4FDD\u7559")?F:`${F}\uFF1B\u8349\u7A3F\u5DF2\u4FDD\u7559`),!1},"handleError"),K;try{K=i(T,k)}catch(B){return A(B)}if(K&&typeof K.then=="function"){let B={op:k?.op||"",submittedActiveId:z,submittedPayloadJson:v,promise:null};return B.promise=K.then(q,A).finally(()=>{$===B&&($=null)}),$=B,B.promise}return q(K)},"commitRaw"),L=a(async(h,k={})=>await j(h,k),"commit"),N=a(async()=>{if(!P()){if($){let v=await $.promise;return!!(d&&v&&!P())}return!0}let h=await Re(t.host.document,c.signal,S);if(!d||h==="cancel")return!1;if(h==="save"){if($){let q=$,A=e(),K=A?.promptProfiles?.activeId||"official",B=JSON.stringify(tt(A,r)),F=q.op==="save-draft"&&K===q.submittedActiveId&&B===q.submittedPayloadJson,W=await q.promise;if(!d||!W)return!1;if(!P())return!0;if(F)return!1}if(!P())return!0;let v=e(),T=await L(v,{op:"save-draft",targetProfileId:v?.promptProfiles?.activeId||"official"});return T&&p(),T&&!P()}if($)return t.notifications.warning?.("\u5F53\u524D\u914D\u7F6E\u6B63\u5728\u4FDD\u5B58\u4E2D\uFF0C\u8BF7\u7B49\u5F85\u4FDD\u5B58\u5B8C\u6210\u540E\u518D\u653E\u5F03\u4FEE\u6539"),!1;if(!P())return!0;let k=e(),m=k?.promptProfiles?.activeId||"official",z=it(tt(k,r));return n(it(o()),{discarded:!0,discardedProfileId:m,discardedPayload:z}),p(),s?.(),!0},"settleDraft"),E=a(()=>w||(w=N().finally(()=>{w=null})),"settle"),O=a(async h=>{if(!l){l=!0;try{await h()}catch(k){t.notifications.error(k.message||String(k))}finally{l=!1}}},"action"),C=a(({focusTemplates:h=!1,anchor:k=null}={})=>void O(async()=>{c.signal.aborted&&(c=new AbortController),d=!0;let m=k||S;if(!await E())return;let z=!!h;for(;d&&!c.signal.aborted;){let v=Mt(o(),r),T=typeof g=="function"?g():g,q=Array.isArray(T)?T:[],A=Rt(t.host.document,{title:"\u7BA1\u7406 Prompt \u914D\u7F6E",layerClass:"tt-prompt-dialog-layer",signal:c.signal,groups:[{label:"\u5185\u7F6E\u914D\u7F6E",actions:[{value:"official",label:b||"\u{1F512} \u5B98\u65B9\u9ED8\u8BA4",description:"\u53EA\u8BFB \xB7 \u968F\u7248\u672C\u7EF4\u62A4",badge:v.promptProfiles.activeId==="official"?"\u5F53\u524D\u4F7F\u7528":"",chevron:!1}]},{label:"\u6211\u7684\u914D\u7F6E",actions:v.promptProfiles.items.map(H=>({value:H.id,label:H.name,badge:v.promptProfiles.activeId===H.id?"\u5F53\u524D\u4F7F\u7528":"",chevron:!1,secondary:{value:`__manage:${H.id}`,label:`\u7BA1\u7406\u914D\u7F6E ${H.name}`}}))},...q.length?[{label:"\u5B98\u65B9\u6A21\u677F\uFF08\u521B\u5EFA\u4E3A\u6211\u7684\u914D\u7F6E\uFF09",actions:q.map(H=>({value:`__template:${H.id}`,label:H.name,description:H.description||""}))}]:[],{actions:[{value:"__new",label:"\uFF0B \u65B0\u5EFA\u914D\u7F6E",description:"\u4ECE\u5B98\u65B9\u9ED8\u8BA4\u521B\u5EFA\u81EA\u5DF1\u7684\u914D\u7F6E"}]}]}),K=lt(t.host.document,m);if(z&&K){z=!1;let H=K.querySelector('[data-dialog-choice^="__template:"]');H?.closest?.(".tt-action-group")?.scrollIntoView?.({block:"start"}),H?.focus?.({preventScroll:!0})}let B=await A;if(!d||!B)return;if(B.startsWith("__template:")){let H=B.slice(11),x=q.find(U=>U.id===H);if(!x)return;let y=mt(t.host.document,{title:"\u4ECE\u5B98\u65B9\u6A21\u677F\u521B\u5EFA\u914D\u7F6E",layerClass:"tt-prompt-dialog-layer",signal:c.signal,fields:[{label:"\u914D\u7F6E\u540D\u79F0",value:x.name,maxLength:80}]});lt(t.host.document,m);let M=await y;if(!d||!M?.[0]?.trim())return;let _=typeof x.buildPayload=="function"?x.buildPayload(r):x.payload;await L(Kt(v,r,M[0],_,{idPrefix:x.idPrefix||"prompt-"}),{op:"catalog",action:"template"})&&(p(),s?.());return}if(B==="__new"){let H=mt(t.host.document,{title:"\u65B0\u5EFA\u914D\u7F6E",layerClass:"tt-prompt-dialog-layer",signal:c.signal,fields:[{label:"\u914D\u7F6E\u540D\u79F0",value:"\u65B0\u914D\u7F6E",maxLength:80}]});lt(t.host.document,m);let x=await H;if(!d||!x?.[0]?.trim())return;let y=vt(v,r,"official");await L(Dt(y,r,x[0]),{op:"catalog",action:"new"})&&p();return}if(!B.startsWith("__manage:")){if(v.promptProfiles.activeId===B)return;await L(vt(v,r,B),{op:"catalog",action:"select",targetProfileId:B})&&(p(),s?.());return}let F=B.slice(9),W=vt(v,r,F),rt=[{value:"copy",label:"\u590D\u5236\u914D\u7F6E",description:"\u57FA\u4E8E\u8FD9\u4EFD\u81EA\u5B9A\u4E49\u914D\u7F6E\u7EE7\u7EED\u5206\u53C9"},{value:"rename",label:"\u91CD\u547D\u540D"},{value:"delete",label:"\u5220\u9664",danger:!0}],ut=Rt(t.host.document,{title:dt(W),backLabel:"\u8FD4\u56DE\u4E0A\u4E00\u7EA7",backIconOnly:!0,layerClass:"tt-prompt-dialog-layer",signal:c.signal,groups:[{actions:rt}]});lt(t.host.document,m);let G=await ut;if(!d||!G)return;if(G==="__back")continue;let J=it(v);if(G==="copy"||G==="rename"){let H=mt(t.host.document,{title:G==="copy"?"\u590D\u5236\u914D\u7F6E":"\u91CD\u547D\u540D\u914D\u7F6E",layerClass:"tt-prompt-dialog-layer",signal:c.signal,fields:[{label:"\u540D\u79F0",value:dt(W)+(G==="copy"?" \u526F\u672C":""),maxLength:80}]});lt(t.host.document,m);let x=await H;if(!d||!x?.[0]?.trim())return;if(G==="copy"){let y=typeof u=="function"?u(F):"prompt-";J=Dt(W,r,x[0],{idPrefix:y})}else J.promptProfiles.items.find(y=>y.id===F).name=x[0].trim()}else if(G==="delete"){let H=st(t.host.document,{title:"\u5220\u9664\u914D\u7F6E",message:`\u5220\u9664\u201C${dt(W)}\u201D\uFF1F${v.promptProfiles.activeId===F?"\u5C06\u6539\u7528\u5B98\u65B9\u9ED8\u8BA4\u3002":""}`,confirmText:"\u5220\u9664",danger:!0,layerClass:"tt-prompt-dialog-layer",signal:c.signal});if(lt(t.host.document,m),!await H||!d)return;J.promptProfiles.activeId===F&&(J=vt(J,r,"official")),J.promptProfiles.items=J.promptProfiles.items.filter(x=>x.id!==F)}await L(J,{op:"catalog",action:G,targetProfileId:F})&&(p(),G!=="rename"&&s?.());return}}),"openManager");return{dispose(){d=!1,ne(S,{restoreFocus:!1,notify:!1}),c.abort(),l=!1,$=null,w=null,S=null},leave(){return ne(S)?Promise.resolve(!1):E()},openManager:C,save(){if($)return $.promise.then(()=>{});let h=e(),k={op:"save-draft",targetProfileId:h?.promptProfiles?.activeId||"official"},m=a(v=>{v&&d&&!c.signal.aborted&&(t.notifications.success("\u914D\u7F6E\u5DF2\u4FDD\u5B58"),p())},"done"),z=j(h,k);return z&&typeof z.then=="function"?z.then(m):(m(z),Promise.resolve())},discard(){if($){t.notifications.warning?.("\u6B63\u5728\u4FDD\u5B58\u914D\u7F6E\uFF0C\u8BF7\u7B49\u5F85\u5F53\u524D\u4FDD\u5B58\u5B8C\u6210");return}let h=e(),k=h?.promptProfiles?.activeId||"official",m=it(tt(h,r));n(it(o()),{discarded:!0,discardedProfileId:k,discardedPayload:m}),p(),s?.()},bind(h,{fieldsSelector:k=""}={}){c.signal.aborted&&(c=new AbortController),d=!0,S=h;let m=h.querySelector(".tt-prompt-profile");if(!m)return;let z=e().promptProfiles?.activeId==="official";h.querySelectorAll("[data-oracle-recipe] input, [data-oracle-recipe] select, [data-oracle-recipe] textarea, [data-oracle-recipe] button, [data-prompt-save-dock] button"+(k?`, ${k}`:"")).forEach(v=>{z&&(v.disabled=!0)}),m.querySelector("[data-prompt-manage]").onclick=()=>C({anchor:h})}}}a(kr,"createPromptWorkspace");function zr(t,r){let o=[...t.querySelectorAll("[data-recipe-detail]")].find(e=>e.dataset.recipeDetail===r);o&&(o.open=!0,o.querySelector("summary")?.focus(),o.scrollIntoView?.({block:"center"}))}a(zr,"openPromptNode");var de=a(t=>t?"checked":"","checked"),se=a(t=>t?"selected":"","selected"),gt=new WeakMap,zt=a(t=>t?.content||"\uFF08\u5F53\u524D\u4E3A\u7A7A\uFF09","previewText");function V(t,r,o,e){t?.addEventListener&&(t.addEventListener(r,o),e.addEventListener("abort",()=>t.removeEventListener(r,o),{once:!0}))}a(V,"listen");function Ne(t,r,o){let e=(t?.options||[]).find(i=>i.key===r);if(!e||e.type!=="select")return"";let n=(e.values||[]).find(i=>typeof i=="string"?i===o:i.value===o);return n?typeof n=="string"?n:n.scopeLabel||n.label||n.value:""}a(Ne,"optionDisplayLabel");function me(t,r){if(!t||t.type!=="select")return"";let o=(t.values||[]).find(e=>typeof e=="string"?e===r:e.value===r);return typeof o=="object"&&o?.description?o.description:""}a(me,"optionDescription");function Oe(t){let r=t?.statusBanner;if(!r?.text)return'<div class="tt-oracle-recipe-status-banner" data-recipe-node-status-banner hidden></div>';let o=r.kind==="warning"?"warning":"info";return`<div class="tt-oracle-recipe-status-banner ${o}" data-recipe-node-status-banner role="${o==="warning"?"alert":"status"}">${f(r.text)}</div>`}a(Oe,"renderStatusBanner");function xe(t,r,o=null){return`${t.type==="text"?"\u666E\u901A\u6587\u672C":t.type==="protected"?"\u53D7\u4FDD\u62A4\u534F\u8BAE":r?.kindLabel||"\u8D44\u6599\u8282\u70B9"} \xB7 ${t.role}${o?` \xB7 ~${o.estimatedTokens.toLocaleString()}t`:""}`}a(xe,"nodeMetaText");function ge(t,r,o=0){return t.kind==="success"?r:`${t.text}${o?` \xB7 \u88C1\u526A ${o} \u6761`:""}${r?` \xB7 ${r}`:""}`}a(ge,"formatNodeStatusText");function ue(t){return(t?.sections||[]).map(r=>`<details data-recipe-preview-node="${f(r.id)}" class="${r.omitted?"omitted":""}"><summary><span>${r.protected?"\u{1F512} ":""}${f(r.title)}</span><small>${r.omitted?"\u672A\u53D1\u9001":`${f(r.role)} \xB7 \u7EA6 ${r.estimatedTokens.toLocaleString()} tokens`}${r.scopeLabel?` \xB7 \u89C4\u5219\u8303\u56F4\uFF1A${f(r.scopeLabel)}`:""}${r.trimmedCount?` \xB7 \u88C1\u6389 ${r.trimmedCount} \u6761`:""}</small></summary><pre></pre></details>`).join("")}a(ue,"renderPreview");function Ie(t,r){return(r?.options||[]).map(o=>{let e=t.options?.[o.key];if(o.type==="select"){let n=(o.values||[]).some(p=>typeof p=="object"&&p.description),i=n?me(o,e):"";return`<label><span>${f(o.label)}</span><select data-recipe-option="${f(o.key)}">${o.values.map(p=>{let s=typeof p=="string"?{value:p,label:p}:p;return`<option value="${f(s.value)}" ${se(e===s.value)}>${f(s.label)}</option>`}).join("")}</select>${n?`<small class="tt-oracle-recipe-option-help" data-recipe-option-help="${f(o.key)}">${f(i)}</small>`:""}</label>`}return o.type==="number"?`<label><span>${f(o.label)}</span><input data-recipe-option="${f(o.key)}" type="number" min="${o.min??""}" max="${o.max??""}" value="${f(e)}"><small>${f(o.help||"")}</small></label>`:`<label class="tt-oracle-recipe-checkbox"><input data-recipe-option="${f(o.key)}" type="checkbox" ${de(e)}><span>${f(o.label)}</span></label>`}).join("")}a(Ie,"renderOptions");function ve(t,r=null,o=null){return o?.scopeLabel?`\u8303\u56F4\uFF1A${o.scopeLabel}`:t.options?.mode&&t.options.mode!=="off"?`\u8303\u56F4\uFF1A${Ne(r,"mode",t.options.mode)||t.options.mode}`:t.source==="main-chat"&&Number.isFinite(Number(t.options?.depth))?`\u8303\u56F4\uFF1A${Number(t.options.depth)<0?"\u5168\u90E8\u804A\u5929":`${Number(t.options.depth)} \u6761`}`:""}a(ve,"recipeNodeScope");function Be(t,r){return r.length<2?`<div class="tt-oracle-recipe-value"><span>Role</span><strong>${f(t.role)}</strong></div>`:`<label class="tt-oracle-recipe-role"><span>Role</span><select data-recipe-role>${r.map(o=>`<option value="${o}" ${se(t.role===o)}>${o}</option>`).join("")}</select></label>`}a(Be,"renderRoleControl");function Fe({node:t,source:r}){let o=[];return t.type==="text"&&o.push(`<button type="button" data-recipe-duplicate>${et("copy")}<span>\u590D\u5236\u8282\u70B9</span></button>`),t.type!=="protected"&&r?.removable!==!1&&o.push(`<button type="button" class="danger" data-recipe-remove>${et("trash")}<span>\u5220\u9664\u8282\u70B9</span></button>`),o.length?`<footer class="tt-oracle-recipe-node-actions" aria-label="\u8282\u70B9\u64CD\u4F5C">${o.join("")}</footer>`:""}a(Fe,"renderNodeActions");function be({node:t,source:r,built:o,renderSourceTools:e=null}){let n=r?.allowedRoles||["system","user","assistant"],i=!!r?.fixed,p=o?.sections?.find(s=>s.id===t.id)||null;return`${t.type==="text"?`<label><span>\u6807\u9898</span><input data-recipe-title value="${f(t.title)}"></label><label><span>\u6B63\u6587</span><textarea data-recipe-content rows="7">${f(t.content)}</textarea></label>`:`<p>${f(r?.description||"")}</p>${Ie(t,r)}${e?.(t,o)||""}${Oe(p)}<label><span>\u672C\u8F6E\u5B9E\u9645\u5185\u5BB9</span><pre data-recipe-material></pre></label>${t.type==="protected"?"<small>\u6B64\u8282\u70B9\u662F\u5E94\u7528\u6210\u7ACB\u6240\u9700\u7684\u4E1A\u52A1\u8F93\u5165\u6216\u673A\u5668\u534F\u8BAE\uFF0C\u56E0\u6B64\u4E0D\u80FD\u5173\u95ED\u3001\u5220\u9664\u6216\u6539\u5199\u6B63\u6587\u3002</small>":""}`}${Be(t,n)}${i?"<small>\u56FA\u5B9A\u4F4D\u7F6E\uFF0C\u4E0D\u53EF\u79FB\u52A8\u3002</small>":""}${Fe({node:t,source:r})}`}a(be,"renderNodeBodyInner");function He({recipe:t,definition:r,built:o,dirty:e=!1,label:n="Prompt \u914D\u7F6E",workspace:i=!1,readonly:p=!1,renderSourceTools:s=null}){let g=new Map((r?.sources||[]).map(l=>[l.id,l])),u=new Map((o?.sections||[]).map(l=>[l.id,l])),b=(t?.nodes||[]).map((l,c)=>{let w=g.get(l.source),S=u.get(l.id),$=!!w?.fixed,P=l.type!=="protected"&&!$,j=At(t,r,l.id,"up"),L=At(t,r,l.id,"down"),N=S?.warning||S?.status||w?.status||(l.type==="text"?"\u666E\u901A\u6587\u672C":w?.description||"\u5B9E\u65F6\u8D44\u6599"),E=wt(S||{enabled:l.enabled,status:N}),O=ve(l,w,S),C=ge(E,O,S?.trimmedCount);return`<article class="tt-oracle-recipe-node ${l.enabled?"":"disabled"} ${l.type==="protected"?"protected":""}" data-recipe-node="${f(l.id)}">
      <details data-recipe-detail="${f(l.id)}"><summary><header>
        <span class="tt-oracle-recipe-index" aria-label="\u7B2C ${c+1} \u4E2A\u8282\u70B9">${c+1}</span>
        <div class="tt-oracle-recipe-copy"><strong data-recipe-node-title>${f(l.title)}</strong><small data-recipe-node-meta>${f(xe(l,w,S))}</small><span class="tt-oracle-recipe-status ${E.kind}" data-recipe-scope="${f(O)}" ${E.kind==="success"&&!O?"hidden":""}>${f(C)}</span></div>
        <div class="tt-oracle-recipe-controls">${P?`<button type="button" class="tt-oracle-recipe-move" data-recipe-move="up" aria-label="\u4E0A\u79FB ${f(l.title)}" title="\u4E0A\u79FB" ${j?"":"disabled"}>${et("up")}</button><button type="button" class="tt-oracle-recipe-move" data-recipe-move="down" aria-label="\u4E0B\u79FB ${f(l.title)}" title="\u4E0B\u79FB" ${L?"":"disabled"}>${et("down")}</button>`:""}${l.type==="protected"||w?.disableable===!1?'<span class="tt-oracle-recipe-fixed" aria-label="\u7CFB\u7EDF\u534F\u8BAE\u8282\u70B9\u5DF2\u542F\u7528">\u2713</span>':`<label class="tt-oracle-recipe-toggle" aria-label="${l.enabled?"\u505C\u7528":"\u542F\u7528"}\u8282\u70B9"><input data-recipe-toggle type="checkbox" ${de(l.enabled)}><span aria-hidden="true"></span></label>`}<span class="tt-oracle-recipe-chevron" aria-hidden="true">\u203A</span></div>
      </header></summary>
        <div class="tt-oracle-recipe-node-body">
          ${be({node:l,source:w,built:o,renderSourceTools:s})}
        </div>
      </details>
    </article>`}).join(""),d=Wt(t,r);return`<section class="tt-oracle-recipe" data-oracle-recipe="${f(r.id)}" data-workspace="${i}" data-readonly="${p}">
    <header class="tt-oracle-recipe-head"><div><strong>${f(n)}</strong><small>\u4ECE\u4E0A\u5230\u4E0B\u5373\u672C\u8F6E\u63D0\u4F9B\u7ED9\u6A21\u578B\u7684\u987A\u5E8F</small></div><div class="tt-oracle-recipe-head-tools"><span data-recipe-total>${o?`\u7EA6 ${o.estimatedTokens.toLocaleString()} tokens`:"\u672C\u5730\u9884\u89C8"}</span><div class="tt-oracle-recipe-add-control"><button type="button" data-recipe-add-toggle aria-expanded="false" aria-label="\u6DFB\u52A0\u8282\u70B9" title="\u6DFB\u52A0\u8282\u70B9">${et("plus")}</button><div class="tt-oracle-recipe-add-menu" data-recipe-add-menu hidden><button type="button" data-recipe-add-text>\u6587\u672C\u8282\u70B9</button>${d.map(l=>`<button type="button" data-recipe-add-source="${f(l.id)}">${f(l.title)}</button>`).join("")}</div></div></div></header>
    <details class="tt-oracle-recipe-warnings" data-recipe-warnings hidden><summary data-recipe-warning-summary></summary><div data-recipe-warning-list></div></details>
    <div class="tt-oracle-recipe-list">${b}</div>
    <footer class="tt-prompt-save-dock" data-prompt-save-dock data-dirty="${e}" data-readonly="${p}"><span data-recipe-dirty><i aria-hidden="true"></i><span data-recipe-dirty-text>${e?"\u6709\u672A\u4FDD\u5B58\u4FEE\u6539":"\u2713 \u5DF2\u4FDD\u5B58"}</span></span><div data-recipe-save-actions ${e?"":"hidden"}><button type="button" data-recipe-reset ${p||!e?"disabled":""}>${i?"\u653E\u5F03\u4FEE\u6539":"\u6062\u590D\u5B98\u65B9\u9ED8\u8BA4"}</button><button type="button" class="primary" data-recipe-save ${p||!e?"disabled":""}>\u4FDD\u5B58\u914D\u7F6E</button></div></footer>
    ${i?"":`<details class="tt-oracle-recipe-preview" open><summary><span>\u5B9E\u9645 Prompt \u9884\u89C8</span><small data-recipe-participating>${o?.sections?.filter(l=>!l.omitted).length||0} \u4E2A\u53C2\u4E0E\u8282\u70B9 \xB7 \u603B\u8BA1\u7EA6 ${o?.estimatedTokens?.toLocaleString?.()||0} tokens</small></summary><div data-recipe-preview-list>${ue(o)}</div></details>`}
  </section>`}a(He,"renderOracleRecipeEditor");function Et(t,r){return[...t.root.querySelectorAll("[data-recipe-node]")].find(o=>o.dataset.recipeNode===r)||null}a(Et,"getNodeElement");function St(t,r,o=null){return t.panel?.nodeId===r?t.panel.body:(o||Et(t,r))?.querySelector(".tt-oracle-recipe-node-body")||null}a(St,"getNodeBody");function jt(t,r,o=null){let e=t.recipe?.nodes?.find(l=>l.id===r),n=Et(t,r);if(!e||!n)return;let i=t.catalog.get(e.source),p=o||t.built?.sections?.find(l=>l.id===r)||null,s=n.querySelector("[data-recipe-node-title]");s&&(s.textContent=e.title);let g=xe(e,i,p),u=n.querySelector("[data-recipe-node-meta]");u&&(u.textContent=g);let b=n.querySelector(".tt-oracle-recipe-status");if(b){let l=p?.warning||p?.status||i?.status||(e.type==="text"?"\u666E\u901A\u6587\u672C":i?.description||"\u5B9E\u65F6\u8D44\u6599"),c=wt(p||{enabled:e.enabled,status:l}),w=ve(e,i,p);b.dataset.recipeScope=w,b.hidden=c.kind==="success"&&!w,b.textContent=ge(c,w,p?.trimmedCount),b.className=`tt-oracle-recipe-status ${c.kind}`}let d=St(t,r,n);if(d){if(i?.options?.length)for(let c of i.options){if(c.type!=="select")continue;let w=d.querySelector(`[data-recipe-option-help="${c.key}"]`);w&&(w.textContent=me(c,e.options?.[c.key]))}let l=d.querySelector("[data-recipe-node-status-banner]");if(l){let c=p?.statusBanner;if(c?.text){let w=c.kind==="warning"?"warning":"info";l.hidden=!1,l.className=`tt-oracle-recipe-status-banner ${w}`,l.setAttribute("role",w==="warning"?"alert":"status"),l.textContent=c.text}else l.hidden=!0,l.className="tt-oracle-recipe-status-banner",l.removeAttribute("role"),l.textContent=""}}if(t.panel?.nodeId===r){let l=t.panel.controller.surface,c=l.querySelector(".tt-prompt-detail-title strong");c&&(c.textContent=e.title);let w=l.querySelector(".tt-prompt-detail-title small");w&&(w.textContent=g)}}a(jt,"syncNodeChrome");function Ft(t,r){!r||!t||t.querySelectorAll("input,select,textarea,button").forEach(o=>{o.hasAttribute("data-workspace-action")||(o.disabled=!0)})}a(Ft,"applyReadonlyToBody");function Bt(t){if(t?.bodyChoices)for(let r of t.bodyChoices.values())r.closeAll({focus:!1})}a(Bt,"closeAllChoiceSelects");function fe(t,r){let o=t?.bodyChoices?.get(r);o&&(o.destroy(),t.bodyChoices.delete(r))}a(fe,"destroyNodeChoiceSelects");function he(t){if(t?.bodyChoices){for(let r of t.bodyChoices.values())r.destroy();t.bodyChoices.clear()}}a(he,"destroyAllChoiceSelects");function we(t,r,o){fe(t,r),o&&t.bodyChoices.set(r,ae(o))}a(we,"mountNodeChoiceSelects");function _e(t,r,{focusSelector:o=""}={}){let e=t.recipe?.nodes?.find(b=>b.id===r),n=Et(t,r),i=St(t,r,n);if(!e||!i)return;let p=t.catalog.get(e.source),s=i.scrollTop||0,g=t.buildPreview?.()||t.built;g&&(t.built=g),fe(t,r),i.innerHTML=be({node:e,source:p,built:g,renderSourceTools:t.renderSourceTools}),Ft(i,t.root.dataset.readonly==="true"),we(t,r,i);let u=i.querySelector("[data-recipe-material]");if(u&&(n?.querySelector("details")?.open||t.panel?.nodeId===r)&&(u.textContent=zt(g?.sections?.find(b=>b.id===r))),i.scrollTop=s,o){let b=i.querySelector(o);(b?.closest?.(".tt-choice")?.querySelector?.(".tt-choice-trigger")||b)?.focus?.({preventScroll:!0})}}a(_e,"replaceNodeBody");function We(t,r,o,{emit:e,isCurrent:n}){if(!o)return;let i=t.lifetime.signal;V(o,"input",p=>{if(!n())return;let s=p.target;!s||!o.contains(s)||(s.hasAttribute?.("data-recipe-title")?e({type:"patch",nodeId:r,patch:{title:s.value}}):s.hasAttribute?.("data-recipe-content")&&e({type:"patch",nodeId:r,patch:{content:s.value}}))},i),V(o,"change",p=>{if(!n())return;let s=p.target;if(!(!s||!o.contains(s))){if(s.hasAttribute?.("data-recipe-role")){e({type:"set-role",nodeId:r,role:s.value});return}if(s.hasAttribute?.("data-recipe-option")){let g=s.dataset.recipeOption,u=t.recipe.nodes.find(d=>d.id===r),b=s.type==="checkbox"?s.checked:s.type==="number"?Number(s.value):s.value;e({type:"patch-source",nodeId:r,optionKey:g,patch:{options:{...u?.options,[g]:b}}})}}},i),V(o,"click",p=>{if(!n())return;let s=p.target?.closest?.("[data-recipe-duplicate]");if(s&&o.contains(s)){e({type:"duplicate",nodeId:r});return}let g=p.target?.closest?.("[data-recipe-remove]");g&&o.contains(g)&&e({type:"remove",nodeId:r})},i)}a(We,"bindNodeBody");function kt(t,{keepExpanded:r=!1}={}){let o=t.panel;o&&(Bt(t),o.keepExpanded=r,o.controller.close({restoreFocus:!r}))}a(kt,"closeResponsivePanel");function It(t,r,o,e){if(yt(t.root)==="wide")return!1;if(t.panel?.nodeId===e)return t.panel.controller.applyMode(),!0;kt(t);let i=o.querySelector(".tt-oracle-recipe-node-body");if(!i)return!1;Bt(t),Ft(i,t.root.dataset.readonly==="true");let p=i.querySelector("[data-recipe-material]");p&&(p.textContent=zt(t.built?.sections?.find(S=>S.id===e)));let g=t.container.ownerDocument.createComment(`recipe-detail:${e}`);i.before(g);let u=r.querySelector("[data-recipe-node-title]")?.textContent||"Prompt \u8282\u70B9",b=r.querySelector("[data-recipe-node-meta]")?.textContent||"",d=t.root.closest(".tt-prompt-scroll"),l=d?.scrollTop||0,c=null,w=Ot(t.container,{backLabel:"\u8FD4\u56DE Prompt \u914D\u7F6E",backIconOnly:!0,eyebrow:"\u8282\u70B9\u8BE6\u60C5",title:u,meta:[b],layerClass:"tt-oracle-recipe-detail-layer",surfaceClass:"tt-oracle-recipe-detail",restoreTarget:o.querySelector("summary"),observeResize:!1,modeResolver:yt,onClose(){c&&(Bt(t),t.panel=null,c.placeholder.parentNode?c.placeholder.replaceWith(c.body):c.body.remove(),t.dock&&c.workspace.append(t.dock),c.keepExpanded||(t.panelClosing=!0,c.details.open=!1,t.panelClosing=!1,t.expanded.delete(c.nodeId)),c.scrollOwner?.isConnected&&(c.scrollOwner.scrollTop=c.scrollTop))}});return w?(w.layer.dataset.promptDetailPanel=e,w.surface.append(i),t.dock?.isConnected&&(w.surface.append(t.dock),t.dock.removeAttribute("inert"),t.dock.removeAttribute("aria-hidden")),c={body:i,details:o,element:r,nodeId:e,placeholder:g,workspace:w.workspace,controller:w,keepExpanded:!1,scrollOwner:d,scrollTop:l},t.panel=c,!0):(g.replaceWith(i),!1)}a(It,"openResponsivePanel");function ye(t,r){if(t.dirty=!!r,!t.dock)return;let o=t.root.dataset.readonly==="true",e=t.dock.querySelector("[data-recipe-dirty]");if(e){let i=e.querySelector("[data-recipe-dirty-text]");i&&(i.textContent=t.dirty?"\u6709\u672A\u4FDD\u5B58\u4FEE\u6539":"\u2713 \u5DF2\u4FDD\u5B58")}t.dock.dataset.dirty=String(t.dirty);let n=t.dock.querySelector("[data-recipe-save-actions]");n&&(n.hidden=!t.dirty),t.dock.querySelectorAll("button").forEach(i=>{i.disabled=o||!t.dirty})}a(ye,"updateDockState");function Ve(t,r={}){let o=gt.get(t),e=t.querySelector("[data-oracle-recipe]"),n=!!(o&&e&&o.root===e);if(o&&(clearTimeout(o.timer),o.observer?.disconnect(),o.lifetime.abort(),he(o),kt(o,{keepExpanded:!0}),n||o.dock?.remove()),!e)return;let{definition:i,onChange:p,onSave:s,onReset:g,buildPreview:u}=r,b=o?.definitionId===i.id?o.expanded:new Set,d={root:e,recipe:r.recipe,definition:i,catalog:new Map((i?.sources||[]).map(m=>[m.id,m])),definitionId:i.id,container:t,expanded:b,built:null,dirty:!!r.dirty,timer:null,panel:null,panelClosing:!1,bodyChoices:new Map,workspaceActions:r.workspaceActions||null,renderSourceTools:r.renderSourceTools||null,buildPreview:u||null,observer:null,lifetime:new AbortController,dock:e.querySelector("[data-prompt-save-dock]")||(n?o.dock:null)};gt.set(t,d);let l=t.querySelector(".tt-oracle-settings")||t;d.dock&&l.append(d.dock);let c=a(()=>gt.get(t)===d&&t.contains(e),"current"),w=a(()=>{let m=e.closest(".tt-prompt-scroll")||e.parentElement,z=m?.scrollTop||0;e.outerHTML=He({recipe:d.recipe,definition:i,built:u?.(),dirty:!0,workspace:e.dataset.workspace==="true",readonly:e.dataset.readonly==="true",renderSourceTools:r.renderSourceTools}),Ve(t,{...r,recipe:d.recipe,dirty:!0}),m&&(m.scrollTop=z)},"redraw"),S=a(()=>{clearTimeout(d.timer),c()&&ce(t,u?.(),!0)},"updatePreview"),$=a(()=>{clearTimeout(d.timer),d.timer=setTimeout(S,120)},"schedulePreview"),P=a(m=>{if(e.dataset.readonly==="true")return;let z=new Set(d.recipe.nodes.map(v=>v.id));if(d.recipe=Vt(d.recipe,i,m),m.type==="add-text"||m.type==="add-source"){let v=d.recipe.nodes.find(T=>!z.has(T.id));v&&(d.expanded.clear(),d.expanded.add(v.id))}if(m.type==="remove"&&d.expanded.delete(m.nodeId),p?.(d.recipe,m),ye(d,!0),!!c()){if(m.type==="patch"){jt(d,m.nodeId),$();return}if(m.type==="set-role"){let v=d.recipe.nodes.find(A=>A.id===m.nodeId),q=St(d,m.nodeId)?.querySelector("[data-recipe-role]");if(v&&q&&q.value!==v.role)try{q.value=v.role}catch{}jt(d,m.nodeId),$();return}if(m.type==="patch-source"){let v=d.recipe.nodes.find(A=>A.id===m.nodeId),T=v?d.catalog.get(v.source):null,q=m.optionKey?(T?.options||[]).find(A=>A.key===m.optionKey):null;if(d.renderSourceTools&&q?.affectsTools)_e(d,m.nodeId,{focusSelector:`[data-recipe-option="${m.optionKey}"]`});else if(v&&m.optionKey){let K=St(d,m.nodeId)?.querySelector(`[data-recipe-option="${m.optionKey}"]`);K?.type==="number"&&K.value!==String(v.options?.[m.optionKey]??"")&&(K.value=String(v.options?.[m.optionKey]??""))}jt(d,m.nodeId),$();return}w()}},"emit"),j=d.lifetime.signal;e.querySelectorAll("[data-recipe-node]").forEach(m=>{let z=m.dataset.recipeNode;V(m.querySelector("[data-recipe-toggle]"),"change",()=>{c()&&P({type:"toggle",nodeId:z})},j),V(m.querySelector("[data-recipe-toggle]"),"click",q=>q.stopPropagation(),j),V(m.querySelector(".tt-oracle-recipe-toggle"),"click",q=>q.stopPropagation(),j),V(m.querySelector(".tt-oracle-recipe-fixed"),"click",q=>{q.preventDefault(),q.stopPropagation()},j),m.querySelectorAll("[data-recipe-move]").forEach(q=>{V(q,"click",A=>{A.preventDefault(),A.stopPropagation(),c()&&!q.disabled&&P({type:"move",nodeId:z,direction:q.dataset.recipeMove})},j)});let v=m.querySelector("[data-recipe-detail]"),T=v?.querySelector(".tt-oracle-recipe-node-body");We(d,z,T,{emit:P,isCurrent:c}),Ft(T,e.dataset.readonly==="true"),we(d,z,T),d.expanded.has(z)&&(v.open=!0),V(v,"toggle",()=>{if(!c())return;if(v.open){for(let A of e.querySelectorAll("[data-recipe-detail]"))A!==v&&(A.open=!1);if(d.expanded.clear(),d.expanded.add(z),It(d,m,v,z))return}else d.panel?.nodeId===z&&!d.panelClosing&&kt(d),d.expanded.delete(z);let q=v.querySelector("[data-recipe-material]");q&&(q.textContent=v.open?zt(d.built?.sections?.find(A=>A.id===z)):"")},j),v.open&&It(d,m,v,z)});let L=e.querySelector("[data-recipe-add-toggle]"),N=e.querySelector("[data-recipe-add-menu]"),E,O=a(()=>{E?.(),E=null,!(!N||!L)&&(N.hidden=!0,L.setAttribute("aria-expanded","false"))},"closeAddMenu");V(L,"click",m=>{if(!c())return;m.stopPropagation();let z=N.hidden;N.hidden=!z,L.setAttribute("aria-expanded",String(z)),z?E=ft(N,L):O()},j),V(N,"click",m=>m.stopPropagation(),j),j.addEventListener("abort",O,{once:!0}),V(e.ownerDocument,"pointerdown",m=>{m.target.closest?.(".tt-oracle-recipe-add-control")||O()},j),V(e.ownerDocument,"keydown",m=>{m.key==="Escape"&&N&&!N.hidden&&(m.preventDefault(),O(),L?.focus())},j),V(e.querySelector("[data-recipe-add-text]"),"click",()=>{c()&&(O(),P({type:"add-text",node:{title:"\u65B0\u6587\u672C\u89C4\u5219",content:""}}))},j),e.querySelectorAll("[data-recipe-add-source]").forEach(m=>V(m,"click",()=>{c()&&(O(),P({type:"add-source",source:m.dataset.recipeAddSource}))},j)),V(d.dock?.querySelector("[data-recipe-save]"),"click",()=>{c()&&(S(),r.workspaceActions?r.workspaceActions.save():s?.())},j),V(d.dock?.querySelector("[data-recipe-reset]"),"click",()=>{if(c()){if(r.workspaceActions){r.workspaceActions.discard();return}d.recipe=_t(i),g?.(d.recipe),c()&&w()}},j),e.dataset.readonly==="true"&&(e.querySelectorAll("input,select,textarea,button").forEach(m=>{m.hasAttribute("data-workspace-action")||(m.disabled=!0)}),d.dock?.querySelectorAll("button").forEach(m=>{m.disabled=!0}));let C=e.ownerDocument.defaultView?.ResizeObserver,h=yt(e),k=a(()=>{if(!c())return;let m=yt(e);if(m===h)return;h=m;let z=d.panel?.nodeId||[...d.expanded][0];if(!z)return;let v=Et(d,z),T=v?.querySelector("[data-recipe-detail]");T&&(m==="wide"?(kt(d,{keepExpanded:!0}),T.open=!0):d.panel||It(d,v,T,z))},"resize");C&&(d.observer=new C(k),d.observer.observe(e.closest(".tt-oracle-settings")||e)),V(e.ownerDocument.defaultView,"resize",k,j),u&&ce(t,u(),r.dirty??!1)}a(Ve,"bindOracleRecipeEditor");function ce(t,r,o=!0){let e=gt.get(t);if(!e||!t.contains(e.root)||!r)return;e.built=r,ye(e,o);let n=e.root;n.querySelector("[data-recipe-total]").textContent=`\u7EA6 ${r.estimatedTokens.toLocaleString()} tokens`;let i=n.querySelector("[data-recipe-warnings]");i.hidden=!r.warnings?.length,i.querySelector("[data-recipe-warning-summary]").textContent=`\u26A0 \u672C\u8F6E\u4E0A\u4E0B\u6587\u5B58\u5728 ${r.warnings?.length||0} \u9879\u9700\u8981\u6CE8\u610F`,i.querySelector("[data-recipe-warning-list]").innerHTML=(r.warnings||[]).map(g=>`<p>${f(g)}</p>`).join("");for(let g of n.querySelectorAll("[data-recipe-node]")){let u=g.dataset.recipeNode,b=r.sections.find(c=>c.id===u);if(!b)continue;jt(e,u,b);let l=St(e,u,g)?.querySelector("[data-recipe-material]");l&&(g.querySelector("details")?.open||e.panel?.nodeId===u)&&(l.textContent=zt(b))}if(!n.querySelector("[data-recipe-participating]"))return;n.querySelector("[data-recipe-participating]").textContent=`${r.sections.filter(g=>!g.omitted).length} \u4E2A\u53C2\u4E0E\u8282\u70B9 \xB7 \u603B\u8BA1\u7EA6 ${r.estimatedTokens.toLocaleString()} tokens`;let p=n.querySelector("[data-recipe-preview-list]"),s=new Set([...p.querySelectorAll("details[open]")].map(g=>g.dataset.recipePreviewNode));p.innerHTML=ue(r),p.querySelectorAll("details").forEach(g=>{let u=g.dataset.recipePreviewNode,b=a(()=>{g.querySelector("pre").textContent=g.open?zt(r.sections.find(d=>d.id===u)):""},"show");s.has(u)&&(g.open=!0),b(),g.addEventListener("toggle",b)})}a(ce,"refreshOracleRecipeEditor");function Tr(t){let r=gt.get(t);r&&(clearTimeout(r.timer),r.observer?.disconnect(),r.lifetime.abort(),he(r),kt(r,{keepExpanded:!0}),r.dock?.remove()),gt.delete(t)}a(Tr,"disposeOracleRecipeEditor");var ke=String.raw`
.tt-advisor-provider-host{display:flex;flex-direction:column;min-width:0;min-height:0;height:100%;overflow:hidden}
.tt-advisor-provider{--tt-provider-ok:#4f9d73;--tt-provider-busy:#c98938;--tt-provider-error:#c0473f;position:relative;z-index:20;flex:none;container:tt-advisor-provider/inline-size;padding:0 0 8px;color:var(--tt-text)}
.tt-advisor-provider *{box-sizing:border-box}
.tt-advisor-provider button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}
.tt-advisor-provider button:disabled{cursor:not-allowed;opacity:.45}
.tt-advisor-provider button:focus-visible{outline:2px solid var(--app-accent,#a65332);outline-offset:1px}
.tt-advisor-provider-bar{display:flex;align-items:center;gap:8px;min-width:0;min-height:36px}
.tt-advisor-provider-segment{display:inline-flex;flex:none;gap:2px;padding:3px;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-panel,transparent)}
.tt-advisor-provider-segment>button{min-width:52px;min-height:28px;padding:0 12px;border:0;border-radius:8px;background:transparent;color:var(--tt-muted);font-size:12px;line-height:1;white-space:nowrap;transition:background .15s,color .15s}
.tt-advisor-provider-segment>button.active{background:var(--tt-card);color:var(--tt-text);font-weight:650;box-shadow:0 0 0 1px var(--tt-line),0 1px 3px rgba(0,0,0,.12)}
.tt-advisor-provider-segment>button:disabled{opacity:1}
.tt-advisor-provider-status{display:inline-flex;flex:1;align-items:center;gap:6px;min-width:0;color:var(--tt-muted);font-size:11.5px}
.tt-advisor-provider-status>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-advisor-provider-status>i{flex:none;width:7px;height:7px;border-radius:50%;background:var(--tt-muted);opacity:.7}
.tt-advisor-provider[data-provider-tone="ok"] .tt-advisor-provider-status>i{background:var(--tt-provider-ok);opacity:1}
.tt-advisor-provider[data-provider-tone="busy"] .tt-advisor-provider-status>i{background:var(--tt-provider-busy);opacity:1;animation:tt-advisor-provider-pulse 1.2s ease-in-out infinite}
.tt-advisor-provider[data-provider-tone="error"] .tt-advisor-provider-status>i{background:var(--tt-provider-error);opacity:1}
.tt-advisor-provider[data-provider-tone="error"] .tt-advisor-provider-status{color:var(--tt-provider-error)}
@keyframes tt-advisor-provider-pulse{50%{opacity:.35}}
.tt-advisor-provider-icon{position:relative;display:grid;place-items:center;flex:none;width:34px;height:34px;padding:0;border:1px solid transparent;border-radius:10px;background:transparent;color:var(--tt-muted);font-size:17px;line-height:1}
.tt-advisor-provider-icon:not(:disabled):hover,.tt-advisor-provider-icon[aria-expanded="true"]{border-color:var(--tt-line);background:var(--tt-panel,var(--tt-card));color:var(--tt-text)}
.tt-advisor-provider-icon[data-has-drafts="true"]::after{content:"";position:absolute;top:5px;right:5px;width:6px;height:6px;border-radius:50%;background:var(--tt-provider-busy)}
.tt-advisor-provider-more{position:relative;flex:none}
.tt-advisor-provider-menu{position:absolute;top:calc(100% + 6px);right:0;display:flex;flex-direction:column;gap:3px;width:min(264px,calc(100cqw - 4px));max-height:var(--tt-oracle-menu-space,none);overflow:auto;overscroll-behavior:contain;padding:6px;border:1px solid var(--tt-line);border-radius:14px;background:var(--tt-surface,var(--tt-card));box-shadow:var(--tt-window-shadow,0 14px 36px rgba(0,0,0,.18))}
.tt-advisor-provider-menu[hidden],.tt-advisor-provider-menu>button[hidden]{display:none}
.tt-advisor-provider-menu>button{display:flex;flex:none;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;width:100%;min-width:0;min-height:44px;padding:8px 11px;overflow-wrap:anywhere;border:0;border-radius:10px;background:transparent;text-align:left;transition:background .15s}
.tt-advisor-provider-menu>button:not(:disabled):hover{background:var(--tt-panel,var(--tt-hover))}
.tt-advisor-provider-menu>button>span{font-size:12.5px;font-weight:600;color:var(--tt-text)}
.tt-advisor-provider-menu>button>small{color:var(--tt-muted);font-size:11px;line-height:1.35}
.tt-advisor-provider-notices{display:flex;flex-direction:column;gap:6px;max-height:32vh;margin-top:8px;overflow:auto;overscroll-behavior:contain}
.tt-advisor-provider-notice{display:flex;align-items:center;gap:8px;padding:7px 8px 7px 11px;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-panel,var(--tt-card));font-size:12px}
.tt-advisor-provider-notice>p{flex:1;min-width:0;margin:0;line-height:1.45;overflow-wrap:anywhere}
.tt-advisor-provider-notice.danger{border-color:color-mix(in srgb,var(--tt-provider-error) 45%,var(--tt-line));background:color-mix(in srgb,var(--tt-provider-error) 7%,var(--tt-card));color:var(--tt-text)}
.tt-advisor-provider-notice>button,.tt-advisor-provider-report button{flex:none;min-height:32px;padding:0 10px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-card);font-size:11.5px;white-space:nowrap}
.tt-advisor-provider-report{padding:7px 11px;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-panel,var(--tt-card));font-size:12px;overflow-wrap:anywhere}
.tt-advisor-provider-report>summary{cursor:pointer;line-height:1.45}
.tt-advisor-provider-report>p{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0 0}
.tt-advisor-provider-report>button{margin-top:8px}
.tt-advisor-provider-body{min-width:0;min-height:0;flex:1;position:relative;display:flex;flex-direction:column;overflow:auto}
.tt-advisor-provider-body-pending{overflow:hidden!important}
.tt-advisor-provider-overlay{position:absolute;inset:0;z-index:15;display:grid;place-items:center;padding:16px;background:color-mix(in srgb,var(--tt-surface,var(--tt-card)) 74%,transparent);backdrop-filter:blur(2px);color:var(--tt-text);font-size:12.5px;font-weight:600;text-align:center}
.tt-advisor-provider-body>.tt-advisor{flex:1;min-height:0}
.tt-advisor-provider-body>.tt-empty,.tt-advisor-provider-body>.tt-error{padding:16px;overflow-wrap:anywhere}
.tt-advisor-provider-body>.tt-empty>button{min-height:38px;margin-top:10px;padding:0 14px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-card);color:var(--tt-text);font:inherit;font-size:12px;cursor:pointer}
@container tt-advisor-provider (max-width:440px){.tt-advisor-provider-bar{gap:6px}.tt-advisor-provider-segment>button{min-width:46px;padding:0 10px}.tt-advisor-provider-notice{flex-wrap:wrap}.tt-advisor-provider-notice>button{margin-left:auto}}
@container tt-advisor-provider (max-width:320px){.tt-advisor-provider-status>span{display:none}}
@container tt-advisor-provider (min-width:900px){.tt-advisor-provider-status{font-size:12px}}
`;var ze=String.raw`
/* Lorebook Manager is an independent Oracle application. Keep all selectors under .tt-lbm. */
.tt-lbm{
  --tt-oracle-accent:#4b6f8f;
  --tt-lbm-ok:#256c43;
  --tt-lbm-ok-bg:color-mix(in srgb,#3c9b68,var(--tt-oracle-surface) 87%);
  --tt-lbm-ok-border:color-mix(in srgb,#3c9b68,var(--tt-line) 45%);
  --tt-lbm-warn:#8a5612;
  --tt-lbm-warn-bg:color-mix(in srgb,#d38a2f,var(--tt-oracle-surface) 88%);
  --tt-lbm-warn-border:color-mix(in srgb,#d38a2f,var(--tt-line) 45%);
  --tt-lbm-danger:#a12f2a;
  --tt-lbm-danger-bg:color-mix(in srgb,#d9625a,var(--tt-oracle-surface) 90%);
  --tt-lbm-danger-border:color-mix(in srgb,#d9625a,var(--tt-line) 45%);
}
#tavern-toolbox-root[data-theme="dark"] .tt-lbm{
  --tt-oracle-accent:#7aa8d1;
  --tt-lbm-ok:#7ed9a1;
  --tt-lbm-ok-bg:color-mix(in srgb,#3c9b68,var(--tt-oracle-surface) 78%);
  --tt-lbm-ok-border:color-mix(in srgb,#6fd095,var(--tt-line) 45%);
  --tt-lbm-warn:#f4c06a;
  --tt-lbm-warn-bg:color-mix(in srgb,#d38a2f,var(--tt-oracle-surface) 78%);
  --tt-lbm-warn-border:color-mix(in srgb,#efb55a,var(--tt-line) 45%);
  --tt-lbm-danger:#ff948d;
  --tt-lbm-danger-bg:color-mix(in srgb,#d9625a,var(--tt-oracle-surface) 78%);
  --tt-lbm-danger-border:color-mix(in srgb,#ef7b73,var(--tt-line) 45%);
}
#tavern-toolbox-root[data-theme="dark"] .tt-lbm button.primary{border-color:#5a89b3;background:#3e6e99;color:#fff}
#tavern-toolbox-root[data-theme="ink"] .tt-lbm{
  --tt-oracle-accent:#204e66;
  --tt-lbm-ok:#17472a;
  --tt-lbm-warn:#694008;
  --tt-lbm-danger:#7d1c18;
}
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-stage,
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-safety,
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-card,
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-chat-card,
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-context,
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-content,
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-meta,
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-diff,
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-application,
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-source-selector{border-width:1.5px;box-shadow:none}

.tt-lbm-tabs{grid-template-columns:repeat(4,1fr)}
.tt-lbm-prompt{display:flex;flex-direction:column;gap:10px;min-width:0}
.tt-lbm-source-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:0 13px 11px}
.tt-lbm-source-options label{display:grid;grid-template-columns:20px minmax(0,1fr);align-items:start;gap:8px;min-height:36px;padding:9px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-raised)}
.tt-lbm-source-options input{width:18px;height:18px;margin:2px 0 0;accent-color:var(--tt-oracle-accent)}
.tt-lbm-source-options span{display:flex;flex-direction:column;gap:3px}
.tt-lbm-source-options strong{font-size:12px}
.tt-lbm-source-options small,.tt-lbm-prompt-source>p,.tt-lbm-preset>p{color:var(--tt-oracle-muted);font-size:11px;line-height:1.5}
.tt-lbm-prompt-source>p,.tt-lbm-preset>p{margin:0;padding:0 13px 11px}
.tt-lbm-prompt-editor>textarea{box-sizing:border-box;width:calc(100% - 26px);min-height:220px;resize:vertical;margin:0 13px;padding:10px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-raised);color:var(--tt-text);font:12px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace}
.tt-lbm-prompt-editor>footer,.tt-lbm-preset>footer{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 13px}
.tt-lbm-prompt-editor>footer small,.tt-lbm-preset>footer small{color:var(--tt-oracle-muted);font-size:11px;line-height:1.45}
.tt-lbm-preset-select{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:end;gap:8px;padding:0 13px 10px}
.tt-lbm-preset-select label{display:flex;flex-direction:column;gap:4px;color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-preset-select select{box-sizing:border-box;width:100%;min-width:0;height:36px;padding:5px 8px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:12px}
.tt-lbm-preset-rows{display:flex;flex-direction:column;max-height:min(48vh,430px);overflow:auto;border-top:1px solid var(--tt-line);border-bottom:1px solid var(--tt-line)}
.tt-lbm-preset-rows>label{display:grid;grid-template-columns:20px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:36px;padding:8px 11px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-raised)}
.tt-lbm-preset-rows>label:first-child{border-top:0}
.tt-lbm-preset-rows input{width:18px;height:18px;margin:0;accent-color:var(--tt-oracle-accent)}
.tt-lbm-preset-rows span{display:flex;flex-direction:column;gap:2px;min-width:0}
.tt-lbm-preset-rows strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px}
.tt-lbm-preset-rows small,.tt-lbm-preset-rows em{color:var(--tt-oracle-muted);font-size:11px;font-style:normal}

.tt-lbm-workbench,.tt-lbm-sources,.tt-lbm-detail{display:flex;flex-direction:column;gap:10px;min-width:0}
.tt-lbm-stage,.tt-lbm-safety,.tt-lbm-card,.tt-lbm-chat-card,.tt-lbm-context,.tt-lbm-content,.tt-lbm-meta,.tt-lbm-detail-empty{border:1px solid var(--tt-line);border-radius:14px;background:var(--tt-oracle-surface)}
.tt-lbm-stage{padding:18px}
.tt-lbm-stage>span{display:inline-flex;padding:4px 9px;border-radius:999px;background:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-oracle-surface) 85%);color:var(--tt-oracle-accent);font-size:11px;font-weight:750}
.tt-lbm-stage h2{margin:10px 0 7px;font-size:18px}
.tt-lbm-stage p,.tt-lbm-safety p,.tt-lbm-note{margin:0;color:var(--tt-oracle-muted);font-size:12px;line-height:1.6}
.tt-lbm-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.tt-lbm-stats article{display:flex;flex-direction:column;gap:3px;padding:12px;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-oracle-raised)}
.tt-lbm-stats strong{font-size:18px}
.tt-lbm-stats small{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-safety{padding:12px 13px;border-left:3px solid var(--tt-lbm-ok)}
.tt-lbm-safety strong{font-size:12px}
.tt-lbm-safety p{margin-top:5px}

.tt-lbm-chat-card{display:flex;min-height:280px;max-height:min(64vh,600px);overflow:hidden;flex:1 1 auto;flex-direction:column}
.tt-lbm-chat-card>header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 11px;border-bottom:1px solid var(--tt-line);background:var(--tt-oracle-subtle)}
.tt-lbm-chat-card>header label{display:flex;align-items:center;gap:7px;min-width:0;font-size:11px}
.tt-lbm-chat-card>header select{min-width:0;max-width:260px;height:36px;padding:4px 8px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:12px}
.tt-lbm-chat-card>header small{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-log{min-height:130px;flex:1 1 auto}
.tt-lbm-chat-card>textarea{box-sizing:border-box;width:calc(100% - 20px);min-height:66px;resize:vertical;margin:9px 10px 0;padding:8px 10px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:13px;line-height:1.5}
.tt-lbm-chat-card .tt-oracle-actions{padding:8px 10px}

/* Review & Diff Cards */
.tt-lbm-preview-result{margin-top:10px;border-top:1px solid var(--tt-line);padding-top:10px}
.tt-lbm-preview-result>header{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:8px}
.tt-lbm-preview-result>header strong{font-size:13px}
.tt-lbm-preview-result>header small{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-diff{margin-top:8px;overflow:hidden;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-surface)}
.tt-lbm-diff>header{padding:9px 11px;background:var(--tt-oracle-subtle)}
.tt-lbm-diff>header strong{display:block;font-size:12px;letter-spacing:.02em}
.tt-lbm-diff>header small{display:block;margin-top:2px;font-size:11px;color:var(--tt-oracle-muted)}
.tt-lbm-target-identity{margin-top:2px;color:var(--tt-text);font-weight:600;overflow-wrap:anywhere}
.tt-lbm-semantic-hints{margin:0;padding:8px 11px 8px 26px;border-top:1px solid var(--tt-lbm-warn-border);background:var(--tt-lbm-warn-bg);color:var(--tt-lbm-warn);font-size:11px;line-height:1.5}
.tt-lbm-semantic-hints li{margin:2px 0}
.tt-lbm-diff>section{padding:9px 11px;border-top:1px solid var(--tt-line)}
.tt-lbm-diff>section>strong{display:block;font-size:11px;color:var(--tt-oracle-muted);font-weight:700}
.tt-lbm-diff>section>div{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px}
.tt-lbm-diff pre{max-height:180px;overflow:auto;margin:0;padding:8px 9px;border-radius:7px;font:11px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--tt-text)}
.tt-lbm-diff .before{background:var(--tt-lbm-danger-bg);border:1px solid var(--tt-lbm-danger-border)}
.tt-lbm-diff .after{background:var(--tt-lbm-ok-bg);border:1px solid var(--tt-lbm-ok-border)}
.tt-lbm-diff .danger{margin:0;padding:10px 11px;color:var(--tt-lbm-danger);font-size:12px;font-weight:600}
.tt-lbm-parse-errors{margin-top:8px;padding:9px 11px;border:1px solid var(--tt-lbm-danger-border);border-radius:9px;background:var(--tt-lbm-danger-bg);color:var(--tt-lbm-danger);font-size:11px;line-height:1.5}
.tt-lbm-parse-errors ul{margin:5px 0 0;padding-left:18px}
.tt-lbm-readonly-note{margin:7px 0 0;color:var(--tt-oracle-muted);font-size:11px}

.tt-lbm-review-head,.tt-lbm-diff>footer{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
.tt-lbm-review-head{margin-top:8px;padding:9px 11px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-subtle);font-size:12px}
.tt-lbm-review-head>div,.tt-lbm-diff>footer>div{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px}
.tt-lbm-review-head button,.tt-lbm-diff>footer button{min-height:34px;padding:5px 11px;font-size:12px}
.tt-lbm-diff>footer{padding:9px 11px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-subtle)}
.tt-lbm-diff>footer>span{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-diff.review-accepted{border-color:var(--tt-lbm-ok-border)}
.tt-lbm-diff.review-rejected{opacity:.72}
.tt-lbm-diff.review-rejected .after{text-decoration:line-through}

.tt-lbm-preflight{margin-top:8px;padding:10px 11px;border:1px solid var(--tt-line);border-radius:9px;font-size:12px;line-height:1.5}
.tt-lbm-preflight.ready{border-color:var(--tt-lbm-ok-border);background:var(--tt-lbm-ok-bg)}
.tt-lbm-preflight.reconfirm{border-color:var(--tt-lbm-warn-border);background:var(--tt-lbm-warn-bg)}
.tt-lbm-preflight.blocked{border-color:var(--tt-lbm-danger-border);background:var(--tt-lbm-danger-bg)}
.tt-lbm-preflight ul{margin:6px 0;padding-left:18px;font-size:11px}
.tt-lbm-preflight small{display:block;margin-top:6px;color:var(--tt-oracle-muted);font-size:11px}

/* Application & Execution Panel */
.tt-lbm-application{margin-top:8px;padding:10px 12px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-subtle);font-size:12px}
.tt-lbm-application.applied{border-color:var(--tt-lbm-ok-border);background:var(--tt-lbm-ok-bg)}
.tt-lbm-application.partial{border-color:var(--tt-lbm-warn-border);background:var(--tt-lbm-warn-bg)}
.tt-lbm-application.failed{border-color:var(--tt-lbm-danger-border);background:var(--tt-lbm-danger-bg)}
.tt-lbm-application p{margin:6px 0;line-height:1.5}
.tt-lbm-application small{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-application>button{display:inline-flex;align-items:center;min-height:34px;margin-top:8px;padding:5px 11px;font-size:12px}
.tt-lbm-application-targets{display:grid;gap:5px;margin:8px 0 0;padding:0;list-style:none;font-size:11px}
.tt-lbm-application-targets li{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:7px 9px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised)}
.tt-lbm-application-targets li span{min-width:0;overflow-wrap:anywhere}
.tt-lbm-application-targets li strong{flex:0 0 auto;font-size:11px}
.tt-lbm-application-targets li.success strong{color:var(--tt-lbm-ok)}
.tt-lbm-application-targets li.failed strong,.tt-lbm-application-targets li.skipped strong{color:var(--tt-lbm-danger)}
.tt-lbm-application-targets li.pending strong{color:var(--tt-lbm-warn)}
.tt-lbm-undo-state{margin-top:8px;padding-top:8px;border-top:1px solid var(--tt-line);font-size:12px}
.tt-lbm-undo-state.undone{color:var(--tt-lbm-ok)}
.tt-lbm-undo-state.partial,.tt-lbm-undo-state.failed{color:var(--tt-lbm-danger)}

.tt-lbm-context{overflow:hidden}
.tt-lbm-context>summary{display:flex;align-items:center;justify-content:space-between;min-height:36px;padding:10px 13px;cursor:pointer;list-style-position:inside}
.tt-lbm-context>summary span{display:inline-flex;align-items:center;gap:8px}
.tt-lbm-context>summary strong{font-size:12px}
.tt-lbm-context>summary small{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-context-grid{display:grid;grid-template-columns:minmax(220px,.75fr) minmax(0,1.25fr);gap:10px;padding:0 10px 10px}
.tt-lbm-context-grid>.tt-lbm-card{border-radius:11px}
.tt-lbm-context-grid>.tt-lbm-card>label{display:flex;flex-direction:column;gap:4px;padding:0 11px 9px;color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-context-grid>.tt-lbm-card>label input:not([type="checkbox"]),.tt-lbm-context-grid>.tt-lbm-card>label select{box-sizing:border-box;width:100%;min-width:0;height:36px;padding:5px 9px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:12px}
.tt-lbm-context-grid>.tt-lbm-card>label small{font-size:11px}
.tt-lbm-context-grid>.tt-lbm-card>label.tt-lbm-check{flex-direction:row;align-items:center}
.tt-lbm-context-grid>.tt-lbm-card>button{margin:0 11px 11px;min-height:34px}
.tt-lbm-preview>div:last-child{max-height:340px;overflow:auto;border-top:1px solid var(--tt-line)}
.tt-lbm-preview>div:last-child details{border-bottom:1px solid var(--tt-line)}
.tt-lbm-preview>div:last-child summary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:34px;padding:9px 11px;font-size:12px;cursor:pointer}
.tt-lbm-preview>div:last-child summary small{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-preview pre{max-height:240px;overflow:auto;margin:0;padding:10px 11px;background:var(--tt-oracle-raised);color:var(--tt-text);font:11px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}

.tt-lbm-card{overflow:hidden}
.tt-lbm-card>header,.tt-lbm-content>header,.tt-lbm-meta>header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 13px}
.tt-lbm-card>header>div,.tt-lbm-content>header,.tt-lbm-meta>header{min-width:0}
.tt-lbm-card>header strong,.tt-lbm-content>header strong,.tt-lbm-meta>header strong{font-size:13px}
.tt-lbm-card>header small,.tt-lbm-content>header small,.tt-lbm-meta>header small{display:block;margin-top:2px;color:var(--tt-oracle-muted);font-size:11px}

/* Book & Scope Picker */
.tt-lbm-scope{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 13px 11px}
.tt-lbm-scope label,.tt-lbm-books label{display:grid;grid-template-columns:20px minmax(0,1fr);align-items:center;gap:8px;min-height:40px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-raised);cursor:pointer}
.tt-lbm-scope label{padding:9px 10px}
.tt-lbm-scope label:has(input:checked){border-color:var(--tt-oracle-accent);background:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-oracle-surface) 90%)}
.tt-lbm-scope input,.tt-lbm-books input,.tt-lbm-entry-row>input{width:18px;height:18px;margin:0;accent-color:var(--tt-oracle-accent)}
.tt-lbm-scope span,.tt-lbm-books span{display:flex;flex-direction:column;gap:2px;min-width:0}
.tt-lbm-scope strong,.tt-lbm-books strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px}
.tt-lbm-scope small,.tt-lbm-books small{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-books{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:0 13px 11px}
.tt-lbm-books label{padding:9px 10px}
.tt-lbm-books label[hidden]{display:none!important}
.tt-lbm-books>p,.tt-lbm-note{grid-column:1/-1;padding:10px 13px}
.tt-lbm-book-search-row{margin:8px 0 6px}
.tt-lbm-book-search{box-sizing:border-box;width:100%;min-height:36px;padding:6px 10px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:12px}
.tt-lbm-excluded-disabled{display:inline-flex;align-items:center;width:fit-content;margin-top:2px;padding:2px 7px;border-radius:999px;background:var(--tt-lbm-warn-bg);color:var(--tt-lbm-warn);font-size:11px;font-style:normal;font-weight:600;line-height:1.3}
.tt-lbm-active-book-notes{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.tt-lbm-book-chip{display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px;padding:5px 9px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised);font-size:11px}
.tt-lbm-book-chip strong{font-size:12px}
.tt-lbm-book-chip .tt-lbm-excluded-disabled{margin-top:0}

/* Shared Lore Picker Content Search Toggle under .tt-lbm */
.tt-lbm .tt-prompt-picker-search:has(.tt-prompt-picker-content-toggle){grid-template-columns:minmax(0,1fr) auto 40px;align-items:center}
.tt-lbm .tt-prompt-picker-content-toggle{box-sizing:border-box;display:inline-flex;align-items:center;gap:5px;min-height:36px;padding:4px 9px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised);color:var(--tt-text);font-size:12px;white-space:nowrap;cursor:pointer;user-select:none}
.tt-lbm .tt-prompt-picker-content-toggle input{width:16px;height:16px;margin:0;accent-color:var(--tt-oracle-accent)}
.tt-lbm .tt-prompt-picker-content-toggle:has(input:checked){border-color:var(--tt-oracle-accent);background:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-oracle-surface) 88%)}

.tt-lbm-errors{display:flex;flex-direction:column;gap:5px;margin:0 13px 11px;padding:9px 11px;border:1px solid var(--tt-lbm-danger-border);border-radius:9px;background:var(--tt-lbm-danger-bg)}
.tt-lbm>.tt-lbm-errors{margin:0}
.tt-lbm-errors p{display:flex;gap:7px;margin:0;color:var(--tt-lbm-danger);font-size:11px;line-height:1.5}
.tt-lbm-errors strong{flex:none}
.tt-lbm-tools{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:9px 13px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-subtle)}
.tt-lbm-tools input{flex:1 1 210px;min-width:0;min-height:36px;padding:6px 10px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:12px}
.tt-lbm-tools button{min-height:34px;padding:5px 10px;font-size:12px}
.tt-lbm-entry-list{display:flex;flex-direction:column;gap:5px;max-height:min(48vh,430px);overflow:auto;padding:6px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-subtle)}
.tt-lbm-book-head{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 11px;background:var(--tt-oracle-subtle)}
.tt-lbm-book-head strong{font-size:12px}
.tt-lbm-book-head small{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-entry-row{display:grid;grid-template-columns:20px 10px minmax(0,1fr);align-items:start;gap:8px;padding:9px 11px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-surface)}
.tt-lbm-entry-row>input{margin-top:3px}
.tt-lbm-entry-row .type{width:8px;height:8px;margin-top:7px;border-radius:50%;background:#999}
.tt-lbm-entry-row .type.blue{background:#4b8ee8}
.tt-lbm-entry-row .type.green{background:#43a96b}
.tt-lbm-entry-row .type.off{background:#8b8f98}
.tt-lbm-entry-row>button{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:0;min-height:32px;padding:0;border:0;border-radius:0;background:transparent;text-align:left}
.tt-lbm-entry-row strong{font-size:12px;line-height:1.4;overflow-wrap:anywhere}
.tt-lbm-entry-row small,.tt-lbm-entry-row em{color:var(--tt-oracle-muted);font-size:11px;font-style:normal;line-height:1.4}
.tt-lbm-empty{padding:24px 14px;color:var(--tt-oracle-muted);font-size:12px;line-height:1.55;text-align:center}

.tt-lbm-detail>header{display:flex;align-items:center;justify-content:space-between;gap:10px}
.tt-lbm-detail>header small{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-detail>header h2{margin:3px 0 0;font-size:17px}
.tt-lbm-detail>header>div:last-child{display:flex;gap:6px}
.tt-lbm-detail>header button{width:36px;min-height:36px;padding:0;font-size:18px}
.tt-lbm-content,.tt-lbm-meta{overflow:hidden}
.tt-lbm-content pre,.tt-lbm-meta details pre{max-height:330px;overflow:auto;margin:0;padding:12px 13px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-raised);color:var(--tt-text);font:12px/1.65 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-lbm-meta dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;margin:0;border-top:1px solid var(--tt-line)}
.tt-lbm-meta dl>div{display:grid;grid-template-columns:minmax(84px,.75fr) minmax(0,1.25fr);gap:8px;padding:8px 11px;border-bottom:1px solid var(--tt-line)}
.tt-lbm-meta dt{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-meta dd{margin:0;font-size:12px;overflow-wrap:anywhere}
.tt-lbm-meta details summary{padding:10px 12px;color:var(--tt-oracle-accent);font-size:12px;font-weight:650;cursor:pointer}
.tt-lbm-detail-empty{display:flex;min-height:260px;align-items:center;justify-content:center;flex-direction:column;gap:9px;padding:22px;text-align:center}
.tt-lbm-detail-empty strong{font-size:14px}
.tt-lbm-detail-empty p{max-width:340px;margin:0;color:var(--tt-oracle-muted);font-size:12px;line-height:1.55}

/* Focus workbench layout */
.tt-lbm.tt-oracle-focus>.tt-oracle-body{display:flex;min-height:0;flex:1}
.tt-lbm .tt-lbm-workbench{display:flex;min-width:0;min-height:0;flex:1;flex-direction:column;gap:8px}
.tt-lbm-focusbar{grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr) 40px 40px}
.tt-lbm-focusbar>button{min-height:38px}
.tt-lbm-readiness{display:flex;min-width:0;gap:6px;overflow-x:auto;padding:6px 8px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-surface);scrollbar-width:none}
.tt-lbm-readiness::-webkit-scrollbar{display:none}
.tt-lbm-readiness>*{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:4px;flex:none;min-height:32px;padding:5px 10px;border:0;border-radius:999px;background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted);font-size:11px;line-height:1.25;white-space:nowrap}
.tt-lbm-readiness button{cursor:pointer}
.tt-lbm-readiness span span,.tt-lbm-readiness button span{color:var(--tt-text);font-weight:750}
.tt-lbm-readiness>.ok{background:var(--tt-lbm-ok-bg);color:var(--tt-lbm-ok)}
.tt-lbm-readiness>.warn{background:var(--tt-lbm-warn-bg);color:var(--tt-lbm-warn)}
.tt-lbm-readiness>.bad{background:var(--tt-lbm-danger-bg);color:var(--tt-lbm-danger)}
.tt-lbm-inline-state{margin:0;padding:8px 11px;border:1px dashed var(--tt-line);border-radius:9px;background:var(--tt-oracle-surface);color:var(--tt-oracle-muted);font-size:12px}
.tt-lbm-inline-state.error{border-color:var(--tt-lbm-danger-border);background:var(--tt-lbm-danger-bg);color:var(--tt-lbm-danger)}
.tt-lbm-workbench>.tt-oracle-log-wrap{flex:1;min-height:0}
.tt-lbm-log{height:100%;min-height:0}
.tt-lbm-log>article{max-width:94%}
.tt-lbm-composer{flex:none}
.tt-lbm-composer .tt-oracle-compose-row{grid-template-columns:auto minmax(0,1fr) 40px;align-items:end;gap:6px}
.tt-lbm-composer textarea{min-height:42px;max-height:124px;resize:none;overflow-y:auto;font-size:13px}
.tt-lbm-quick-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:38px;min-height:40px;padding:0 10px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-raised);color:var(--tt-text);font-size:12px;font-weight:600;white-space:nowrap;cursor:pointer}
.tt-lbm-quick-btn:hover:not(:disabled){border-color:var(--tt-oracle-accent);color:var(--tt-oracle-accent)}
.tt-lbm-quick-btn:disabled{opacity:.5;cursor:not-allowed}

.tt-lbm-settings-tabs{grid-template-columns:repeat(3,1fr)}
.tt-lbm-settings-head>div{min-width:0}
.tt-lbm-settings-head>div strong,.tt-lbm-settings-head>div small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-lbm-context-page{display:flex;min-width:0;flex-direction:column;gap:10px}
.tt-lbm-context-page .tt-lbm-context-grid{align-items:start;padding:0}
.tt-lbm-context-page .tt-lbm-card>footer{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 13px 12px}
.tt-lbm-context-page .tt-lbm-card>footer small{color:var(--tt-oracle-muted);font-size:11px;line-height:1.45}
.tt-lbm-context-page .tt-lbm-preview>header>span{color:var(--tt-oracle-accent);font-size:11px;font-weight:700}
.tt-lbm-context-page .tt-lbm-preview>div:last-child{display:flex;max-height:min(58vh,520px);overflow:auto;flex-direction:column;gap:6px;padding:10px}
.tt-lbm-context-page .tt-oracle-persona-control{align-items:stretch}
.tt-lbm-context-page .tt-oracle-persona-control>select,.tt-lbm-context-page .tt-oracle-persona-control>button{box-sizing:border-box;height:36px;min-height:36px}
.tt-lbm-context-grid>.tt-lbm-card>label small,.tt-lbm-picker-controls>label>small{color:var(--tt-oracle-muted)}
.tt-lbm-context-page .tt-lbm-preview details{overflow:hidden;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised)}
.tt-lbm-context-page .tt-lbm-preview summary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:34px;padding:8px 10px;cursor:pointer;font-size:12px;font-weight:650}
.tt-lbm-context-page .tt-lbm-preview summary small{color:var(--tt-oracle-muted);font-size:11px;font-weight:400}
.tt-lbm-context-page .tt-lbm-preview pre{max-height:330px;overflow:auto;margin:0;padding:10px;border-top:1px solid var(--tt-line);font:11px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}

.tt-lbm-picker-controls{display:flex;flex-direction:column;gap:7px;padding:0 13px}
.tt-lbm-picker-controls>label{display:flex;flex-direction:column;gap:4px;color:var(--tt-oracle-muted);font-size:12px}
.tt-lbm-picker-controls>label>small{font-size:11px;line-height:1.4}
.tt-lbm-picker-controls+.tt-lbm-note{padding-top:4px}
.tt-lbm-picker-book-row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:stretch;gap:7px}
.tt-lbm-picker-book-row select{box-sizing:border-box;width:100%;min-width:0;height:36px;padding:7px 9px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:12px}
.tt-lbm-picker-book-row>button{box-sizing:border-box;height:36px;min-height:36px;padding:6px 10px;white-space:nowrap}
.tt-lbm-tools>span[data-lbm-search-count]{flex:none;color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-search{box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) 36px;flex:1 1 220px;overflow:hidden;height:36px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised)}
.tt-lbm-search:focus-within{border-color:var(--tt-oracle-accent);box-shadow:0 0 0 1px color-mix(in srgb,var(--tt-oracle-accent),transparent 65%)}
.tt-lbm-tools .tt-lbm-search input{box-sizing:border-box;width:100%;min-width:0;height:34px;min-height:34px;margin:0;padding:6px 9px;border:0!important;border-radius:0!important;outline:0;background:transparent!important;color:var(--tt-text);font:inherit;font-size:12px}
.tt-lbm-tools .tt-lbm-search button{box-sizing:border-box;display:grid!important;place-items:center;width:36px!important;min-width:36px!important;height:34px!important;min-height:34px!important;margin:0;padding:0!important;border:0!important;border-left:1px solid var(--tt-line)!important;border-radius:0!important;background:transparent;color:var(--tt-oracle-muted);font-size:15px!important;line-height:1!important}
.tt-lbm-book-group{flex:0 0 auto;overflow:hidden;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-surface)}
.tt-lbm-book-group>summary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:36px;padding:9px 10px;background:var(--tt-oracle-surface);cursor:pointer;list-style:none}
.tt-lbm-book-group>summary::-webkit-details-marker{display:none}
.tt-lbm-book-group>summary span{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-lbm-book-group>summary strong{overflow:hidden;font-size:12px;text-overflow:ellipsis;white-space:nowrap}
.tt-lbm-book-group>summary em{color:var(--tt-oracle-muted);font-size:11px;font-style:normal}
.tt-lbm-book-group[open]>summary{border-bottom:1px solid var(--tt-line);background:var(--tt-oracle-raised)}
.tt-lbm-book-group .tt-lbm-entry-row:first-child{border-top:0}
.tt-lbm-entry-row[hidden],.tt-lbm-book-group[hidden]{display:none!important}
.tt-lbm-prompt-editor>header>span{color:var(--tt-oracle-accent);font-size:11px;font-weight:700}
.tt-lbm-prompt-editor small.dirty,.tt-lbm-context-page small.dirty{color:var(--tt-lbm-warn)}

.tt-lbm .tt-prompt-head{padding-block:2px}
.tt-lbm .tt-prompt-tabs{margin-bottom:4px}
.tt-lbm .tt-prompt-scroll{padding-top:4px}
.tt-lbm .tt-lbm-sources{gap:8px}
.tt-lbm .tt-prompt-picker-summary{display:grid;grid-template-columns:minmax(0,1fr);gap:2px}
.tt-lbm .tt-prompt-picker-summary-warning{margin-top:3px}
.tt-lbm-source-selector{padding:10px 11px;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-oracle-surface)}
.tt-lbm-source-head{display:grid;grid-template-columns:minmax(150px,.45fr) minmax(300px,1fr);align-items:center;gap:10px}
.tt-lbm-source-head>span{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-lbm-source-head>span strong{font-size:13px}
.tt-lbm-source-head>span small{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm .tt-lbm-source-selector .tt-lbm-scope{margin:0;padding:0}
.tt-lbm .tt-lbm-source-selector>.tt-lbm-note{padding:0;margin:8px 1px 0}
.tt-lbm-book-select{margin-top:8px;border-top:1px solid var(--tt-line)}
.tt-lbm-book-select>summary{display:flex;align-items:center;gap:6px;min-height:36px;padding:6px 2px 2px;color:var(--tt-oracle-accent);font-size:12px;font-weight:700;cursor:pointer}
.tt-lbm-book-select>summary small{color:var(--tt-oracle-muted);font-size:11px;font-weight:500}
.tt-lbm .tt-lbm-book-select .tt-lbm-books{max-height:none;overflow:visible;margin-top:6px;padding:0}
.tt-lbm .tt-lbm-book-select>.tt-lbm-note{padding:0;margin:8px 1px 0}
.tt-lbm-budget{display:grid;grid-template-columns:minmax(0,1fr) 116px;align-items:center;gap:4px 10px;padding:9px 11px;border:1px solid color-mix(in srgb,var(--tt-line) 78%,transparent);border-radius:10px;background:color-mix(in srgb,var(--tt-card) 56%,transparent)}
.tt-lbm-budget>span{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-lbm-budget strong{font-size:12px}
.tt-lbm-budget small,.tt-lbm-budget em{color:var(--tt-oracle-muted);font-size:11px;line-height:1.4;font-style:normal}
.tt-lbm-budget input{width:116px;min-height:36px;padding:5px 8px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:12px}
.tt-lbm-budget>em{grid-column:2;text-align:right}

/* Multi-device execution ledger, incomplete & recovery notices */
.tt-lbm-exec-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px}
.tt-lbm-exec-head strong{font-size:12px}
.tt-lbm-exec-head small{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-exec-error{margin:6px 0 0;color:var(--tt-lbm-danger);font-size:12px;line-height:1.5}
.tt-lbm-exec-steps{display:grid;gap:6px;margin:8px 0;padding:0;list-style:none}
.tt-lbm-exec-step{display:flex;flex-direction:column;gap:5px;padding:9px 10px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised)}
.tt-lbm-exec-step-main{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
.tt-lbm-exec-book-name{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px;min-width:0}
.tt-lbm-exec-book-name strong{font-size:12px;overflow-wrap:anywhere}
.tt-lbm-exec-book-name small{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm-exec-step-right{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
.tt-lbm-exec-step-btns{display:flex;flex-wrap:wrap;gap:6px}
.tt-lbm-exec-step-btns button,.tt-lbm-exec-actions button,.tt-lbm-unloaded-batch button,.tt-lbm-gen-recovery button,.tt-lbm-missing-selection button{min-height:34px;padding:5px 11px;font-size:12px}
.tt-lbm-exec-step-note{margin:0;color:var(--tt-oracle-muted);font-size:11px;line-height:1.45;overflow-wrap:anywhere}
.tt-lbm-step-badge{display:inline-flex;align-items:center;padding:3px 8px;border-radius:999px;background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted);font-size:11px;font-weight:700}
.tt-lbm-step-badge.success{background:var(--tt-lbm-ok-bg);color:var(--tt-lbm-ok)}
.tt-lbm-step-badge.warn,.tt-lbm-step-badge.pending{background:var(--tt-lbm-warn-bg);color:var(--tt-lbm-warn)}
.tt-lbm-step-badge.failed{background:var(--tt-lbm-danger-bg);color:var(--tt-lbm-danger)}
.tt-lbm-exec-actions{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:9px}
.tt-lbm-more-actions{position:relative;display:inline-flex}
.tt-lbm-more-actions>summary{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-width:36px;min-height:34px;padding:0 10px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised);color:var(--tt-text);font-size:15px;font-weight:700;cursor:pointer;list-style:none}
.tt-lbm-more-actions>summary::-webkit-details-marker{display:none}
.tt-lbm-more-popover{position:absolute;right:0;bottom:calc(100% + 6px);z-index:10;display:flex;flex-direction:column;gap:4px;min-width:140px;padding:6px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-surface);box-shadow:0 8px 24px rgba(0,0,0,.18)}
.tt-lbm-more-popover button{width:100%;justify-content:flex-start;text-align:left}
.tt-lbm-imported-note{display:block;margin-top:6px;color:var(--tt-oracle-muted);font-size:11px;line-height:1.45}
.tt-lbm-unloaded-batch,.tt-lbm-gen-recovery,.tt-lbm-missing-selection,.tt-lbm-incomplete-notice{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:8px;padding:9px 11px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-raised);font-size:12px;line-height:1.5}
.tt-lbm-gen-recovery.warn,.tt-lbm-missing-selection,.tt-lbm-incomplete-notice.warn{border-color:var(--tt-lbm-warn-border);background:var(--tt-lbm-warn-bg);color:var(--tt-text)}
.tt-lbm-gen-recovery>div{display:flex;flex-wrap:wrap;gap:6px}
.tt-lbm-workbench>.tt-lbm-missing-selection{margin-top:0}

/* Enforce >=11px typography and >=32px hit targets over shared oracle/recipe base rules inside .tt-lbm */
.tt-lbm .tt-oracle-log article small,
.tt-lbm .tt-oracle-log article em,
.tt-lbm .tt-prompt-picker-book-mode small,
.tt-lbm .tt-prompt-entry small,
.tt-lbm .tt-prompt-profile-current small,
.tt-lbm .tt-prompt-summary small,
.tt-lbm .tt-prompt-setting-row small,
.tt-lbm.tt-oracle-settings .tt-lbm-scope small{font-size:11px}
.tt-lbm .tt-oracle-latest{min-height:32px!important;padding:6px 12px!important;font-size:11px}
.tt-lbm .tt-prompt-picker-book-mode button{min-height:32px;padding:4px 10px;font-size:11px}

/* Density scaling */
#tavern-toolbox-root[data-density="large"] .tt-lbm-stage p,
#tavern-toolbox-root[data-density="large"] .tt-lbm-safety p,
#tavern-toolbox-root[data-density="large"] .tt-lbm-entry-row strong,
#tavern-toolbox-root[data-density="large"] .tt-lbm-content pre,
#tavern-toolbox-root[data-density="large"] .tt-lbm-meta dd,
#tavern-toolbox-root[data-density="large"] .tt-lbm-readiness>*{font-size:13px}

/* Tier 1: Mobile / Narrow (<600px) */
@container (max-width:599px){
  .tt-lbm-stage{padding:13px}
  .tt-lbm-stats{gap:6px}
  .tt-lbm-stats article{padding:10px}
  .tt-lbm-focusbar{grid-template-columns:minmax(0,1fr) minmax(0,.85fr) 38px 38px}
  .tt-lbm-readiness{padding:5px 6px}
  .tt-lbm-composer .tt-oracle-compose-row{grid-template-columns:38px minmax(0,1fr) 38px}
  .tt-lbm-quick-btn{padding:0;width:38px}
  .tt-lbm-quick-label{display:none}
  .tt-lbm-source-head{grid-template-columns:1fr}
  .tt-lbm-scope{grid-template-columns:1fr}
  .tt-lbm-books{grid-template-columns:1fr}
  .tt-lbm-budget{grid-template-columns:minmax(0,1fr) 104px}
  .tt-lbm-budget input{width:104px}
  .tt-lbm-chat-card{min-height:300px;max-height:none}
  .tt-lbm-chat-card>header{align-items:stretch;flex-direction:column}
  .tt-lbm-chat-card>header label,.tt-lbm-chat-card>header select{width:100%;max-width:none}
  .tt-lbm-context-grid{grid-template-columns:1fr}
  .tt-lbm-tools input{flex-basis:100%}
  .tt-lbm-entry-list{max-height:42vh}
  .tt-lbm-meta dl{grid-template-columns:1fr}
  .tt-lbm-content pre{max-height:42vh}
  .tt-lbm-diff>section>div{grid-template-columns:1fr}
  .tt-lbm-review-head,.tt-lbm-diff>footer{align-items:stretch;flex-direction:column}
  .tt-lbm-review-head>div,.tt-lbm-diff>footer>div{justify-content:stretch}
  .tt-lbm-review-head>div>button,.tt-lbm-diff>footer>div>button{flex:1 1 auto}
  .tt-lbm-exec-step-main,.tt-lbm-unloaded-batch,.tt-lbm-gen-recovery,.tt-lbm-missing-selection,.tt-lbm-incomplete-notice{align-items:stretch;flex-direction:column}
  .tt-lbm-exec-step-right{justify-content:space-between}
  .tt-lbm-exec-actions>button,.tt-lbm-unloaded-batch>button,.tt-lbm-missing-selection>button,.tt-lbm-gen-recovery>div>button{flex:1 1 auto}
  .tt-lbm-context-page .tt-lbm-card>footer,.tt-lbm-prompt-editor>footer,.tt-lbm-preset>footer{align-items:stretch;flex-direction:column}
  .tt-lbm-context-page .tt-lbm-card>footer button,.tt-lbm-prompt-editor>footer button,.tt-lbm-preset>footer button{width:100%;min-height:40px}
  .tt-lbm-source-options{grid-template-columns:1fr}
  .tt-lbm-preset-select{grid-template-columns:1fr 1fr}
  .tt-lbm-preset-select label{grid-column:1/-1}
  .tt-lbm-preset-rows>label{grid-template-columns:20px minmax(0,1fr)}
  .tt-lbm-preset-rows em{display:none}
  .tt-lbm .tt-prompt-picker-search:has(.tt-prompt-picker-content-toggle){grid-template-columns:minmax(0,1fr) auto 40px}
}

/* Tier 2: Tablet / Medium (600px–1023px) */
@container (min-width:600px) and (max-width:1023px){
  .tt-lbm-source-head{grid-template-columns:1fr}
  .tt-lbm-books{grid-template-columns:repeat(2,minmax(0,1fr))}
  .tt-lbm-diff>section>div{grid-template-columns:1fr 1fr}
  .tt-lbm-log>article{max-width:90%}
}

/* Tier 3: Desktop / Wide (>=1024px) */
@container (min-width:1024px){
  .tt-lbm-source-head{grid-template-columns:minmax(180px,.42fr) minmax(360px,1fr)}
  .tt-lbm-books{grid-template-columns:repeat(3,minmax(0,1fr))}
  .tt-lbm-diff>section>div{grid-template-columns:1fr 1fr;gap:10px}
  .tt-lbm-log>article{max-width:86%}
  .tt-lbm-review-head{padding:10px 13px}
}
`;var Se=String.raw`
/* Story Advisor is an independent Oracle application. Its surface styles are consolidated here. */
#tavern-toolbox-root .tt-shell-main:has(.tt-advisor-workbench),
#tavern-toolbox-root .tt-shell-main:has(.tt-advisor-settings){display:flex;flex-direction:column;overflow:hidden}
.tt-advisor{--tt-advisor-accent:#a65332;--tt-advisor-on-accent:#fff;--tt-advisor-verified:#2f7d53;--tt-advisor-danger:#9d352f;--tt-oracle-accent:var(--tt-advisor-accent);--tt-oracle-surface:var(--tt-card);--tt-oracle-raised:var(--tt-card);--tt-oracle-subtle:var(--tt-bg);--tt-oracle-muted:var(--tt-muted);display:flex;height:100%;min-height:0;flex-direction:column;color:var(--tt-text)}
#tavern-toolbox-root[data-theme="dark"] .tt-advisor{--tt-advisor-accent:#e6a17e;--tt-advisor-on-accent:#211b18;--tt-advisor-verified:#5bc287;--tt-advisor-danger:#ffaaa3}
#tavern-toolbox-root[data-theme="ink"] .tt-advisor{--tt-advisor-accent:#204e66;--tt-advisor-on-accent:#fff;--tt-advisor-verified:#204e66;--tt-advisor-danger:#6f3e36}
@media(prefers-color-scheme:dark){#tavern-toolbox-root[data-theme="auto"] .tt-advisor{--tt-advisor-accent:#e6a17e;--tt-advisor-on-accent:#211b18;--tt-advisor-verified:#5bc287;--tt-advisor-danger:#ffaaa3}}
.tt-advisor-body{display:flex;height:100%;min-height:0;flex:1}
.tt-advisor button:disabled{opacity:.46;cursor:not-allowed}

/* Focused conversation */
.tt-advisor-workbench{display:flex;min-height:0;flex:1;flex-direction:column;gap:7px;overflow:hidden}
.tt-advisor-focusbar{grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr) 40px 40px;align-items:center;gap:6px;flex:none}
.tt-advisor-focusbar .tt-oracle-connection-picker,.tt-advisor-focusbar .tt-thread-switcher{min-width:0}
.tt-advisor-focusbar .tt-thread-switcher.compact{display:block}
.tt-advisor-new-thread,.tt-advisor-settings-trigger{display:grid;place-items:center;box-sizing:border-box;width:40px;height:38px;min-width:40px;min-height:38px;padding:0;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-card);color:var(--tt-text);font-size:18px}
.tt-advisor-settings-trigger{font-size:16px}
.tt-advisor-chat-shell{position:relative;display:flex;min-height:0;flex:1}
.tt-advisor-chat{box-sizing:border-box;display:flex;width:100%;min-height:0;overflow:auto;flex:1;flex-direction:column;gap:8px;padding:9px;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-oracle-surface);overscroll-behavior:contain;scrollbar-gutter:stable}
.tt-advisor-chat-empty{display:flex;min-height:100%;align-items:center;justify-content:center;flex-direction:column;padding:20px;color:var(--tt-muted);text-align:center}
.tt-advisor-chat-empty strong{color:var(--tt-text);font-size:13px}.tt-advisor-chat-empty p{max-width:440px;margin:7px 0 0;font-size:11px;line-height:1.6}
.tt-advisor-jump{position:absolute;right:12px;bottom:10px;z-index:2;visibility:hidden;transform:translateY(5px);opacity:0;padding:6px 10px;border:1px solid var(--tt-line);border-radius:999px;background:var(--tt-card);color:var(--tt-text);font-size:10px;box-shadow:0 4px 16px #0002;transition:.16s ease}
.tt-advisor-jump.visible{visibility:visible;transform:none;opacity:1}
.tt-advisor-message{box-sizing:border-box;width:min(92%,680px);padding:10px 11px;border:1px solid var(--tt-line);border-radius:13px;background:var(--tt-card);overflow-wrap:anywhere}
.tt-advisor-message.user{align-self:flex-end;border-color:color-mix(in srgb,var(--tt-advisor-accent),var(--tt-line) 62%);background:color-mix(in srgb,var(--tt-advisor-accent),var(--tt-card) 93%)}
.tt-advisor-message.assistant{align-self:flex-start}.tt-advisor-message.failed{border-color:color-mix(in srgb,#d35f55,var(--tt-line) 45%)}.tt-advisor-message.live{opacity:.9}
.tt-advisor-message>header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:7px}.tt-advisor-message>header strong{font-size:11px}.tt-advisor-message>header span{color:var(--tt-muted);font-size:10px;text-align:right}
.tt-advisor-message>footer{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:5px;margin-top:8px;padding-top:7px;border-top:1px solid var(--tt-line)}
.tt-advisor-message button,.tt-advisor-plan button,.tt-advisor-sequence button{min-height:32px;padding:5px 10px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg);color:var(--tt-text);font-size:11px;font-weight:600}
.tt-advisor-markdown{font-size:12px;line-height:1.62}.tt-advisor-markdown p{margin:0 0 7px}.tt-advisor-markdown p:last-child{margin-bottom:0}.tt-advisor-markdown h1,.tt-advisor-markdown h2,.tt-advisor-markdown h3{margin:9px 0 6px;font-size:13.5px}.tt-advisor-markdown ul,.tt-advisor-markdown ol{margin:5px 0;padding-left:20px}
.tt-advisor-message.live>pre{margin:0;color:var(--tt-text);font:12px/1.62 inherit;white-space:pre-wrap}
.tt-advisor-unsaved{padding:10px 11px;border:1px solid #c6802d;border-radius:10px;background:color-mix(in srgb,#c6802d,var(--tt-card) 91%)}.tt-advisor-unsaved strong{font-size:11px}.tt-advisor-unsaved p{margin:4px 0 0;font-size:10px;line-height:1.5}
.tt-advisor-warnings,.tt-advisor-blocked{padding:9px 10px;border:1px solid color-mix(in srgb,#d35f55,var(--tt-line) 45%);border-radius:10px;background:color-mix(in srgb,#d35f55,var(--tt-card) 92%)}.tt-advisor-warnings p,.tt-advisor-blocked p{margin:0;color:var(--tt-advisor-danger);font-size:10px;line-height:1.5}

/* Top 38px single-line script bar + playlist drawer */
.tt-advisor-scriptbar-wrap{
  position:relative;
  z-index:12;
  flex:none;
  display:flex;
  flex-direction:column;
  border:1px solid color-mix(in srgb,var(--tt-advisor-accent) 44%,var(--tt-line));
  border-radius:11px;
  background:color-mix(in srgb,var(--tt-advisor-accent) 7%,var(--tt-card));
}
.tt-advisor-scriptbar-wrap.is-paused{
  border-color:var(--tt-line);
  background:var(--tt-oracle-subtle);
}
.tt-advisor-scriptbar-wrap.is-failed{
  border-color:#cf5a50;
  background:color-mix(in srgb,#cf5a50 7%,var(--tt-card));
}
.tt-advisor-scriptbar{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:6px;
  min-height:38px;
  padding:3px 6px 3px 8px;
}
#tavern-toolbox-root .tt-advisor-sb-toggle{
  flex:1 1 auto;
  min-width:0;
  display:flex;
  align-items:center;
  gap:6px;
  min-height:32px;
  padding:2px 4px;
  border:0;
  border-radius:8px;
  background:transparent;
  color:var(--tt-text);
  text-align:left;
  cursor:pointer;
}
#tavern-toolbox-root .tt-advisor-sb-toggle:hover{background:color-mix(in srgb,var(--tt-advisor-accent) 9%,transparent)}
.tt-advisor-sb-dot{flex:none;width:8px;height:8px;border-radius:50%}
.tt-advisor-sb-dot.waiting{background:var(--tt-advisor-accent);box-shadow:0 0 0 2.5px color-mix(in srgb,var(--tt-advisor-accent) 20%,transparent)}
.tt-advisor-sb-dot.verified{background:var(--tt-advisor-verified);box-shadow:0 0 0 2.5px color-mix(in srgb,var(--tt-advisor-verified) 20%,transparent)}
.tt-advisor-sb-icon{display:inline-flex;flex:none;align-items:center}
.tt-advisor-sb-icon.paused{color:var(--tt-muted)}
.tt-advisor-sb-icon.failed{color:var(--tt-advisor-danger)}
.tt-advisor-sb-step{
  flex:none;
  padding:2px 6px;
  border-radius:999px;
  background:color-mix(in srgb,var(--tt-advisor-accent) 16%,var(--tt-card));
  color:var(--tt-advisor-accent);
  font-size:10.5px;
  font-weight:700;
  font-variant-numeric:tabular-nums;
}
.tt-advisor-scriptbar-wrap.is-paused .tt-advisor-sb-step{background:var(--tt-card);color:var(--tt-muted)}
.tt-advisor-sb-title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:650}
.tt-advisor-sb-paused-badge{flex:none;padding:1px 6px;border-radius:999px;background:var(--tt-card);border:1px solid var(--tt-line);color:var(--tt-muted);font-size:10px;font-style:normal;font-weight:600}
.tt-advisor-sb-caret{display:inline-flex;flex:none;color:var(--tt-muted);transition:transform .16s ease}
.tt-advisor-sb-caret.open{transform:rotate(180deg)}

.tt-advisor-sb-controls{flex:none;display:flex;align-items:center;gap:4px}
.tt-advisor-sb-menu-owner{position:relative}
#tavern-toolbox-root .tt-advisor-sb-intensity-btn,
#tavern-toolbox-root .tt-advisor-sb-primary,
#tavern-toolbox-root .tt-advisor-sb-more-btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:4px;
  height:30px;
  min-height:30px;
  padding:0 9px;
  border:1px solid var(--tt-line);
  border-radius:8px;
  background:var(--tt-card);
  color:var(--tt-text);
  font-size:11.5px;
  font-weight:650;
  white-space:nowrap;
  cursor:pointer;
}
#tavern-toolbox-root .tt-advisor-sb-primary{
  border-color:var(--tt-advisor-accent);
  background:var(--tt-advisor-accent);
  color:var(--tt-advisor-on-accent);
  padding:0 11px;
}
#tavern-toolbox-root .tt-advisor-sb-primary:hover:not(:disabled){filter:brightness(1.06)}
#tavern-toolbox-root .tt-advisor-sb-more-btn{width:30px;min-width:30px;padding:0;color:var(--tt-muted)}
#tavern-toolbox-root .tt-advisor-sb-more-btn svg{flex:none;width:15px;height:15px}
#tavern-toolbox-root .tt-advisor-sb-more-btn:hover,
#tavern-toolbox-root .tt-advisor-sb-intensity-btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--tt-advisor-accent) 45%,var(--tt-line));color:var(--tt-text)}

/* Anchored 3-option intensity dropdown and aligned 4-item more menu */
.tt-advisor-sb-dropdown,.tt-advisor-sb-more-menu{
  position:absolute;
  top:calc(100% + 6px);
  right:0;
  z-index:35;
  display:flex;
  flex-direction:column;
  gap:2px;
  padding:5px;
  border:1px solid var(--tt-line);
  border-radius:12px;
  background:var(--tt-oracle-raised,var(--tt-card));
  box-shadow:0 14px 34px rgba(0,0,0,.22);
}
.tt-advisor-sb-dropdown[hidden],.tt-advisor-sb-more-menu[hidden]{display:none!important}
.tt-advisor-sb-dropdown{width:min(248px,calc(100vw - 32px))}
#tavern-toolbox-root .tt-advisor-sb-option{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
  width:100%;
  min-height:42px;
  padding:6px 9px;
  border:1px solid transparent;
  border-radius:9px;
  background:transparent;
  color:var(--tt-text);
  text-align:left;
  cursor:pointer;
}
#tavern-toolbox-root .tt-advisor-sb-option:hover{background:var(--tt-oracle-subtle)}
#tavern-toolbox-root .tt-advisor-sb-option.active{
  border-color:color-mix(in srgb,var(--tt-advisor-accent) 36%,var(--tt-line));
  background:color-mix(in srgb,var(--tt-advisor-accent) 10%,var(--tt-card));
}
.tt-advisor-sb-option-copy{display:flex;flex-direction:column;gap:2px;min-width:0}
.tt-advisor-sb-option-copy strong{font-size:12px;font-weight:650;color:var(--tt-text)}
.tt-advisor-sb-option-copy small{font-size:10.5px;line-height:1.35;color:var(--tt-muted);white-space:normal}
.tt-advisor-sb-option-check{flex:none;display:inline-flex;color:var(--tt-advisor-accent)}

.tt-advisor-sb-more-menu{width:206px}
#tavern-toolbox-root .tt-advisor-sb-more-menu>button{
  display:flex;
  align-items:center;
  justify-content:flex-start;
  gap:8px;
  width:100%;
  min-height:36px;
  padding:6px 10px;
  border:0;
  border-radius:8px;
  background:transparent;
  color:var(--tt-text);
  font-size:12px;
  font-weight:600;
  text-align:left;
  cursor:pointer;
}
.tt-advisor-sb-more-menu>button svg{flex:none;width:16px;height:16px}
#tavern-toolbox-root .tt-advisor-sb-more-menu>button:hover:not(:disabled){background:var(--tt-oracle-subtle)}
#tavern-toolbox-root .tt-advisor-sb-more-menu>button.danger{color:var(--tt-advisor-danger)}
.tt-advisor-sb-divider{width:100%;height:1px;margin:3px 0;border:0;background:var(--tt-line)}

.tt-advisor-sb-error{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
  padding:6px 9px;
  border-top:1px solid color-mix(in srgb,#cf5a50 38%,var(--tt-line));
  color:var(--tt-advisor-danger);
  font-size:11px;
  line-height:1.4;
}
#tavern-toolbox-root .tt-advisor-sb-error button{flex:none;min-height:28px;padding:3px 9px;border:1px solid color-mix(in srgb,#cf5a50 45%,var(--tt-line));border-radius:7px;background:var(--tt-card);color:var(--tt-advisor-danger);font-size:11px;font-weight:650}

/* Expandable playlist drawer */
.tt-advisor-sb-drawer{
  max-height:min(196px,34vh);
  max-height:min(196px,34dvh);
  overflow-y:auto;
  overscroll-behavior:contain;
  padding:8px 9px 9px;
  border-top:1px solid var(--tt-line);
  background:var(--tt-oracle-surface);
  border-radius:0 0 10px 10px;
}
.tt-advisor-drawer-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}
.tt-advisor-drawer-head strong{font-size:11.5px;font-weight:700;color:var(--tt-text)}
.tt-advisor-drawer-head small{font-size:10.5px;color:var(--tt-muted)}
.tt-advisor-drawer-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:5px}
.tt-advisor-drawer-beat{
  display:grid;
  grid-template-columns:22px minmax(0,1fr) auto;
  align-items:start;
  gap:7px;
  padding:6px 8px;
  border:1px solid var(--tt-line);
  border-radius:9px;
  background:var(--tt-card);
}
.tt-advisor-drawer-beat.is-active{
  border-color:color-mix(in srgb,var(--tt-advisor-accent) 55%,var(--tt-line));
  background:color-mix(in srgb,var(--tt-advisor-accent) 9%,var(--tt-card));
}
.tt-advisor-drawer-beat.is-done{opacity:.72}
.tt-advisor-drawer-beat.is-skipped{opacity:.60}
.tt-advisor-drawer-beat.is-skipped .tt-advisor-drawer-title strong,
.tt-advisor-drawer-beat.is-skipped p{text-decoration:line-through}
.tt-advisor-drawer-mark{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  width:20px;
  height:20px;
  margin-top:1px;
  font-size:11px;
  font-weight:700;
  color:var(--tt-muted);
}
.tt-advisor-drawer-beat.is-done .tt-advisor-drawer-mark{color:var(--tt-advisor-verified)}
.tt-advisor-drawer-beat.is-active .tt-advisor-drawer-mark{color:var(--tt-advisor-accent)}
.tt-advisor-drawer-copy{min-width:0;display:flex;flex-direction:column;gap:2px}
.tt-advisor-drawer-title{display:flex;align-items:center;flex-wrap:wrap;gap:5px}
.tt-advisor-drawer-title strong{font-size:12px;font-weight:650;color:var(--tt-text)}
.tt-advisor-drawer-tag{padding:1px 5px;border-radius:999px;background:color-mix(in srgb,var(--tt-advisor-accent) 14%,var(--tt-card));color:var(--tt-advisor-accent);font-size:9.5px;font-style:normal;font-weight:650}
.tt-advisor-drawer-tag.custom{background:var(--tt-oracle-subtle);color:var(--tt-muted)}
.tt-advisor-drawer-copy p{margin:0;font-size:11px;line-height:1.45;color:var(--tt-muted);overflow-wrap:anywhere}
#tavern-toolbox-root .tt-advisor-drawer-skip{
  min-height:28px;
  padding:3px 8px;
  border:1px solid var(--tt-line);
  border-radius:7px;
  background:var(--tt-bg);
  color:var(--tt-muted);
  font-size:10.5px;
  font-weight:600;
  white-space:nowrap;
}
#tavern-toolbox-root .tt-advisor-drawer-skip:hover:not(:disabled){color:var(--tt-text);border-color:color-mix(in srgb,var(--tt-advisor-accent) 42%,var(--tt-line))}
.tt-advisor-drawer-single-goal{margin:0 0 4px;font-size:11.5px;line-height:1.5;color:var(--tt-text)}
.tt-advisor-drawer-single-seed{margin:0;font-size:11px;line-height:1.45;color:var(--tt-muted)}

/* Slim post-completion undo strip */
.tt-advisor-undo-strip{
  flex:none;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
  min-height:36px;
  padding:4px 9px;
  border:1px solid var(--tt-line);
  border-radius:10px;
  background:var(--tt-card);
  font-size:11.5px;
  color:var(--tt-muted);
}
.tt-advisor-undo-strip>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#tavern-toolbox-root .tt-advisor-undo-strip>button{
  flex:none;
  display:inline-flex;
  align-items:center;
  gap:4px;
  min-height:28px;
  padding:4px 9px;
  border:1px solid color-mix(in srgb,var(--tt-advisor-accent) 42%,var(--tt-line));
  border-radius:8px;
  background:color-mix(in srgb,var(--tt-advisor-accent) 8%,var(--tt-card));
  color:var(--tt-advisor-accent);
  font-size:11px;
  font-weight:650;
  white-space:nowrap;
}

/* StoryPlan cards */
.tt-advisor-plans{display:grid;grid-template-columns:1fr;gap:8px;margin-top:9px}
.tt-advisor-plan{overflow:hidden;border:1px solid color-mix(in srgb,var(--tt-advisor-accent),var(--tt-line) 55%);border-radius:11px;background:var(--tt-bg)}
.tt-advisor-plan>header{display:flex;align-items:center;gap:8px;padding:8px 9px;border-bottom:1px solid var(--tt-line);background:color-mix(in srgb,var(--tt-advisor-accent),var(--tt-card) 91%)}
.tt-advisor-plan>header span{color:var(--tt-advisor-accent);font-size:10.5px;font-weight:750}
.tt-advisor-plan>header strong{font-size:12px}
.tt-advisor-plan dl{display:flex;flex-direction:column;margin:0}
.tt-advisor-plan dl>div{display:grid;grid-template-columns:64px minmax(0,1fr);gap:7px;padding:7px 9px;border-bottom:1px solid var(--tt-line)}
.tt-advisor-plan dt{color:var(--tt-muted);font-size:10.5px}
.tt-advisor-plan dd{min-width:0;margin:0;font-size:11px;line-height:1.5;overflow-wrap:anywhere}
.tt-advisor-plan>footer{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;padding:8px 9px}
.tt-advisor-plan button.primary,.tt-advisor-sequence button.primary{border-color:var(--tt-advisor-accent);background:var(--tt-advisor-accent);color:var(--tt-advisor-on-accent)}
.tt-advisor-plan details,.tt-advisor-sequence details{border-top:1px solid var(--tt-line)}
.tt-advisor-plan summary,.tt-advisor-sequence summary{padding:8px 9px;color:var(--tt-muted);cursor:pointer;font-size:10.5px}
.tt-advisor-plan pre,.tt-advisor-sequence pre{margin:0;padding:9px;border-top:1px solid var(--tt-line);font:10.5px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-advisor-plan-issues{box-sizing:border-box;min-width:0;max-width:100%;overflow:hidden;margin-top:8px;padding:8px 9px;border:1px solid color-mix(in srgb,#d35f55,var(--tt-line) 45%);border-radius:9px;background:color-mix(in srgb,#d35f55,var(--tt-card) 92%)}.tt-advisor-plan-issues p{margin:3px 0;color:var(--tt-advisor-danger);font-size:10.5px;line-height:1.5;overflow-wrap:anywhere}.tt-advisor-plan-issues details{box-sizing:border-box;max-width:100%;overflow:hidden;margin-top:7px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg)}.tt-advisor-plan-issues summary{box-sizing:border-box;max-width:100%;padding:7px 8px;color:var(--tt-muted);cursor:pointer;font-size:10px;line-height:1.4;overflow-wrap:anywhere}.tt-advisor-plan-issues pre{box-sizing:border-box;display:block;width:100%;max-width:100%;margin:0;padding:8px;border-top:1px solid var(--tt-line);color:var(--tt-text);font:10px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}

/* StorySequence timeline card (strictly ZERO nested scrollbars) */
.tt-advisor-sequences{display:flex;flex-direction:column;gap:9px;margin-top:9px}
.tt-advisor-sequence{border:1px solid color-mix(in srgb,var(--tt-advisor-accent),var(--tt-line) 50%);border-radius:12px;background:var(--tt-bg);overflow:visible}
.tt-advisor-seq-head{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:space-between;
  gap:6px 8px;
  padding:8px 10px;
  border-bottom:1px solid var(--tt-line);
  border-radius:11px 11px 0 0;
  background:color-mix(in srgb,var(--tt-advisor-accent),var(--tt-card) 91%);
}
.tt-advisor-seq-heading{display:flex;align-items:center;flex-wrap:wrap;gap:6px;min-width:0;flex:1}
.tt-advisor-seq-badge{
  flex:none;
  padding:2px 7px;
  border-radius:999px;
  background:var(--tt-advisor-accent);
  color:var(--tt-advisor-on-accent);
  font-size:10px;
  font-weight:700;
}
.tt-advisor-seq-heading strong{font-size:12.5px;font-weight:700;color:var(--tt-text)}
.tt-advisor-seq-expand{
  flex:none;
  min-height:28px!important;
  padding:3px 8px!important;
  border:1px solid var(--tt-line)!important;
  border-radius:999px!important;
  background:var(--tt-card)!important;
  color:var(--tt-muted)!important;
  font-size:10.5px!important;
  font-weight:600!important;
  white-space:nowrap;
}
.tt-advisor-seq-timeline{list-style:none;margin:0;padding:10px 11px 6px;display:flex;flex-direction:column;gap:0}
.tt-advisor-seq-beat{display:grid;grid-template-columns:22px minmax(0,1fr);gap:9px}
.tt-advisor-seq-rail{display:flex;flex-direction:column;align-items:center}
.tt-advisor-seq-num{
  flex:none;
  display:grid;
  place-items:center;
  width:20px;
  height:20px;
  border-radius:50%;
  border:1.5px solid color-mix(in srgb,var(--tt-advisor-accent) 65%,var(--tt-line));
  background:var(--tt-card);
  color:var(--tt-advisor-accent);
  font-size:10.5px;
  font-weight:750;
  font-variant-numeric:tabular-nums;
}
.tt-advisor-seq-line{flex:1 1 auto;width:1.5px;min-height:12px;margin:2px 0;background:color-mix(in srgb,var(--tt-advisor-accent) 32%,var(--tt-line))}
.tt-advisor-seq-content{padding:0 0 11px;min-width:0}
.tt-advisor-seq-beat:last-child .tt-advisor-seq-content{padding-bottom:4px}
.tt-advisor-seq-content strong{display:block;font-size:12px;font-weight:700;line-height:1.35;color:var(--tt-text)}
.tt-advisor-seq-goal{margin:3px 0 0;font-size:11.5px;line-height:1.5;color:var(--tt-text);overflow-wrap:anywhere}
.tt-advisor-seq-extra{margin:6px 0 0;padding:6px 8px;border-radius:8px;background:var(--tt-card);border:1px solid var(--tt-line);display:flex;flex-direction:column;gap:4px}
.tt-advisor-seq-extra>div{display:grid;grid-template-columns:34px minmax(0,1fr);gap:6px}
.tt-advisor-seq-extra dt{font-size:10.5px;font-weight:650;color:var(--tt-muted)}
.tt-advisor-seq-extra dd{margin:0;min-width:0;font-size:11px;line-height:1.45;color:var(--tt-muted);overflow-wrap:anywhere}
.tt-advisor-seq-footer{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;padding:8px 10px;border-top:1px solid var(--tt-line)}

/* Compact composer with generic quick-commands trigger */
.tt-advisor-composer{display:flex;overflow:hidden;flex:none;flex-direction:column;gap:5px;padding:5px;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-card)}
.tt-advisor-composer .tt-oracle-compose-row{display:grid;grid-template-columns:auto minmax(0,1fr) 40px;align-items:end;gap:6px}
.tt-advisor-composer textarea{box-sizing:border-box;width:100%;min-height:42px;max-height:124px;resize:none;margin:0;padding:8px 9px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-bg);color:var(--tt-text);font:12px/1.55 inherit}
.tt-advisor-composer .tt-oracle-submit,.tt-advisor-quick-btn{position:relative;z-index:21;display:inline-flex;align-items:center;justify-content:center;gap:4px;box-sizing:border-box;height:42px;min-height:42px;touch-action:manipulation}
.tt-advisor-composer .tt-oracle-submit{width:40px;padding:0;font-size:18px}
.tt-advisor-quick-btn{padding:0 10px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-bg);color:var(--tt-advisor-accent);font-size:11.5px;font-weight:650;white-space:nowrap;cursor:pointer}
.tt-advisor-quick-btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--tt-advisor-accent) 45%,var(--tt-line))}

/* Two-tab settings surface + hosted guidance preferences card */
.tt-advisor-settings{display:flex;height:100%;min-height:0;flex:1;flex-direction:column;gap:7px;overflow:hidden}
.tt-advisor-settings-scroll{display:flex;min-height:0;flex:1;flex-direction:column;gap:10px;overflow:auto;padding:1px 1px 4px;overscroll-behavior:contain;scrollbar-gutter:stable}
.tt-advisor-settings button{min-height:34px;padding:6px 10px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-bg);color:var(--tt-text);font-size:11px;font-weight:650}.tt-advisor-settings button.primary{border-color:var(--tt-advisor-accent);background:var(--tt-advisor-accent);color:var(--tt-advisor-on-accent)}
.tt-advisor-settings input:not([type="checkbox"]),.tt-advisor-settings select{box-sizing:border-box;width:100%;min-width:0;min-height:38px;padding:7px 9px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-bg);color:var(--tt-text);font:inherit;font-size:12px}

.tt-advisor-guidance-prefs{
  flex:none;
  display:flex;
  flex-direction:column;
  gap:10px;
  padding:12px 13px;
  border:1px solid var(--tt-line);
  border-radius:14px;
  background:var(--tt-card);
}
.tt-advisor-guidance-prefs-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
.tt-advisor-guidance-prefs-head>div{display:flex;flex-direction:column;gap:2px;min-width:0}
.tt-advisor-guidance-prefs-head strong{font-size:13px;font-weight:700;color:var(--tt-text)}
.tt-advisor-guidance-prefs-head small{font-size:11px;color:var(--tt-muted)}
.tt-advisor-guidance-prefs-badge{flex:none;padding:3px 8px;border-radius:999px;background:color-mix(in srgb,var(--tt-advisor-accent) 12%,var(--tt-bg));color:var(--tt-advisor-accent);font-size:11px;font-weight:650;white-space:nowrap}
.tt-advisor-guidance-prefs-body{display:grid;grid-template-columns:minmax(0,180px) minmax(0,1fr);gap:10px;align-items:start}
.tt-advisor-guidance-depth-row{display:flex;flex-direction:column;gap:5px;min-width:0}
.tt-advisor-guidance-depth-row>span{font-size:11.5px;font-weight:650;color:var(--tt-text)}
.tt-advisor-guidance-depth-row>small{font-size:10.5px;line-height:1.4;color:var(--tt-muted)}
.tt-advisor-guidance-scan-row{
  display:grid;
  grid-template-columns:20px minmax(0,1fr);
  align-items:start;
  gap:9px;
  min-height:44px;
  padding:9px 10px;
  border:1px solid var(--tt-line);
  border-radius:10px;
  background:var(--tt-bg);
  cursor:pointer;
}
.tt-advisor-guidance-scan-row input[type="checkbox"]{width:18px;height:18px;margin:2px 0 0;accent-color:var(--tt-advisor-accent);cursor:pointer}
.tt-advisor-guidance-scan-row>span{display:flex;min-width:0;flex-direction:column;gap:3px}
.tt-advisor-guidance-scan-row strong{font-size:12px;font-weight:650;color:var(--tt-text);line-height:1.35}
.tt-advisor-guidance-scan-row small{font-size:10.5px;line-height:1.45;color:var(--tt-muted)}
.tt-advisor-guidance-prefs-error{margin:0;color:var(--tt-advisor-danger);font-size:11px}
.tt-advisor-guidance-prefs-error:empty{display:none}
.tt-advisor-guidance-prefs-foot{display:flex;justify-content:flex-end}

/* Guidance dialogs remain theme-isolated floating surfaces. */
.tt-guidance-dialog{width:min(760px,calc(100vw - 32px))}
.tt-guidance-dialog-compare{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.tt-guidance-dialog-compare>.tt-guidance-dialog-plan:only-child{grid-column:1/-1}
.tt-guidance-dialog-plan{min-width:0;overflow:hidden;border:1px solid var(--tt-dialog-line);border-radius:12px;background:var(--tt-dialog-field);color:var(--tt-dialog-text)}
.tt-guidance-dialog-plan>span{display:block;padding:7px 9px;background:var(--tt-dialog-button);font-size:10.5px;font-weight:700}
.tt-guidance-dialog-plan>strong{display:block;padding:9px 10px 4px;font-size:13px;overflow-wrap:anywhere}
.tt-guidance-dialog-plan dl{margin:0;padding:4px 10px 9px}
.tt-guidance-dialog-plan dl>div{display:grid;grid-template-columns:42px minmax(0,1fr);gap:6px;padding:4px 0}
.tt-guidance-dialog-plan dt{color:var(--tt-dialog-muted);font-size:10.5px}
.tt-guidance-dialog-plan dd{min-width:0;margin:0;font-size:11px;line-height:1.45;overflow-wrap:anywhere}
.tt-guidance-dialog fieldset{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:12px 0 0;padding:10px;border:1px solid var(--tt-dialog-line);border-radius:12px}
.tt-guidance-dialog fieldset.tt-guidance-seq-mode{grid-template-columns:1fr;margin-top:0;margin-bottom:10px}
.tt-guidance-seq-mode-card{display:flex;align-items:flex-start;gap:8px;padding:10px;border:1px solid var(--tt-dialog-line);border-radius:10px;background:var(--tt-dialog-field);cursor:pointer}
.tt-guidance-seq-mode-card:has(input:checked){border-color:#a65332;background:color-mix(in srgb,#a65332 8%,var(--tt-dialog-field))}
.tt-guidance-seq-mode-card.is-disabled{opacity:.55;cursor:not-allowed}
.tt-guidance-seq-summary{margin-top:4px}
.tt-guidance-seq-brief{list-style:none;margin:0;padding:4px 10px 10px;display:flex;flex-direction:column;gap:4px}
.tt-guidance-seq-brief li{display:grid;grid-template-columns:20px minmax(0,1fr);gap:4px;font-size:11.5px;line-height:1.45;color:var(--tt-dialog-text)}
.tt-guidance-seq-brief b{color:var(--tt-dialog-muted);font-variant-numeric:tabular-nums}
.tt-guidance-dialog legend{padding:0 5px;color:var(--tt-dialog-muted);font-size:10.5px}
.tt-guidance-dialog fieldset label{display:flex;min-width:0;align-items:flex-start;gap:6px;padding:8px;border:1px solid var(--tt-dialog-line);border-radius:9px;background:var(--tt-dialog-field)}
.tt-guidance-dialog fieldset input{flex:none;width:16px;height:16px;margin:1px 0 0}
.tt-guidance-dialog fieldset span{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-guidance-dialog fieldset strong{font-size:11.5px}
.tt-guidance-dialog fieldset small{color:var(--tt-dialog-muted);font-size:10.5px;line-height:1.4}
.tt-guidance-dialog-preview{display:flex;min-width:0;flex-direction:column;gap:5px;margin-top:11px;color:var(--tt-dialog-muted);font-size:10.5px}
.tt-guidance-dialog-preview textarea{box-sizing:border-box;width:100%;max-width:100%;height:clamp(84px,calc(var(--tt-dialog-viewport-height,100dvh) * .36),300px);resize:none;font:10.5px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text;touch-action:pan-y}
.tt-guidance-dialog-preview textarea:disabled{opacity:.72;cursor:not-allowed}
.tt-guidance-injection-status{display:flex;align-items:flex-start;gap:8px}.tt-guidance-injection-status strong{flex:none;color:var(--tt-dialog-muted)}.tt-guidance-injection-status.modified strong{color:#a65332}.tt-guidance-injection-status span{min-width:0}
.tt-guidance-automatic{margin-top:8px;border:1px solid var(--tt-dialog-line);border-radius:9px;background:var(--tt-dialog-field)}.tt-guidance-automatic summary{padding:7px 9px;color:var(--tt-dialog-muted);cursor:pointer;font-size:10.5px}.tt-guidance-automatic pre{margin:0;padding:9px;border-top:1px solid var(--tt-dialog-line);color:var(--tt-dialog-text);font:10.5px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}

/* Container queries: <600px mobile, 600-1023px tablet, >=1024px desktop */
@container(min-width:600px){
  .tt-advisor-plans:has(.tt-advisor-plan:nth-child(2)){grid-template-columns:repeat(2,minmax(0,1fr))}
}
@container(max-width:599px){
  .tt-advisor-quick-btn{width:40px;min-width:40px;padding:0}
  .tt-advisor-quick-label{display:none}
  .tt-advisor-guidance-prefs-body{grid-template-columns:1fr}
  .tt-advisor-guidance-depth-row input{font-size:16px!important}
}
@container(max-width:440px){
  .tt-advisor-focusbar{grid-template-columns:minmax(0,1fr) minmax(0,.86fr) 35px 35px;gap:5px}
  .tt-advisor-new-thread,.tt-advisor-settings-trigger{width:35px;height:35px;min-width:35px;min-height:35px}
  .tt-advisor-composer .tt-oracle-compose-row{grid-template-columns:38px minmax(0,1fr) 38px}
  .tt-advisor-composer .tt-oracle-submit,.tt-advisor-quick-btn{width:38px;min-width:38px}
  .tt-advisor-message{width:96%}
  .tt-advisor-plan dl>div{grid-template-columns:1fr;gap:2px}
  .tt-advisor-sb-paused-badge{display:none}
  #tavern-toolbox-root .tt-advisor-sb-primary{padding:0 8px}
}
@media(max-width:560px){
  .tt-guidance-dialog-compare,.tt-guidance-dialog fieldset{grid-template-columns:1fr}
  .tt-guidance-dialog-compare>.tt-guidance-dialog-plan:only-child{grid-column:auto}
}
#tavern-toolbox-root[data-density="large"] .tt-advisor-markdown,#tavern-toolbox-root[data-density="large"] .tt-advisor-composer textarea,#tavern-toolbox-root[data-density="large"] .tt-advisor-plan dd,#tavern-toolbox-root[data-density="large"] .tt-advisor-seq-goal{font-size:13px}
#tavern-toolbox-root[data-theme="ink"] .tt-advisor-chat,#tavern-toolbox-root[data-theme="ink"] .tt-advisor-message,#tavern-toolbox-root[data-theme="ink"] .tt-advisor-plan,#tavern-toolbox-root[data-theme="ink"] .tt-advisor-sequence,#tavern-toolbox-root[data-theme="ink"] .tt-advisor-scriptbar-wrap,#tavern-toolbox-root[data-theme="ink"] .tt-advisor-composer{border-width:1.5px;box-shadow:none}
@media(prefers-reduced-motion:reduce){.tt-advisor *{scroll-behavior:auto!important;transition:none!important}}

.tt-advisor-material-summary{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;padding:8px 0}
.tt-advisor-material-summary small{flex:1 1 160px}
.tt-advisor-material-summary button{flex:0 0 auto}

/* Incomplete (stopped/unconfirmed) StoryPlan & StorySequence draft guard */
.tt-advisor-message.incomplete{border-color:color-mix(in srgb,#c6802d,var(--tt-line) 42%)}
.tt-advisor-plan.incomplete,.tt-advisor-sequence.incomplete{border-style:dashed;border-color:color-mix(in srgb,#c6802d,var(--tt-line) 35%)}
.tt-advisor-plan.incomplete>header,.tt-advisor-sequence.incomplete>.tt-advisor-seq-head{background:color-mix(in srgb,#c6802d,var(--tt-card) 91%)}
.tt-advisor-plan-badge{margin-left:auto;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,#c6802d,var(--tt-card) 82%);color:#9a5b12;font-size:9.5px;font-style:normal;font-weight:700}
#tavern-toolbox-root[data-theme="dark"] .tt-advisor-plan-badge{color:#f5c57a}
@media(prefers-color-scheme:dark){#tavern-toolbox-root[data-theme="auto"] .tt-advisor-plan-badge{color:#f5c57a}}
#tavern-toolbox-root[data-theme="ink"] .tt-advisor-plan-badge{border:1px solid #111;background:#fff;color:#111}
.tt-advisor-plan-draft-note{margin:0;padding:7px 9px;border-bottom:1px solid var(--tt-line);background:color-mix(in srgb,#c6802d,var(--tt-bg) 92%);color:#8d5210;font-size:10.5px;line-height:1.45}
#tavern-toolbox-root[data-theme="dark"] .tt-advisor-plan-draft-note{color:#f3c478}
@media(prefers-color-scheme:dark){#tavern-toolbox-root[data-theme="auto"] .tt-advisor-plan-draft-note{color:#f3c478}}
#tavern-toolbox-root[data-theme="ink"] .tt-advisor-plan-draft-note{background:#fff;color:#111}

/* Guidance depth & green-light worldbook scan dialog (legacy export preserved) */
.tt-guidance-settings-dialog{width:min(440px,calc(var(--tt-host-width,100vw) - 24px),calc(100vw - 24px))}
.tt-guidance-depth-field{display:flex;flex-direction:column;gap:6px}
.tt-guidance-depth-field>span{color:var(--tt-dialog-text);font-size:12px;font-weight:650}
.tt-guidance-depth-field>small{color:var(--tt-dialog-muted);font-size:10.5px;line-height:1.45}
.tt-guidance-scan-toggle{display:grid!important;grid-template-columns:20px minmax(0,1fr);align-items:start;gap:9px!important;min-height:44px;padding:10px 11px;border:1px solid var(--tt-dialog-line);border-radius:11px;background:var(--tt-dialog-field);cursor:pointer;touch-action:manipulation}
.tt-guidance-scan-toggle input[type="checkbox"]{width:18px!important;height:18px!important;margin:2px 0 0;padding:0!important;accent-color:#a65332;cursor:pointer}
.tt-guidance-scan-toggle>span{display:flex;min-width:0;flex-direction:column;gap:3px}
.tt-guidance-scan-toggle strong{color:var(--tt-dialog-text);font-size:12px;line-height:1.35}
.tt-guidance-scan-toggle small{color:var(--tt-dialog-muted);font-size:10.5px;line-height:1.45;overflow-wrap:anywhere}
.tt-guidance-dialog-error{flex:none;margin:8px 0 0!important;color:#c0473f!important;font-size:11px!important;min-height:0;overflow-wrap:anywhere}
.tt-guidance-dialog-error:empty{display:none}
@media(max-width:560px){.tt-guidance-depth-field input{font-size:16px!important}}
`;var $e=String.raw`
/* Reply Correction is an independent Oracle application. Keep selectors under .tt-correction. */
.tt-correction{--tt-correction-accent:#397a75;--tt-correction-on-accent:#fff;--tt-correction-danger:#a73530;--tt-correction-warning:#9a541b;--tt-correction-insert:#d8f0df;--tt-correction-delete:#f3d9d7;display:flex;flex:1;min-width:0;min-height:0;height:100%;color:var(--tt-text);user-select:none;-webkit-user-select:none}
#tavern-toolbox-root[data-theme="dark"] .tt-correction{--tt-correction-accent:#79c9c0;--tt-correction-on-accent:#0d2220;--tt-correction-danger:#ff9a91;--tt-correction-warning:#ffc078;--tt-correction-insert:#174b2b;--tt-correction-delete:#572927}
#tavern-toolbox-root[data-theme="ink"] .tt-correction{--tt-correction-accent:#174f4a;--tt-correction-on-accent:#fff;--tt-correction-danger:#711f1b;--tt-correction-warning:#6c3b12;--tt-correction-insert:#dbe9db;--tt-correction-delete:#ecd9d4}
@media(prefers-color-scheme:dark){#tavern-toolbox-root[data-theme="auto"] .tt-correction{--tt-correction-accent:#79c9c0;--tt-correction-on-accent:#0d2220;--tt-correction-danger:#ff9a91;--tt-correction-warning:#ffc078;--tt-correction-insert:#174b2b;--tt-correction-delete:#572927}}
.tt-correction button,.tt-correction select,.tt-correction input,.tt-correction textarea{font:inherit}.tt-correction button:focus-visible,.tt-correction select:focus-visible,.tt-correction input:focus-visible,.tt-correction textarea:focus-visible,.tt-correction-source:focus-visible{outline:2px solid var(--tt-correction-accent);outline-offset:2px}
.tt-correction-workbench,.tt-correction-settings{display:flex;flex:1;min-width:0;min-height:0;flex-direction:column;gap:8px}
.tt-correction-focusbar{position:relative;z-index:5;display:flex;flex:none;align-items:center;gap:7px;padding:7px;border:1px solid var(--tt-line);border-radius:13px;background:var(--tt-oracle-surface,var(--tt-card))}
.tt-correction-focusbar>button{display:flex;flex:none;width:38px;height:38px;align-items:center;justify-content:center;padding:0;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-card);color:var(--tt-text);line-height:1}.tt-correction-focusbar>button svg,.tt-correction-quick-trigger svg{display:block;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.tt-correction-focusbar>button:disabled{opacity:.46}
.tt-correction-brand{display:flex;min-width:94px;flex-direction:column;gap:1px;padding:0 4px}.tt-correction-brand span{font-size:13px;font-weight:780}.tt-correction-brand small{color:var(--tt-muted);font-size:10px;white-space:nowrap}
.tt-correction-target-picker{display:flex;min-width:0;flex-direction:column;gap:2px}.tt-correction-target-picker>span{color:var(--tt-muted);font-size:10px}
.tt-correction-controlbar{position:relative;z-index:4;display:grid;flex:none;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:5px;padding:5px;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-card)}.tt-correction-target-picker{position:relative;display:grid;min-width:0;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:5px}.tt-correction-target-picker>span{padding-left:3px}.tt-correction-target-trigger{display:flex;min-width:0;height:34px;align-items:center;justify-content:space-between;gap:6px;padding:0 7px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg);color:var(--tt-text);font-size:10px;font-weight:500;text-align:left}.tt-correction-target-trigger>span{overflow:hidden;min-width:0;text-overflow:ellipsis;white-space:nowrap}.tt-correction-target-trigger em{width:0;height:0;flex:none;border-top:5px solid var(--tt-muted);border-right:4px solid transparent;border-left:4px solid transparent}.tt-correction-target-menu{position:absolute;z-index:25;top:calc(100% + 6px);right:0;left:0;overflow-x:hidden;overflow-y:auto;max-height:min(var(--tt-oracle-menu-space,360px),360px);padding:4px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-card);box-shadow:0 10px 28px rgba(0,0,0,.2);overscroll-behavior:contain}.tt-correction-target-menu button{display:flex;width:100%;min-height:38px;align-items:flex-start;flex-direction:column;gap:2px;padding:6px 8px;border:0;border-radius:7px;background:transparent;color:var(--tt-text);text-align:left}.tt-correction-target-menu button+button{border-top:1px solid var(--tt-line);border-radius:0}.tt-correction-target-menu button[aria-selected="true"]{background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 89%)}.tt-correction-target-menu strong{font-size:10px}.tt-correction-target-menu small{overflow:hidden;width:100%;color:var(--tt-muted);font-size:10px;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-mode{display:grid;width:100%;grid-template-columns:repeat(4,minmax(0,1fr));gap:3px;padding:3px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-bg)}.tt-correction-mode label,.tt-correction-mode button{display:flex;min-width:0;min-height:32px;align-items:center;justify-content:center;gap:4px;padding:0 7px;border:0;border-radius:7px;background:transparent;color:var(--tt-muted);cursor:pointer;font-size:11px;font-weight:700}.tt-correction-mode label.active,.tt-correction-mode button.active{background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 86%);color:var(--tt-text)}.tt-correction-mode input{position:absolute;opacity:0;pointer-events:none}.tt-correction-mode em{display:inline-flex;min-width:17px;height:17px;align-items:center;justify-content:center;border-radius:999px;background:var(--tt-card);font-size:10px;font-style:normal}
.tt-correction-workbench-scroll,.tt-correction-settings-scroll{min-width:0;min-height:0;flex:1;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;scrollbar-gutter:stable}.tt-correction-workbench-scroll.editor{touch-action:auto;scrollbar-gutter:auto}.tt-correction-editor-pane,.tt-correction-candidates-pane,.tt-correction-settings-page{display:flex;min-width:0;flex-direction:column;gap:7px;padding:1px}.tt-correction-editor-pane{height:100%;min-height:0}
.tt-correction-target-summary,.tt-correction-source-card,.tt-correction-candidate,.tt-correction-review-summary,.tt-correction-card,.tt-correction-preview,.tt-correction-context-metrics,.tt-correction-context-state{overflow:hidden;border:1px solid var(--tt-line);border-radius:13px;background:var(--tt-card)}
.tt-correction-warning{flex:none;overflow:hidden;margin:0;padding:0;border:1px solid color-mix(in srgb,var(--tt-correction-warning),var(--tt-line) 58%);border-radius:9px;background:color-mix(in srgb,var(--tt-correction-warning),var(--tt-card) 93%);font-size:10px;line-height:1.45}.tt-correction-warning summary{padding:6px 9px;cursor:pointer;font-weight:700}.tt-correction-warning p{margin:0;padding:0 9px 8px;color:var(--tt-text);white-space:normal}
.tt-correction-source-card>header,.tt-correction-candidate>header,.tt-correction-candidate>footer,.tt-correction-card>header,.tt-correction-card>footer,.tt-correction-preview>header{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:9px 11px}.tt-correction-source-card>header>div,.tt-correction-candidate>header>div,.tt-correction-card>header>div,.tt-correction-preview>header>div{display:flex;min-width:0;flex-direction:column;gap:2px}.tt-correction-source-card strong,.tt-correction-candidate strong,.tt-correction-card strong,.tt-correction-preview strong{font-size:11px}.tt-correction-source-card small,.tt-correction-source-card header span,.tt-correction-candidate small,.tt-correction-card small,.tt-correction-card header span,.tt-correction-preview small,.tt-correction-preview header span{color:var(--tt-muted);font-size:10px}
.tt-correction-source-card{display:flex;min-height:0;flex:1;flex-direction:column}.tt-correction-source{min-height:0;max-height:none;overflow-x:hidden;overflow-y:auto;flex:1;padding:12px;border-top:1px solid var(--tt-line);background:var(--tt-bg);color:var(--tt-text);font:11px/1.68 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text;touch-action:auto;-webkit-touch-callout:default;overscroll-behavior:auto;-webkit-overflow-scrolling:touch}
.tt-correction-source code,.tt-correction-source pre{color:var(--tt-text)}.tt-correction-source blockquote{color:var(--tt-muted)}
.tt-correction-selection-panel{flex:none;border-top:1px solid var(--tt-line)}.tt-correction-selection-tools{display:flex;align-items:center;gap:8px;padding:7px 9px}.tt-correction-selection-tools button,.tt-correction-paragraphs button,.tt-correction-candidate button,.tt-correction-card button,.tt-correction-load-more,.tt-correction-volatile button{min-height:34px;padding:6px 10px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg);color:var(--tt-text);font-size:10px}.tt-correction-selection-tools span{color:var(--tt-muted);font-size:10px;line-height:1.4}.tt-correction-paragraphs{display:flex;max-height:118px;overflow:auto;flex-direction:column;gap:4px;padding:0 9px 7px;overscroll-behavior:auto}.tt-correction-paragraphs button{display:grid;grid-template-columns:34px minmax(0,1fr);align-items:start;gap:6px;text-align:left}.tt-correction-paragraphs button.active{border-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 90%)}.tt-correction-paragraphs b{color:var(--tt-correction-accent);font-size:10px}.tt-correction-paragraphs span{line-height:1.4;overflow-wrap:anywhere}.tt-correction-selected{padding:7px 9px;border-top:1px solid var(--tt-line)}.tt-correction-selected strong,.tt-correction-selected small{font-size:10px}.tt-correction-selected small{color:var(--tt-muted)}.tt-correction-selected p{max-height:86px;overflow:auto;margin:4px 0;font-size:10px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-correction-blocked,.tt-correction-session-error,.tt-correction-risk,.tt-correction-apply-error{margin:0;padding:8px 10px;border:1px solid color-mix(in srgb,var(--tt-correction-danger),var(--tt-line) 55%);border-radius:9px;background:color-mix(in srgb,var(--tt-correction-danger),var(--tt-card) 94%);color:var(--tt-correction-danger);font-size:10px;line-height:1.5}.tt-correction-blocked p,.tt-correction-risk p{margin:3px 0}.tt-correction-risk p[data-level="confirm"]{color:var(--tt-correction-warning)}.tt-correction-risk p[data-level="blocked"]{font-weight:700}
.tt-correction-composer{position:relative;display:flex;flex:none;flex-direction:column;gap:4px;padding:6px;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-card)}.tt-correction-compose-row{position:relative;display:grid;grid-template-columns:38px minmax(0,1fr) 42px;align-items:end;gap:5px}.tt-correction-compose-row textarea{box-sizing:border-box;min-width:0;min-height:42px;max-height:112px;overflow-y:auto;padding:9px 10px;border:1px solid var(--tt-line);border-radius:9px;resize:none;background:var(--tt-bg);color:var(--tt-text);font-size:11px;line-height:1.5}.tt-correction-quick-trigger{display:flex;width:38px;height:42px;align-items:center;justify-content:center;padding:0;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-bg);color:var(--tt-correction-accent)}.tt-correction-quick-trigger svg{width:17px;height:17px}.tt-correction-quick-menu{position:absolute;z-index:20;right:0;bottom:calc(100% + 7px);left:0;display:flex;flex-direction:column;overflow:auto;max-height:min(var(--tt-oracle-menu-space,430px),430px);overscroll-behavior:contain;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-card);box-shadow:0 10px 30px rgba(0,0,0,.18)}.tt-correction-quick-menu header{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:8px 10px;border-bottom:1px solid var(--tt-line)}.tt-correction-quick-menu header strong{font-size:11px}.tt-correction-quick-menu header small{color:var(--tt-muted);font-size:10px}.tt-correction-quick-menu>button{display:flex;width:100%;min-height:38px;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border:0;border-bottom:1px solid var(--tt-line);background:var(--tt-card);color:var(--tt-text);font-size:10px;text-align:left}.tt-correction-quick-menu>button:last-child{border-bottom:0}.tt-correction-quick-menu>button em{color:var(--tt-muted);font-size:16px;font-style:normal}.tt-correction-submit{display:flex;width:42px;height:42px;align-items:center;justify-content:center;padding:0;border:0;border-radius:10px;background:var(--tt-correction-accent);color:#fff;font-size:18px;font-weight:800;line-height:1}.tt-correction-submit.stop{background:var(--tt-correction-danger)}.tt-correction-submit:disabled{opacity:.45}.tt-correction-composer>small{padding-left:43px;color:var(--tt-muted);font-size:10px}
.tt-correction-live,.tt-correction-volatile{overflow:hidden;margin:0;border:1px dashed var(--tt-line);border-radius:9px;background:var(--tt-bg)}.tt-correction-live summary,.tt-correction-volatile strong{display:block;padding:7px 9px;font-size:10px}.tt-correction-live pre,.tt-correction-volatile pre{max-height:180px;overflow:auto;margin:0;padding:9px;border-top:1px solid var(--tt-line);font:10px/1.55 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}.tt-correction-volatile p{margin:0;padding:0 9px 7px;color:var(--tt-muted);font-size:10px}.tt-correction-volatile button{margin:8px}
.tt-correction-generate-feedback{margin:0;padding:6px 9px;border:1px solid color-mix(in srgb,var(--tt-correction-warning),var(--tt-line) 55%);border-radius:8px;background:color-mix(in srgb,var(--tt-correction-warning),var(--tt-card) 93%);color:var(--tt-text);font-size:10px;line-height:1.45}
.tt-correction-review-summary{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:10px 11px}.tt-correction-review-summary>div{display:flex;flex-direction:column;gap:2px}.tt-correction-review-summary strong{font-size:12px}.tt-correction-review-summary small,.tt-correction-review-summary span{color:var(--tt-muted);font-size:10px}.tt-correction-candidate>header>span{flex:none;padding:4px 7px;border-radius:999px;background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 88%);color:var(--tt-correction-accent);font-size:10px;font-weight:700}.tt-correction-instruction,.tt-correction-application-state{margin:0;padding:9px 11px;border-top:1px solid var(--tt-line);color:var(--tt-muted);font-size:10px;line-height:1.5}.tt-correction-application-state{color:var(--tt-text);font-weight:650}.tt-correction-candidate>details{border-top:1px solid var(--tt-line)}.tt-correction-candidate>details summary{padding:9px 11px;cursor:pointer;font-size:10px;font-weight:700}.tt-correction-candidate>details pre,.tt-correction-diff{max-height:340px;overflow:auto;margin:0;padding:10px 11px;border-top:1px solid var(--tt-line);background:var(--tt-bg);font:10px/1.65 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;overscroll-behavior:contain}.tt-correction-diff ins{background:var(--tt-correction-insert);color:inherit;text-decoration:none}.tt-correction-diff del{background:var(--tt-correction-delete);color:inherit}.tt-correction-diff-omitted{display:block;margin:8px 0;padding:7px;border:1px dashed var(--tt-line);border-radius:7px;color:var(--tt-muted);text-align:center;white-space:normal}.tt-correction-compare{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:var(--tt-line)}.tt-correction-compare section{min-width:0;background:var(--tt-bg)}.tt-correction-compare b{display:block;padding:7px 10px;color:var(--tt-muted);font-size:10px}.tt-correction-expand,.tt-correction-load-more{display:block;width:calc(100% - 22px);min-height:38px;margin:8px 11px;border-style:dashed!important}.tt-correction-candidate>footer{justify-content:flex-start;flex-wrap:wrap;border-top:1px solid var(--tt-line)}.tt-correction-candidate button.primary,.tt-correction-card button.primary{border-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 84%);font-weight:700}.tt-correction-candidate button:disabled{opacity:.48}
.tt-correction-settings-page{width:100%;max-width:980px;margin:0 auto}
.tt-correction-selection-context{padding:9px 10px;border-radius:10px;background:color-mix(in srgb,var(--tt-card) 64%,transparent)}
.tt-correction-selection-context>strong{margin-bottom:5px}
.tt-correction-selection-context-list{display:flex;min-width:0;flex-direction:column}
.tt-correction-selection-context label.tt-correction-selection-setting{display:grid;min-height:40px;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;padding:3px 0;border-top:1px solid color-mix(in srgb,var(--tt-line) 64%,transparent)}
.tt-correction-selection-context label.tt-correction-selection-setting:first-child{border-top:0}
.tt-correction-selection-context label.tt-correction-selection-setting>span:first-child{font-weight:650;line-height:1.35}
.tt-correction-selection-number{display:flex;min-width:0;align-items:center;justify-content:flex-end;gap:6px}
.tt-correction-selection-context .tt-correction-selection-number input[type="number"]{box-sizing:border-box;width:78px;min-height:34px;padding:5px 8px;text-align:end;font-variant-numeric:tabular-nums}
.tt-correction-selection-number em{color:var(--prompt-secondary);font-size:11px;font-style:normal;white-space:nowrap}
.tt-correction-selection-context>small{display:block;margin-top:5px}
.tt-correction-selection-context .tt-oracle-recipe-toggle{justify-self:end}
.tt-correction-selection-state{display:grid;min-width:0;min-height:42px;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:7px;padding:6px 8px;border-inline-start:3px solid var(--prompt-warning);background:color-mix(in srgb,var(--prompt-warning) 5%,transparent)}
.tt-correction-selection-state>span:first-child{align-self:start;padding-top:2px;color:var(--prompt-warning);font-size:12px;line-height:1.3}
.tt-correction-selection-state>div{display:flex;min-width:0;flex-direction:column;gap:1px}
.tt-correction-selection-state strong{font-size:12px;line-height:1.35}
.tt-correction-selection-state small{color:var(--prompt-secondary);font-size:10px;line-height:1.35}
.tt-correction-selection-state>button{display:flex;min-height:36px;align-items:center;gap:3px;padding:4px 5px;border:0;border-radius:7px;background:transparent;color:var(--prompt-accent);font:inherit;font-size:11px;font-weight:650;white-space:nowrap}
.tt-correction-selection-state.success{min-height:34px;grid-template-columns:auto minmax(0,1fr);padding-block:4px;border-inline-start-color:var(--prompt-success);background:transparent;color:var(--prompt-secondary)}
.tt-correction-selection-state.success>span:first-child{color:var(--prompt-success)}
.tt-correction-context-state{display:flex;flex-direction:column;gap:2px;padding:9px 11px}.tt-correction-context-state strong{font-size:11px}.tt-correction-context-state small{color:var(--tt-muted);font-size:10px;line-height:1.45}.tt-correction-context-state.dirty{border-color:color-mix(in srgb,var(--tt-correction-warning),var(--tt-line) 50%)}.tt-correction-context-metrics{display:grid;grid-template-columns:repeat(3,1fr)}.tt-correction-context-metrics div{display:flex;flex-direction:column;gap:2px;padding:10px;border-left:1px solid var(--tt-line)}.tt-correction-context-metrics div:first-child{border-left:0}.tt-correction-context-metrics strong{font-size:14px}.tt-correction-context-metrics small{color:var(--tt-muted);font-size:10px}.tt-correction-warnings{padding:8px 10px;border-top:1px solid color-mix(in srgb,var(--tt-correction-warning),var(--tt-line) 55%);background:color-mix(in srgb,var(--tt-correction-warning),var(--tt-card) 93%);font-size:10px}.tt-correction-warnings p{margin:3px 0}.tt-correction-sections{display:flex;flex-direction:column;gap:6px;padding:0 10px 10px}.tt-correction-sections details{overflow:hidden;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-bg)}.tt-correction-sections summary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:40px;padding:8px 10px;cursor:pointer;font-size:10px;font-weight:700}.tt-correction-sections summary small{font-weight:400}.tt-correction-sections pre{max-height:320px;overflow:auto;margin:0;padding:10px;border-top:1px solid var(--tt-line);font:10px/1.6 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-correction-selection-empty{padding:18px 14px;text-align:center}.tt-correction-selection-empty strong{font-size:12px}.tt-correction-selection-empty p{max-width:560px;margin:6px auto 0;color:var(--tt-muted);font-size:10px;line-height:1.6}.tt-correction-safety-note{overflow:hidden;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-card)}.tt-correction-safety-note summary{display:flex;min-height:40px;align-items:center;justify-content:space-between;gap:10px;padding:7px 11px;cursor:pointer;font-size:11px;font-weight:700}.tt-correction-safety-note summary small{color:var(--tt-muted);font-size:10px;font-weight:500}.tt-correction-safety-note ul{margin:0;padding:9px 12px 11px 29px;border-top:1px solid var(--tt-line);color:var(--tt-muted);font-size:10px;line-height:1.6}
@container(min-width:720px){.tt-correction-source{font-size:12px}.tt-correction-compare{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container(max-width:470px){.tt-correction-brand{min-width:auto}.tt-correction-brand small{display:none}.tt-correction-focusbar{gap:5px;padding:6px}.tt-correction-focusbar>button{width:36px;height:36px}.tt-correction-controlbar{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.tt-correction-target-picker{grid-column:1/-1}.tt-correction-mode label{min-width:0;min-height:34px}.tt-correction-source{font-size:12px}.tt-correction-selection-tools{align-items:stretch;flex-direction:column}.tt-correction-selection-tools button,.tt-correction-paragraphs button{width:100%;min-height:40px}.tt-correction-composer{padding-bottom:6px}.tt-correction-compose-row{grid-template-columns:38px minmax(0,1fr) 42px}.tt-correction-compose-row textarea{min-height:42px;font-size:16px;scroll-margin-bottom:90px}.tt-correction-compare,.tt-correction-request-boundary dl{grid-template-columns:1fr}.tt-correction-candidate>header{align-items:flex-start;flex-direction:column}.tt-correction-candidate>header>span{align-self:flex-start}.tt-correction-candidate>footer{align-items:stretch;flex-direction:column}.tt-correction-candidate>footer button{width:100%;min-height:44px}.tt-correction-review-summary{align-items:flex-start;flex-direction:column}.tt-correction-context-metrics strong{font-size:12px}.tt-correction-sections summary{align-items:flex-start;flex-direction:column}.tt-correction-protocol-flow li{grid-template-columns:28px minmax(0,1fr)}}
#tavern-toolbox-root[data-density="large"] .tt-correction-source,#tavern-toolbox-root[data-density="large"] .tt-correction-selected p,#tavern-toolbox-root[data-density="large"] .tt-correction-sections summary{font-size:12px}
#tavern-toolbox-root[data-theme="ink"] .tt-correction-target-summary,#tavern-toolbox-root[data-theme="ink"] .tt-correction-source-card,#tavern-toolbox-root[data-theme="ink"] .tt-correction-candidate,#tavern-toolbox-root[data-theme="ink"] .tt-correction-card,#tavern-toolbox-root[data-theme="ink"] .tt-correction-preview{border-width:1.5px;box-shadow:none}
/* v0.25.2: content-first correction workbench. These rules intentionally override the v0.25.1 card layout. */
.tt-correction-workbench{gap:5px}
.tt-correction-focusbar{display:grid;grid-template-columns:max-content minmax(0,1fr) 34px 34px;align-items:stretch;gap:4px;padding:3px;border-radius:10px}
.tt-correction-focusbar>button{box-sizing:border-box;width:34px;min-width:34px;height:34px;min-height:34px;max-height:34px;border-radius:8px}
.tt-correction-focusbar .tt-correction-target-picker{position:static;display:block;min-width:0;height:34px}
.tt-correction-focusbar .tt-correction-target-trigger{box-sizing:border-box;width:auto;min-width:74px;height:34px;min-height:34px;max-height:34px}
.tt-correction-focusbar .tt-correction-target-menu{right:3px;left:3px}
.tt-correction-controlbar{display:flex;min-height:31px;align-items:center;justify-content:space-between;padding:0 2px;border:0;border-radius:0;background:transparent}
.tt-correction-mode{display:grid;width:100%;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;padding:2px;border-radius:8px}
.tt-correction-mode label,.tt-correction-mode button{min-height:29px}
.tt-correction-workbench-scroll.editor{display:flex;min-height:0}
.tt-correction-editor-pane{flex:1;min-height:min-content;gap:4px;padding:0}
.tt-correction-warning{padding:4px 8px;font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tt-correction-blocked,.tt-correction-session-error,.tt-correction-apply-error{padding:0;overflow:hidden}
.tt-correction-blocked summary,.tt-correction-session-error summary,.tt-correction-apply-error summary{padding:5px 8px;cursor:pointer;font-size:10px;font-weight:700}
.tt-correction-blocked p,.tt-correction-session-error p,.tt-correction-apply-error p{margin:0;padding:0 8px 7px;font-size:10px}
.tt-correction-source-card{min-height:0;flex:1;border-radius:11px}
.tt-correction-source-card>header{min-height:29px;padding:3px 9px}
.tt-correction-source-card>header strong{font-size:10px}
.tt-correction-source-card>header span{font-size:10px}
.tt-correction-source-wrap{position:relative;isolation:isolate;display:flex;min-height:64px;flex:1;overflow:hidden;border-top:1px solid var(--tt-line);background:var(--tt-bg);contain:layout paint}
.tt-correction-selection-guard *{user-select:none!important;-webkit-user-select:none!important}.tt-correction-selection-guard .tt-correction-source,.tt-correction-selection-guard .tt-correction-source *,.tt-correction-selection-guard :is(textarea,input,[contenteditable="true"]){user-select:text!important;-webkit-user-select:text!important}
.tt-correction-source{border-top:0;padding:10px 11px;font-family:inherit;font-size:11px;line-height:1.65;overscroll-behavior:contain;touch-action:auto}
.tt-correction-source mark{padding:0 1px;border-radius:2px;background:color-mix(in srgb,var(--tt-correction-accent),transparent 72%);color:inherit}
.tt-correction-source--drafting mark{opacity:.34}
.tt-correction-selection-panel{position:relative;display:flex;flex:none;flex-direction:column;border-top:1px solid var(--tt-line);background:var(--tt-card)}
.tt-correction-selection-stable{display:flex;flex-direction:column;gap:5px;padding:6px 8px}
.tt-correction-selection-summary{display:flex;align-items:center;justify-content:space-between;gap:7px}.tt-correction-selection-summary>strong{font-size:11px}.tt-correction-selection-summary>div{display:flex;align-items:center;gap:4px}.tt-correction-selection-summary button,.tt-correction-selection-draft button{min-height:32px;padding:4px 8px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-bg);color:var(--tt-text);font-size:10px;font-weight:700}.tt-correction-selection-stable>small{color:var(--tt-muted);font-size:10px;line-height:1.4}
.tt-correction-selection-draft{display:grid;min-height:46px;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:5px;padding:6px 8px}.tt-correction-selection-draft>div{display:flex;min-width:0;flex-direction:column;gap:1px}.tt-correction-selection-draft strong{font-size:11px}.tt-correction-selection-draft small{overflow:hidden;color:var(--tt-muted);font-size:10px;text-overflow:ellipsis;white-space:nowrap}.tt-correction-selection-draft [data-use-selection]{border-color:var(--tt-correction-accent);background:var(--tt-correction-accent);color:#fff}
.tt-correction-composer{gap:3px;margin-right:0;padding:3px 0 3px;border:0;border-radius:0;background:transparent}
.tt-correction-compose-row{grid-template-columns:36px minmax(0,1fr) 40px;gap:5px}
.tt-correction-compose-row textarea{min-height:40px;max-height:86px;padding:8px 9px;border-radius:10px;font-size:11px;line-height:1.45}
.tt-correction-quick-trigger{width:36px;height:40px;border-radius:10px}
.tt-correction-submit{position:relative;z-index:21;width:40px;height:40px;border-radius:10px}.tt-correction-submit svg{display:block;width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tt-correction-live{margin:0;padding:4px 8px;border:0;border-radius:7px;background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 91%);color:var(--tt-correction-accent);font-size:10px}
.tt-correction-volatile{font-size:10px}

.tt-correction-workbench-scroll.output{overflow:hidden}
.tt-correction-output-pane{display:flex;height:100%;min-height:0;padding:0}.tt-correction-output-card{display:flex;min-width:0;min-height:0;flex:1;overflow:hidden;flex-direction:column;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-card)}.tt-correction-output-card>header{display:flex;flex:none;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-bottom:1px solid var(--tt-line)}.tt-correction-output-card>header>div{display:flex;min-width:0;flex-direction:column;gap:2px}.tt-correction-output-card>header strong{font-size:12px}.tt-correction-output-card>header small{color:var(--tt-muted);font-size:10px}.tt-correction-output-card>header>span{flex:none;padding:3px 7px;border-radius:999px;background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 88%);color:var(--tt-correction-accent);font-size:10px;font-weight:700}.tt-correction-output-card[data-status="failed"]>header>span,.tt-correction-output-card[data-status="stopped"]>header>span{background:color-mix(in srgb,var(--tt-correction-danger),var(--tt-card) 90%);color:var(--tt-correction-danger)}.tt-correction-output-instruction{display:grid;flex:none;grid-template-columns:auto minmax(0,1fr);gap:7px;margin:0;padding:7px 10px;border-bottom:1px solid var(--tt-line);font-size:10px;line-height:1.45}.tt-correction-output-instruction b{color:var(--tt-muted)}.tt-correction-output-instruction span{overflow-wrap:anywhere}.tt-correction-output-error{flex:none;padding:7px 10px;border-bottom:1px solid color-mix(in srgb,var(--tt-correction-danger),var(--tt-line) 55%);background:color-mix(in srgb,var(--tt-correction-danger),var(--tt-card) 94%);color:var(--tt-correction-danger);font-size:10px;line-height:1.45}.tt-correction-output-error p{margin:2px 0 0}.tt-correction-output-body{display:flex;min-height:0;flex:1;overflow:hidden;background:var(--tt-bg)}.tt-correction-output-body pre{min-width:0;min-height:0;overflow:auto;flex:1;margin:0;padding:11px;color:var(--tt-text);font:11px/1.65 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text;touch-action:pan-y;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}.tt-correction-output-wait{display:flex;align-items:center;justify-content:center;flex:1;flex-direction:column;gap:9px;color:var(--tt-muted);font-size:10px}.tt-correction-output-wait span{width:20px;height:20px;border:2px solid var(--tt-line);border-top-color:var(--tt-correction-accent);border-radius:50%;animation:tt-spin .8s linear infinite}.tt-correction-output-card>footer{display:flex;flex:none;justify-content:flex-end;gap:6px;padding:7px 42px 7px 8px;border-top:1px solid var(--tt-line)}.tt-correction-output-card>footer button{min-height:34px;padding:6px 10px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg);color:var(--tt-text);font-size:10px}.tt-correction-output-card>footer button.primary{border-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 84%);font-weight:700}.tt-correction-output-card>footer button.danger{border-color:var(--tt-correction-danger);color:var(--tt-correction-danger);font-weight:700}
.tt-correction-candidates-pane{height:100%;min-height:min-content;gap:5px;padding:0}
.tt-correction-candidate-list{display:flex;flex:none;overflow:hidden;max-height:min(28vh,176px);flex-direction:column;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-card)}
.tt-correction-candidate-list>header{display:flex;flex:none;min-height:30px;align-items:center;justify-content:space-between;padding:4px 8px;border-bottom:1px solid var(--tt-line)}.tt-correction-candidate-list>header strong{font-size:11px}.tt-correction-candidate-list>header span{display:flex;min-width:20px;height:20px;align-items:center;justify-content:center;border-radius:999px;background:var(--tt-bg);color:var(--tt-muted);font-size:10px;font-weight:700}
.tt-correction-candidate-list>div{min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}.tt-correction-candidate-list article{display:grid;min-height:48px;grid-template-columns:minmax(0,1fr) 38px;align-items:stretch;border-left:3px solid transparent}.tt-correction-candidate-list article+article{border-top:1px solid var(--tt-line)}.tt-correction-candidate-list article.active{border-left-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 93%)}.tt-correction-candidate-list article>button{border:0;background:transparent;color:var(--tt-text)}.tt-correction-candidate-list [data-active-candidate]{display:grid;min-width:0;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:7px;padding:6px 7px;text-align:left}.tt-correction-candidate-list [data-active-candidate]>span{display:flex;overflow:hidden;min-width:0;flex-direction:column;gap:2px}.tt-correction-candidate-list [data-active-candidate] strong,.tt-correction-candidate-list [data-active-candidate] small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tt-correction-candidate-list [data-active-candidate] strong{font-size:10px}.tt-correction-candidate-list [data-active-candidate] small{color:var(--tt-muted);font-size:10px}.tt-correction-candidate-list [data-active-candidate] em{font-size:10px;font-style:normal;font-weight:700;white-space:nowrap}.tt-correction-candidate-list article[data-status="applied"] em{color:var(--tt-correction-accent)}.tt-correction-candidate-list article[data-status="stale"] em,.tt-correction-candidate-list article[data-status="blocked"] em{color:var(--tt-muted)}
.tt-correction-candidate-delete{display:flex;min-width:38px;align-items:center;justify-content:center;padding:0}.tt-correction-candidate-delete svg{display:block;width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.tt-correction-candidate-delete:hover,.tt-correction-candidate-delete:focus-visible{color:var(--tt-correction-danger)}
.tt-correction-reviewbar{display:flex;flex:none;min-height:36px;align-items:center;gap:7px;padding:4px 6px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-card)}
.tt-correction-reviewbar label{display:grid;min-width:0;flex:1;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:5px}
.tt-correction-reviewbar label>span{color:var(--tt-muted);font-size:10px}
.tt-correction-reviewbar select{min-width:0;height:28px;padding:2px 6px;border:0;background:transparent;color:var(--tt-text);font-size:10px;font-weight:650;text-overflow:ellipsis}
.tt-correction-candidate-status{max-width:55%;overflow-wrap:anywhere;padding:3px 7px;border-radius:999px;background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 88%);color:var(--tt-correction-accent);font-size:11px;font-weight:700}
.tt-correction-review-workspace{display:flex;min-height:0;flex:1;overflow:hidden;flex-direction:column;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-card)}
.tt-correction-review-workspace>header{display:flex;flex:none;align-items:center;gap:7px;min-height:34px;padding:5px 8px}
.tt-correction-review-workspace>header>div{display:flex;min-width:0;flex-direction:column;gap:1px}
.tt-correction-review-workspace>header strong{font-size:11px}
.tt-correction-review-workspace>header small{overflow:hidden;color:var(--tt-muted);font-size:11px;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-risk-summary{padding:4px 8px;border-bottom:1px solid var(--tt-line);overflow-wrap:anywhere}
.tt-correction-risk-summary summary{display:flex;align-items:center;min-height:32px;padding:3px 6px;cursor:pointer;color:var(--tt-correction-warning);font-size:10px;font-weight:700}
.tt-correction-risk-summary p{margin:4px 0;color:var(--tt-correction-warning);font-size:10px}
.tt-correction-review-tabs{display:grid;flex:none;grid-template-columns:repeat(3,1fr);gap:2px;padding:3px;border-top:1px solid var(--tt-line);border-bottom:1px solid var(--tt-line);background:var(--tt-bg)}
.tt-correction-review-tabs button{min-height:28px;padding:3px 6px;border:0;border-radius:6px;background:transparent;color:var(--tt-muted);font-size:11px;font-weight:700}
.tt-correction-review-tabs button.active{background:var(--tt-card);color:var(--tt-text);box-shadow:0 1px 4px rgba(0,0,0,.08)}
.tt-correction-review-body{min-height:48px;overflow:auto;flex:1;background:var(--tt-bg);overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y}
.tt-correction-candidate-text,.tt-correction-review-body .tt-correction-diff,.tt-correction-review-body .tt-correction-compare pre{box-sizing:border-box;max-height:none;overflow:visible;margin:0;padding:11px;border:0;background:transparent;color:var(--tt-text);font:11px/1.65 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-correction-review-body .tt-correction-compare{min-height:100%;grid-template-columns:1fr}
.tt-correction-review-body .tt-correction-compare section+section{border-top:1px solid var(--tt-line)}
.tt-correction-review-workspace>footer button{min-height:36px;padding:5px 8px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg);color:var(--tt-text);font-size:11px;font-weight:650}
.tt-correction-review-workspace>footer button.primary{border-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 84%);font-weight:700}
.tt-correction-review-workspace>footer button.danger{border-color:color-mix(in srgb,var(--tt-correction-danger),var(--tt-line) 38%);color:var(--tt-correction-danger)}
.tt-correction-review-workspace>footer button:disabled{opacity:.48}
.tt-correction-candidate-cleanup{position:relative;display:flex;flex:none;justify-content:flex-start;min-height:30px}.tt-correction-candidate-cleanup details{position:relative}.tt-correction-candidate-cleanup summary{display:flex;min-height:30px;align-items:center;padding:3px 7px;border-radius:7px;color:var(--tt-muted);cursor:pointer;font-size:10px;font-weight:700;list-style:none}.tt-correction-candidate-cleanup summary::-webkit-details-marker{display:none}.tt-correction-candidate-cleanup details[open] summary{background:var(--tt-bg);color:var(--tt-text)}.tt-correction-candidate-cleanup details>div{position:absolute;z-index:12;bottom:calc(100% + 5px);left:0;display:flex;width:max-content;max-width:min(86vw,430px);max-height:var(--tt-oracle-menu-space,none);overflow:auto;overscroll-behavior:contain;flex-direction:column;padding:4px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised,var(--tt-card));box-shadow:0 8px 22px rgba(0,0,0,.16)}.tt-correction-candidate-cleanup button{flex:none;min-height:36px;padding:6px 9px;border:0;border-radius:6px;background:transparent;color:var(--tt-text);font-size:10px;text-align:left}.tt-correction-candidate-cleanup button+button{border-top:1px solid var(--tt-line);border-radius:0}.tt-correction-candidate-cleanup button.danger{color:var(--tt-correction-danger);font-weight:700}

@container(min-width:720px){.tt-correction-review-body.compare .tt-correction-compare{grid-template-columns:repeat(2,minmax(0,1fr))}.tt-correction-review-body.compare .tt-correction-compare section+section{border-top:0;border-left:1px solid var(--tt-line)}}
@container(max-width:470px){.tt-correction-focusbar{grid-template-columns:minmax(0,1.2fr) minmax(72px,.72fr) 34px 34px;padding:3px}.tt-correction-focusbar>button{width:34px;height:34px}.tt-correction-focusbar .tt-correction-target-trigger{height:34px}.tt-correction-target-trigger{padding:0 6px}.tt-correction-mode label,.tt-correction-mode button{min-height:28px}.tt-correction-source{font-size:12px}.tt-correction-compose-row{grid-template-columns:35px minmax(0,1fr) 38px}.tt-correction-quick-trigger{width:35px}.tt-correction-submit{width:38px}.tt-correction-compose-row textarea{font-size:16px;scroll-margin-bottom:70px}.tt-correction-reviewbar{padding:3px 5px}.tt-correction-candidate-status{max-width:92px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}

/* v0.25.6-v0.26.2: aligned controls, bounded selection and compact menus. */
.tt-correction-focusbar .tt-correction-target-trigger{font-family:inherit;font-size:11px;font-weight:650;line-height:1}
.tt-correction-source,.tt-correction-candidate-text,.tt-correction-review-body .tt-correction-compare pre{user-select:text;-webkit-user-select:text}
.tt-correction-source{font-family:inherit;font-size:12px;line-height:1.68;white-space:normal;overflow-wrap:anywhere}
.tt-correction-source p,.tt-correction-candidate-text p{margin:0 0 7px}.tt-correction-source p:last-child,.tt-correction-candidate-text p:last-child{margin-bottom:0}
.tt-correction-source h1,.tt-correction-source h2,.tt-correction-source h3,.tt-correction-candidate-text h1,.tt-correction-candidate-text h2,.tt-correction-candidate-text h3{margin:10px 0 6px;line-height:1.32}.tt-correction-source h1,.tt-correction-candidate-text h1{font-size:16px}.tt-correction-source h2,.tt-correction-candidate-text h2{font-size:14px}.tt-correction-source h3,.tt-correction-candidate-text h3{font-size:13px}
.tt-correction-source blockquote{margin:7px 0;padding:3px 0 3px 10px;border-left:3px solid var(--tt-correction-accent);color:var(--tt-muted)}
.tt-correction-source code,.tt-correction-candidate-text code{padding:1px 4px;border-radius:4px;background:var(--tt-oracle-subtle,var(--tt-control));font:11px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace}
.tt-correction-source pre{overflow:auto;margin:7px 0;padding:9px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-subtle,var(--tt-control));font:11px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap}
.tt-correction-source .tt-md-fence+pre{margin-top:7px;margin-bottom:0;border-radius:8px 8px 0 0}.tt-correction-source pre+pre{margin:0;border-top:0;border-radius:0}.tt-correction-source pre:has(+.tt-md-fence){margin-bottom:7px;border-radius:0 0 8px 8px}
.tt-correction-source .tt-md-list{position:relative;display:flex;gap:7px;margin:4px 0;padding-left:16px}.tt-correction-source .tt-md-list:before{position:absolute;left:3px;content:'•';color:var(--tt-correction-accent)}.tt-correction-source .tt-md-list.ordered:before{content:'›'}
.tt-correction-source .tt-md-rule{height:9px}.tt-correction-source .tt-md-rule hr{margin:4px 0;border:0;border-top:1px solid var(--tt-line)}
.tt-correction-source .tt-md-fence{height:0;overflow:hidden}.tt-correction-source .tt-md-gap{display:block;height:7px}
.tt-correction .tt-md-syntax{display:none!important}
.tt-correction-candidate-text{font-family:inherit;font-size:12px;line-height:1.68;white-space:normal}
.tt-correction-review-body .tt-correction-diff,.tt-correction-review-body .tt-correction-compare pre{font-size:11px;line-height:1.62}
.tt-correction-quick-menu{background:var(--tt-oracle-raised,var(--tt-card));opacity:1}
.tt-correction-quick-list{min-height:min(44px,100%);overflow-y:auto;overscroll-behavior:contain}
.tt-correction-quick-list>button{display:flex;width:100%;min-height:43px;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border:0;border-bottom:1px solid var(--tt-line);background:var(--tt-oracle-raised,var(--tt-card));color:var(--tt-text);text-align:left}
.tt-correction-quick-list>button>span{display:flex;overflow:hidden;min-width:0;flex:1;flex-direction:column;gap:2px}.tt-correction-quick-list strong{overflow:hidden;font-size:11px;text-overflow:ellipsis;white-space:nowrap}.tt-correction-quick-list small{display:-webkit-box;overflow:hidden;color:var(--tt-muted);font-size:10px;line-height:1.35;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:anywhere}.tt-correction-quick-list em{flex:none;color:var(--tt-muted);font-size:16px;font-style:normal}.tt-correction-quick-list>p{margin:0;padding:14px;color:var(--tt-muted);font-size:11px;text-align:center}
.tt-correction-quick-menu>footer{display:flex;flex:none;justify-content:flex-end;padding:5px 7px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-raised,var(--tt-card))}.tt-correction-quick-menu>footer button{min-height:32px;padding:5px 8px;border:0;border-radius:7px;background:var(--tt-oracle-subtle,var(--tt-bg));color:var(--tt-correction-accent);font-size:10px;font-weight:700}
.tt-correction-target-menu{background:var(--tt-oracle-raised,var(--tt-card));opacity:1}
.tt-correction-focusbar .tt-correction-target-picker,.tt-correction-focusbar .tt-oracle-connection-picker{align-self:stretch;height:34px}.tt-correction-focusbar .tt-correction-target-trigger{min-height:34px;max-height:34px;margin:0;vertical-align:top}
.tt-correction-target-menu{display:flex;overflow-y:auto;max-height:min(var(--tt-oracle-menu-space,480px),480px);flex-direction:column;padding:0}.tt-correction-target-menu>header{display:flex;flex:none;align-items:center;justify-content:space-between;gap:8px;padding:7px 9px;border-bottom:1px solid var(--tt-line)}.tt-correction-target-menu>header span{font-size:10px;font-weight:700}.tt-correction-target-menu>header small{color:var(--tt-muted);font-size:10px}.tt-correction-target-jump{display:grid;flex:none;grid-template-columns:minmax(0,1fr) auto;gap:5px;padding:6px 7px;border-bottom:1px solid var(--tt-line)}.tt-correction-target-jump input{min-width:0;height:31px;padding:4px 8px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-bg);color:var(--tt-text);font-size:11px}.tt-correction-target-jump button,.tt-correction-target-menu>footer button{display:flex;width:auto;min-height:31px;align-items:center;justify-content:center;flex-direction:row;padding:4px 9px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-oracle-subtle,var(--tt-bg));color:var(--tt-correction-accent);font-size:10px;font-weight:700}.tt-correction-target-list{min-height:min(48px,100%);overflow-y:auto;padding:3px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}.tt-correction-target-menu .tt-correction-target-list>button{min-height:68px;padding:7px 8px}.tt-correction-target-menu strong{display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px;font-size:11px}.tt-correction-target-menu strong em{color:var(--tt-muted);font-size:10px;font-style:normal;font-weight:500}.tt-correction-target-menu small{display:-webkit-box;overflow:hidden;color:var(--tt-text);font-size:10px;line-height:1.45;white-space:normal;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow-wrap:anywhere}.tt-correction-target-divider{display:flex;align-items:center;gap:6px;padding:5px 7px;color:var(--tt-muted);font-size:10px}.tt-correction-target-divider:before,.tt-correction-target-divider:after{height:1px;flex:1;background:var(--tt-line);content:''}.tt-correction-target-menu>footer{display:flex;flex:none;align-items:center;justify-content:space-between;gap:8px;padding:6px 7px;border-top:1px solid var(--tt-line)}.tt-correction-target-menu>footer span{color:var(--tt-muted);font-size:10px}
.tt-correction-controlbar{font-family:inherit}.tt-correction-mode label,.tt-correction-mode button{font-family:inherit;font-size:11px;font-weight:700;line-height:1}
@container(max-width:470px){.tt-correction-focusbar{grid-template-columns:max-content minmax(70px,1fr) 32px 32px;gap:3px;padding:2px}.tt-correction-focusbar .tt-correction-target-picker,.tt-correction-focusbar .tt-oracle-connection-picker{grid-column:auto;grid-row:auto;height:32px}.tt-correction-focusbar>button{grid-row:auto;width:32px;min-width:32px;height:32px;min-height:32px;max-height:32px}.tt-correction-focusbar>button[data-refresh],.tt-correction-focusbar>button[data-open-settings]{grid-column:auto}.tt-correction-focusbar .tt-correction-target-trigger{min-width:70px}.tt-correction-focusbar .tt-correction-target-trigger{height:32px;min-height:32px;max-height:32px;padding-left:6px;font-size:11px}.tt-correction-focusbar .tt-correction-target-menu{right:2px;left:2px}.tt-correction-source-card>header{min-height:27px;padding:2px 8px}.tt-correction-source-card>header strong,.tt-correction-source-card>header span{font-size:11px}.tt-correction-source{font-size:13px}.tt-correction-candidate-text{font-size:13px}.tt-correction-controlbar{min-height:31px}.tt-correction-mode label,.tt-correction-mode button{min-height:27px}.tt-correction-reviewbar label>span,.tt-correction-reviewbar select,.tt-correction-risk-summary summary{font-size:11px}.tt-correction-quick-menu{right:0;left:0}.tt-correction-safety-note summary{align-items:flex-start;flex-direction:column;gap:2px}}

/* v0.25.9-v0.26.2 + shared Oracle connection picker overrides, compact composer and unified draft selection. */
.tt-correction-focusbar .tt-oracle-connection-picker{position:static;display:block;min-width:0;height:34px;align-self:stretch}
.tt-correction-focusbar>button,.tt-correction-focusbar .tt-correction-target-trigger,.tt-correction-focusbar .tt-oracle-picker-current{box-sizing:border-box;height:34px;min-height:34px;max-height:34px;align-self:stretch;margin:0;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg)!important;color:var(--tt-text);line-height:1}
.tt-correction-focusbar .tt-oracle-picker-current{padding:0 7px!important;font-family:inherit;font-size:11px!important;font-weight:650}.tt-correction-focusbar .tt-oracle-picker-current:disabled{opacity:.5}
.tt-correction-focusbar .tt-oracle-connection-picker.is-invalid .tt-oracle-picker-current{border-color:var(--tt-correction-danger)!important;color:var(--tt-correction-danger)}
.tt-correction-focusbar .tt-oracle-connection-menu{box-sizing:border-box;z-index:26;top:calc(100% + 6px);right:3px;left:3px;max-height:min(var(--tt-oracle-menu-space,400px),400px);border-radius:10px;background:var(--tt-oracle-raised,var(--tt-card))}
.tt-correction-focusbar .tt-oracle-picker-warning{background:color-mix(in srgb,var(--tt-correction-danger),var(--tt-oracle-raised,var(--tt-card)) 88%);color:var(--tt-correction-danger)}
.tt-correction-focusbar .tt-oracle-picker-menu>input{box-sizing:border-box;font-size:12px}
.tt-correction-focusbar .tt-oracle-picker-list>button.active{border-color:color-mix(in srgb,var(--tt-correction-accent),var(--tt-line) 45%);background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 89%)!important}
.tt-correction-focusbar .tt-oracle-picker-list em{color:var(--tt-correction-accent)}
.tt-correction-compose-row{grid-template-columns:34px minmax(0,1fr) 36px}.tt-correction-compose-row textarea{min-height:36px;max-height:72px;padding:6px 8px;resize:none!important;scrollbar-width:none}.tt-correction-compose-row textarea::-webkit-resizer{display:none}.tt-correction-compose-row textarea::-webkit-scrollbar{width:0;height:0}.tt-correction-quick-trigger{width:34px;height:36px}.tt-correction-submit{width:36px;height:36px}
@container(max-width:599px){.tt-correction-focusbar .tt-oracle-connection-menu{right:2px;left:2px}.tt-correction-focusbar .tt-oracle-picker-menu>input{font-size:16px}}
@container(max-width:470px){.tt-correction-focusbar>button,.tt-correction-focusbar .tt-correction-target-trigger,.tt-correction-focusbar .tt-oracle-picker-current{height:32px;min-height:32px;max-height:32px}.tt-correction-focusbar .tt-oracle-picker-current{padding:0 6px!important;font-size:11px!important}.tt-correction-compose-row{grid-template-columns:34px minmax(0,1fr) 36px}.tt-correction-compose-row textarea{min-height:36px;max-height:72px;padding:6px 8px;font-size:16px;line-height:1.35;scroll-margin-bottom:64px}.tt-correction-quick-trigger{width:34px;height:36px}.tt-correction-submit{width:36px;height:36px}}

@container(max-width:620px){.tt-correction-selection-context label.tt-correction-selection-setting{grid-template-columns:minmax(0,1fr) auto}.tt-correction-selection-state{grid-template-columns:auto minmax(0,1fr)}.tt-correction-selection-state>button{grid-column:2;justify-self:start;margin-left:-5px}}

/* v0.26.5-v0.26.6: stable streaming follow, manual recovery and iterative candidate review. */
.tt-correction-output-body{position:relative}
.tt-correction-output-body pre{padding-bottom:48px}
.tt-correction-output-follow{position:absolute;z-index:3;right:12px;bottom:10px;min-height:32px;padding:5px 10px;border:1px solid var(--tt-correction-accent);border-radius:999px;background:color-mix(in srgb,var(--tt-card),transparent 5%);box-shadow:0 4px 14px rgba(0,0,0,.16);color:var(--tt-correction-accent);font-size:10px;font-weight:700;backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}
.tt-correction-output-follow[hidden]{display:none!important}
.tt-correction-output-card>footer button:disabled{opacity:.5}
.tt-correction-output-card>footer{flex-wrap:wrap}
@container(max-width:620px){.tt-correction-candidate-list{max-height:min(26vh,152px)}.tt-correction-candidate-list article{min-height:52px;grid-template-columns:minmax(0,1fr) 42px}.tt-correction-candidate-delete{min-width:42px}.tt-correction-candidate-cleanup button{flex:none;min-height:40px}.tt-correction-review-workspace>header{flex-wrap:wrap}.tt-correction-review-workspace>header>div{flex:1}}

/* Stage 3: tap/drag selection UX, purified reading capsules, HTML card hint, zero-jump drag stack, 3-tier container layout. */
.tt-correction-source-card>header{flex-wrap:nowrap;gap:6px}
.tt-correction-source-card>header>div:first-child{flex:1;min-width:0}
.tt-correction-source-card>header span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-input-toggle,.tt-correction-source-card>header>.tt-correction-input-toggle{display:inline-grid;flex:none;flex-direction:row;width:auto;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px;padding:2px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg)}
.tt-correction-input-toggle button{min-width:40px;min-height:32px;padding:0 9px;border:0;border-radius:6px;background:transparent;color:var(--tt-muted);cursor:pointer;font-size:11px;font-weight:700;line-height:1;white-space:nowrap;touch-action:manipulation}
.tt-correction-input-toggle button.active{background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 85%);color:var(--tt-text)}
.tt-correction-html-hint{display:flex;flex:none;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-top:1px solid var(--tt-line);background:color-mix(in srgb,var(--tt-correction-warning),var(--tt-card) 92%);color:var(--tt-text);font-size:11px;line-height:1.4}
.tt-correction-html-hint>span{min-width:0;flex:1}
.tt-correction-html-hint>button{flex:none;min-height:32px;padding:4px 10px;border:1px solid var(--tt-correction-accent);border-radius:8px;background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 86%);color:var(--tt-text);cursor:pointer;font-size:11px;font-weight:700;white-space:nowrap;touch-action:manipulation}
.tt-correction-source.tt-correction-source--tap{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.tt-correction-source.tt-correction-source--drag{user-select:text;-webkit-user-select:text;-webkit-touch-callout:default;touch-action:auto}
@media(hover:none) and (pointer:coarse){.tt-correction-source.tt-correction-source--full{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}}
.tt-correction-unit{cursor:pointer;border-radius:4px;transition:background-color .12s ease;-webkit-tap-highlight-color:transparent}
@media(hover:hover){.tt-correction-unit:hover{background:color-mix(in srgb,var(--tt-correction-accent),transparent 88%)}}
.tt-correction-unit.is-selected mark,.tt-correction-unit.is-partial mark{padding:1px 2px;border-radius:3px;background:color-mix(in srgb,var(--tt-correction-accent),transparent 72%);color:inherit}
.tt-correction-inline-raw{display:inline;padding:1px 4px;border-radius:4px;background:var(--tt-oracle-subtle,var(--tt-control));color:var(--tt-text);font:11px/1.45 ui-monospace,SFMono-Regular,Consolas,monospace}
.tt-correction-inline-raw.muted{color:var(--tt-muted);opacity:.85}
.tt-correction-tap-blocked-note{margin:0 0 8px;padding:7px 9px;border:1px solid color-mix(in srgb,var(--tt-correction-warning),var(--tt-line) 55%);border-radius:8px;background:color-mix(in srgb,var(--tt-correction-warning),var(--tt-card) 92%);color:var(--tt-text);font-size:11px;line-height:1.45}
.tt-correction-capsule{margin:6px 0;overflow:hidden;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-card)}
.tt-correction-capsule-toggle{display:flex;width:100%;min-height:34px;align-items:center;justify-content:space-between;gap:8px;padding:6px 9px;border:0;background:transparent;color:var(--tt-muted);cursor:pointer;font-size:11px;font-weight:650;text-align:left;touch-action:manipulation}
.tt-correction-capsule-toggle>span{overflow:hidden;min-width:0;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-capsule-toggle>em{flex:none;color:var(--tt-muted);font-style:normal}
.tt-correction-capsule-toggle[aria-expanded="true"]{border-bottom:1px solid var(--tt-line);color:var(--tt-text)}
.tt-correction-capsule-body,.tt-correction-source .tt-correction-capsule-body,.tt-correction-candidate-text .tt-correction-capsule-body{max-height:220px;overflow-x:auto;overflow-y:auto;margin:0;padding:8px 10px;border:0;border-radius:0;background:var(--tt-bg);color:var(--tt-text);font:11px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre;overflow-wrap:normal;user-select:text;-webkit-user-select:text}
.tt-correction-capsule-body[hidden]{display:none!important}
.tt-correction-tap-panel{display:flex;flex-direction:column;gap:5px;padding:6px 8px}
.tt-correction-tap-status{display:flex;min-width:0;align-items:baseline;justify-content:space-between;gap:8px}
.tt-correction-tap-status>strong{flex:none;font-size:11px;white-space:nowrap}
.tt-correction-tap-status>small{overflow:hidden;color:var(--tt-muted);font-size:10px;line-height:1.35;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-tap-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;padding-right:calc(var(--tt-resize-handle-size,34px) + 4px)}
.tt-correction-granularity{display:inline-grid;flex:none;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px;padding:2px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg)}
.tt-correction-granularity button{min-width:36px;min-height:32px;padding:0 8px;border:0;border-radius:6px;background:transparent;color:var(--tt-muted);cursor:pointer;font-size:11px;font-weight:700;line-height:1;white-space:nowrap;touch-action:manipulation}
.tt-correction-granularity button.active{background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 85%);color:var(--tt-text)}
.tt-correction-tap-controls{display:flex;min-width:0;flex:1;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:5px}
.tt-correction-tap-controls .tt-correction-boundary-group{display:inline-flex;flex:none;align-items:center;gap:3px;padding-left:5px;border-left:1px solid var(--tt-line)}
.tt-correction-tap-controls .tt-correction-boundary-group:first-child{padding-left:0;border-left:0}
.tt-correction-tap-controls .tt-correction-boundary-group b{color:var(--tt-muted);font-size:10px;white-space:nowrap}
.tt-correction-tap-controls .tt-correction-boundary-group button{box-sizing:border-box;width:32px;min-width:32px;min-height:32px;padding:0;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-bg);color:var(--tt-text);cursor:pointer;font-size:14px;font-weight:700;line-height:1;touch-action:manipulation}
.tt-correction-tap-controls button:disabled{opacity:.34;cursor:not-allowed}
.tt-correction-tap-actions{display:inline-flex;flex:none;align-items:center;gap:4px;margin-left:auto}
.tt-correction-tap-actions button{min-height:32px;padding:4px 9px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-bg);color:var(--tt-text);cursor:pointer;font-size:11px;font-weight:700;white-space:nowrap;touch-action:manipulation}
.tt-correction-tap-actions .tt-correction-range-btn.active{border-color:var(--tt-correction-accent);background:var(--tt-correction-accent);color:#fff}
.tt-correction-selection-stack{display:grid;align-items:stretch}
.tt-correction-selection-stack>.tt-correction-selection-stable,.tt-correction-selection-stack>.tt-correction-selection-draft{grid-area:1/1;box-sizing:border-box;min-width:0;min-height:48px;padding:6px calc(var(--tt-resize-handle-size,34px) + 4px) 6px 8px}
.tt-correction-selection-stack>.is-active{visibility:visible;pointer-events:auto}
.tt-correction-selection-stack>.is-inactive{visibility:hidden;pointer-events:none}
.tt-correction-selection-stack .tt-correction-selection-stable{display:flex;justify-content:center}
.tt-correction-selection-stack .tt-correction-selection-summary{display:flex;width:100%;flex-direction:row;align-items:center;justify-content:space-between;gap:8px}
.tt-correction-selection-stack .tt-correction-selection-summary>div:first-child{display:flex;min-width:0;flex:1;flex-direction:column;gap:1px}
.tt-correction-selection-stack .tt-correction-selection-summary>div:first-child small{overflow:hidden;color:var(--tt-muted);font-size:10px;line-height:1.35;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-selection-stack .tt-correction-drag-actions{display:flex;width:auto;flex:none;align-items:center;gap:4px}
.tt-correction-selection-stack .tt-correction-drag-actions button{flex:none;min-height:32px;padding:4px 10px}
.tt-correction-selection-stack .tt-correction-selection-draft{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:5px}
.tt-correction-selection-stack .tt-correction-selection-draft>div{grid-column:auto;display:flex;min-width:0;flex-direction:column;gap:1px}
.tt-correction-selection-stack .tt-correction-selection-draft button{min-height:32px;padding:4px 9px;white-space:nowrap}
@container(max-width:599px){
  .tt-correction-input-toggle button{min-width:38px;min-height:34px;padding:0 7px;font-size:11px}
  .tt-correction-html-hint{flex-wrap:wrap;padding:6px 8px}
  .tt-correction-html-hint>button{min-height:36px}
  .tt-correction-tap-panel{gap:5px;padding:6px}
  .tt-correction-tap-bar{flex-direction:column;align-items:stretch;gap:5px;padding-right:0}
  .tt-correction-granularity{display:grid;width:100%}
  .tt-correction-granularity button{min-height:36px}
  .tt-correction-tap-controls{justify-content:space-between;gap:4px;padding-right:calc(var(--tt-resize-handle-size,34px) + 4px)}
  .tt-correction-tap-controls .tt-correction-boundary-group{gap:2px;padding-left:0;border-left:0}
  .tt-correction-tap-controls .tt-correction-boundary-group button{width:32px;min-width:32px;min-height:36px}
  .tt-correction-tap-actions{gap:3px;margin-left:0}
  .tt-correction-tap-actions button{min-height:36px;padding:4px 7px;font-size:10px}
  .tt-correction-selection-stack>.tt-correction-selection-stable,.tt-correction-selection-stack>.tt-correction-selection-draft{min-height:52px;padding:6px calc(var(--tt-resize-handle-size,34px) + 4px) 6px 8px}
  .tt-correction-selection-stack .tt-correction-drag-actions button,.tt-correction-selection-stack .tt-correction-selection-draft button{min-height:36px}
}
@container(min-width:600px) and (max-width:1023px){
  .tt-correction-tap-bar{flex-wrap:wrap;gap:6px;padding-right:calc(var(--tt-resize-handle-size,34px) + 4px)}
}
@container(min-width:1024px){
  .tt-correction-tap-bar{flex-wrap:nowrap;gap:8px;padding-right:calc(var(--tt-resize-handle-size,34px) + 4px)}
  .tt-correction-tap-controls{flex-wrap:nowrap}
}
/* Stage 4: quick panel (presets + target chips + commands), compose context bar, notes, review footer, in-place manual edit, and target text dialog. */
.tt-correction .tt-correction-quick-trigger{position:relative;overflow:visible}
.tt-correction-quick-badge{position:absolute;top:-4px;right:-4px;display:inline-flex;min-width:16px;height:16px;align-items:center;justify-content:center;padding:0 4px;border-radius:999px;background:var(--tt-correction-accent);color:var(--tt-correction-on-accent);font-size:10px;font-weight:750;line-height:1;box-shadow:0 1px 4px rgba(0,0,0,.22);pointer-events:none}
.tt-correction-compose-context{display:flex;align-items:center;gap:5px;min-width:0;padding:1px 0}
.tt-correction .tt-correction-context-pill{box-sizing:border-box;display:inline-flex;flex:none;align-items:center;gap:4px;max-width:100%;min-height:24px;height:24px;padding:0 4px 0 8px;border:1px solid color-mix(in srgb,var(--tt-correction-accent),var(--tt-line) 55%);border-radius:999px;background:color-mix(in srgb,var(--tt-correction-accent) 10%,var(--tt-card));color:var(--tt-text);font-size:11px;font-weight:600;line-height:1;white-space:nowrap}
.tt-correction .tt-correction-context-pill--action{padding:0 9px;cursor:pointer;touch-action:manipulation}
.tt-correction .tt-correction-context-pill--action:disabled{opacity:.48;cursor:not-allowed}
.tt-correction-context-pill>span{overflow:hidden;max-width:210px;text-overflow:ellipsis;white-space:nowrap}
.tt-correction .tt-correction-context-pill>button{display:inline-flex;min-width:20px;width:20px;min-height:20px;height:20px;align-items:center;justify-content:center;padding:0;border:0;border-radius:999px;background:transparent;color:var(--tt-muted);cursor:pointer;font-size:11px;line-height:1;touch-action:manipulation}
.tt-correction .tt-correction-context-pill>button:hover,.tt-correction .tt-correction-context-pill>button:focus-visible{background:color-mix(in srgb,var(--tt-correction-accent) 16%,transparent);color:var(--tt-text)}
.tt-correction-quick-menu{overflow:hidden;display:flex;flex-direction:column;background:var(--tt-oracle-raised,var(--tt-card))}
.tt-correction-quick-head{display:flex;flex:none;min-height:36px;align-items:center;gap:8px;padding:4px 6px 4px 10px;border-bottom:1px solid var(--tt-line)}
.tt-correction-quick-head strong{font-size:12px;font-weight:750;white-space:nowrap}
.tt-correction-quick-hint{margin-left:auto;color:var(--tt-muted);font-size:10px;white-space:nowrap}
.tt-correction .tt-correction-quick-close{display:inline-flex;flex:none;min-width:32px;width:32px;min-height:32px;height:32px;align-items:center;justify-content:center;padding:0;border:0;border-radius:7px;background:transparent;color:var(--tt-muted);cursor:pointer;font-size:13px;line-height:1;touch-action:manipulation}
.tt-correction .tt-correction-quick-close:hover,.tt-correction .tt-correction-quick-close:focus-visible{background:var(--tt-oracle-subtle,var(--tt-bg));color:var(--tt-text)}
.tt-correction-quick-body{flex:1;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.tt-correction-quick-section{display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-bottom:1px solid var(--tt-line)}
.tt-correction-quick-section:last-child{border-bottom:0;padding-bottom:4px}
.tt-correction-quick-section-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tt-correction-quick-section-head>span{color:var(--tt-muted);font-size:11px;font-weight:700}
.tt-correction .tt-correction-quick-link{min-height:32px;padding:2px 8px;border:0;border-radius:7px;background:transparent;color:var(--tt-correction-accent);cursor:pointer;font-size:11px;font-weight:700;line-height:1;white-space:nowrap;touch-action:manipulation}
.tt-correction .tt-correction-quick-link:hover,.tt-correction .tt-correction-quick-link:focus-visible{background:color-mix(in srgb,var(--tt-correction-accent) 12%,transparent)}
.tt-correction .tt-correction-quick-link:disabled{opacity:.45;cursor:not-allowed}
.tt-correction-quick-presets{display:flex;flex-wrap:nowrap;align-items:center;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:thin}
.tt-correction .tt-correction-preset-pill{display:inline-flex;flex:none;min-height:32px;height:32px;align-items:center;justify-content:center;padding:0 11px;border:1px solid var(--tt-line);border-radius:999px;background:var(--tt-bg);color:var(--tt-text);cursor:pointer;font-size:11px;font-weight:650;line-height:1;white-space:nowrap;touch-action:manipulation}
.tt-correction .tt-correction-preset-pill.active{border-color:var(--tt-correction-accent);background:var(--tt-correction-accent);color:var(--tt-correction-on-accent)}
.tt-correction .tt-correction-preset-pill--action{border-style:dashed;color:var(--tt-correction-accent)}
.tt-correction .tt-correction-preset-pill:disabled{opacity:.45;cursor:not-allowed}
.tt-correction-quick-preset-desc,.tt-correction-quick-target-summary{margin:0;color:var(--tt-muted);font-size:11px;line-height:1.4}
.tt-correction-target-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px}
.tt-correction .tt-correction-target-chip{position:relative;box-sizing:border-box;display:inline-flex;min-height:32px;height:32px;align-items:center;justify-content:flex-start;gap:4px;padding:0 10px 0 8px;border:1px solid var(--tt-line);border-radius:999px;background:var(--tt-bg);color:var(--tt-text);cursor:pointer;font-size:11px;font-weight:650;line-height:1;text-align:left;touch-action:manipulation}
.tt-correction .tt-correction-target-chip.is-selected{border-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent) 12%,var(--tt-card));color:var(--tt-text)}
.tt-correction .tt-correction-target-chip:disabled{opacity:.45;cursor:not-allowed}
.tt-correction-target-check{display:inline-flex;flex:none;width:14px;justify-content:center;color:var(--tt-correction-accent);font-size:12px;font-weight:800;line-height:1}
.tt-correction-target-label{overflow:hidden;min-width:0;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-target-dot{position:absolute;top:4px;right:6px;width:6px;height:6px;border-radius:999px;background:var(--tt-correction-accent)}
.tt-correction-quick-body .tt-correction-quick-list{overflow:visible;min-height:auto;margin:0 -10px}
.tt-correction-quick-foot{display:flex;flex:none;justify-content:flex-end;padding:5px 7px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-raised,var(--tt-card))}
.tt-correction .tt-correction-quick-foot button{min-height:32px;padding:5px 10px;border:0;border-radius:7px;background:var(--tt-oracle-subtle,var(--tt-bg));color:var(--tt-correction-accent);cursor:pointer;font-size:11px;font-weight:700;touch-action:manipulation}
.tt-correction-notes{border-bottom:1px solid var(--tt-line);background:var(--tt-oracle-subtle,var(--tt-card))}
.tt-correction-notes>summary{display:flex;min-height:34px;align-items:center;padding:5px 10px;cursor:pointer;color:var(--tt-text);font-size:11px;font-weight:650}
.tt-correction-notes>pre{box-sizing:border-box;max-height:clamp(120px,36vh,280px);overflow:auto;margin:0;padding:8px 10px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-subtle,var(--tt-card));color:var(--tt-text);font:11px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;overscroll-behavior:contain;user-select:text;-webkit-user-select:text}
.tt-correction-review-workspace>footer{display:flex;flex:none;flex-wrap:wrap;align-items:center;gap:6px;padding:6px 8px;border-top:1px solid var(--tt-line)}
.tt-correction .tt-correction-review-workspace>footer button{min-height:36px;padding:5px 10px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg);color:var(--tt-text);font-size:12px;font-weight:650;line-height:1.2}
.tt-correction .tt-correction-review-workspace>footer button.primary{border-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 82%);color:var(--tt-text);font-weight:700}
.tt-correction .tt-correction-review-workspace>footer button.danger{border-color:color-mix(in srgb,var(--tt-correction-danger),var(--tt-line) 38%);color:var(--tt-correction-danger)}
.tt-correction .tt-correction-review-workspace>footer button:disabled{opacity:.48}
.tt-correction-review-more{position:relative;flex:none}
.tt-correction-review-more>summary{box-sizing:border-box;display:flex;width:36px;height:36px;align-items:center;justify-content:center;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg);color:var(--tt-text);cursor:pointer;font-size:15px;font-weight:700;line-height:1;list-style:none;touch-action:manipulation}
.tt-correction-review-more>summary::-webkit-details-marker{display:none}
.tt-correction-review-more[open]>summary{border-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent) 12%,var(--tt-card))}
.tt-correction-review-more-menu{position:absolute;z-index:22;bottom:calc(100% + 6px);left:0;display:flex;min-width:148px;max-width:min(82vw,280px);flex-direction:column;padding:4px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised,var(--tt-card));box-shadow:0 8px 24px rgba(0,0,0,.18)}
.tt-correction .tt-correction-review-more-menu>button{min-height:36px;padding:6px 10px;border:0;border-radius:6px;background:transparent;color:var(--tt-text);cursor:pointer;font-size:11px;font-weight:650;text-align:left;white-space:nowrap}
.tt-correction .tt-correction-review-more-menu>button+button{border-top:1px solid var(--tt-line);border-radius:0}
.tt-correction .tt-correction-review-more-menu>button:disabled{opacity:.45;cursor:not-allowed}
.tt-correction-review-primary{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;margin-left:auto;max-width:100%}
.tt-correction .tt-correction-review-primary>button{max-width:100%;white-space:normal;text-align:center;line-height:1.35}
.tt-correction-candidate-list.is-dimmed{max-height:76px;opacity:.5;pointer-events:none}
.tt-correction-review-body.manual-edit{display:flex;flex-direction:column;padding:8px 10px}
.tt-correction-manual-edit{display:flex;flex:1;min-height:0;flex-direction:column;gap:6px}
.tt-correction-manual-hint{margin:0;color:var(--tt-muted);font-size:11px;line-height:1.45}
.tt-correction-manual-context{padding:6px 8px;border:1px dashed var(--tt-line);border-radius:7px;background:var(--tt-card);color:var(--tt-muted);font-size:11px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text}
.tt-correction .tt-correction-manual-textarea{box-sizing:border-box;width:100%;flex:1;min-height:240px;padding:9px 10px;border:1px solid var(--tt-line);border-radius:8px;resize:vertical;background:var(--tt-card);color:var(--tt-text);font-size:13px;line-height:1.6;user-select:text;-webkit-user-select:text}
.tt-correction-manual-error{margin:0;padding:6px 9px;border:1px solid color-mix(in srgb,var(--tt-correction-danger),var(--tt-line) 55%);border-radius:8px;background:color-mix(in srgb,var(--tt-correction-danger),var(--tt-card) 94%);color:var(--tt-correction-danger);font-size:11px;line-height:1.45}
.tt-correction-manual-error[hidden]{display:none!important}
.tt-correction-review-workspace>footer.tt-correction-manual-footer{display:flex;justify-content:flex-end;gap:8px;padding:6px calc(var(--tt-resize-handle-size,34px) + 4px) 6px 8px}
.tt-correction-target-dialog-layer .tt-correction-target-dialog{box-sizing:border-box;display:flex;width:min(560px,calc(100vw - 24px));max-height:min(var(--tt-dialog-viewport-height,88vh),88vh);flex-direction:column;padding:0;overflow:hidden}
.tt-correction-target-dialog-head{flex:none;padding:12px 14px 10px;border-bottom:1px solid var(--tt-line)}
.tt-correction-target-dialog-head h3{margin:0 0 4px;font-size:14px}
.tt-correction-target-dialog-head p{margin:0;color:var(--tt-muted);font-size:11px;line-height:1.45}
.tt-correction-target-dialog-body{flex:1;min-height:0;overflow-y:auto;padding:10px 14px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.tt-correction-target-dialog-item{display:flex;flex-direction:column;gap:6px;padding-bottom:10px;border-bottom:1px solid var(--tt-line)}
.tt-correction-target-dialog-item:last-child{padding-bottom:0;border-bottom:0}
.tt-correction-target-dialog-item-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tt-correction-target-dialog-item-head strong{font-size:12px}
.tt-correction-target-dialog-layer .tt-correction-target-reset{min-height:32px;padding:3px 9px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-bg);color:var(--tt-muted);cursor:pointer;font-size:11px;font-weight:650;line-height:1;touch-action:manipulation}
.tt-correction-target-default{border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-subtle,var(--tt-bg))}
.tt-correction-target-default>summary{display:flex;min-height:32px;align-items:center;padding:4px 9px;cursor:pointer;color:var(--tt-muted);font-size:11px;font-weight:650}
.tt-correction-target-default-body{padding:6px 9px 8px;border-top:1px solid var(--tt-line)}
.tt-correction-target-default-body pre{margin:0;color:var(--tt-text);font:11px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-correction-target-default-t2{margin:6px 0 3px;color:var(--tt-muted);font-size:11px;font-weight:650}
.tt-correction-target-dialog-layer .tt-correction-target-override-input{box-sizing:border-box;width:100%;min-height:68px;padding:8px 9px;border:1px solid var(--tt-line);border-radius:8px;resize:vertical;background:var(--tt-bg);color:var(--tt-text);font-size:13px;line-height:1.5}
.tt-correction-target-dialog-error{flex:none;margin:0 14px 6px;padding:6px 9px;border:1px solid color-mix(in srgb,var(--tt-correction-danger),var(--tt-line) 55%);border-radius:8px;background:color-mix(in srgb,var(--tt-correction-danger),var(--tt-card) 94%);color:var(--tt-correction-danger);font-size:11px;line-height:1.45}
.tt-correction-target-dialog-error[hidden]{display:none!important}
.tt-correction-target-dialog-foot{flex:none;padding:8px 14px 10px;border-top:1px solid var(--tt-line);background:var(--tt-card)}
.tt-correction-target-dialog-foot .tt-dialog-actions{margin-top:0}
@container(max-width:599px){
  .tt-correction-quick-menu{left:0;right:0;width:auto;max-height:min(var(--tt-oracle-menu-space,440px),62vh,440px)}
  .tt-correction-quick-hint{display:none}
  .tt-correction .tt-correction-quick-close{margin-left:auto;min-width:36px;width:36px;min-height:36px;height:36px}
  .tt-correction .tt-correction-preset-pill,.tt-correction .tt-correction-target-chip{min-height:36px;height:36px}
  .tt-correction-compose-context{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}
  .tt-correction-compose-context::-webkit-scrollbar{display:none}
  .tt-correction-notes>pre{font-size:12px}
  .tt-correction-review-workspace>footer{display:grid;grid-template-columns:36px minmax(0,1fr) minmax(0,1fr);align-items:stretch;gap:6px;padding:6px}
  .tt-correction .tt-correction-review-workspace>footer>button{min-height:36px}
  .tt-correction-review-primary{grid-column:1/-1;margin-left:0;width:100%}
  .tt-correction .tt-correction-review-workspace>footer .tt-correction-review-primary>button{width:100%;min-height:44px}
  .tt-correction-candidate-cleanup{padding-right:calc(var(--tt-resize-handle-size,34px) + 4px)}
  .tt-correction .tt-correction-manual-textarea{min-height:180px;font-size:16px;scroll-margin-bottom:120px}
  .tt-correction-review-workspace>footer.tt-correction-manual-footer{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:6px calc(var(--tt-resize-handle-size,34px) + 4px) 6px 6px}
  .tt-correction .tt-correction-review-workspace>footer.tt-correction-manual-footer>button{width:100%;min-height:38px}
}
@container(min-width:600px) and (max-width:1023px){
  .tt-correction-quick-menu{left:0;right:auto;width:380px;max-height:min(var(--tt-oracle-menu-space,460px),60vh,460px)}
  .tt-correction-compose-context{flex-wrap:wrap;max-height:54px;overflow:hidden}
}
@container(min-width:1024px){
  .tt-correction-quick-menu{left:0;right:auto;width:420px;max-height:min(var(--tt-oracle-menu-space,480px),56vh,480px)}
  .tt-correction-compose-context{flex-wrap:wrap;max-height:54px;overflow:hidden}
}
@media(max-height:560px){
  .tt-correction-candidate-list.is-dimmed{max-height:52px}
  .tt-correction .tt-correction-manual-textarea{min-height:112px}
}
@media(max-width:599px){
  .tt-correction-target-dialog-layer .tt-correction-target-dialog{width:calc(100vw - 16px);max-width:100%}
  .tt-correction-target-dialog-layer .tt-correction-target-override-input{font-size:16px}
}
@media(prefers-reduced-motion:reduce){.tt-correction *{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
`;var qe=String.raw`
/* Oracle Evolution: warm amber-brown accent, unified single-row nav, <460 / 460-679 / >=680 responsive layout, Kaleido 3 ink net-white polish. */
#tavern-toolbox-root :is(.tt-shell-main,.tt-advisor-provider-body):has(.tt-evolution){display:flex;flex-direction:column;overflow:hidden}
.tt-advisor-provider-body>.tt-evolution{flex:1;min-height:0}
.tt-evolution [hidden],.tt-evo-modal-layer [hidden],.tt-evo-edit-layer [hidden]{display:none!important}
.tt-evolution{
  --tt-evo-accent:#9a6b3b;
  --tt-evo-on-accent:#fff;
  --tt-evo-ok:#2f7d55;
  --tt-evo-warn:#a5671a;
  --tt-evo-danger:#b4372c;
  --tt-evo-bw:1px;
  --tt-evo-shadow:0 6px 16px rgba(50,45,36,.08);
  --tt-oracle-accent:var(--tt-evo-accent);
  --prompt-accent:var(--tt-evo-accent);
  --app-accent:var(--tt-evo-accent);
  container-type:inline-size;
  container-name:evo-root;
  display:flex;
  height:100%;
  min-height:0;
  flex-direction:column;
  color:var(--tt-text);
  font-size:13.5px;
  line-height:1.55;
}
#tavern-toolbox-root[data-theme="dark"] .tt-evolution{
  --tt-evo-accent:#d69e43;
  --tt-evo-on-accent:#211b14;
  --tt-evo-ok:#5bc287;
  --tt-evo-warn:#eeb274;
  --tt-evo-danger:#ffaaa3;
  --tt-evo-shadow:0 8px 22px rgba(0,0,0,.32);
}
@media(prefers-color-scheme:dark){
  #tavern-toolbox-root[data-theme="auto"] .tt-evolution{
    --tt-evo-accent:#d69e43;
    --tt-evo-on-accent:#211b14;
    --tt-evo-ok:#5bc287;
    --tt-evo-warn:#eeb274;
    --tt-evo-danger:#ffaaa3;
    --tt-evo-shadow:0 8px 22px rgba(0,0,0,.32);
  }
}
#tavern-toolbox-root[data-theme="ink"] .tt-evolution{
  --tt-evo-accent:#204e66;
  --tt-evo-on-accent:#fff;
  --tt-evo-ok:#255432;
  --tt-evo-warn:#6b420e;
  --tt-evo-danger:#7a2720;
  --tt-evo-bw:1.5px;
  --tt-evo-shadow:none;
  --tt-text:#141413;
  --tt-oracle-muted:#4a4944;
  --tt-oracle-surface:#ffffff;
  --tt-oracle-page:#fcfcfa;
  --tt-oracle-raised:#ffffff;
  --tt-oracle-subtle:#f5f5f2;
  --tt-line:#3b3a35;
}
.tt-evolution button{font-family:inherit}
.tt-evolution .tt-oracle-submit.primary{border-color:var(--tt-evo-accent);background:var(--tt-evo-accent);color:var(--tt-evo-on-accent)}
.tt-evolution .tt-oracle-submit.tt-evo-submit{width:auto!important;min-width:56px!important;padding:0 13px!important;font-size:13px!important;font-weight:650!important;white-space:nowrap}
.tt-evo-ico-svg{display:inline-flex;align-items:center;justify-content:center;width:15px;height:15px;flex:none;color:currentColor!important}
.tt-evo-ico-svg svg{display:block;width:15px;height:15px;pointer-events:none}
.tt-evo-ico-text-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px}

/* Unified Single-Row Top Nav Bar */
.tt-evo-navbar{display:flex;flex:none;align-items:center;justify-content:space-between;gap:6px;min-height:38px;padding:2px 0 6px;border-bottom:var(--tt-evo-bw) solid var(--tt-line);position:relative;z-index:18}
.tt-evo-nav-tabs{display:inline-flex;flex:none;align-items:center;gap:2px;padding:2px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-page)}
.tt-evo-nav-tab{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:32px!important;height:32px;padding:0 10px!important;border:0!important;border-radius:8px!important;background:transparent!important;color:var(--tt-oracle-muted)!important;font-size:12.5px!important;font-weight:600!important;white-space:nowrap}
.tt-evo-nav-tab:hover:not(:disabled):not(.is-on){color:var(--tt-text)!important;background:var(--tt-oracle-subtle)!important}
.tt-evo-nav-tab.is-on{background:var(--tt-evo-accent)!important;color:var(--tt-evo-on-accent)!important;font-weight:650!important}
.tt-evo-nav-cnt{font-size:11.5px;font-variant-numeric:tabular-nums;opacity:.88}
.tt-evo-nav-dot{width:6px;height:6px;border-radius:999px;background:var(--tt-evo-warn);flex:none}
.tt-evo-nav-tab.is-on .tt-evo-nav-dot{background:var(--tt-evo-on-accent)}
.tt-evo-nav-right{display:flex;flex:1;min-width:0;align-items:center;justify-content:flex-end;gap:5px}
.tt-evo-nav-act{min-height:34px!important;height:34px!important}
.tt-evo-navbar .tt-oracle-picker{flex:0 1 168px;min-width:86px;max-width:210px}
.tt-evo-navbar .tt-oracle-picker-current{min-height:34px;height:34px;border-width:var(--tt-evo-bw);font-size:12px!important}
.tt-evo-navbar .tt-oracle-picker-menu{right:0;left:auto;min-width:236px;max-width:min(320px,calc(100vw - 24px));z-index:30}
.tt-evo-navbar .tt-thread-switcher.compact{flex:0 1 132px;min-width:74px;max-width:170px}
.tt-evo-navbar .tt-thread-switcher.compact .tt-thread-current{min-height:34px;height:34px;border-width:var(--tt-evo-bw)}
.tt-evo-navbar .tt-thread-switcher.compact .tt-thread-current strong{font-size:12px}
.tt-evo-navbar .tt-thread-switcher.compact .tt-thread-menu{top:calc(100% + 6px);right:0;left:auto;min-width:244px;max-width:min(320px,calc(100vw - 24px));z-index:30}
.tt-thread-menu-new{display:flex;align-items:center;justify-content:center;width:100%;min-height:34px!important;height:34px!important;padding:0 10px!important;border:var(--tt-evo-bw) dashed color-mix(in srgb,var(--tt-evo-accent) 55%,var(--tt-line))!important;border-radius:8px!important;background:color-mix(in srgb,var(--tt-evo-accent) 8%,transparent)!important;color:var(--tt-evo-accent)!important;font-size:12.5px!important;font-weight:650!important;margin-bottom:4px}
.tt-thread-menu-new:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-accent) 16%,transparent)!important}

/* Shared Buttons, Controls & Banners */
.tt-evo-ico-btn{display:inline-flex;align-items:center;justify-content:center;gap:4px;box-sizing:border-box;min-width:32px;height:32px;min-height:32px;padding:0 6px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:9px!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important;font-size:14px!important;white-space:nowrap}
.tt-evo-ico-btn:hover:not(:disabled){background:var(--tt-oracle-subtle)!important}
.tt-evo-ico-btn .tt-action-icon,.tt-evo-ico-btn svg{display:block;width:15px;height:15px;pointer-events:none}
.tt-evo-ghost-btn{min-height:32px!important;height:32px;padding:0 11px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:9px!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important;font-size:12.5px!important;font-weight:600!important;white-space:nowrap}
.tt-evo-ghost-btn:hover:not(:disabled){background:var(--tt-oracle-subtle)!important}
.tt-evo-primary-btn{min-height:34px!important;height:34px;padding:0 14px!important;border:0!important;border-radius:9px!important;background:var(--tt-evo-accent)!important;color:var(--tt-evo-on-accent)!important;font-size:13px!important;font-weight:650!important;white-space:nowrap}
.tt-evo-sm-primary{min-height:32px!important;height:32px;padding:0 11px!important;font-size:12.5px!important}
.tt-evo-link-btn{min-height:32px!important;height:32px;padding:0 8px!important;border:0!important;border-radius:8px!important;background:transparent!important;color:var(--tt-evo-accent)!important;font-size:12.5px!important;font-weight:650!important;white-space:nowrap}
.tt-evo-link-btn:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-accent) 10%,transparent)!important}
.tt-evo-danger-btn{min-height:32px!important;height:32px;padding:0 11px!important;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-danger) 48%,var(--tt-line))!important;border-radius:9px!important;background:transparent!important;color:var(--tt-evo-danger)!important;font-size:12.5px!important;font-weight:600!important;white-space:nowrap}
.tt-evo-danger-btn:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-danger) 10%,transparent)!important}
.tt-evo-sm-btn{min-width:32px!important;height:32px!important;min-height:32px!important;padding:0 9px!important;font-size:12px!important;font-weight:550!important}
.tt-evo-inp{box-sizing:border-box;min-width:0;height:34px;min-height:34px;padding:0 10px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-page);color:var(--tt-text);font:inherit;font-size:13px}
.tt-evo-flex-inp{flex:1 1 140px}
.tt-evo-sel{box-sizing:border-box;min-height:34px;height:34px;max-width:100%;padding:0 10px!important;line-height:normal!important;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-page);color:var(--tt-text);font:inherit;font-size:12.5px}
.tt-evo-num{box-sizing:border-box;width:68px;height:32px;min-height:32px;padding:0 8px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-page);color:var(--tt-text);font:inherit;font-size:13px;font-variant-numeric:tabular-nums;text-align:center}
.tt-evo-muted{color:var(--tt-oracle-muted)}
.tt-evo-form-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.tt-evo-cap-group{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.tt-evo-field-lbl{color:var(--tt-oracle-muted);font-size:12.5px;font-weight:600;flex:none}
.tt-evo-caret{color:var(--tt-oracle-muted);font-size:11px;flex:none}
.tt-evo-short{display:none}
.tt-evo-drawer-hint{width:100%;color:var(--tt-oracle-muted);font-size:12px;line-height:1.45}
.tt-evo-drawer-switch{display:inline-flex;align-items:center;gap:8px;min-height:32px;font-size:12.5px;color:var(--tt-text);cursor:pointer}
.tt-evo-seg{display:inline-flex;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:9px;overflow:hidden;background:var(--tt-oracle-page)}
.tt-evo-seg button{min-height:32px!important;height:32px;padding:0 10px!important;border:0!important;border-radius:0!important;background:transparent!important;color:var(--tt-text)!important;font-size:12.5px!important;font-weight:550!important;white-space:nowrap}
.tt-evo-seg button+button{border-left:var(--tt-evo-bw) solid var(--tt-line)!important}
.tt-evo-seg button.is-on{background:var(--tt-evo-accent)!important;color:var(--tt-evo-on-accent)!important;font-weight:650!important}
.tt-evo-cap{min-width:44px;min-height:32px!important;height:32px;padding:0 11px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:999px!important;background:transparent!important;color:var(--tt-text)!important;font-size:12.5px!important;font-weight:550!important;white-space:nowrap}
.tt-evo-cap.is-on{border-color:var(--tt-evo-accent)!important;background:color-mix(in srgb,var(--tt-evo-accent) 14%,transparent)!important;color:var(--tt-evo-accent)!important;font-weight:650!important}
.tt-evo-search-wrap{display:flex;align-items:center;gap:6px;min-width:0;padding:0 8px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-page);color:var(--tt-oracle-muted)}
.tt-evo-search-wrap .tt-evo-inp{border:0!important;background:transparent!important;padding:0!important;height:32px!important;min-height:32px!important;flex:1 1 auto;min-width:0}
.tt-evo-search-wrap .tt-evo-inp:focus{outline:none}
.tt-evo-search-grow{flex:1 1 160px}

/* Ownership & Sync Banners */
.tt-evo-banner{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;flex:none;padding:8px 10px;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-warn) 52%,var(--tt-line));border-radius:11px;background:color-mix(in srgb,var(--tt-evo-warn) 10%,var(--tt-oracle-raised));font-size:12.5px}
.tt-evo-banner.is-highlight{border-color:var(--tt-evo-warn);box-shadow:0 0 0 2px color-mix(in srgb,var(--tt-evo-warn) 22%,transparent)}
.tt-evo-banner-text{flex:1 1 200px;min-width:0;color:var(--tt-evo-warn);font-weight:600}
.tt-evo-banner-actions{display:flex;flex:none;flex-wrap:wrap;gap:6px;align-items:center}
.tt-evo-inline-warn{flex:none;padding:7px 10px;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-danger) 42%,var(--tt-line));border-radius:10px;background:color-mix(in srgb,var(--tt-evo-danger) 8%,var(--tt-oracle-raised));color:var(--tt-evo-danger);font-size:12px}

/* Chat Workbench */
.tt-evo-workbench{display:flex;min-height:0;flex:1;flex-direction:column;gap:6px;overflow:hidden}
.tt-evo-main{position:relative;display:flex;min-height:0;flex:1;flex-direction:column}
.tt-evo-chat-wrap{flex:1;min-height:0}
.tt-evo-chat-scroll{box-sizing:border-box;width:100%;height:100%;min-height:0;overflow-y:auto;overflow-x:hidden;padding:12px 10px 16px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:13px;background:var(--tt-oracle-surface);overscroll-behavior:contain;scrollbar-gutter:stable}
.tt-evo-chat-col{display:flex;flex-direction:column;gap:12px;max-width:880px;margin:0 auto}
.tt-evo-empty{min-height:210px}
.tt-evo-empty strong{color:var(--tt-text);font-size:14.5px}
.tt-evo-empty p{font-size:13px;line-height:1.6}
.tt-evo-empty-starters{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:4px}
.tt-evo-empty-starters button{min-height:34px!important;padding:0 13px!important;border-radius:999px!important;font-size:12.5px!important}
.tt-evolution .tt-oracle-latest{min-height:32px!important}

/* Bottom Control Bar & Upward Popovers */
.tt-evo-composer{position:relative;display:flex;flex-direction:column;gap:6px}
.tt-evo-composer .tt-oracle-compose-row{grid-template-columns:36px minmax(0,1fr) auto!important}
.tt-evo-bottom-bar{display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none;padding:1px 1px 0}
.tt-evo-bottom-bar::-webkit-scrollbar{display:none}
.tt-evo-bottom-chip{flex:none;display:inline-flex;align-items:center;gap:5px;min-height:32px!important;height:32px;padding:0 10px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:999px!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important;font-size:12px!important;font-weight:550!important;white-space:nowrap}
.tt-evo-bottom-chip:hover:not(:disabled){border-color:color-mix(in srgb,var(--tt-evo-accent) 55%,var(--tt-line))!important}
.tt-evo-bottom-chip.is-open{border-color:var(--tt-evo-accent)!important;background:color-mix(in srgb,var(--tt-evo-accent) 13%,var(--tt-oracle-raised))!important;color:var(--tt-evo-accent)!important;font-weight:650!important}
.tt-evo-bottom-chip.is-warn{border-color:var(--tt-evo-warn)!important;color:var(--tt-evo-warn)!important}
.tt-evo-asset-chip{margin-left:auto;border-color:color-mix(in srgb,var(--tt-evo-accent) 44%,var(--tt-line))!important;color:var(--tt-evo-accent)!important}

.tt-evo-popover{box-sizing:border-box;position:absolute;bottom:calc(100% + 6px);left:0;right:0;z-index:24;display:flex;flex-direction:column;gap:8px;max-height:min(320px,52vh);overflow-y:auto;overscroll-behavior:contain;padding:10px 12px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:12px;background:var(--tt-oracle-raised);box-shadow:var(--tt-evo-shadow)}
.tt-evo-pop-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tt-evo-pop-coord{color:var(--tt-oracle-muted);font-size:12px;font-weight:600;min-width:0;overflow-wrap:anywhere}
.tt-evo-pop-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.tt-evo-pop-num-wrap{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;color:var(--tt-oracle-muted);font-weight:600}
.tt-evo-recent-num{width:64px}
.tt-evo-range-inputs{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px}
.tt-evo-pop-list{display:flex;flex-direction:column;gap:6px}
.tt-evo-pop-cards{display:flex;flex-direction:column;gap:5px;max-height:180px;overflow-y:auto}
.tt-evo-pop-opt{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:38px!important;padding:7px 10px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:9px!important;background:var(--tt-oracle-page)!important;color:var(--tt-text)!important;text-align:left;font-size:13px!important}
.tt-evo-pop-opt.is-on{border-color:var(--tt-evo-accent)!important;background:color-mix(in srgb,var(--tt-evo-accent) 12%,var(--tt-oracle-raised))!important;box-shadow:inset 3px 0 0 var(--tt-evo-accent)}
.tt-evo-pop-opt>strong{font-weight:650;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-pop-opt>span{font-size:12px;flex:none}
.tt-evo-pop-subcheck{display:flex;align-items:center;gap:8px;min-height:34px;padding:2px 8px 2px 12px;font-size:12.5px;color:var(--tt-text);cursor:pointer}
.tt-evo-pop-sep{color:var(--tt-oracle-muted);font-size:11.5px;font-weight:600;padding-top:4px;border-top:var(--tt-evo-bw) solid var(--tt-line)}

/* Chat Bubbles */
.tt-evo-msg{box-sizing:border-box;overflow-wrap:anywhere}
.tt-evo-msg.user{align-self:flex-end;max-width:min(82%,640px);padding:9px 12px 7px;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-accent) 30%,var(--tt-line));border-radius:14px 14px 4px 14px;background:color-mix(in srgb,var(--tt-evo-accent) 12%,var(--tt-oracle-raised))}
.tt-evo-msg-body{font-size:13.5px;line-height:1.6;white-space:pre-wrap}
.tt-evo-msg.assistant{align-self:stretch;display:flex;flex-direction:column;gap:8px;padding:11px 12px 9px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:14px 14px 14px 4px;background:var(--tt-oracle-raised);box-shadow:var(--tt-evo-shadow)}
.tt-evo-msg.assistant.is-failed{border-color:color-mix(in srgb,var(--tt-evo-danger) 50%,var(--tt-line))}
.tt-evo-msg.assistant.live{border-style:dashed;border-color:var(--tt-evo-accent);white-space:pre-wrap;font-size:13.5px}
.tt-evo-msg.assistant.live>small{color:var(--tt-oracle-muted);font-size:11.5px;font-weight:650}
.tt-evo-markdown{font-size:13.5px;line-height:1.65}
.tt-evo-markdown p{margin:0 0 7px}
.tt-evo-markdown p:last-child{margin-bottom:0}
.tt-evo-markdown ul,.tt-evo-markdown ol{margin:5px 0;padding-left:20px}
.tt-evo-msg-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;padding-top:6px;border-top:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-line) 75%,transparent)}
.tt-evo-msg-meta{color:var(--tt-oracle-muted);font-size:11.5px}
.tt-evo-msg-actions{display:flex;justify-content:flex-end;gap:4px}
.tt-evo-msg.user .tt-evo-msg-actions{margin-top:4px}
.tt-evo-msg-actions button{min-height:32px!important;height:32px;padding:0 9px!important;border:0!important;border-radius:7px!important;background:transparent!important;color:var(--tt-oracle-muted)!important;font-size:12px!important;font-weight:550!important}
.tt-evo-msg-actions button:hover:not(:disabled){background:var(--tt-oracle-subtle)!important;color:var(--tt-text)!important}
.tt-evo-msg-actions button.danger:hover:not(:disabled){color:var(--tt-evo-danger)!important}

/* De-nested Patch Review Card with True Sticky Footer (NO overflow:hidden on .tt-evo-patch!) */
.tt-evo-patch{border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-accent) 36%,var(--tt-line));border-radius:12px;background:var(--tt-oracle-page)}
.tt-evo-patch>:first-child{border-radius:11px 11px 0 0}
.tt-evo-patch.is-incomplete{border-color:color-mix(in srgb,var(--tt-evo-warn) 52%,var(--tt-line))}
.tt-evo-conflict{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-bottom:var(--tt-evo-bw) solid var(--tt-line);background:color-mix(in srgb,var(--tt-evo-danger) 10%,var(--tt-oracle-raised));color:var(--tt-evo-danger);font-size:12.5px;font-weight:550}
.tt-evo-incomplete{padding:8px 10px;border-bottom:var(--tt-evo-bw) solid var(--tt-line);background:color-mix(in srgb,var(--tt-evo-warn) 11%,var(--tt-oracle-raised));color:var(--tt-evo-warn);font-size:12.5px;font-weight:600}
.tt-evo-patch-head{display:flex;align-items:center;gap:8px;padding:9px 11px;background:color-mix(in srgb,var(--tt-evo-accent) 8%,var(--tt-oracle-raised));font-size:13px}
.tt-evo-patch-head strong{font-weight:650}
.tt-evo-patch-hint{margin-left:auto;color:var(--tt-oracle-muted);font-size:11.5px}

.tt-evo-card-row{display:flex;align-items:center;gap:8px;min-height:42px;padding:5px 10px;border-top:var(--tt-evo-bw) solid var(--tt-line)}
.tt-evo-card-row.is-readonly{color:var(--tt-oracle-muted);font-size:12.5px}
.tt-evo-card-row.is-err{color:var(--tt-evo-danger)}
.tt-evo-card-expand{display:flex;flex:1;min-width:0;align-items:center;gap:7px;min-height:34px!important;padding:4px!important;border:0!important;border-radius:8px!important;background:transparent!important;color:var(--tt-text)!important;text-align:left}
.tt-evo-card-expand:hover{background:color-mix(in srgb,var(--tt-evo-accent) 7%,transparent)!important}
.tt-evo-card-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13.5px;font-weight:650}
.tt-evo-card-meta{margin-left:auto;flex:none;color:var(--tt-oracle-muted);font-size:12px;white-space:nowrap}

.tt-evo-tag{flex:none;padding:1px 7px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:6px;color:var(--tt-oracle-muted);font-size:11.5px;font-weight:600;line-height:1.4}
.tt-evo-tag.is-upd{color:var(--tt-evo-accent);border-color:color-mix(in srgb,var(--tt-evo-accent) 46%,var(--tt-line))}
.tt-evo-tag.is-new{color:var(--tt-evo-ok);border-color:color-mix(in srgb,var(--tt-evo-ok) 46%,var(--tt-line))}
.tt-evo-tag.is-off{color:var(--tt-evo-warn);border-color:color-mix(in srgb,var(--tt-evo-warn) 46%,var(--tt-line))}
.tt-evo-tag.is-staged{color:var(--tt-evo-accent);border-color:color-mix(in srgb,var(--tt-evo-accent) 46%,var(--tt-line))}

/* Custom themed tri-state checkbox with >=32px hit area */
.tt-evo-cb{position:relative;flex:none;width:20px!important;min-width:20px!important;height:20px!important;min-height:20px!important;padding:0!important;border:1.5px solid var(--tt-line)!important;border-radius:6px!important;background:var(--tt-oracle-raised)!important;color:transparent!important;display:inline-flex;align-items:center;justify-content:center;font-size:13px!important;font-weight:700!important;line-height:1}
.tt-evo-cb::before{content:"";position:absolute;inset:-6px}
.tt-evo-cb.is-on{border-color:var(--tt-evo-accent)!important;background:var(--tt-evo-accent)!important;color:var(--tt-evo-on-accent)!important}
.tt-evo-cb.is-on::after{content:"✓"}
.tt-evo-cb.is-part{border-color:var(--tt-evo-accent)!important;color:var(--tt-evo-accent)!important}
.tt-evo-cb.is-part::after{content:"–"}
.tt-evo-cb.is-dis{opacity:.42;cursor:not-allowed}

/* De-nested Patch Sections (clean 1px divider instead of box-in-box) */
.tt-evo-secs{display:flex;flex-direction:column;padding:0 12px 6px 28px}
.tt-evo-sec{display:flex;flex-direction:column;gap:4px;padding:8px 0;border-top:1px solid color-mix(in srgb,var(--tt-line) 72%,transparent)}
.tt-evo-sec:first-child{border-top:1px dashed color-mix(in srgb,var(--tt-line) 65%,transparent)}
.tt-evo-sec.is-locked{color:var(--tt-oracle-muted);font-size:12.5px}
.tt-evo-sec.is-invalid{border-left:3px solid var(--tt-evo-danger);padding-left:8px}
.tt-evo-sec-top{display:flex;flex-wrap:wrap;align-items:center;gap:6px 7px;min-height:32px}
.tt-evo-sec-title{font-size:13.5px;font-weight:650;min-width:0;overflow-wrap:anywhere}
.tt-evo-mode-chip{flex:none;padding:1px 6px;border-radius:6px;background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted);font-size:11px;font-weight:550}
.tt-evo-sec-right{margin-left:auto;display:flex;align-items:center;gap:5px;flex:none}
.tt-evo-edited{padding:1px 6px;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-accent) 44%,var(--tt-line));border-radius:6px;color:var(--tt-evo-accent);font-size:11.5px;font-weight:600}
.tt-evo-edit-btn{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:32px;min-height:32px!important;height:32px;padding:0 9px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:8px!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important;font-size:12px!important;font-weight:600!important}
.tt-evo-edit-btn:hover:not(:disabled),.tt-evo-edit-btn.is-active{border-color:var(--tt-evo-accent)!important;color:var(--tt-evo-accent)!important}
.tt-evo-sec-err{color:var(--tt-evo-danger);font-size:12px;font-weight:550}

/* Semantic Left-Bar Diff (full wrapping across ALL viewports, zero single-line ellipsis truncation!) */
.tt-evo-diff-old,.tt-evo-diff-new{display:flex;align-items:flex-start;gap:7px;margin-top:3px;padding:4px 8px 4px 10px;border-radius:0 7px 7px 0;font-size:13px;line-height:1.58;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-evo-diff-old{border-left:3px dashed color-mix(in srgb,var(--tt-oracle-muted) 65%,var(--tt-line));background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted)}
.tt-evo-diff-new{border-left:3px solid var(--tt-evo-accent);background:color-mix(in srgb,var(--tt-evo-accent) 8%,transparent);color:var(--tt-text)}
.tt-evo-diff-lbl{flex:none;font-size:11.5px;font-weight:700;color:var(--tt-oracle-muted);padding-top:1px}
.tt-evo-diff-new .tt-evo-diff-lbl{color:var(--tt-evo-accent)}
.tt-evo-diff-txt{flex:1;min-width:0;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-evo-diff-more{display:inline;min-height:auto!important;height:auto!important;padding:0 4px!important;font-size:12px!important}

/* Inline Patch Section Editor */
.tt-evo-inline-editor{display:flex;flex-direction:column;gap:6px;margin-top:4px;padding:8px;border:var(--tt-evo-bw) solid var(--tt-evo-accent);border-radius:9px;background:var(--tt-oracle-raised)}
.tt-evo-inline-ta{box-sizing:border-box;width:100%;min-height:92px;padding:8px 10px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-page);color:var(--tt-text);font:inherit;font-size:13px;line-height:1.6;resize:vertical}
.tt-evo-inline-ta:focus{outline:2px solid color-mix(in srgb,var(--tt-evo-accent) 45%,transparent);outline-offset:1px}
.tt-evo-inline-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-size:12px}
.tt-evo-inline-err{color:var(--tt-evo-danger);font-weight:600}
.tt-evo-inline-acts{display:flex;flex-wrap:wrap;align-items:center;gap:6px}

.tt-evo-asset-prev-btn{font-size:12px!important;padding:0 6px!important}
.tt-evo-asset-note{color:var(--tt-oracle-muted);font-size:12px;line-height:1.45;padding-left:27px}
.tt-evo-asset-preview{margin-top:3px;padding:7px 10px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-subtle);color:var(--tt-text);font-size:12.5px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}

/* True Sticky Patch Action Bar */
.tt-evo-patch-foot{position:sticky;bottom:0;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;border-top:var(--tt-evo-bw) solid var(--tt-line);border-radius:0 0 11px 11px;background:var(--tt-oracle-raised)}
.tt-evo-patch-foot-actions{display:flex;flex:none;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:8px}
.tt-evo-foot-hint{color:var(--tt-oracle-muted);font-size:12px}
.tt-evo-foot-hint.is-danger{color:var(--tt-evo-danger);font-weight:600}

.tt-evo-applied{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding:8px 11px;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-ok) 48%,var(--tt-line));border-radius:10px;background:color-mix(in srgb,var(--tt-evo-ok) 9%,var(--tt-oracle-raised));font-size:13px}
.tt-evo-applied-text{flex:1 1 190px;min-width:0;color:var(--tt-evo-ok);font-weight:650}
.tt-evo-applied-actions{display:flex;flex:none;flex-wrap:wrap;align-items:center;gap:6px}
.tt-evo-applied.is-past{border-color:var(--tt-line);background:var(--tt-oracle-subtle)}
.tt-evo-applied.is-past .tt-evo-applied-text{color:var(--tt-oracle-muted);font-weight:500}
.tt-evo-applied.is-warn{border-color:color-mix(in srgb,var(--tt-evo-warn) 56%,var(--tt-line));background:color-mix(in srgb,var(--tt-evo-warn) 10%,var(--tt-oracle-raised))}
.tt-evo-applied.is-warn .tt-evo-applied-text{color:var(--tt-evo-warn);font-weight:650}

/* Cards Library: >=680px Dual-Pane [236px list][detail]; <680px Single-Window Capsule Strip */
.tt-evo-cards-page{gap:6px;overflow:hidden}
.tt-evo-cards-narrow-bar{display:none;flex:none;flex-direction:column;gap:6px}
.tt-evo-cards-filter-row{display:flex;align-items:center;gap:6px}
.tt-evo-cat-select{flex:0 1 160px;min-width:110px}
.tt-evo-search-btn{margin-left:auto;width:34px!important;min-width:34px!important;height:34px!important;min-height:34px!important}
.tt-evo-cards-wide-bar{display:flex;flex:none;align-items:center;gap:8px;padding:2px 0 4px}
.tt-evo-cat-strip{display:flex;flex:1 1 240px;min-width:0;gap:5px;overflow-x:auto;scrollbar-width:none;padding:1px 0}
.tt-evo-cat-strip::-webkit-scrollbar{display:none}
.tt-evo-cards-wide-bar .tt-evo-search-wrap{flex:0 1 220px;min-width:150px}

/* Shared Horizontal Capsule Strip (Cards & Templates <680px) */
.tt-evo-cards-strip{display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 1px}
.tt-evo-cards-strip::-webkit-scrollbar{display:none}
.tt-evo-pill{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:34px!important;height:34px;padding:0 12px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:999px!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important;font-size:12.5px!important;font-weight:550!important;white-space:nowrap}
.tt-evo-pill.is-on{border-color:var(--tt-evo-accent)!important;background:var(--tt-evo-accent)!important;color:var(--tt-evo-on-accent)!important;font-weight:650!important}
.tt-evo-pill.is-off{opacity:.72}
.tt-evo-pill-dot{width:6px;height:6px;border-radius:999px;background:var(--tt-evo-ok);flex:none}
.tt-evo-pill.is-off .tt-evo-pill-dot{background:var(--tt-oracle-muted)}
.tt-evo-pill.is-on .tt-evo-pill-dot{background:var(--tt-evo-on-accent)}
.tt-evo-pill-add{border-style:dashed!important;color:var(--tt-evo-accent)!important;border-color:color-mix(in srgb,var(--tt-evo-accent) 52%,var(--tt-line))!important}

.tt-evo-cards-split{flex:1;min-height:0;display:grid;grid-template-columns:236px minmax(0,1fr);border:var(--tt-evo-bw) solid var(--tt-line);border-radius:12px;overflow:hidden;background:var(--tt-oracle-surface)}
.tt-evo-cards-list-scroll{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:8px;border-right:var(--tt-evo-bw) solid var(--tt-line);display:flex;flex-direction:column;gap:6px;background:var(--tt-oracle-page)}
.tt-evo-card-detail-scroll{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:12px;display:flex;flex-direction:column;gap:10px;background:var(--tt-oracle-surface)}
.tt-evo-narrow-notes{display:none;flex-direction:column;gap:6px}

.tt-evo-citem{display:flex;flex-direction:column;gap:4px;width:100%;min-height:52px;padding:8px 10px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:10px!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important;text-align:left}
.tt-evo-citem:hover{background:var(--tt-oracle-subtle)!important}
.tt-evo-citem.is-on{border-color:var(--tt-evo-accent)!important;background:color-mix(in srgb,var(--tt-evo-accent) 11%,var(--tt-oracle-raised))!important}
.tt-evo-citem-top{display:flex;align-items:center;gap:6px;width:100%;min-width:0}
.tt-evo-citem-top strong{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13.5px;font-weight:650}
.tt-evo-citem-sub{width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tt-oracle-muted);font-size:12px}

.tt-evo-detail-card{display:flex;flex-direction:column;gap:8px;padding:11px 12px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:12px;background:var(--tt-oracle-raised)}
.tt-evo-detail-head{display:flex;flex-wrap:wrap;align-items:center;gap:6px 7px}
.tt-evo-detail-head h3{margin:0;font-size:16px;font-weight:700;line-height:1.3;min-width:0;overflow-wrap:anywhere}
.tt-evo-detail-acts{margin-left:auto;display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.tt-evo-detail-more{margin-left:auto}
.tt-evo-deact-note{padding:6px 9px;border-radius:8px;background:color-mix(in srgb,var(--tt-evo-warn) 10%,var(--tt-oracle-page));color:var(--tt-evo-warn);font-size:12px}

.tt-evo-origin-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:9px;background:var(--tt-oracle-subtle);font-size:12.5px}
.tt-evo-origin-txt{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

.tt-evo-trig-box{display:flex;flex-direction:column;gap:8px;padding:7px 10px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-page)}
.tt-evo-trig-summary{display:flex;align-items:center;gap:8px;font-size:12.5px}
.tt-evo-trig-summary>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-trig-grid{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.tt-evo-trig-keys{flex:1 1 160px}
.tt-evo-trig-depth-wrap{display:inline-flex;align-items:center;gap:5px;color:var(--tt-oracle-muted);font-size:12.5px;font-weight:600}
.tt-evo-trig-note{color:var(--tt-oracle-muted);font-size:12px;line-height:1.45}

/* Mounted Formal Assets Card */
.tt-evo-mounted-card{display:flex;flex-direction:column;gap:8px;padding:10px 12px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:12px;background:var(--tt-oracle-raised)}
.tt-evo-mounted-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
.tt-evo-mounted-copy{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 180px}
.tt-evo-mounted-copy strong{font-size:13.5px}
.tt-evo-mounted-copy small{color:var(--tt-oracle-muted);font-size:12px;line-height:1.45}
.tt-evo-mounted-list{display:flex;flex-direction:column;gap:7px}
.tt-evo-mnt-row{display:flex;flex-direction:column;gap:6px;padding:8px 10px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-page)}
.tt-evo-mnt-row.is-paused{opacity:.78;border-style:dashed}
.tt-evo-mnt-top{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.tt-evo-mnt-name{min-width:0;font-size:13.5px;font-weight:650;overflow-wrap:anywhere}
.tt-evo-mnt-acts{margin-left:auto;display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.tt-evo-mnt-acts .tt-evo-ico-btn{min-width:32px!important;width:32px!important;height:32px!important;min-height:32px!important;padding:0!important;font-size:13px!important}
.tt-evo-mnt-switch{display:inline-flex;align-items:center;gap:5px;min-height:32px;padding:0 2px;cursor:pointer}
.tt-evo-mnt-switch-lbl{color:var(--tt-oracle-muted);font-size:12px;font-weight:600}
.tt-evo-mnt-sub{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}
.tt-evo-mnt-preview-btn{font-size:12px!important;padding:0 4px!important}
.tt-evo-mnt-stale-btn{font-size:12px!important;padding:0 6px!important;color:var(--tt-evo-warn)!important}
.tt-evo-mnt-meta{color:var(--tt-oracle-muted);font-size:12px;margin-left:auto}
.tt-evo-mnt-empty{padding:9px 10px;border:var(--tt-evo-bw) dashed var(--tt-line);border-radius:9px;color:var(--tt-oracle-muted);font-size:12.5px;line-height:1.55}

.tt-evo-sec-card{display:flex;flex-direction:column;gap:7px;padding:10px 12px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:11px;background:var(--tt-oracle-raised)}
.tt-evo-sec-card.is-locked{border-color:color-mix(in srgb,var(--tt-evo-accent) 44%,var(--tt-line))}
.tt-evo-sec-card-head{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.tt-evo-sec-card-head strong{font-size:14px;font-weight:650}
.tt-evo-sec-card-acts{margin-left:auto;display:flex;align-items:center;gap:5px}
.tt-evo-sec-card-acts button:disabled{opacity:.42;cursor:not-allowed}
.tt-evo-sec-card-body{font-size:13.5px;line-height:1.62;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--tt-text)}
.tt-evo-sec-card-body.is-empty{color:var(--tt-oracle-muted);font-style:italic}

.tt-evo-add-sec-wrap{display:flex;flex-direction:column;gap:8px}
.tt-evo-add-sec-trigger{align-self:flex-start}
.tt-evo-add-sec-box{display:flex;flex-direction:column;gap:8px;padding:10px 12px;border:var(--tt-evo-bw) dashed var(--tt-line);border-radius:11px;background:var(--tt-oracle-raised)}

.tt-evo-cards-empty{display:flex;flex-direction:column;align-items:center;gap:8px;padding:30px 16px;border:var(--tt-evo-bw) dashed var(--tt-line);border-radius:12px;text-align:center;color:var(--tt-oracle-muted)}
.tt-evo-cards-empty strong{display:block;color:var(--tt-text);font-size:14px}
.tt-evo-cards-empty p{margin:0;font-size:12.5px;line-height:1.55}
.tt-evo-detail-empty{margin:auto 0}
.tt-evo-unsupported-note{padding:8px 10px;border-radius:9px;background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted);font-size:12px}

/* Settings: Keep both oracle-workspace and evo-root active */
.tt-oracle-settings.tt-evolution{container-type:inline-size;container-name:evo-root oracle-workspace}
.tt-evo-sources{display:flex;flex-direction:column;gap:10px;min-width:0}
.tt-evo-settings-top-slot{display:flex;flex-direction:column;gap:10px;min-width:0}
.tt-evo-set-card,.tt-evo-lore-card{display:flex;flex-direction:column;gap:10px}
.tt-evo-set-stack{display:flex;flex-direction:column;gap:10px}
.tt-evo-set-block{display:flex;flex-direction:column;gap:7px}
.tt-evo-set-lbl{color:var(--tt-oracle-muted);font-size:12px;font-weight:650}
.tt-evo-set-toggle-row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.tt-evo-set-toggle-row>div{display:flex;flex-direction:column;gap:2px;min-width:0}
.tt-evo-set-toggle-row strong{font-size:13px}
.tt-evo-set-toggle-row small{color:var(--tt-oracle-muted);font-size:12px;line-height:1.45}

.tt-evo-sec-pref-bar{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px}
.tt-evo-sec-override-box{display:flex;flex-direction:column;gap:8px;padding:8px 10px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-page)}
.tt-evo-sec-pref-group{display:flex;flex-direction:column;gap:5px}
.tt-evo-sec-pref-tpl{font-size:12px;color:var(--tt-oracle-muted);font-weight:650}

.tt-evo-asset-prov-block{display:flex;flex-direction:column;gap:7px}
.tt-evo-asset-prov-head{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px}
.tt-evo-asset-cat-row,.tt-evo-asset-pool-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px}
.tt-evo-asset-lbl{color:var(--tt-oracle-muted);font-size:12px;font-weight:550;white-space:nowrap}
.tt-evo-roll-ctrl{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px}
.tt-evo-roll-num{width:64px}

/* Advanced Headers Fold inside Assets Card */
.tt-evo-headers-details{border-top:var(--tt-evo-bw) solid var(--tt-line);padding-top:8px}
.tt-evo-headers-summary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:32px;cursor:pointer;font-size:12.5px;font-weight:600;color:var(--tt-oracle-muted);list-style:none}
.tt-evo-headers-summary::-webkit-details-marker{display:none}
.tt-evo-headers-body{display:flex;flex-direction:column;gap:8px;padding-top:8px}
.tt-evo-headers-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 10px;font-size:12px}
.tt-evo-hdr-field{display:flex;flex-direction:column;gap:4px}
.tt-evo-hdr-field>span{color:var(--tt-oracle-muted);font-size:12px;font-weight:600}
.tt-evo-inline-save-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-accent) 46%,var(--tt-line));border-radius:9px;background:var(--tt-oracle-page);font-size:12.5px;color:var(--tt-evo-accent);font-weight:600}
.tt-evo-inline-save-acts{display:flex;align-items:center;gap:6px}

/* Reference Lore Card */
.tt-evo-lore-head{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:6px 10px}
.tt-evo-lore-book-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.tt-evo-lore-book-row .tt-choice{flex:1 1 200px;min-width:0}
.tt-evo-lore-book-sel{flex:1 1 200px;min-width:0}
.tt-evolution .tt-prompt-picker-search:has(.tt-prompt-picker-content-toggle){grid-template-columns:minmax(0,1fr) auto 40px;align-items:center}
.tt-evolution .tt-prompt-picker-content-toggle{box-sizing:border-box;display:inline-flex;align-items:center;gap:5px;min-height:36px;padding:4px 9px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised);color:var(--tt-text);font-size:12px;white-space:nowrap;cursor:pointer;user-select:none}
.tt-evolution .tt-prompt-picker-content-toggle input{width:16px;height:16px;margin:0;accent-color:var(--tt-evo-accent)}
.tt-evolution .tt-prompt-picker-content-toggle:has(input:checked){border-color:var(--tt-evo-accent);background:color-mix(in srgb,var(--tt-evo-accent),var(--tt-oracle-surface) 88%)}

/* Settings -> Templates (>=680px dual pane, <680px top horizontal capsule strip) */
.tt-evo-tpl-host{display:flex!important;flex:1;min-height:0;flex-direction:column;overflow:hidden!important;padding:0!important}
.tt-evo-tpl-page{display:flex;flex:1;min-height:0;flex-direction:column;overflow:hidden}
.tt-evo-tpl-topbar{display:flex;flex:none;align-items:center;justify-content:flex-end;gap:8px;padding:6px 10px;border-bottom:var(--tt-evo-bw) solid var(--tt-line);background:var(--tt-oracle-page)}
.tt-evo-tpl-strip-row{display:none;flex:1;min-width:0}
.tt-evo-wand-cfg-btn{flex:none}
.tt-evo-tpl-split{flex:1;min-height:0;display:grid;grid-template-columns:236px minmax(0,1fr);overflow:hidden;background:var(--tt-oracle-surface)}
.tt-evo-tpl-rail{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:10px;border-right:var(--tt-evo-bw) solid var(--tt-line);display:flex;flex-direction:column;gap:6px;background:var(--tt-oracle-page)}
.tt-evo-rail-lbl{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:2px 2px 0;color:var(--tt-oracle-muted);font-size:12px;font-weight:650}
.tt-evo-rail-lbl-gap{margin-top:6px}
.tt-evo-tpl-rail-empty{padding:10px 8px;border:var(--tt-evo-bw) dashed var(--tt-line);border-radius:9px;color:var(--tt-oracle-muted);font-size:12px;line-height:1.5}
.tt-evo-tpl-main{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:12px;display:flex;flex-direction:column;gap:10px;background:var(--tt-oracle-surface)}
.tt-evo-tpl-readonly-desc{margin:0;font-size:13px;color:var(--tt-text);line-height:1.55}
.tt-evo-tpl-readonly-meta{display:flex;flex-wrap:wrap;gap:6px 14px;color:var(--tt-oracle-muted);font-size:12.5px}
.tt-evo-tpl-meta-row{gap:8px 12px}
.tt-evo-tpl-field{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--tt-oracle-muted);font-weight:600}
.tt-evo-tpl-field>span{white-space:nowrap;flex:none}
.tt-evo-tpl-name-inp{width:130px}
.tt-evo-full-inp{width:100%}
.tt-evo-tpl-sec-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:2px 0}
.tt-evo-tpl-sec-head strong{font-size:13.5px}
.tt-evo-tpl-sec-list{display:flex;flex-direction:column;gap:8px}
.tt-evo-tsec-item{display:flex;flex-direction:column;gap:7px;padding:10px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:11px;background:var(--tt-oracle-raised)}
.tt-evo-tsec-top{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.tt-evo-tsec-title{flex:1 1 130px}
.tt-evo-tsec-mode{min-width:106px}
.tt-evo-guide-row{display:flex;align-items:center;gap:6px}
.tt-evo-tsec-guide{flex:1 1 auto}
.tt-evo-wand-btn{flex:none;display:inline-flex;align-items:center;justify-content:center;width:36px!important;min-width:36px!important;height:34px!important;min-height:34px!important;padding:0!important;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-accent) 48%,var(--tt-line))!important;border-radius:9px!important;background:color-mix(in srgb,var(--tt-evo-accent) 12%,var(--tt-oracle-raised))!important;color:var(--tt-evo-accent)!important}
.tt-evo-wand-btn:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-accent) 20%,var(--tt-oracle-raised))!important}
.tt-evo-wand-btn:disabled{opacity:.42;cursor:not-allowed}
.tt-evo-wand-btn.is-stop{border-color:color-mix(in srgb,var(--tt-evo-danger) 55%,var(--tt-line))!important;background:color-mix(in srgb,var(--tt-evo-danger) 12%,var(--tt-oracle-raised))!important;color:var(--tt-evo-danger)!important;font-size:13px!important;font-weight:700}
.tt-evo-wand-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 8px;font-size:12px}
.tt-evo-save-dock{position:sticky;bottom:0;z-index:8;display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:auto;padding:9px 12px;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-accent) 44%,var(--tt-line));border-radius:11px;background:var(--tt-oracle-raised);box-shadow:var(--tt-evo-shadow)}
.tt-evo-save-dock>span{flex:1 1 160px;font-size:12.5px;color:var(--tt-evo-accent);font-weight:650}

/* Inline choice-select sizing inside evolution flex rows */
.tt-evo-trig-grid .tt-choice,
.tt-evo-add-sec-box .tt-choice,
.tt-evo-tsec-top .tt-choice,
.tt-evo-tpl-field .tt-choice{width:auto!important;flex:0 0 auto;min-width:118px}
.tt-evo-cards-filter-row .tt-choice{width:auto!important;flex:0 1 160px;min-width:110px}
.tt-evo-trig-grid .tt-choice-trigger,
.tt-evo-add-sec-box .tt-choice-trigger,
.tt-evo-tsec-top .tt-choice-trigger,
.tt-evo-tpl-field .tt-choice-trigger,
.tt-evo-cards-filter-row .tt-choice-trigger{min-height:34px!important;height:34px!important;padding:4px 30px 4px 10px!important;border-radius:8px!important}

/* Section Edit Dialog (Card Library) */
.tt-evo-edit-dialog{display:flex;flex-direction:column;gap:10px;width:min(560px,calc(var(--tt-host-width,100vw) - 24px),calc(100vw - 24px));padding:16px!important}
.tt-evo-edit-head h3{margin:0;font-size:15.5px;line-height:1.35}
.tt-evo-edit-mode{padding:7px 9px;border-radius:9px;background:var(--tt-dialog-button);color:var(--tt-dialog-muted);font-size:12px;line-height:1.45}
.tt-evo-edit-fields{min-height:0;flex:1;overflow:auto}
.tt-evo-edit-textarea{min-height:156px;line-height:1.6!important;font-size:13.5px!important;resize:vertical}
.tt-evo-edit-textarea[aria-invalid="true"]{border-color:#c0473f!important}
.tt-evo-edit-meta{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;min-height:20px;font-size:12px}
.tt-evo-edit-error{color:#b4372c;font-weight:600;line-height:1.45}
.tt-evo-edit-error.is-warn{color:#a5671a}
.tt-dialog-layer[data-theme="dark"] .tt-evo-edit-error{color:#ffaaa3}
.tt-dialog-layer[data-theme="dark"] .tt-evo-edit-error.is-warn{color:#eeb274}
@media(prefers-color-scheme:dark){
  .tt-dialog-layer[data-theme="auto"] .tt-evo-edit-error{color:#ffaaa3}
  .tt-dialog-layer[data-theme="auto"] .tt-evo-edit-error.is-warn{color:#eeb274}
}
.tt-dialog-layer[data-theme="ink"] .tt-evo-edit-error.is-warn{color:#6b420e}
.tt-evo-edit-count{margin-left:auto;flex:none;white-space:nowrap;color:var(--tt-dialog-muted);font-variant-numeric:tabular-nums}
.tt-evo-edit-count.is-over{color:#b4372c;font-weight:700}
.tt-evo-edit-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px!important}
.tt-evo-edit-actions button{min-height:36px!important;padding:6px 13px!important;font-size:13px!important;font-weight:600}
.tt-dialog-layer.tt-evo-edit-layer .tt-evo-edit-dialog .tt-evo-edit-actions button.primary,
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-modal-actions button.primary{border-color:#9a6b3b!important;background:#9a6b3b!important;color:#fff!important}
.tt-dialog-layer.tt-evo-edit-layer[data-theme="dark"] .tt-evo-edit-dialog .tt-evo-edit-actions button.primary,
.tt-dialog-layer.tt-evo-modal-layer[data-theme="dark"] .tt-evo-modal .tt-evo-modal-actions button.primary{border-color:#d69e43!important;background:#d69e43!important;color:#211b14!important}
.tt-dialog-layer.tt-evo-edit-layer[data-theme="ink"] .tt-evo-edit-dialog .tt-evo-edit-actions button.primary,
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"] .tt-evo-modal .tt-evo-modal-actions button.primary{border-color:#204e66!important;background:#204e66!important;color:#fff!important}
@media(prefers-color-scheme:dark){
  .tt-dialog-layer.tt-evo-edit-layer[data-theme="auto"] .tt-evo-edit-dialog .tt-evo-edit-actions button.primary,
  .tt-dialog-layer.tt-evo-modal-layer[data-theme="auto"] .tt-evo-modal .tt-evo-modal-actions button.primary{border-color:#d69e43!important;background:#d69e43!important;color:#211b14!important}
}
.tt-evo-edit-spacer{flex:1}
.tt-evo-edit-reset,.tt-evo-edit-copy{background:transparent!important;border:1px solid var(--tt-dialog-line)!important;color:var(--tt-dialog-text,inherit)!important}
.tt-evo-edit-reset{color:var(--tt-dialog-muted)!important}

/* Evolution Modals (Create Card / Origin Picker / Compare / Manual Mount / Wand Config) */
.tt-dialog-layer.tt-evo-modal-layer{
  --tt-evo-accent:#9a6b3b;
  --tt-evo-on-accent:#fff;
  --tt-evo-danger:#b4372c;
  --tt-evo-warn:#a5671a;
  --tt-evo-bw:1px;
  --tt-line:var(--tt-dialog-line);
  --tt-text:var(--tt-dialog-text);
  --tt-oracle-muted:var(--tt-dialog-muted);
  --tt-oracle-page:var(--tt-dialog-field,var(--tt-dialog-button));
  --tt-oracle-raised:var(--tt-dialog-bg);
  --tt-oracle-subtle:var(--tt-dialog-button);
}
.tt-dialog-layer.tt-evo-modal-layer[data-theme="dark"]{--tt-evo-accent:#d69e43;--tt-evo-on-accent:#211b14;--tt-evo-danger:#ffaaa3;--tt-evo-warn:#eeb274}
@media(prefers-color-scheme:dark){.tt-dialog-layer.tt-evo-modal-layer[data-theme="auto"]{--tt-evo-accent:#d69e43;--tt-evo-on-accent:#211b14;--tt-evo-danger:#ffaaa3;--tt-evo-warn:#eeb274}}

.tt-evo-modal{display:flex;flex-direction:column;gap:10px;width:min(640px,calc(var(--tt-host-width,100vw) - 24px),calc(100vw - 24px));max-height:calc(var(--tt-dialog-viewport-height,90vh) - 24px);padding:15px!important}
.tt-evo-create-modal{width:min(520px,calc(var(--tt-host-width,100vw) - 24px),calc(100vw - 24px))}
.tt-evo-cmp-modal,.tt-evo-wand-modal{width:min(740px,calc(var(--tt-host-width,100vw) - 24px),calc(100vw - 24px))}
.tt-evo-modal-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tt-evo-modal-head h3{margin:0;font-size:15.5px;line-height:1.35;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-modal-close{flex:none;width:32px!important;min-width:32px!important;height:32px!important;min-height:32px!important;padding:0!important;font-size:14px!important}
.tt-evo-modal-body{display:flex;flex-direction:column;gap:10px;min-height:0;flex:1;overflow-y:auto;overscroll-behavior:contain;padding:1px}
.tt-evo-modal-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:2px!important}
.tt-evo-modal-actions button{min-height:36px!important;padding:6px 14px!important;font-size:13px!important;font-weight:600}
.tt-evo-modal-error{padding:7px 10px;border-radius:8px;background:color-mix(in srgb,var(--tt-evo-danger) 11%,transparent);color:var(--tt-evo-danger);font-size:12.5px;font-weight:600}

/* Redesigned Create Card Vertical Form */
.tt-evo-create-body{gap:12px}
.tt-evo-vfield{display:flex;flex-direction:column;gap:6px}
.tt-evo-vinput{width:100%;height:40px!important;min-height:40px!important;padding:0 12px!important;font-size:13.5px!important}
.tt-evo-origin-fold{display:flex;flex-direction:column;gap:8px}
.tt-evo-origin-fold-btn{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:38px!important;padding:6px 12px!important;border:var(--tt-evo-bw) solid var(--tt-dialog-line)!important;border-radius:10px!important;background:var(--tt-dialog-button)!important;color:var(--tt-dialog-text,inherit)!important;font-size:12.5px!important;font-weight:600!important;text-align:left}
.tt-evo-origin-linked-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-accent) 46%,var(--tt-dialog-line));border-radius:9px;background:color-mix(in srgb,var(--tt-evo-accent) 9%,var(--tt-dialog-bg));font-size:12.5px}
.tt-evo-origin-linked-bar>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;color:var(--tt-evo-accent)}

.tt-evo-origin-controls{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.tt-evo-origin-controls .tt-evo-sel,.tt-evo-origin-controls .tt-choice{flex:1 1 180px;min-width:0}
.tt-evo-origin-panel{display:flex;flex-direction:column;gap:8px;padding:10px;border:var(--tt-evo-bw) solid var(--tt-dialog-line);border-radius:11px;background:var(--tt-dialog-button)}
.tt-evo-pick-list{display:flex;flex-direction:column;gap:6px;max-height:250px;overflow-y:auto;overscroll-behavior:contain;padding-right:2px}
.tt-evo-pick-list-compact{max-height:184px}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-pick-item{display:flex;flex-direction:column;gap:3px;width:100%;min-height:46px;padding:8px 10px!important;border:var(--tt-evo-bw) solid var(--tt-dialog-line)!important;border-radius:9px!important;background:var(--tt-dialog-bg)!important;color:var(--tt-dialog-text,inherit)!important;text-align:left}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-pick-item.is-on{border-color:var(--tt-evo-accent)!important;background:color-mix(in srgb,var(--tt-evo-accent) 14%,var(--tt-dialog-bg))!important;box-shadow:inset 3px 0 0 var(--tt-evo-accent)}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-cap{border:var(--tt-evo-bw) solid var(--tt-dialog-line)!important;border-radius:999px!important;background:var(--tt-dialog-bg)!important;color:var(--tt-dialog-text,inherit)!important}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-cap.is-on{border-color:var(--tt-evo-accent)!important;background:color-mix(in srgb,var(--tt-evo-accent) 16%,var(--tt-dialog-bg))!important;color:var(--tt-evo-accent)!important;font-weight:650!important}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-seg{border:var(--tt-evo-bw) solid var(--tt-dialog-line);background:var(--tt-dialog-button)}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-seg button{border:0!important;border-radius:0!important;background:transparent!important;color:var(--tt-dialog-text,inherit)!important}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-seg button+button{border-left:var(--tt-evo-bw) solid var(--tt-dialog-line)!important}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-seg button.is-on{background:var(--tt-evo-accent)!important;color:var(--tt-evo-on-accent)!important;font-weight:650!important}
.tt-evo-pick-item strong{font-size:13px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-pick-sub{font-size:12px;color:var(--tt-dialog-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-pick-empty{padding:16px 10px;text-align:center;color:var(--tt-dialog-muted);font-size:12.5px}
.tt-evo-pick-empty.is-err{color:var(--tt-evo-danger)}

.tt-evo-mount-top-row{gap:8px 12px}
.tt-evo-mount-filter-row{gap:8px}
.tt-evo-mount-pick-row{flex-direction:row!important;align-items:center!important;gap:8px!important}
.tt-evo-mount-pick-row.is-disabled-owner{opacity:.58;cursor:not-allowed}
.tt-evo-mount-pick-main{display:flex;flex:1;min-width:0;flex-direction:column;gap:2px}
.tt-evo-mount-pick-main>strong{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

.tt-evo-wand-status-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:9px 11px;border:var(--tt-evo-bw) solid var(--tt-dialog-line);border-radius:10px;background:var(--tt-dialog-button)}
.tt-evo-wand-status-copy{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;flex:1 1 200px;min-width:0;font-size:12px}
.tt-evo-wand-editor-host{min-width:0}

.tt-evo-cmp-seg{display:none;align-self:flex-start}
.tt-evo-cmp-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.tt-evo-cmp-col{display:flex;flex-direction:column;gap:6px;min-width:0;padding:10px 11px;border:var(--tt-evo-bw) solid var(--tt-dialog-line);border-radius:10px;background:var(--tt-dialog-button)}
.tt-evo-cmp-col h4{margin:0;font-size:12.5px;color:var(--tt-dialog-muted);font-weight:650}
.tt-evo-cmp-text{font-size:13px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-evo-cmp-missing{padding:8px 10px;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-warn) 52%,var(--tt-dialog-line));border-radius:9px;background:color-mix(in srgb,var(--tt-evo-warn) 11%,transparent);color:var(--tt-evo-warn);font-size:12.5px;font-weight:600}

@media(max-width:599px){
  .tt-evo-edit-layer,.tt-evo-modal-layer{align-items:flex-end!important;padding:0!important}
  .tt-evo-edit-dialog,.tt-evo-modal{width:100%!important;max-width:100%!important;border-radius:16px 16px 0 0!important;border-bottom:0!important}
  .tt-evo-edit-textarea{min-height:176px}
  .tt-evo-cmp-seg{display:inline-flex}
  .tt-evo-cmp-grid{grid-template-columns:minmax(0,1fr)}
  .tt-evo-cmp-grid[data-side="evo"] .tt-evo-cmp-origin{display:none}
  .tt-evo-cmp-grid[data-side="origin"] .tt-evo-cmp-evo{display:none}
}

/* Floating Window & Compact Sweet-Spot Breakpoint (<680px container: 500x760 & 390x844) */
@container evo-root (max-width:679px){
  .tt-evo-long{display:none}
  .tt-evo-short{display:inline}
  .tt-evo-hide-m{display:none!important}
  .tt-evo-banner{padding:7px 9px}
  .tt-evo-banner-actions{width:100%}
  .tt-evo-patch-hint{display:none}
  .tt-evo-secs{padding:0 9px 6px 12px}
  .tt-evo-asset-note{padding-left:0}
  .tt-evo-patch-foot{flex-wrap:wrap;gap:6px 8px;padding:8px 10px}
  .tt-evo-patch-foot-actions{margin-left:auto}
  .tt-evo-mnt-acts{margin-left:0;width:100%;justify-content:flex-end}
  .tt-evo-mnt-meta{margin-left:0}

  /* Single-window capsule switch for Cards Library */
  .tt-evo-cards-narrow-bar{display:flex}
  .tt-evo-cards-wide-bar{display:none}
  .tt-evo-cards-split{grid-template-columns:minmax(0,1fr);border:0;border-radius:0;background:transparent}
  .tt-evo-cards-list-scroll{display:none}
  .tt-evo-card-detail-scroll{padding:4px 0 12px;background:transparent}
  .tt-evo-narrow-notes{display:flex}

  /* Single-window capsule switch for Templates Settings */
  .tt-evo-tpl-topbar{justify-content:space-between;padding:6px 8px}
  .tt-evo-tpl-strip-row{display:block}
  .tt-evo-tpl-split{grid-template-columns:minmax(0,1fr)}
  .tt-evo-tpl-rail{display:none}
  .tt-evo-tpl-main{padding:10px 8px 14px}
  .tt-evo-tpl-name-inp{width:116px}

  .tt-prompt-tabs{gap:3px!important;padding:4px!important}
  .tt-prompt-tabs button{padding:6px 4px!important;font-size:12px!important;min-height:34px!important}
}

/* Narrow Phone Breakpoint (<430px container: 390x844 phone; keeps 500px floating window consistent across all themes) */
@container evo-root (max-width:429px){
  .tt-evo-navbar{flex-wrap:wrap;gap:5px 6px;padding:2px 0 6px}
  .tt-evo-nav-tabs{flex:1 1 auto;justify-content:space-between}
  .tt-evo-nav-tab{flex:1;padding:0 6px!important;font-size:12px!important}
  .tt-evo-nav-right{flex:1 1 100%;justify-content:flex-end}
  .tt-evo-navbar .tt-oracle-picker{flex:1 1 0;max-width:none}
  .tt-evo-navbar .tt-thread-switcher.compact{flex:0 1 116px}
  .tt-evo-edit-lbl{display:none}
  .tt-evo-edit-btn{padding:0!important;width:32px}
  .tt-evo-patch-foot{flex-direction:column;align-items:stretch}
  .tt-evo-patch-foot-actions{width:100%;flex-direction:column;align-items:stretch;margin-left:0}
  .tt-evo-foot-hint{text-align:center}
  .tt-evo-patch-foot .tt-evo-primary-btn,.tt-evo-patch-foot-actions .tt-evo-ghost-btn{width:100%;height:36px;min-height:36px!important}
  .tt-evo-wand-cfg-btn>span:not(.tt-evo-ico-svg){display:none}
  .tt-evo-wand-cfg-btn{min-width:34px!important;padding:0 8px!important;justify-content:center}
}

/* Kaleido 3 Color E-Ink (ink) Net-White Overhaul: zero muddy color-mix fills, high-contrast black ink, 3px semantic left bars */
#tavern-toolbox-root[data-theme="ink"] .tt-evo-chat-scroll,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-msg.assistant,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-msg.user,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-patch,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-patch-head,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-patch-foot,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-popover,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-detail-card,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-sec-card,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-mounted-card,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-mnt-row,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-tsec-item,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-save-dock,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-inline-editor,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-set-card,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-lore-card,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-applied,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-banner,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-inline-warn,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-conflict,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-incomplete{
  background:#ffffff!important;
  box-shadow:none!important;
  border-width:1.5px;
}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-msg.user{border-color:#204e66;background:#fcfcfa!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-patch-head{border-bottom:1.5px solid #3b3a35}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-diff-old{background:#ffffff!important;border-left:3px dashed #6b6a64;color:#4a4944;text-decoration:line-through}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-diff-new{background:#ffffff!important;border-left:3px solid #204e66;color:#141413}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-banner,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-applied.is-warn{border-left:4px solid #6b420e}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-applied:not(.is-past):not(.is-warn){border-left:4px solid #255432}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-inline-warn,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-conflict{border-left:4px solid #7a2720}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-cap.is-on,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-bottom-chip.is-open,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-pop-opt.is-on,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-citem.is-on{background:#fcfcfa!important;border-color:#204e66!important;border-width:2px!important;color:#141413!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-cb{border-color:#24231f!important;background:#ffffff!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-cb.is-on{border-color:#204e66!important;background:#204e66!important;color:#ffffff!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-origin-bar,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-asset-preview,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-mode-chip{background:#fcfcfa!important;border:1px solid #8a8880}

/* High-specificity ink modal net-white override (beats late-mounted slot #19 themes.js) */
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"],
.tt-dialog-layer.tt-evo-edit-layer[data-theme="ink"]{
  --tt-dialog-bg:#ffffff;
  --tt-dialog-text:#141413;
  --tt-dialog-muted:#4a4944;
  --tt-dialog-field:#ffffff;
  --tt-dialog-button:#fcfcfa;
  --tt-dialog-line:#2e2d29;
  --tt-evo-accent:#204e66;
  --tt-evo-on-accent:#fff;
  --tt-evo-danger:#7a2720;
  --tt-evo-warn:#6b420e;
  --tt-evo-bw:1.5px;
}
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"] .tt-evo-modal,
.tt-dialog-layer.tt-evo-edit-layer[data-theme="ink"] .tt-evo-edit-dialog{
  background:#ffffff!important;
  color:#141413!important;
  box-shadow:none!important;
  border-width:2px!important;
}
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"] .tt-evo-modal .tt-evo-pick-item.is-on,
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"] .tt-evo-modal .tt-evo-cap.is-on{
  background:#fcfcfa!important;
  border-color:#204e66!important;
  border-width:2px!important;
  color:#141413!important;
}
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"] .tt-evo-origin-linked-bar{
  background:#fcfcfa!important;
  border-color:#204e66!important;
}
`;var Ce=String.raw`
/* Shared Oracle Prompt workspace. App views own content; this layer owns hierarchy and responsive behavior. */
.tt-oracle-settings{
  --prompt-accent:var(--app-accent,#6267b8);
  --prompt-secondary:color-mix(in srgb,var(--tt-text) 68%,var(--tt-panel));
  --prompt-warning:#a96817;
  --prompt-success:#2f7d58;
  --prompt-detail-surface:var(--tt-oracle-surface,var(--tt-panel));
  container-type:inline-size;
  container-name:oracle-workspace;
  display:flex!important;
  position:relative;
  height:100%;
  min-width:0;
  min-height:0;
  flex:1;
  flex-direction:column;
  overflow:hidden;
  color:var(--tt-text);
}
.tt-diagnosis.tt-oracle-settings{gap:0}
.tt-oracle-settings *{box-sizing:border-box}
.tt-oracle-settings .tt-oracle-body,
.tt-oracle-settings .tt-advisor-settings-scroll,
.tt-oracle-settings .tt-correction-settings-scroll,
.tt-oracle-settings .tt-prompt-scroll{
  display:block;
  width:100%;
  min-width:0;
  min-height:0;
  flex:1;
  overflow-x:hidden;
  overflow-y:auto;
  padding:4px 8px 18px;
  overscroll-behavior:contain;
  scrollbar-gutter:stable;
  touch-action:pan-y;
}
.tt-oracle-settings .tt-prompt-scroll>section{width:100%;max-width:none;margin-inline:0}

/* Two-level header: host app title remains outside this compact workspace bar. */
.tt-oracle-settings .tt-prompt-head{
  display:grid;
  grid-template-columns:auto minmax(0,1fr) auto;
  align-items:center;
  gap:10px;
  flex:none;
  margin:0;
  padding:7px 8px 6px;
  border:0;
  background:transparent;
}
.tt-prompt-head>div{min-width:0;text-align:center}
.tt-oracle-settings .tt-prompt-head strong{display:block;color:var(--tt-text);font-size:15px;line-height:1.35}
.tt-oracle-settings .tt-prompt-head small{display:block;margin-top:1px;color:var(--prompt-secondary);font-size:11px;line-height:1.35}
.tt-oracle-settings .tt-prompt-head>button{
  min-width:44px;
  min-height:40px;
  padding:6px 9px;
  border:0;
  border-radius:9px;
  background:transparent;
  color:var(--tt-text);
  font-family:inherit;
  font-size:12px;
  font-weight:600;
  line-height:1.2;
  white-space:nowrap;
  cursor:pointer;
}
.tt-oracle-settings .tt-prompt-head>button:hover{background:var(--tt-control)}

/* Tabs live outside the scroll owner, so they never cover page content. */
.tt-prompt-tabs{
  display:flex;
  gap:3px;
  flex:none;
  width:calc(100% - 16px);
  margin:0 8px 6px;
  padding:3px;
  border:1px solid color-mix(in srgb,var(--tt-line) 76%,transparent);
  border-radius:11px;
  background:var(--tt-control);
}
.tt-oracle-settings .tt-prompt-tabs button{
  flex:1;
  min-width:0;
  min-height:38px;
  padding:6px 8px;
  overflow:hidden;
  border:0;
  border-radius:8px;
  background:transparent;
  color:var(--prompt-secondary);
  font-family:inherit;
  font-size:12px;
  font-weight:650;
  line-height:1.2;
  text-overflow:ellipsis;
  white-space:nowrap;
  cursor:pointer;
}
.tt-oracle-settings .tt-prompt-tabs button.active{
  background:var(--prompt-accent);
  color:#fff;
  font-weight:750;
  outline:1px solid color-mix(in srgb,var(--tt-text) 46%,var(--prompt-accent));
  outline-offset:-2px;
}

/* Current profile is context, not the page's dominant card. */
.tt-prompt-profile{
  display:grid;
  grid-template-columns:minmax(0,1fr) auto;
  align-items:center;
  gap:6px 9px;
  min-width:0;
  margin:0;
  padding:6px 8px 6px 10px;
  border:1px solid color-mix(in srgb,var(--tt-line) 78%,transparent);
  border-radius:9px;
  background:color-mix(in srgb,var(--tt-card) 56%,transparent);
}
.tt-prompt-profile-current{display:flex;min-width:0;flex-direction:column;gap:1px;padding-block:2px}
.tt-prompt-profile-current>span{display:flex;min-width:0;align-items:baseline;gap:7px}
.tt-prompt-profile-current>span>small{flex:none;font-weight:650}
.tt-prompt-profile-current strong{min-width:0;overflow:hidden;font-size:13px;line-height:1.35;text-overflow:ellipsis;white-space:nowrap}
.tt-prompt-profile-current small{min-width:0;color:var(--prompt-secondary);font-size:10px;line-height:1.35}

.tt-prompt-profile button,.tt-prompt-profile select,
.tt-prompt-preview button,.tt-prompt-picker button,.tt-prompt-picker select,.tt-prompt-picker input,
.tt-prompt-behavior input,.tt-prompt-behavior select,.tt-prompt-business-card input,.tt-prompt-business-card select{
  max-width:100%;
  min-height:40px;
  border:1px solid var(--tt-line);
  border-radius:9px;
  background:var(--tt-control);
  color:var(--tt-text);
  padding:7px 10px;
  font:inherit;
  font-size:12px;
}
.tt-prompt-profile>button{min-height:34px;padding:4px 7px;border-color:transparent;background:transparent;color:var(--prompt-accent);font-size:11px;font-weight:650;cursor:pointer;white-space:nowrap}

/* Wide screens separate infrequent settings from the long node flow. */
.tt-prompt-config-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;align-items:start;min-width:0}
.tt-prompt-config-rail{display:flex;min-width:0;flex-direction:column;gap:10px}
.tt-prompt-config-main{min-width:0}
.tt-prompt-business-card,.tt-prompt-behavior,.tt-prompt-status-card,.tt-prompt-state-card{
  min-width:0;
  padding:11px;
  border:1px solid color-mix(in srgb,var(--tt-line) 82%,transparent);
  border-radius:12px;
  background:var(--tt-card);
}
.tt-prompt-business-card>header,.tt-prompt-behavior>strong{display:block;margin:0 0 9px;font-size:13px;font-weight:700}
.tt-prompt-business-card>header>div{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-prompt-business-card>header strong{font-size:13px}
.tt-prompt-business-card>header small,.tt-prompt-behavior small,.tt-prompt-status-card p,.tt-prompt-state-card small{
  margin:0;
  color:var(--prompt-secondary);
  font-size:11px;
  line-height:1.45;
}
.tt-prompt-status-card,.tt-prompt-state-card.warning{border-inline-start:3px solid var(--prompt-warning)}
.tt-prompt-status-card strong,.tt-prompt-state-card strong{display:block;margin-bottom:3px;font-size:13px}
.tt-prompt-behavior-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
.tt-prompt-behavior label,.tt-prompt-business-card label{display:flex;min-width:0;flex-direction:column;gap:5px;color:var(--tt-text);font-size:12px}
.tt-prompt-behavior label>span:first-child,.tt-prompt-business-card label>span:first-child{font-weight:650}
.tt-prompt-behavior label:has(input[type="checkbox"]),.tt-prompt-business-card label:has(input[type="checkbox"]){min-height:40px;flex-direction:row;align-items:center}
.tt-prompt-check input[type="checkbox"],.tt-prompt-behavior input[type="checkbox"],.tt-prompt-business-card input[type="checkbox"]{flex:none;width:17px!important;height:17px!important;min-height:0!important;margin:0;padding:0;accent-color:var(--prompt-accent)}
.tt-prompt-behavior input[type="number"]{width:100%}
.tt-oracle-persona-control{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px}

/* Recipe nodes: two readable lines by default; a third line is reserved for meaningful state. */
.tt-oracle-recipe{display:flex;min-width:0;flex-direction:column;gap:9px;color:var(--tt-text)}
.tt-oracle-recipe-head{position:relative;display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:0 2px}
.tt-oracle-recipe-head>div:first-child{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-oracle-recipe-head strong{font-size:14px;line-height:1.35}
.tt-oracle-recipe-head small,.tt-oracle-recipe-head>span{color:var(--prompt-secondary);font-size:11px;line-height:1.4}
.tt-oracle-recipe-head-tools{display:flex;flex:none;align-items:center;gap:7px;color:var(--prompt-secondary);font-size:11px;font-variant-numeric:tabular-nums}
.tt-oracle-recipe-add-control{position:relative;flex:none}
.tt-oracle-recipe .tt-oracle-recipe-add-control>button{display:inline-flex;width:32px;min-width:32px;height:32px;min-height:32px;align-items:center;justify-content:center;padding:0;border-color:transparent;border-radius:8px;background:transparent;color:var(--prompt-accent);font-weight:650}
.tt-oracle-recipe .tt-oracle-recipe-add-control>button:hover{background:var(--tt-control)}
.tt-oracle-recipe-add-control .tt-action-icon,.tt-oracle-recipe-add-control svg{display:block;width:16px;height:16px;pointer-events:none}
.tt-oracle-recipe-add-menu{position:absolute;top:calc(100% + 4px);right:0;z-index:8;display:flex;min-width:min(156px,100%);width:max-content;max-height:var(--tt-oracle-menu-space,none);overflow:auto;overscroll-behavior:contain;flex-direction:column;padding:4px;border:1px solid var(--tt-line);border-radius:10px;background:var(--prompt-detail-surface);box-shadow:0 8px 24px color-mix(in srgb,#000 16%,transparent)}
.tt-oracle-recipe-add-menu[hidden]{display:none}
.tt-oracle-recipe .tt-oracle-recipe-add-menu>button{flex:none;min-height:36px;border:0;background:transparent;padding:6px 9px;text-align:left}
.tt-oracle-recipe .tt-oracle-recipe-add-menu>button:hover{background:var(--tt-control)}
.tt-oracle-recipe-list{display:flex;min-width:0;overflow:hidden;flex-direction:column;border:1px solid color-mix(in srgb,var(--tt-line) 80%,transparent);border-radius:11px;background:var(--tt-card)}
.tt-oracle-recipe-node{min-width:0;border-top:1px solid color-mix(in srgb,var(--tt-line) 76%,transparent);background:transparent}
.tt-oracle-recipe-node:first-child{border-top:0}
.tt-oracle-recipe-node.disabled{opacity:.68;background:color-mix(in srgb,var(--tt-control) 25%,transparent)}
.tt-oracle-recipe-node.protected{box-shadow:inset 3px 0 0 color-mix(in srgb,var(--prompt-accent) 78%,transparent)}
.tt-oracle-recipe-node>details{border:0}
.tt-oracle-recipe-node>details>summary{padding:0;list-style:none;color:var(--tt-text);cursor:pointer}
.tt-oracle-recipe-node summary::-webkit-details-marker{display:none}
.tt-oracle-recipe-node summary header{display:grid;grid-template-columns:24px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:54px;padding:6px 10px}
.tt-oracle-recipe-index{align-self:start;padding-top:2px;color:var(--prompt-secondary);font-size:11px;font-variant-numeric:tabular-nums;text-align:center}
.tt-oracle-recipe-copy{display:flex!important;min-width:0;flex-direction:column;align-items:flex-start!important;gap:2px!important}
.tt-oracle-recipe-copy strong{max-width:100%;overflow:hidden;font-size:12px;line-height:1.38;font-weight:700;text-overflow:ellipsis;white-space:nowrap}
.tt-oracle-recipe-copy small{max-width:100%;overflow:hidden;color:var(--prompt-secondary);font-size:11px;line-height:1.4;text-overflow:ellipsis;white-space:nowrap}
.tt-oracle-recipe-status{max-width:100%;margin-top:2px;color:var(--prompt-secondary);font-size:11px;line-height:1.35;overflow-wrap:anywhere}
.tt-oracle-recipe-status.warning{color:var(--prompt-warning);font-weight:650}
.tt-oracle-recipe-status.neutral{color:var(--prompt-secondary)}
.tt-oracle-recipe-controls{display:flex;align-items:center;gap:2px;align-self:stretch}
.tt-oracle-recipe .tt-oracle-recipe-move{display:grid;width:32px;min-width:32px;height:36px;min-height:36px;place-items:center;padding:0;border-color:transparent;background:transparent;color:var(--prompt-secondary)}
.tt-oracle-recipe-move .tt-action-icon,.tt-oracle-recipe-move svg{display:block;width:15px;height:15px;pointer-events:none}
.tt-oracle-recipe-fixed{display:grid;width:24px;height:40px;place-items:center;color:var(--prompt-accent);font-size:12px;font-weight:800}
.tt-oracle-recipe-chevron{color:var(--prompt-secondary);font-size:20px;line-height:1;transition:transform .16s ease}
.tt-oracle-recipe-node details[open] .tt-oracle-recipe-chevron{transform:rotate(90deg)}
.tt-oracle-recipe-toggle{position:relative;display:grid;width:40px;height:40px;place-items:center;cursor:pointer}
.tt-oracle-recipe-toggle input{position:absolute;width:1px;height:1px;min-height:0!important;border:0;padding:0;opacity:0;pointer-events:none}
.tt-oracle-recipe-toggle span{position:relative;width:28px;height:17px;border:1px solid var(--tt-line);border-radius:999px;background:var(--tt-control);transition:.16s ease}
.tt-oracle-recipe-toggle span::after{content:"";position:absolute;top:2px;left:2px;width:11px;height:11px;border-radius:50%;background:var(--prompt-secondary);transition:.16s ease}
.tt-oracle-recipe-toggle input:checked+span{border-color:var(--prompt-accent);background:color-mix(in srgb,var(--prompt-accent) 24%,var(--tt-control))}
.tt-oracle-recipe-toggle input:checked+span::after{left:13px;background:var(--prompt-accent)}
.tt-oracle-recipe-toggle input:focus-visible+span{outline:2px solid var(--prompt-accent);outline-offset:2px}
.tt-oracle-recipe-node-body{display:grid;grid-template-columns:minmax(0,1fr);gap:9px;padding:10px;border-top:1px solid var(--tt-line);background:color-mix(in srgb,var(--tt-control) 28%,var(--tt-card))}
.tt-oracle-recipe-node-body p,.tt-oracle-recipe-node-body small{margin:0;color:var(--prompt-secondary);font-size:11px;line-height:1.55}
.tt-oracle-recipe-node-body label{display:flex;min-width:0;flex-direction:column;gap:5px;color:var(--prompt-secondary);font-size:11px}
.tt-oracle-recipe-node-body input,.tt-oracle-recipe-node-body select,.tt-oracle-recipe-node-body textarea{width:100%;min-width:0;min-height:38px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-control);color:var(--tt-text);padding:7px 9px;font:inherit;font-size:12px}
.tt-oracle-recipe-node-body textarea{min-height:160px;resize:vertical;line-height:1.55}
.tt-oracle-recipe-node-body .tt-oracle-recipe-checkbox{min-height:38px;flex-direction:row;align-items:center;cursor:pointer}
.tt-oracle-recipe-checkbox input{width:17px;height:17px;min-height:0;padding:0;accent-color:var(--prompt-accent)}
.tt-oracle-recipe-value{display:flex;min-height:38px;align-items:center;justify-content:space-between;gap:10px;color:var(--prompt-secondary);font-size:11px}
.tt-oracle-recipe-value strong{color:var(--tt-text);font-size:12px;font-weight:650}
.tt-oracle-recipe-option-help{display:block;margin-top:2px;color:var(--prompt-secondary);font-size:11px;line-height:1.45}
.tt-oracle-recipe-status-banner{padding:7px 10px;border:1px solid color-mix(in srgb,var(--tt-line) 82%,transparent);border-radius:8px;background:color-mix(in srgb,var(--tt-card) 72%,var(--tt-control));color:var(--prompt-secondary);font-size:11px;line-height:1.45;overflow-wrap:anywhere}
.tt-oracle-recipe-status-banner[hidden]{display:none}
.tt-oracle-recipe-status-banner.warning{border-color:color-mix(in srgb,var(--prompt-warning) 44%,var(--tt-line));border-inline-start:3px solid var(--prompt-warning);background:color-mix(in srgb,var(--prompt-warning) 9%,var(--tt-card));color:var(--prompt-warning);font-weight:650}
.tt-oracle-recipe-node-body pre,.tt-prompt-preview pre{max-height:360px;margin:0;overflow:auto;border-radius:9px;background:var(--tt-desc);padding:11px;color:var(--tt-text);font:12px/1.58 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}
.tt-oracle-recipe-node-actions{display:flex;flex-wrap:wrap;gap:5px;padding-top:2px}
.tt-oracle-recipe button,.tt-oracle-recipe-detail .tt-oracle-recipe-node-actions button{min-height:40px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-control);color:var(--tt-text);padding:7px 10px;font:inherit;font-size:12px;cursor:pointer}
.tt-oracle-recipe .tt-oracle-recipe-node-actions>button,.tt-oracle-recipe-detail .tt-oracle-recipe-node-actions>button{display:flex;align-items:center;gap:6px;border-color:transparent;background:transparent;color:var(--prompt-secondary);font-weight:650}
.tt-oracle-recipe-node-actions .tt-action-icon,.tt-oracle-recipe-node-actions svg{display:block;width:17px;height:17px;pointer-events:none}
.tt-oracle-recipe button:disabled{opacity:.45;cursor:not-allowed}
.tt-oracle-recipe :focus-visible{outline:2px solid var(--prompt-accent);outline-offset:2px}
.tt-oracle-recipe-node-body button.danger,.tt-oracle-recipe-detail .tt-oracle-recipe-node-actions button.danger{color:#a8453f}
.tt-prompt-save-dock{display:grid;width:100%;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;flex:none;margin:0;padding:7px calc(var(--tt-resize-handle-size,0px) + 6px) 7px 8px;border-top:1px solid color-mix(in srgb,var(--tt-line) 68%,transparent);background:var(--tt-oracle-page,transparent);color:var(--tt-text)}
.tt-prompt-save-dock[data-dirty="false"]{grid-template-columns:minmax(0,1fr);padding-block:4px 4px}
.tt-prompt-save-dock>span{display:flex;min-width:0;align-items:center;gap:6px;color:var(--prompt-secondary);font-size:11px}
.tt-prompt-save-dock>span i{display:none;width:7px;height:7px;flex:none;border-radius:50%;background:var(--prompt-warning)}
.tt-prompt-save-dock[data-dirty="true"]>span i{display:block}
.tt-prompt-save-dock>div{display:flex;gap:7px}
.tt-prompt-save-dock>div[hidden]{display:none}
.tt-prompt-save-dock button{min-height:36px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-control);color:var(--tt-text);padding:6px 10px;font:inherit;font-size:11px;cursor:pointer}
.tt-prompt-save-dock button.primary{border-color:var(--prompt-accent);background:var(--prompt-accent);color:#fff;font-weight:650}
.tt-prompt-save-dock button:disabled{opacity:.42;cursor:not-allowed}
.tt-oracle-recipe[data-readonly="true"] .tt-oracle-recipe-add-control{display:none}
.tt-oracle-recipe[data-readonly="true"] textarea:disabled,.tt-oracle-recipe[data-readonly="true"] input:disabled{opacity:1}
.tt-oracle-recipe-warnings{overflow:hidden;border:1px solid color-mix(in srgb,var(--prompt-warning) 42%,var(--tt-line));border-radius:10px;background:color-mix(in srgb,var(--prompt-warning) 7%,var(--tt-card))}
.tt-oracle-recipe-warnings[hidden]{display:none}
.tt-oracle-recipe-warnings>summary{min-height:40px;padding:9px 11px;color:var(--prompt-warning);font-size:12px;font-weight:700;cursor:pointer}
.tt-oracle-recipe-warnings>div{padding:0 11px 8px}
.tt-oracle-recipe-warnings p{margin:4px 0;color:var(--tt-text);font-size:11px;line-height:1.5}

/* Context overview intentionally excludes Prompt structure and roles. */
.tt-prompt-overview{display:flex;min-width:0;flex-direction:column;gap:11px;color:var(--tt-text)}
.tt-prompt-overview>header{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;padding:4px 2px}
.tt-prompt-overview>header>span{font-size:14px;font-weight:700}
.tt-prompt-overview>header>strong{font-size:22px;line-height:1.1;font-variant-numeric:tabular-nums}
.tt-prompt-overview>header small{color:var(--prompt-secondary);font-size:11px;font-weight:500}
.tt-prompt-overview-leading{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));overflow:hidden;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-card)}
.tt-prompt-overview-leading>span{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3px 8px;min-width:0;padding:10px;border-inline-start:1px solid var(--tt-line)}
.tt-prompt-overview-leading>span:first-child{border-inline-start:0}
.tt-prompt-overview-leading b{grid-column:1/-1;overflow:hidden;font-size:11px;text-overflow:ellipsis;white-space:nowrap}
.tt-prompt-overview-leading strong{font-size:13px;font-variant-numeric:tabular-nums}
.tt-prompt-overview-leading small{align-self:center;color:var(--prompt-secondary);font-size:11px;text-align:right}
.tt-prompt-overview-list{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-card)}
.tt-prompt-overview-list article{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;min-height:54px;padding:9px 11px 12px;border-top:1px solid var(--tt-line)}
.tt-prompt-overview-list article:first-child{border-top:0}
.tt-prompt-overview-list article>div{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-prompt-overview-list article strong{font-size:12px}
.tt-prompt-overview-list article small,.tt-prompt-overview-list article>span{color:var(--prompt-secondary);font-size:11px}
.tt-prompt-overview-list article>i{position:absolute;right:11px;bottom:7px;left:11px;height:2px;overflow:hidden;border-radius:99px;background:var(--tt-control)}
.tt-prompt-overview-list article>i::after{content:"";display:block;width:var(--prompt-share);height:100%;border-radius:inherit;background:var(--prompt-accent)}
.tt-prompt-empty{margin:0;padding:24px 14px;color:var(--prompt-secondary);font-size:12px;text-align:center}

/* Actual Prompt preview remains a product view, not a debug log. */
.tt-prompt-preview{display:flex;min-width:0;max-width:1160px;margin-inline:auto;flex-direction:column;gap:11px;color:var(--tt-text)}
.tt-prompt-preview>header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:3px 2px}
.tt-prompt-preview>header>div{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-prompt-preview>header strong{font-size:14px}
.tt-prompt-preview>header small{color:var(--prompt-secondary);font-size:11px}
.tt-prompt-summary{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));overflow:hidden;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-card)}
.tt-prompt-summary>span{display:flex;min-width:0;min-height:58px;justify-content:center;flex-direction:column;gap:3px;padding:9px 10px;border-inline-start:1px solid var(--tt-line)}
.tt-prompt-summary>span:first-child{border-inline-start:0}
.tt-prompt-summary small{color:var(--prompt-secondary);font-size:10px}
.tt-prompt-summary b{font-size:12px;line-height:1.35;overflow-wrap:anywhere}
.tt-prompt-breakdown{padding:10px 11px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-card)}
.tt-prompt-breakdown strong{display:block;margin-bottom:3px;font-size:11px}
.tt-prompt-breakdown p{margin:0;color:var(--prompt-secondary);font-size:11px;line-height:1.5}
.tt-prompt-blocked{margin:0;padding:10px 11px;border-inline-start:3px solid #b5433b;border-radius:9px;background:color-mix(in srgb,#b5433b 7%,var(--tt-card));font-size:12px}
.tt-prompt-warning-list{overflow:hidden;border:1px solid color-mix(in srgb,var(--prompt-warning) 40%,var(--tt-line));border-radius:10px;background:color-mix(in srgb,var(--prompt-warning) 6%,var(--tt-card))}
.tt-prompt-warning-list>summary{min-height:40px;padding:9px 11px;color:var(--prompt-warning);font-size:12px;font-weight:700;cursor:pointer}
.tt-prompt-warning-list>div{padding:0 11px 8px}
.tt-prompt-warning-list p{margin:4px 0;font-size:11px;line-height:1.5}
.tt-prompt-preview-list{display:flex;overflow:hidden;flex-direction:column;border:1px solid color-mix(in srgb,var(--tt-line) 80%,transparent);border-radius:11px;background:var(--tt-card)}
.tt-prompt-preview-list>details{overflow:hidden;border-top:1px solid color-mix(in srgb,var(--tt-line) 76%,transparent);background:transparent}
.tt-prompt-preview-list>details:first-child{border-top:0}
.tt-prompt-preview-list>details.omitted{opacity:.68;background:color-mix(in srgb,var(--tt-control) 25%,transparent)}
.tt-prompt-preview-list>details>summary{display:grid;grid-template-columns:24px minmax(0,1fr) auto 12px;align-items:center;gap:8px;min-height:54px;padding:6px 10px;list-style:none;cursor:pointer}
.tt-prompt-preview-list summary::-webkit-details-marker{display:none}
.tt-prompt-preview-index{color:var(--prompt-secondary);font-size:11px;text-align:center}
.tt-prompt-preview-list summary>div{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-prompt-preview-list summary strong{font-size:12px;line-height:1.35;overflow-wrap:anywhere}
.tt-prompt-preview-list summary small{color:var(--prompt-secondary);font-size:11px}
.tt-prompt-preview-list summary em{font-size:11px;font-style:normal;white-space:nowrap}
.tt-prompt-success{color:var(--prompt-success)}
.tt-prompt-warning{color:var(--prompt-warning)}
.tt-prompt-neutral{color:var(--prompt-secondary)}
.tt-prompt-chevron{color:var(--prompt-secondary);font-size:20px;transition:transform .16s ease}
.tt-prompt-preview-list>details[open] .tt-prompt-chevron{transform:rotate(90deg)}
.tt-prompt-preview-body{display:flex;align-items:flex-end;flex-direction:column;gap:7px;padding:0 10px 10px;border-top:1px solid var(--tt-line)}
.tt-prompt-preview-body button{margin-top:9px}
.tt-prompt-preview-body pre{width:100%}
.tt-prompt-preview-note,.tt-prompt-mode-note,.tt-prompt-blind-control{margin:0 0 8px;font-size:11px;color:var(--prompt-secondary)}

/* Shared lore selection language. */
.tt-oracle-settings .tt-prompt-scroll:has(.tt-prompt-picker){touch-action:pan-x pan-y}
.tt-oracle-settings .tt-prompt-scroll.tt-prompt-lore-page{padding-bottom:12px}
.tt-prompt-picker{--prompt-secondary:color-mix(in srgb,var(--tt-text) 84%,var(--tt-oracle-surface));--prompt-help:color-mix(in srgb,var(--tt-text) 76%,var(--tt-oracle-surface));display:flex;min-width:0;overflow:hidden;flex-direction:column;gap:6px;padding:0 8px 4px;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-oracle-surface);color:var(--tt-text)}
.tt-prompt-picker-summary{display:flex;align-items:flex-start;justify-content:space-between;gap:2px 10px;flex-wrap:wrap;margin:0 -8px;padding:8px;border-bottom:1px solid var(--tt-line);background:var(--tt-oracle-raised)}
.tt-prompt-picker-summary strong{color:var(--tt-text);font-size:12px;line-height:1.4}
.tt-prompt-picker-summary small{color:var(--prompt-help);font-size:11px;line-height:1.4}
.tt-prompt-picker-summary.warning{border-bottom-color:color-mix(in srgb,#d79a3f,var(--tt-line) 55%);background:color-mix(in srgb,#d79a3f,var(--tt-oracle-raised) 93%)}
.tt-prompt-picker-summary-warning{flex-basis:100%;color:color-mix(in srgb,#a96c14,var(--tt-text) 70%)}
.tt-prompt-picker-browser-tools{display:grid;min-width:0;gap:6px}
.tt-prompt-picker-book{display:flex;min-width:0;flex-direction:column;gap:3px;color:var(--prompt-secondary);font-size:11px}
.tt-prompt-picker-book span{font-weight:600}
.tt-prompt-picker-book select{width:100%}
.tt-prompt-picker-book-mode{display:grid;grid-template-columns:auto minmax(0,1fr);gap:3px 8px;align-items:center;color:var(--prompt-secondary);font-size:11px}
.tt-prompt-picker-book-mode>span{font-weight:600}
.tt-prompt-picker-book-mode>div{display:flex;flex-wrap:wrap;gap:4px}
.tt-prompt-picker-book-mode button{min-height:28px;padding:3px 8px;border:1px solid var(--tt-line);border-radius:999px;background:var(--tt-oracle-raised);color:var(--prompt-secondary);font:inherit;font-size:10px}
.tt-prompt-picker-book-mode button.active{border-color:var(--tt-oracle-accent);background:color-mix(in srgb,var(--tt-oracle-accent),var(--tt-oracle-surface) 86%);color:var(--tt-text);font-weight:650}
.tt-prompt-picker-book-mode small{grid-column:2;color:var(--prompt-help);font-size:10px}
.tt-prompt-picker-tools{min-width:0}
.tt-prompt-picker-search{display:grid;grid-template-columns:minmax(150px,1fr) auto;gap:6px}
.tt-prompt-picker-tools input{width:100%;min-width:0}
.tt-prompt-picker-search button{width:40px;min-width:40px;padding:0;font-size:18px;line-height:1}
.tt-prompt-picker-filters{display:flex;min-width:0;overflow-x:auto;flex-wrap:nowrap;gap:4px;padding:0;scrollbar-width:none}
.tt-prompt-picker-filters::-webkit-scrollbar{display:none}
.tt-prompt-picker-filters button{min-width:max-content;min-height:32px;padding:4px 9px;border-color:transparent;border-radius:999px;background:transparent}
.tt-prompt-picker-filters button.active{border-color:var(--prompt-accent);background:color-mix(in srgb,var(--prompt-accent) 13%,var(--tt-oracle-raised));color:var(--prompt-accent);font-weight:750}
.tt-prompt-picker-results{display:contents}
.tt-prompt-entry-list{display:flex;flex-direction:column;overflow:hidden;margin-inline:-8px;border-block:1px solid var(--tt-line);background:var(--tt-oracle-raised)}
.tt-prompt-entry{display:flex;min-width:0;align-items:center;gap:2px;min-height:46px;padding:1px 4px 1px 1px;border-top:1px solid color-mix(in srgb,var(--tt-line) 92%,transparent);border-inline-start:3px solid transparent}
.tt-prompt-entry:first-child{border-top:0}
.tt-prompt-entry.selected{border-inline-start-color:var(--prompt-accent);background:color-mix(in srgb,var(--prompt-accent) 6%,var(--tt-oracle-raised))}
.tt-prompt-entry-check{display:grid;place-items:center;flex:none;width:34px;min-height:42px;cursor:pointer}
.tt-prompt-entry-check>input{flex:none;width:16px;height:16px;min-height:0!important;margin:0;padding:0;accent-color:var(--prompt-accent)}
.tt-prompt-entry>button{display:flex;min-width:0;min-height:42px;flex:1;align-items:flex-start;justify-content:center;flex-direction:column;gap:2px;padding:3px 5px;border:0;background:transparent;color:var(--tt-text);text-align:left;cursor:pointer}
.tt-prompt-entry>button>span{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-prompt-entry strong{font-size:12px;line-height:1.35;overflow-wrap:anywhere}
.tt-prompt-entry small{color:var(--prompt-secondary);font-size:11px;line-height:1.35;overflow-wrap:anywhere}
.tt-prompt-entry em{margin-left:auto;color:var(--prompt-secondary);font-size:11px;font-style:normal;white-space:nowrap}
.tt-prompt-picker-empty{margin:0;padding:25px 12px;color:var(--prompt-secondary);font-size:12px;text-align:center}
.tt-prompt-picker-state,.tt-prompt-picker .tt-prompt-warning{margin:0;padding:7px 2px;font-size:11px;line-height:1.45}
.tt-prompt-pagination{display:grid;grid-template-columns:40px minmax(0,1fr) 40px;align-items:center;gap:6px;max-width:280px;width:100%;margin:0 auto}
.tt-prompt-pagination span{min-width:70px;color:var(--prompt-secondary);font-size:11px;font-weight:600;text-align:center}
.tt-prompt-pagination button{width:40px;min-width:40px;padding:0;font-size:18px}

/* MVU uses the shared picker, but owns this quiet enable/range context. */
.tt-diagnosis-settings:has(.tt-diagnosis-lore.is-empty){display:flex;width:100%;height:100%;min-height:100%}
.tt-prompt-feature-empty{display:flex;width:min(100%,460px);align-items:center;flex-direction:column;gap:12px;margin-inline:auto;padding:18px 17px;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-oracle-surface);text-align:center}
.tt-prompt-feature-empty>div{display:flex;max-width:430px;align-items:center;flex-direction:column;gap:6px}
.tt-prompt-feature-empty strong{font-size:15px}
.tt-prompt-feature-empty p{margin:0;color:color-mix(in srgb,var(--tt-text) 78%,var(--tt-oracle-surface));font-size:11px;line-height:1.55}
.tt-prompt-feature-empty button,.tt-diagnosis-lore-range>header>button{min-height:36px;border:1px solid color-mix(in srgb,var(--prompt-accent) 58%,var(--tt-line));border-radius:9px;background:color-mix(in srgb,var(--prompt-accent) 9%,var(--tt-card));color:var(--prompt-accent);padding:6px 10px;font:inherit;font-size:11px;font-weight:650;cursor:pointer}
.tt-diagnosis-lore{--prompt-secondary:color-mix(in srgb,var(--tt-text) 84%,var(--tt-oracle-surface));display:flex;width:100%;min-width:0;max-width:1040px;margin-inline:auto;flex-direction:column;gap:6px}
.tt-diagnosis-lore.is-empty{min-height:100%;flex:1;justify-content:flex-start;padding:clamp(36px,11vh,88px) 0 24px}
.tt-diagnosis-lore-range{padding:9px 10px;background:var(--tt-oracle-surface)}
.tt-diagnosis-lore-range>header{display:flex!important;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:5px!important}
.tt-diagnosis-lore-settings{display:block;overflow:hidden;padding:0;border-top:1px solid var(--tt-line)}
.tt-prompt-setting-row{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(160px,48%);align-items:center;gap:7px;min-height:42px;padding:3px 0;border-top:1px solid color-mix(in srgb,var(--tt-line) 86%,transparent)}
.tt-diagnosis-lore-settings>.tt-prompt-setting-row:first-child{border-top:0}
.tt-prompt-setting-row>span:first-child{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-prompt-setting-row strong{font-size:11px}
.tt-prompt-setting-row small{color:var(--prompt-secondary);font-size:10px;line-height:1.4}
.tt-prompt-setting-row select{width:100%;min-height:34px!important;padding-block:4px!important;background:var(--tt-oracle-raised)!important;font-size:11px!important}
.tt-prompt-toggle-row{grid-template-columns:minmax(0,1fr) 40px!important;cursor:pointer}
.tt-prompt-toggle-row>.tt-oracle-recipe-toggle{justify-self:end}
.tt-prompt-detail-layer{position:absolute;inset:0;z-index:20;display:flex;min-width:0;min-height:0;overflow:hidden;justify-content:flex-end;background:rgba(16,25,42,.22);color:var(--tt-text);isolation:isolate}
.tt-prompt-detail-backdrop{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:0;background:transparent;padding:0;cursor:default}
.tt-prompt-detail-surface{position:relative;z-index:1;display:flex;width:100%;min-width:0;min-height:0;overflow:hidden;flex-direction:column;border-inline-start:1px solid var(--tt-line);background:var(--prompt-detail-surface);box-shadow:-16px 0 38px color-mix(in srgb,#000 18%,transparent)}
.tt-oracle-settings:has(>.tt-prompt-detail-layer.narrow)>:not(.tt-prompt-detail-layer){visibility:hidden}
.tt-prompt-detail-layer.narrow{background:var(--prompt-detail-surface)}
.tt-prompt-detail-layer.narrow .tt-prompt-detail-backdrop{display:none}
.tt-prompt-detail-layer.narrow .tt-prompt-detail-surface{width:100%;border-inline-start:0;box-shadow:none}
.tt-prompt-detail-layer.medium .tt-prompt-detail-surface{width:clamp(55%,62%,65%)}
.tt-prompt-detail-layer.wide .tt-prompt-detail-surface{width:clamp(400px,44%,560px)}
.tt-prompt-detail-surface>header{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;flex:none;min-height:44px;padding:4px 8px;border-bottom:1px solid var(--tt-line);background:var(--prompt-detail-surface)}
.tt-prompt-detail-surface>header button{min-height:36px;justify-self:start;border:0;border-radius:8px;background:transparent;color:var(--tt-text);padding:5px 7px;font:inherit;font-size:11px;font-weight:650;cursor:pointer}
.tt-prompt-detail-surface>header button.icon-only{display:grid;width:36px;min-width:36px;place-items:center;padding:7px}
.tt-prompt-detail-surface>header button.icon-only .tt-action-icon,.tt-prompt-detail-surface>header button.icon-only svg{display:block;width:19px;height:19px;pointer-events:none}
.tt-prompt-detail-surface>header span{color:var(--prompt-secondary);font-size:10px}
.tt-prompt-lore-reading{min-height:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;flex:1;background:var(--prompt-detail-surface);color:var(--tt-text);scrollbar-gutter:stable;user-select:text}
.tt-prompt-lore-reading>div{width:100%;max-width:720px;margin-inline:auto;padding:18px 18px 30px;font-family:inherit;font-size:13px;line-height:1.76;white-space:pre-wrap;overflow-wrap:anywhere;tab-size:2}
.tt-prompt-lore-reading>section,.tt-prompt-lore-reading>details{width:calc(100% - 28px);max-width:720px;margin-inline:auto}
.tt-prompt-lore-core{padding:14px 4px 8px}
.tt-prompt-lore-core>strong,.tt-prompt-lore-content>header strong{font-size:12px}
.tt-prompt-lore-core dl,.tt-prompt-lore-advanced dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;margin:7px 0 0;border:1px solid var(--tt-line);border-radius:9px;overflow:hidden;background:var(--tt-oracle-raised)}
.tt-prompt-lore-core dl>div,.tt-prompt-lore-advanced dl>div{display:grid;grid-template-columns:minmax(82px,.7fr) minmax(0,1.3fr);gap:7px;padding:7px 9px;border-top:1px solid var(--tt-line)}
.tt-prompt-lore-core dl>div:nth-child(-n+2),.tt-prompt-lore-advanced dl>div:nth-child(-n+2){border-top:0}
.tt-prompt-lore-core dt,.tt-prompt-lore-advanced dt{color:var(--prompt-secondary);font-size:10px}.tt-prompt-lore-core dd,.tt-prompt-lore-advanced dd{margin:0;font-size:11px;overflow-wrap:anywhere}
.tt-prompt-lore-content{padding:8px 4px 12px}.tt-prompt-lore-content>header{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:0 0 7px}.tt-prompt-lore-content>header small{color:var(--prompt-secondary);font-size:10px}
.tt-prompt-lore-content>div{padding:13px 14px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-raised);font-size:13px;line-height:1.76;white-space:pre-wrap;overflow-wrap:anywhere;tab-size:2}
.tt-prompt-lore-advanced{margin-bottom:28px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-raised)}.tt-prompt-lore-advanced>summary{padding:10px 12px;color:var(--prompt-accent);font-size:11px;font-weight:700;cursor:pointer}.tt-prompt-lore-advanced dl{margin:0;border-width:1px 0 0;border-radius:0}.tt-prompt-lore-advanced>strong{display:block;padding:10px 12px 0;font-size:11px}.tt-prompt-lore-advanced>pre{margin:7px 12px 12px;padding:9px;border-radius:8px;background:var(--tt-control);font:10px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-prompt-lore-inspector>footer{display:flex;flex:none;align-items:center;justify-content:space-between;gap:10px;padding:8px 11px 8px;border-top:1px solid var(--tt-line);background:var(--prompt-detail-surface);font-size:12px}
.tt-prompt-lore-inspector>footer span{color:var(--prompt-secondary)}
.tt-prompt-lore-inspector>footer button{min-height:40px;padding:6px 12px;border:1px solid var(--prompt-accent);border-radius:8px;background:var(--prompt-accent);color:white;font:inherit;font-weight:650;cursor:pointer}
.tt-prompt-lore-nav{display:flex;gap:6px}.tt-prompt-lore-nav [data-detail-previous],.tt-prompt-lore-nav [data-detail-next]{width:40px;padding:0;border-color:var(--tt-line);background:var(--tt-control);color:var(--tt-text);font-size:18px}.tt-prompt-lore-nav button:disabled{opacity:.42;cursor:not-allowed}

/* Node forms have two states only: a full compact page through 920px and inline wide editing. */
.tt-oracle-settings:has(>.tt-prompt-detail-layer.compact)>:not(.tt-prompt-detail-layer){visibility:hidden}
.tt-prompt-detail-layer.compact{background:var(--prompt-detail-surface)}
.tt-prompt-detail-layer.compact .tt-prompt-detail-backdrop{display:none}
.tt-prompt-detail-layer.compact .tt-prompt-detail-surface{width:100%;border-inline-start:0;box-shadow:none}
.tt-prompt-detail-title{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px;flex:0 1 auto;min-height:0;max-height:27%;overflow:auto;overscroll-behavior:contain;padding:9px 11px;border-bottom:1px solid var(--tt-line)}
.tt-prompt-detail-title strong{overflow-wrap:anywhere;font-size:14px;line-height:1.4}
.tt-prompt-detail-title small{grid-column:1;min-width:0;overflow-wrap:anywhere;color:var(--prompt-secondary);font-size:10px}
.tt-prompt-detail-title em{grid-column:2;max-width:14ch;overflow-wrap:anywhere;grid-row:1/3;align-self:center;font-size:10px;font-style:normal}
.tt-oracle-recipe-detail>.tt-oracle-recipe-node-body{min-height:0;overflow-y:auto;flex:1;grid-auto-rows:max-content;align-content:start;border-top:0;border-radius:0;padding:11px}
.tt-oracle-recipe-detail>.tt-prompt-save-dock{background:var(--prompt-detail-surface)}
.tt-prompt-preview-detail footer button{min-height:38px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-control);color:var(--tt-text);padding:6px 10px;font:inherit;font-size:11px;cursor:pointer}
.tt-prompt-preview-detail>pre{min-height:0;overflow:auto;flex:1;margin:10px;border-radius:9px;background:var(--tt-desc);padding:11px;color:var(--tt-text);font:11px/1.58 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}
.tt-prompt-preview-detail>footer{display:flex;justify-content:flex-end;flex:none;padding:0 10px 10px}

/* Prompt dialogs retain one hierarchy; only their placement changes by host width. */
.tt-prompt-dialog-layer .tt-dialog{padding:12px;border-radius:13px}
.tt-prompt-dialog-layer .tt-dialog h3{font-size:15px}
.tt-prompt-dialog-layer .tt-action-groups{gap:7px}
.tt-prompt-dialog-layer .tt-action-group{gap:0;border-block:1px solid var(--tt-dialog-line)}
.tt-prompt-dialog-layer .tt-action-group>button{min-height:38px;padding:4px 3px;border:0;border-top:1px solid var(--tt-dialog-line);border-radius:0;background:transparent}
.tt-prompt-dialog-layer .tt-action-group>button:first-child{border-top:0}
.tt-prompt-dialog-layer .tt-action-group>button b{color:var(--tt-dialog-muted);font-size:16px;font-weight:400}
.tt-prompt-dialog-layer .tt-action-choice-row{display:grid;grid-template-columns:minmax(0,1fr) 42px;border-top:1px solid var(--tt-dialog-line)}
.tt-prompt-dialog-layer .tt-action-group>h4+.tt-action-choice-row,.tt-prompt-dialog-layer .tt-action-group>.tt-action-choice-row:first-child{border-top:0}
.tt-prompt-dialog-layer .tt-action-choice-row>.tt-action-choice{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;min-height:42px;padding:5px 4px;border:0;background:transparent;color:var(--tt-dialog-text);text-align:left;cursor:pointer}
.tt-prompt-dialog-layer .tt-action-choice-row>.tt-action-choice>span{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-prompt-dialog-layer .tt-action-choice-row>.tt-action-choice strong{font-size:12px}
.tt-prompt-dialog-layer .tt-action-choice-row>.tt-action-choice small{color:var(--tt-dialog-muted);font-size:9px;line-height:1.35}
.tt-prompt-dialog-layer .tt-action-choice-row>.tt-action-choice i{justify-self:end;padding:3px 6px;border-radius:999px;background:var(--tt-dialog-button);color:#c04a3a;font-size:9px;font-style:normal}
.tt-prompt-dialog-layer .tt-action-choice-row>.tt-action-choice-more{display:grid;width:38px;min-height:38px;align-self:center;place-items:center;padding:0;border:0;border-inline-start:1px solid var(--tt-dialog-line);background:transparent;color:var(--tt-dialog-muted);font-size:18px;cursor:pointer}
.tt-prompt-dialog-layer .tt-action-dialog-back.icon-only{display:grid;width:36px;min-width:36px;place-items:center;padding:7px;background:transparent}
.tt-prompt-dialog-layer .tt-action-dialog-back.icon-only .tt-action-icon,.tt-prompt-dialog-layer .tt-action-dialog-back.icon-only svg{display:block;width:18px;height:18px;pointer-events:none}
.tt-prompt-dialog-layer .tt-dialog-actions{margin-top:7px}
.tt-prompt-dialog-layer .tt-dialog-actions button{min-height:36px;padding:6px 10px;font-size:11px}

/* Manager scope is a segmented control, not two permanent radio cards. */
.tt-oracle-settings .tt-lbm-scope{display:flex;gap:3px;margin:0;padding:3px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-control)}
.tt-oracle-settings .tt-lbm-scope label{position:relative;display:flex;min-width:0;min-height:38px;flex:1;align-items:center;justify-content:center;padding:6px 8px;border:0;border-radius:7px;background:transparent;cursor:pointer}
.tt-oracle-settings .tt-lbm-scope input{position:absolute;width:1px;height:1px;opacity:0}
.tt-oracle-settings .tt-lbm-scope span{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:650}
.tt-oracle-settings .tt-lbm-scope small{color:inherit;font-size:10px;font-weight:500}
.tt-oracle-settings .tt-lbm-scope label:has(input:checked){background:var(--prompt-accent);color:#fff}
.tt-oracle-settings .tt-lbm-note{margin:9px 0 0;color:var(--prompt-secondary);font-size:11px;line-height:1.5}
.tt-oracle-settings .tt-lbm-books{margin-top:9px}

/* Dialog placement follows the host environment, independently from workspace width. */
.tt-prompt-dialog,.tt-prompt-dialog-layer .tt-dialog{width:min(640px,calc(var(--tt-host-width,100vw) - 24px),calc(100vw - 24px));overflow:auto}
.tt-prompt-dialog-layer[data-contained="true"]{position:absolute;inset:0;z-index:30}
#tavern-toolbox-root .tt-oracle-settings .tt-prompt-dialog-layer[data-contained="true"]{--tt-dialog-bg:var(--tt-oracle-surface);--tt-dialog-field:var(--tt-oracle-raised);--tt-dialog-button:var(--tt-oracle-subtle);--tt-dialog-line:var(--tt-line);--tt-dialog-text:var(--tt-text);--tt-dialog-muted:var(--prompt-secondary);background:rgba(16,25,42,.16);backdrop-filter:blur(2px)}
.tt-prompt-dialog-layer[data-contained="true"] .tt-dialog{width:min(400px,calc(100% - 24px));border:1px solid var(--tt-dialog-line);box-shadow:0 10px 24px rgba(16,25,42,.12)}
.tt-prompt-dialog-layer[data-presentation="sheet"]{align-items:flex-end;padding:0}
.tt-prompt-dialog-layer[data-presentation="sheet"] .tt-dialog{width:min(var(--tt-host-width,100vw),100%);border-radius:14px 14px 0 0}
.tt-prompt-dialog-layer[data-contained="true"][data-presentation="sheet"] .tt-dialog{width:100%}

#tavern-toolbox-root[data-theme="ink"] .tt-prompt-tabs{border-width:1.5px;background:#e3dfd4}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-tabs button.active{background:#d7e0df;color:#171715;outline:2px solid #24231f;outline-offset:-2px}
#tavern-toolbox-root[data-theme="ink"] .tt-diagnosis-lore{--prompt-secondary:#353430}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-picker{--prompt-secondary:#353430;--prompt-help:#484742;border-width:1.5px}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-picker-filters button.active{border:2px solid #24231f;background:#dedad0;color:#171715}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-entry-list{border-color:#4d4b45}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-entry{border-top-color:#6a6861}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-entry.selected{border-inline-start-color:#24231f;background:#ece8dd}
#tavern-toolbox-root[data-theme="ink"] .tt-diagnosis-lore-range,#tavern-toolbox-root[data-theme="ink"] .tt-prompt-feature-empty{border-width:1.5px}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-recipe-toggle span{border:2px solid #24231f;background:#d5d1c6}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-recipe-toggle input:checked+span{background:#204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-recipe-toggle input:checked+span::after{background:#fff}
#tavern-toolbox-root[data-theme="dark"] .tt-oracle-settings{--prompt-warning:#f2b863;--prompt-success:#6bd1a0}
@media(prefers-color-scheme:dark){#tavern-toolbox-root[data-theme="auto"] .tt-oracle-settings{--prompt-warning:#f2b863;--prompt-success:#6bd1a0}}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-settings{--prompt-warning:#2c2b28;--prompt-success:#2c2b28;--prompt-secondary:#3f3e39}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-recipe-node.protected{box-shadow:inset 4px 0 0 #24231f}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-recipe-status-banner{border-color:#4d4b45;background:#ece8dd;color:#2c2b28}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-recipe-status-banner.warning{border:1.5px dashed #24231f;border-inline-start:4px solid #24231f;background:#e3dfd4;color:#171715}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-preview-list>details{border-inline-start:3px solid transparent}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-preview-list>details.success{border-inline-start-style:double;border-inline-start-width:4px;border-inline-start-color:#24231f}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-preview-list>details.warning{border-inline-start-style:dashed;border-inline-start-color:#24231f}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-preview-list>details.neutral{border-inline-start-style:dotted;border-inline-start-color:#56534d}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-success,#tavern-toolbox-root[data-theme="ink"] .tt-prompt-warning,#tavern-toolbox-root[data-theme="ink"] .tt-prompt-neutral{color:var(--tt-text)}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-lore-inspector{border-inline-start-width:2px;box-shadow:none}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-dialog-layer[data-contained="true"]{--tt-dialog-bg:var(--tt-oracle-surface);background:rgba(20,20,18,.14);backdrop-filter:none}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-dialog-layer[data-contained="true"] .tt-dialog{border-width:2px;box-shadow:none}

@container oracle-workspace (max-width:920px){
  .tt-oracle-settings .tt-prompt-head--icon-only{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-content:center;gap:4px;height:38px;min-height:38px;overflow:hidden;margin:0 0 2px;padding:0 5px}
  .tt-oracle-settings .tt-prompt-head--icon-only>div{display:none}
  .tt-oracle-settings .tt-prompt-head--icon-only>button{height:36px;min-height:36px;padding:3px 7px;font-size:11px}
  .tt-oracle-settings .tt-prompt-head--icon-only>button:last-child{justify-self:end}
}

@container oracle-workspace (min-width:621px){
  .tt-oracle-settings .tt-prompt-scroll{padding:6px 12px 14px}
  .tt-prompt-behavior-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .tt-prompt-behavior-grid>label:only-child{max-width:360px}
  .tt-oracle-recipe-node summary header{grid-template-columns:28px minmax(0,1fr) auto;min-height:56px;padding:6px 12px}
  .tt-oracle-recipe-copy small,.tt-oracle-recipe-status{font-size:12px}
  .tt-oracle-recipe-node-body{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
  .tt-oracle-recipe-node-body>p,.tt-oracle-recipe-node-body>label:has(textarea),.tt-oracle-recipe-node-body>label:has(pre),.tt-oracle-recipe-node-body>label:has(.tt-oracle-recipe-option-help),.tt-oracle-recipe-node-body>.tt-advisor-material-summary,.tt-oracle-recipe-node-body>[data-recipe-node-status-banner],.tt-oracle-recipe-node-body>small,.tt-oracle-recipe-node-body>footer{grid-column:1/-1}
  .tt-oracle-recipe-node-body>.tt-oracle-recipe-checkbox{align-self:end}
  .tt-prompt-overview-list article{grid-template-columns:minmax(0,1fr) 120px}
  .tt-prompt-picker-filters button{min-width:0;flex:1}
  .tt-prompt-picker-browser-tools{grid-template-columns:minmax(220px,1fr) minmax(260px,1fr);align-items:end}
  .tt-prompt-picker-book{grid-column:1;grid-row:1}
  .tt-prompt-picker-book-mode{grid-column:2;grid-row:1}
  .tt-prompt-picker-search{grid-column:1;grid-row:2}
  .tt-prompt-picker-filters{grid-column:2;grid-row:2}
}

@container oracle-workspace (min-width:921px){
  .tt-oracle-settings .tt-prompt-scroll{padding:8px 16px 16px}
  .tt-prompt-config-layout{grid-template-columns:minmax(250px,300px) minmax(0,1fr);gap:16px}
  .tt-prompt-config-rail{position:sticky;top:0}
  .tt-prompt-config-rail .tt-prompt-behavior-grid{grid-template-columns:minmax(0,1fr)}
  .tt-prompt-summary>span{min-height:64px;padding-inline:13px}
  .tt-prompt-overview{max-width:1100px;margin-inline:auto}
  .tt-oracle-recipe-copy{flex-direction:row;flex-wrap:wrap;align-items:baseline!important;gap:2px 8px!important}
  .tt-oracle-recipe-copy strong{flex:0 0 100%}
  .tt-oracle-recipe-status{margin-top:0}
  .tt-oracle-recipe-node-body{grid-template-columns:repeat(2,minmax(0,366px))}
  .tt-oracle-recipe-node-body>p,.tt-oracle-recipe-node-body>label:has(textarea),.tt-oracle-recipe-node-body>label:has(pre),.tt-oracle-recipe-node-body>label:has(.tt-oracle-recipe-option-help),.tt-oracle-recipe-node-body>.tt-advisor-material-summary,.tt-oracle-recipe-node-body>[data-recipe-node-status-banner],.tt-oracle-recipe-node-body>small,.tt-oracle-recipe-node-body>footer{grid-column:1/-1;max-width:741px}
  .tt-prompt-picker-browser-tools{grid-template-columns:minmax(280px,1fr) minmax(300px,auto);align-items:end}
  .tt-prompt-picker-book{grid-column:1;display:grid;grid-template-columns:auto minmax(220px,1fr);align-items:center}
  .tt-prompt-picker-book-mode{grid-column:2}
  .tt-prompt-picker-search{grid-column:1}
  .tt-prompt-picker-filters{grid-column:2}
  .tt-prompt-picker-filters button{min-width:max-content}
}

@container oracle-workspace (max-width:620px){
  .tt-oracle-settings .tt-prompt-head{gap:4px;padding-inline:4px}
  .tt-oracle-settings .tt-prompt-head>div{display:none}
  .tt-oracle-settings .tt-prompt-head{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
  .tt-oracle-settings .tt-prompt-head>button:last-child{justify-self:end}
  .tt-oracle-settings .tt-prompt-head>button{padding-inline:6px;font-size:11px}
  .tt-prompt-tabs{width:calc(100% - 8px);margin-inline:4px}
  .tt-oracle-settings .tt-prompt-tabs button{min-height:40px;padding-inline:3px;font-size:11px}
  .tt-oracle-settings .tt-prompt-scroll{padding:3px 6px 8px}
  .tt-prompt-profile{grid-template-columns:minmax(0,1fr) auto;padding:7px 9px}
  .tt-oracle-recipe-node summary header{grid-template-columns:19px minmax(0,1fr) auto;gap:5px;min-height:50px;padding:5px 7px}
  .tt-oracle-recipe-index{font-size:10px}
  .tt-oracle-recipe-copy strong{font-size:12px}
  .tt-oracle-recipe-copy small,.tt-oracle-recipe-status{font-size:10px}
  .tt-oracle-recipe-controls{gap:2px}
  .tt-oracle-recipe-toggle{width:36px}
  .tt-oracle-recipe-fixed{width:20px}
  .tt-oracle-recipe-node-body{padding:9px}
  .tt-oracle-recipe-node-body input,.tt-oracle-recipe-node-body select,.tt-oracle-recipe-node-body textarea,
  .tt-prompt-behavior input,.tt-prompt-behavior select,.tt-prompt-business-card input,.tt-prompt-business-card select,.tt-prompt-picker input,.tt-prompt-picker select{font-size:12px}
  .tt-prompt-save-dock{gap:5px;padding-inline-start:6px;padding-inline-end:calc(var(--tt-resize-handle-size,0px) + 6px)}
  .tt-prompt-save-dock>span{font-size:10px}
  .tt-prompt-save-dock>div{gap:5px}
  .tt-prompt-save-dock button{padding-inline:8px}
  .tt-prompt-summary{grid-template-columns:repeat(2,minmax(0,1fr))}
  .tt-prompt-summary>span{min-height:46px;padding:6px 8px;border-top:1px solid var(--tt-line)}
  .tt-prompt-summary>span:nth-child(-n+2){border-top:0}
  .tt-prompt-summary>span:nth-child(odd){border-inline-start:0}
  .tt-prompt-summary>span:last-child:nth-child(odd){grid-column:1/-1}
  .tt-prompt-preview-list>details>summary{grid-template-columns:19px minmax(0,1fr) 12px;gap:5px;min-height:50px;padding:5px 7px}
  .tt-prompt-preview-list summary em{grid-column:2;font-size:10px;white-space:normal}
  .tt-prompt-preview-list summary .tt-prompt-chevron{grid-column:3;grid-row:1/3}
  .tt-prompt-overview-leading{grid-template-columns:1fr}
  .tt-prompt-overview-leading>span{border-inline-start:0;border-top:1px solid var(--tt-line)}
  .tt-prompt-overview-leading>span:first-child{border-top:0}
  .tt-prompt-picker-search{grid-template-columns:minmax(0,1fr) 40px}
  .tt-prompt-entry strong{font-size:11px}
  .tt-prompt-entry small{font-size:10px}
  .tt-prompt-setting-row{grid-template-columns:minmax(0,1fr);gap:5px}
  .tt-prompt-toggle-row{grid-template-columns:minmax(0,1fr) 40px!important}
  .tt-prompt-feature-empty{padding:20px 14px}
  .tt-diagnosis-lore.is-empty{padding:16px 0 58px}
  .tt-prompt-lore-reading>div{padding:16px 14px 28px;font-size:12px;line-height:1.72}
  .tt-prompt-lore-reading>section,.tt-prompt-lore-reading>details{width:calc(100% - 20px)}
  .tt-prompt-lore-core dl,.tt-prompt-lore-advanced dl{grid-template-columns:1fr}
  .tt-prompt-lore-core dl>div:nth-child(2),.tt-prompt-lore-advanced dl>div:nth-child(2){border-top:1px solid var(--tt-line)}
  .tt-prompt-lore-content>div{padding:11px;font-size:12px;line-height:1.72}
}
@media(prefers-reduced-motion:reduce){.tt-oracle-settings *{scroll-behavior:auto!important;transition:none!important}}
/* The sources workspace owns its scroll and spacing, independent of shell density. */
#tavern-toolbox-root .tt-shell-main:has(.tt-diagnosis .tt-prompt-lore-page),#tavern-toolbox-root .tt-shell-main:has(.tt-lbm .tt-prompt-lore-page),#tavern-toolbox-root .tt-shell-main:has(.tt-evolution .tt-prompt-lore-page){padding:8px;overflow:hidden}
.tt-diagnosis.tt-oracle-settings:has(.tt-prompt-lore-page),.tt-lbm.tt-oracle-settings:has(.tt-prompt-lore-page),.tt-evolution.tt-oracle-settings:has(.tt-prompt-lore-page){height:100%;min-height:0;overflow:hidden}
.tt-prompt-lore-detail{--prompt-secondary:color-mix(in srgb,var(--tt-text) 84%,var(--tt-oracle-surface));--prompt-help:color-mix(in srgb,var(--tt-text) 76%,var(--tt-oracle-surface))}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-lore-detail{--prompt-secondary:#353430;--prompt-help:#484742}
.tt-oracle-settings .tt-prompt-head>button.tt-prompt-head-icon{display:inline-flex;align-items:center;justify-content:center;width:38px;min-width:38px;height:36px;padding:7px;background:transparent;border-color:transparent;box-shadow:none}
.tt-oracle-settings .tt-prompt-head>button.tt-prompt-head-icon:hover{background:var(--tt-oracle-subtle)}
.tt-oracle-settings .tt-prompt-head-icon .tt-action-icon,.tt-oracle-settings .tt-prompt-head-icon svg{display:block;width:20px;height:20px;pointer-events:none}
`;var Ke=Object.freeze([Object.freeze(["ai-center",te]),Object.freeze(["oracle",re]),Object.freeze(["advisor-provider",ke]),Object.freeze(["oracle-lorebook-manager",ze]),Object.freeze(["oracle-advisor",Se]),Object.freeze(["oracle-correction",$e]),Object.freeze(["oracle-evolution",qe]),Object.freeze(["oracle-recipe",Ce]),Object.freeze(["quick-commands",oe])]);function Xr(t){t?.styles?.ensureMany?.(Ke)}a(Xr,"ensureOracleStyles");function Lt(t,{notice:r=!1}={}){let o=typeof t=="string"?t:t?.code||t?.message||String(t||""),e=typeof t=="string"?t:t?.message||String(t||"");return o==="REVISION_CONFLICT"||e==="REVISION_CONFLICT"?r?"\u8D26\u6237\u5DF2\u6709\u65B0\u7248\u672C\uFF0C\u5F53\u524D\u672A\u4FDD\u5B58\u5185\u5BB9\u5DF2\u4FDD\u7559\u3002\u8BF7\u5148\u590D\u5236\uFF0C\u518D\u540C\u6B65\u6838\u5BF9\u3002":"\u8D26\u6237\u5DF2\u6709\u65B0\u7248\u672C\uFF0C\u8BF7\u540C\u6B65\u8D26\u6237\uFF0C\u8BFB\u53D6\u5F53\u524D\u51B2\u7A81\u540E\u518D\u5904\u7406\uFF1B\u672C\u6B21\u6CA1\u6709\u8986\u76D6\u3002":o==="DOCUMENT_SCHEMA_INCOMPATIBLE"||o==="RECORD_SCHEMA_INCOMPATIBLE"||/DOCUMENT_SCHEMA_INCOMPATIBLE|RECORD_SCHEMA_INCOMPATIBLE/.test(e)?"\u8D26\u6237\u6570\u636E\u683C\u5F0F\u7248\u672C\u4E0E\u5F53\u524D\u7AEF\u4E0D\u5339\u914D\uFF0C\u8BF7\u540C\u6B65\u66F4\u65B0\u5DE5\u5177\u7BB1\u811A\u672C\u4E0E\u914D\u5957 Server\uFF08\u73B0\u6709\u8D26\u6237\u6570\u636E\u672A\u4FEE\u6539\uFF09\u3002":o==="DOCUMENT_DATA_INVALID"||o==="RECORD_DATA_INVALID"||/DOCUMENT_DATA_INVALID|RECORD_DATA_INVALID/.test(e)?"\u8D26\u6237\u6570\u636E\u6821\u9A8C\u672A\u901A\u8FC7\uFF0C\u672A\u8986\u76D6\u73B0\u6709\u6570\u636E\uFF1B\u8BF7\u68C0\u67E5\u524D\u540E\u7AEF\u7248\u672C\u6216\u5907\u4EFD\u72B6\u6001\u3002":null}a(Lt,"translateAccountError");function oo(t,r,o){let e=o.manager,n,i,p,s,g,u,b,d=!1,l=!1,c=null,w=!1,S=new AbortController,$=null,P=!1,j=null,L=!1,N=a(()=>{S.abort(),S=new AbortController,P=!1,j?.abort(),j=null},"closeDialogs"),E=a(x=>l&&!x.aborted,"isCurrent"),O=a(()=>{if(!l||!n)return!1;for(let x=n;x;x=x.parentElement)if(x.hidden||x.hasAttribute?.("hidden"))return!1;return!0},"isViewVisible");function C(x){if(L=x,!!i)if(x){let y=i.offsetHeight;if(y>0&&(i.style.minHeight=y+"px"),i.inert=!0,i.setAttribute("aria-busy","true"),i.classList.add("tt-advisor-provider-body-pending"),!i.querySelector(".tt-advisor-provider-overlay")){let M=t.host.document.createElement("div");M.className="tt-advisor-provider-overlay",M.setAttribute("role","status"),M.textContent="\u6B63\u5728\u8FDE\u63A5\u8D26\u6237\u2026",i.appendChild(M)}}else i.style&&(i.style.minHeight=""),i.inert=!1,i.removeAttribute("aria-busy"),i.classList.remove("tt-advisor-provider-body-pending"),i.querySelector(".tt-advisor-provider-overlay")?.remove()}a(C,"setBodyConnecting");let h=a(x=>{let y=e.remote;return x&&x===c&&!x.interrupted&&y?.ready&&!y.error&&!y.chatError&&!y.workbenchError&&y.lifetime===x.providerLifetime&&y.generation===x.generation},"reportIsCurrent");function k(){let x=e.bind({isVisible:O}),y=$t(t,e.remote,o.recoveryDomain);return o.boundContext({context:t,manager:e,data:x,recovery:y})}a(k,"boundContext");let m=a(()=>c?`\u5DF2\u590D\u5236 ${c.copied}\uFF0C\u76F8\u540C\u8DF3\u8FC7 ${c.skipped}\uFF0C\u51B2\u7A81 ${c.conflicts.length}\uFF0C\u5931\u8D25 ${c.failed.length}${c.pendingChatKeys.length?`\uFF1B\u53E6\u6709 ${c.pendingChatKeys.length} \u4E2A\u672C\u673A\u804A\u5929\u5C1A\u9700\u7ED1\u5B9A`:""}`:"","summary"),z=a(()=>!!(d||e.busy?.()),"isBusy");function v(x){let y=e.remote;return L?["busy","\u6B63\u5728\u8FDE\u63A5\u8D26\u6237\u2026"]:e.mode!=="server"?z()?["busy","\u5904\u7406\u4E2D\u2026"]:["local","\u4EC5\u4FDD\u5B58\u5728\u672C\u8BBE\u5907"]:z()?["busy","\u5904\u7406\u4E2D\u2026"]:x?["error","\u8D26\u6237\u64CD\u4F5C\u672A\u5B8C\u6210"]:y?.ready?!y.identity||!y.index||y.workbenchReady?.()===!1?["busy","\u6B63\u5728\u52A0\u8F7D\u804A\u5929\u2026"]:y.pending?.size||y.hasPendingSettings?.()?["busy","\u6B63\u5728\u4FDD\u5B58\u5230\u8D26\u6237\u2026"]:["ok","\u5DF2\u4FDD\u5B58\u5230\u8D26\u6237"]:["error","\u8D26\u6237\u672A\u8FDE\u63A5"]}a(v,"sourceStatus");function T(x){P=x,j?.abort(),j=null;let y=p?.querySelector("[data-provider-menu]"),M=p?.querySelector("[data-provider-more]");if(y&&(y.hidden=!x),M&&M.setAttribute("aria-expanded",String(x)),!x)return;j=new AbortController;let _=t.host.document,U=j.signal;U.addEventListener("abort",ft(y,M),{once:!0}),_.addEventListener("pointerdown",D=>{p?.querySelector(".tt-advisor-provider-more")?.contains(D.target)||T(!1)},{signal:U,capture:!0}),_.addEventListener("keydown",D=>{D.key==="Escape"&&T(!1)},{signal:U})}a(T,"setMenu");function q(){if(!l)return;let x=e.remote,y=e.mode==="server",M=y&&(x?.error||x?.chatError||x?.workbenchError)||"",_=h(c)?c:null,[U,D]=v(M),at=$t(t,x,o.recoveryDomain).list().length,Q=z(),nt=a((R,I,Y)=>`<button type="button" role="radio" aria-checked="${e.mode===R}" class="${e.mode===R?"active":""}" data-oracle-provider="${R}" title="${Y}" ${Q?"disabled":""}>${I}</button>`,"segment"),Z=a((R,I,Y,ot=!1,X=!1)=>`<button type="button" role="menuitem" ${R} ${ot?"disabled":""} ${X?"hidden":""}><span>${I}</span>${Y?`<small>${Y}</small>`:""}</button>`,"item"),Pt=o.extraMenuItems?o.extraMenuItems({server:y,remote:x,busy:Q,item:Z}):"";p.dataset.providerMode=e.mode,p.dataset.providerTone=U,p.innerHTML=`<div class="tt-advisor-provider-bar">
      <div class="tt-advisor-provider-segment" role="radiogroup" aria-label="\u6570\u636E\u6E90">${nt("local","\u672C\u673A","Local\uFF1A\u6570\u636E\u53EA\u4FDD\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907")}${nt("server","\u8D26\u6237","Server\uFF1A\u6570\u636E\u4FDD\u5B58\u5728 NAS \u8D26\u6237\uFF0C\u53EF\u591A\u7AEF\u540C\u6B65")}</div>
      <span class="tt-advisor-provider-status" role="status" title="${f(D)}"><i aria-hidden="true"></i><span>${f(D)}</span></span>
      ${y?`<button type="button" class="tt-advisor-provider-icon" data-provider-refresh title="\u540C\u6B65\u8D26\u6237" aria-label="\u540C\u6B65\u8D26\u6237" ${Q?"disabled":""}>\u27F3</button>`:""}
      <div class="tt-advisor-provider-more"><button type="button" class="tt-advisor-provider-icon" data-provider-more data-has-drafts="${at>0}" title="\u66F4\u591A\u6570\u636E\u64CD\u4F5C" aria-label="\u66F4\u591A\u6570\u636E\u64CD\u4F5C" aria-haspopup="menu" aria-expanded="${P}">\u22EF</button>
        <div class="tt-advisor-provider-menu" role="menu" data-provider-menu ${P?"":"hidden"}>
          ${y?Z("data-provider-import","\u590D\u5236\u672C\u673A\u6570\u636E\u5230\u8D26\u6237",o.importHint,Q||!x?.identity||x?.workbenchReady?.()===!1):""}
          ${Pt}
          ${Z("data-advisor-recover","\u672A\u4FDD\u5B58\u8349\u7A3F\u4E0E\u56DE\u590D",at?`${at} \u6761\u5F02\u5E38\u4E2D\u65AD\u6682\u5B58\uFF0C\u70B9\u51FB\u67E5\u770B\u590D\u5236`:"\u4EC5\u67E5\u770B\u4E0E\u590D\u5236",!1,!at)}
        </div></div>
    </div>
    ${M||x?.recovery||_?`<div class="tt-advisor-provider-notices">
      ${M?`<div class="tt-advisor-provider-notice danger" role="alert"><p>${f(Lt(M,{notice:!0})||M)}</p><button type="button" data-provider-copy>\u67E5\u770B\u672A\u4FDD\u5B58\u5185\u5BB9</button></div>`:""}
      ${x?.recovery?'<div class="tt-advisor-provider-notice"><p>\u4E0A\u4E2A\u804A\u5929\u6709\u672A\u4FDD\u5B58\u5185\u5BB9\u3002</p><button type="button" data-provider-recovery>\u67E5\u770B\u5E76\u590D\u5236</button></div>':""}
      ${_?`<details class="tt-advisor-provider-report" data-import-report><summary>${f(m())}</summary>${(_.notices||[]).map(R=>`<p>${f(R)}</p>`).join("")}${_.failed.map(R=>`<p>${f(R.name)}\uFF1A${f(Lt(R.error)||R.error)}</p>`).join("")}${_.conflicts.map((R,I)=>`<p>${f(R.name)}\uFF1A\u5185\u5BB9\u4E0D\u540C <button type="button" data-import-conflict="${I}" ${Q?"disabled":""}>\u67E5\u770B\u5E76\u5904\u7406</button></p>`).join("")}${o.threadConsumer&&_.conflicts.some(R=>R.consumer===o.threadConsumer)?`<button type="button" data-import-copy-conflicts ${Q?"disabled":""}>\u51B2\u7A81\u5BF9\u8BDD\u53E6\u5B58\u526F\u672C</button>`:""}</details>`:""}
    </div>`:""}`,T(P&&!Q),p.querySelector("[data-provider-more]").onclick=()=>{T(!P),P&&q()},p.querySelector("[data-provider-menu]").addEventListener("click",R=>{R.target.closest('[role="menuitem"]')&&T(!1)}),p.querySelectorAll("[data-oracle-provider]").forEach(R=>R.onclick=()=>{let I=R.dataset.oracleProvider;I!==e.mode&&A(async Y=>{if(!await B({},Y)||!E(Y))return;let ot=w;if(w=!1,I==="server"){C(!0),q();try{await e.select("server")}catch(X){if(l&&C(!1),E(Y)){let ct=X?.message||String(X),Tt=X?.code==="DOCUMENT_NOT_REGISTERED"||X?.code==="RECORD_CONSUMER_NOT_REGISTERED"||/NOT_REGISTERED/.test(ct),Ht=Lt(X),je=Tt&&o.notRegisteredMessage?o.notRegisteredMessage:Ht?`${Ht} \u4ECD\u5728\u4F7F\u7528\u672C\u673A\uFF0C\u672A\u505A\u4EFB\u4F55\u66F4\u6539\u3002`:`\u8D26\u6237\u6570\u636E\u6E90\u8FDE\u63A5\u5931\u8D25\uFF1A${ct}\u3002\u4ECD\u5728\u4F7F\u7528\u672C\u673A\uFF0C\u672A\u505A\u4EFB\u4F55\u66F4\u6539\u3002`;t.notifications.error(je)}return}if(!E(Y)){l&&C(!1);return}C(!1),await F(),c=null,await W();return}await F({flush:!ot,discardDrafts:ot}),await e.select(I),c=null,await W()})}),p.querySelector("[data-provider-refresh]")?.addEventListener("click",()=>void A(async R=>{let I=e.mode==="server"?e.remote:null,Y=e.chatEpoch,ot=t.tavernApi?.getCurrentChatId?.(),X=I?.ready&&!I.invalidated&&I.identity&&typeof e.captureScope=="function"?e.captureScope():null,ct=a(()=>E(R)&&e.chatEpoch===Y&&ot===t.tavernApi?.getCurrentChatId?.()&&(!I||e.remote===I),"scopeStillCurrent");if(!await B({refresh:!0,remote:I,assertScope:X,scopeStillCurrent:ct},R)||!ct())return;let Tt=w;w=!1,await F({flush:!1,discardDrafts:Tt}),ct()&&await rt(R)})),p.querySelector("[data-provider-import]")?.addEventListener("click",()=>void A(ut)),p.querySelector("[data-import-copy-conflicts]")?.addEventListener("click",()=>{h(_)&&A(R=>ut(R,_))}),p.querySelector("[data-provider-copy]")?.addEventListener("click",()=>void bt(t.host.document,{signal:S.signal,layerClass:"tt-oracle-persona-layer",title:"\u672A\u4FDD\u5B58\u7684\u8D26\u6237\u5185\u5BB9",message:"\u8BF7\u590D\u5236\u4FDD\u7559\uFF1B\u540C\u6B65\u4E0D\u4F1A\u81EA\u52A8\u8986\u76D6\u8FDC\u7AEF\u3002",content:JSON.stringify(e.remote?.exportPending(),null,2)})),p.querySelector("[data-advisor-recover]").onclick=()=>{let R=$t(t,e.remote,o.recoveryDomain).list();bt(t.host.document,{signal:S.signal,layerClass:"tt-oracle-persona-layer",title:"\u672A\u4FDD\u5B58\u8349\u7A3F\u4E0E\u56DE\u590D",message:"\u4EC5\u4F9B\u67E5\u770B\u548C\u590D\u5236\uFF0C\u4FDD\u7559\u539F\u5F52\u5C5E\u3002",content:R.length?JSON.stringify(R,null,2):"\u5F53\u524D\u8D26\u6237\u6CA1\u6709\u6682\u5B58\u5185\u5BB9\u3002"})},p.querySelector("[data-provider-recovery]")?.addEventListener("click",()=>void bt(t.host.document,{signal:S.signal,layerClass:"tt-oracle-persona-layer",title:"\u4E0A\u4E2A\u804A\u5929\u672A\u4FDD\u5B58\u5185\u5BB9",message:"\u53EA\u4F9B\u590D\u5236\uFF1B\u4E0D\u4F1A\u5199\u5165\u5F53\u524D\u804A\u5929\u3002",content:JSON.stringify(e.remote?.recovery,null,2)})),o.bindExtraMenu?.({header:p,run:A,leaveForAction:B,boundContext:k,detach:F,mountBody:W,isAlive:a(()=>l,"isAlive"),manager:e}),p.querySelectorAll("[data-import-conflict]").forEach(R=>R.onclick=()=>void A(async I=>{if(!h(_)||!await B({},I)||!E(I)||!h(_))return;let Y=e.remote,ot=Number(R.dataset.importConflict),X=_.conflicts[ot];X&&(await bt(t.host.document,{signal:I,layerClass:"tt-oracle-persona-layer",title:X.name,message:"\u4E0A\u65B9\u4E3A\u672C\u673A\u5F85\u590D\u5236\u5185\u5BB9\uFF0C\u4E0B\u65B9\u4E3A\u8D26\u6237\u5F53\u524D\u5185\u5BB9\u3002\u5173\u95ED\u540E\u53EF\u660E\u786E\u9009\u62E9\uFF0C\u672A\u81EA\u52A8\u8986\u76D6\u3002",content:`\u672C\u673A
`+JSON.stringify(X.payload,null,2)+`

\u8D26\u6237
`+JSON.stringify(X.snapshot.payload,null,2)}),!(I.aborted||!l)&&await st(t.host.document,{signal:I,layerClass:"tt-oracle-persona-layer",title:"\u91C7\u7528\u672C\u673A\u4E1A\u52A1\u5185\u5BB9\uFF1F",message:"\u4EC5\u66FF\u6362\u8FD9\u6761\u4E1A\u52A1\u8BB0\u5F55\uFF1B\u4F7F\u7528\u521A\u624D\u5C55\u793A\u7684\u8D26\u6237 Revision \u6821\u9A8C\uFF0C\u671F\u95F4\u6709\u53D8\u5316\u4ECD\u4F1A\u51B2\u7A81\u3002\u53D6\u6D88\u5219\u4FDD\u7559\u8D26\u6237\u5185\u5BB9\u3002",confirmText:"\u91C7\u7528\u672C\u673A\u5185\u5BB9",danger:!0})&&(!E(I)||!h(_)||(await o.resolveImport(Y,_,ot),E(I)&&(await F(),await rt(I)))))}))}a(q,"renderHeader");async function A(x){if(z()||!l)return;let y=S.signal;d=!0,q();try{await x(y)}catch(M){E(y)&&(t.notifications.error(Lt(M)||M.message||String(M)),s||await W())}finally{d=!1,q(),K()}}a(A,"run");function K(){$!=="ready"||z()||!l||!O()||($=null,A(()=>W()))}a(K,"mountReadyChat");async function B({refresh:x=!1,remote:y=null,assertScope:M=null,scopeStillCurrent:_=null}={},U=S.signal){w=!1;let D=y??(e.mode==="server"?e.remote:null),at=e.chatEpoch,Q=t.tavernApi?.getCurrentChatId?.(),nt=M??(D?.ready&&!D.invalidated&&D.identity&&typeof e.captureScope=="function"?e.captureScope():null),Z=_??(()=>E(U)&&e.chatEpoch===at&&Q===t.tavernApi?.getCurrentChatId?.()&&(!D||e.remote===D));if(e.busy?.()||s?.hasActiveBackgroundWork())return t.notifications.warning("\u8BF7\u5148\u505C\u6B62\u5E76\u7B49\u5F85\u5F53\u524D\u751F\u6210\u7ED3\u675F\uFF0C\u518D\u5207\u6362\u6216\u540C\u6B65\u6570\u636E\u6E90"),!1;if(s?.beforeLeave){if(!await s.beforeLeave({refresh:x}))return!1}else if(o.beforeLeave&&!await o.beforeLeave({signal:U,refresh:x}))return!1;if(!Z())return!1;if(e.mode==="server"&&D){let Pt=await D.settleConfirmedBeforeLeave?.({signal:U,refresh:x,assertScope:nt});if(!Z())return!1;for(let I of Pt?.warnings||[])t.notifications.warning(I);if(!x&&!D.error&&(D.pending?.size||D.hasPendingSettings?.())){try{await e.flush()}catch{return t.notifications.warning("\u8D26\u6237\u8349\u7A3F\u5C1A\u672A\u4FDD\u5B58\uFF0C\u8BF7\u5148\u590D\u5236\u5E76\u540C\u6B65\u5904\u7406"),!1}if(!Z())return!1}if((typeof D.hasDiscardablePending=="function"?D.hasDiscardablePending():!!(D.error||D.pending?.size||D.hasPendingSettings?.()))&&(x||D.error)){D.pauseAutoSaveTimers?.();let I=!1;try{return I=!!await st(t.host.document,{signal:U,layerClass:"tt-oracle-persona-layer",title:"\u79BB\u5F00\u672A\u4FDD\u5B58\u7684\u8D26\u6237\u8349\u7A3F\uFF1F",message:"\u5C06\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u5230\u8D26\u6237\u7684\u5185\u5B58\u8349\u7A3F\u3002\u8BF7\u5148\u4F7F\u7528\u201C\u67E5\u770B\u672A\u4FDD\u5B58\u5185\u5BB9\u201D\u590D\u5236\uFF1B\u672C\u673A Local \u539F\u6570\u636E\u4FDD\u6301\u4E0D\u53D8\u3002",confirmText:x?"\u653E\u5F03\u8349\u7A3F\u5E76\u540C\u6B65":"\u653E\u5F03\u8349\u7A3F\u5E76\u5207\u6362",danger:!0}),I&&Z()?(D.discardUnsentPending?.(),w=!0,!0):!1}finally{(!I||!Z())&&D.resumeAutoSaveTimers?.()}}}return Z()}a(B,"leaveForAction");async function F({flush:x=!0,discardDrafts:y=!1}={}){s?.unmount({discardDrafts:y}),s=null,o.onDetach?.(),i&&(i.innerHTML=""),x&&!e.remote?.error&&await e.flush()}a(F,"detach");async function W(){if(!l)return;if(e.mode==="server"&&(!e.remote?.ready||!e.remote?.identity||e.remote.error||e.remote.chatError||e.remote.workbenchError)){i.innerHTML='<div class="tt-error">\u8D26\u6237\u6570\u636E\u6682\u4E0D\u53EF\u7528\u3002\u8BF7\u70B9\u51FB\u4E0A\u65B9 \u27F3 \u540C\u6B65\u8D26\u6237\uFF0C\u6216\u5207\u6362\u5230\u300C\u672C\u673A\u300D\u3002</div>';return}if(e.mode==="server"&&e.remote.workbenchReady?.()===!1){i.innerHTML='<div class="tt-empty">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u804A\u5929\u2026</div>';return}if($=null,e.mode==="server"&&e.remote.settingsDocument.snapshot.payload===null){i.innerHTML=`<div class="tt-empty"><p>${f(o.emptySettingsPrompt)}</p><button data-provider-defaults>\u4F7F\u7528\u8D26\u6237\u9ED8\u8BA4</button></div>`,i.querySelector("[data-provider-defaults]").onclick=()=>void A(async()=>{let y=e.remote;o.queueDefaultDocuments(y),await y.flush(),await W()});return}s=r(k());let x=s;await x.mount(i),s===x&&l&&await e.flush()}a(W,"mountBody");async function rt(x){if(!E(x))return;c?.interrupted&&(c=null);let y=c;if(await e.open(),!!E(x)){if(y){let M=await o.refreshImport(e.remote,y);if(!E(x))return;c=M}await e.refreshRuntime(),E(x)&&await W()}}a(rt,"reopenReport");async function ut(x,y=null){if(!await B({},x)||!E(x)||y&&!h(y))return;let M=e.remote,_=M.generation;M.assertChat();let U=o.localChatKeys(t.storage),D=M.identity,at=typeof o.defaultChatKey=="function"?o.defaultChatKey(U,D):U.includes(D.chat)?D.chat:"",Q=await mt(t.host.document,{signal:x,layerClass:"tt-oracle-persona-layer",title:o.migrateDialog.title,fields:[{label:`\u590D\u5236\u5230 ${D.kind==="group"?"\u7FA4\u7EC4":"\u89D2\u8272"} ${D.owner} / ${D.chat}\u3002\u8F93\u5165\u672C\u673A\u804A\u5929\u952E\uFF08${o.migrateDialog.emptyLabel}\uFF09\u3002\u53EF\u9009\uFF1A${U.join("\u3001")||"\u65E0"}`,value:at||""}]});if(!Q||!l||x.aborted)return;let nt=Q[0].trim();if(nt&&!await st(t.host.document,{signal:x,layerClass:"tt-oracle-persona-layer",title:"\u786E\u8BA4\u804A\u5929\u5F52\u5C5E",message:o.migrateDialog.confirmMessage(nt,D),confirmText:"\u786E\u8BA4\u5F52\u5C5E\u5E76\u590D\u5236"})||!E(x)||(await F(),!E(x)))return;if(e.remote!==M||M.generation!==_)throw Error("CONTEXT_CHANGED");e.clearRuntime();let Z=await o.importLocal(M,nt,{copyThreads:!!y});E(x)&&(c=Z,await rt(x))}a(ut,"migrate");function G({includeMissingChat:x=!1}={}){let y=e.remote;return e.mode==="server"&&(e.openFlight||e.chatFlight||e.upgradeFlight||!y?.ready||y.loading||y.workbenchReady?.()===!1||x&&(!y.identity||!y.index))}a(G,"needsServerPrepare");async function J({forceEnsure:x=!1}={}){x||G()?(i.innerHTML=e.remote?.ready?'<div class="tt-empty">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u804A\u5929\u2026</div>':'<div class="tt-empty">\u6B63\u5728\u8FDE\u63A5\u8D26\u6237\u2026</div>',await A(async()=>{try{await e.ensureOpen()}catch(y){e.remote&&!e.remote.error&&!e.remote.chatError&&!e.remote.workbenchError&&(e.remote.ready&&e.remote.storyLoaded===!0&&typeof e.remote.upgradeToFull=="function"?e.remote.workbenchError=y?.message||String(y):e.remote.chatError=y?.message||String(y))}await W()})):(await W(),q())}a(J,"ensureAndMountBody");function H(){if(!l||!O()||e.mode!=="server"||z())return;if($==="deferred"||$==="loading"){let M=$==="deferred";$=null,J({forceEnsure:M});return}let x=e.remote,y=!!(x?.error||x?.chatError||x?.workbenchError);!s&&!y&&G({includeMissingChat:!0})&&J({forceEnsure:!0})}return a(H,"resumeVisibleWorkbench"),{hasActiveBackgroundWork:a(()=>z()||!!s?.hasActiveBackgroundWork(),"hasActiveBackgroundWork"),async mount(x){n=x,l=!0,n.classList.add("tt-advisor-provider-host"),n.innerHTML='<header class="tt-advisor-provider"></header><section class="tt-advisor-provider-body"></section>',p=n.querySelector(".tt-advisor-provider"),i=n.querySelector(".tt-advisor-provider-body"),g=e.subscribe(y=>{y==="chat-changing"&&l&&(N(),c=null,$=O()?"loading":"deferred",s?.unmount(),s=null,i.innerHTML='<div class="tt-empty">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u804A\u5929\u2026</div>'),y==="error"&&$&&l&&O()&&(i.innerHTML='<div class="tt-error">\u5F53\u524D\u804A\u5929\u6570\u636E\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u8BD5\u540C\u6B65\u8D26\u6237\u6216\u91CD\u65B0\u6253\u5F00\u5DF2\u4FDD\u5B58\u7684\u804A\u5929\u3002</div>'),y==="ready"&&$&&$!=="deferred"&&l&&O()&&e.remote?.workbenchReady?.()!==!1&&($="ready"),y==="invalidated"&&l&&(N(),c=null,$=null,s?.unmount(),s=null,o.onInvalidate?.(),i.innerHTML='<div class="tt-error">\u8D26\u6237 Context \u5DF2\u53D8\u5316\uFF0C\u65E7\u89C6\u56FE\u5DF2\u5173\u95ED\uFF0C\u8BF7\u540C\u6B65\u8D26\u6237\u3002</div>'),$==="ready"&&l&&O()&&K(),q()},{isVisible:O}),b=t.bus?.on?.("shell:opened",()=>void H())||null,u=Jt(t,o.recoveryDomain,()=>{l&&q()}),q(),await J()},beforeLeave:a(()=>s?.beforeLeave?s.beforeLeave():o.beforeLeave?o.beforeLeave({signal:S.signal}):!0,"beforeLeave"),unmount(){l=!1,C(!1),N(),g?.(),b?.(),b=null,u?.(),u=null,s?.unmount(),s=null,o.onUnmount?.(),n?.classList.remove("tt-advisor-provider-host"),o.flushOnUnmount&&e.mode==="server"&&(e.remote?.pending?.size||e.remote?.hasPendingSettings?.())&&!e.remote.error&&e.flush().catch(()=>{})}}}a(oo,"wrapOracleProviderApp");export{Ue as a,Ge as b,Qe as c,Ze as d,tr as e,er as f,rr as g,Pe as h,nr as i,ae as j,br as k,fr as l,hr as m,wr as n,lt as o,Ot as p,Me as q,yr as r,Re as s,kr as t,zr as u,He as v,Ve as w,ce as x,Tr as y,oo as z,Xr as A};
