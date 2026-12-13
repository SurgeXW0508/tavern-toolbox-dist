import{a as ce,b as de}from"./chunk-WLT7LEDF.js";import{a as pe}from"./chunk-IZCIEUWC.js";import{a as le}from"./chunk-I5IYPOEC.js";import{a as ae,b as ne}from"./chunk-RVIMPSOU.js";import{a as Zt,b as te,d as ee,e as oe,f as re,h as ie,j as gt,k as vt,l as It,m as kt}from"./chunk-C7HZY4LI.js";import{b as H}from"./chunk-P6GIBC3R.js";import{a as Qt,b as Ct}from"./chunk-4D2JW6YU.js";import{a as Jt,c as Rt,d as Dt,e as Yt,f as Gt,j as at,k as ot,n as Nt,o as yt,p as Ot,q as Xt,r as xt}from"./chunk-72SPEQ6O.js";import{a as g}from"./chunk-73KFIVGN.js";import{a as p}from"./chunk-C5J664ED.js";var se=p(t=>t.trim().toLocaleLowerCase(),"normalizeQuery"),Ne=p(t=>`${t.name} ${t.model||""}`.toLocaleLowerCase(),"searchableText");function ao({profiles:t,connectionId:o,open:r=!1,query:e="",disabled:a=!1,invalid:i,structuredLabel:n=!1}){let d=t.find(w=>w.id===o),b=typeof i=="boolean"?i:!!o&&!d,f=d?`${d.name}${d.model?` \xB7 ${d.model}`:""}`:b?o?`\u8FDE\u63A5\u5DF2\u5931\u6548 \xB7 ${o}`:"\u8FDE\u63A5\u5DF2\u5931\u6548":"\u672A\u914D\u7F6E\u8FDE\u63A5",h=se(e),l=!1,c=r?t.map(w=>{let S=Ne(w),j=S.includes(h);l||(l=j);let T=w.id===o,L=n?T?H("check","tt-oracle-picker-check"):"":T?"\u2713":"";return`<button data-connection-select="${g(w.id)}" data-connection-search-text="${g(S)}" title="${g(w.name)}" class="${T?"active":""}" ${j?"":"hidden"}><span><strong>${g(w.name)}</strong><small>${g(w.model||"\u8DDF\u968F\u9152\u9986\u5F53\u524D\u6A21\u578B")}</small></span><em>${L}</em></button>`}).join(""):"",m;n?d&&d.model?m=`<span class="tt-oracle-picker-label"><span class="tt-oracle-picker-provider">${g(d.name)}</span><span class="tt-oracle-picker-sep" aria-hidden="true">\xB7</span><span class="tt-oracle-picker-model">${g(d.model)}</span></span>`:d?m=`<span class="tt-oracle-picker-label"><span class="tt-oracle-picker-model">${g(d.name)}</span></span>`:b?m='<span class="tt-oracle-picker-label"><span class="tt-oracle-picker-model">\u8FDE\u63A5\u5DF2\u5931\u6548</span></span>':m='<span class="tt-oracle-picker-label"><span class="tt-oracle-picker-model">\u672A\u914D\u7F6E\u8FDE\u63A5</span></span>':m=`<span>${g(f)}</span>`;let v=n?H("chevron-down","tt-oracle-picker-chevron"):"\u2304";return`<div class="tt-oracle-connection-picker${n?" is-structured":""}${b?" is-invalid":""}" data-oracle-menu-owner>
    <button type="button" class="tt-oracle-picker-current" data-oracle-menu-anchor data-connection-toggle aria-expanded="${r}" aria-invalid="${b}" title="${g(f)}" ${a?"disabled":""}>${m}<em>${v}</em></button>
    ${r?`<div class="tt-oracle-picker-menu tt-oracle-connection-menu" data-oracle-menu-content><header><strong>\u9009\u62E9\u8FDE\u63A5\u4E0E\u6A21\u578B</strong><small>${t.length} \u4E2A</small></header>${b?'<p class="tt-oracle-picker-warning">\u539F\u5148\u4FDD\u5B58\u7684\u8FDE\u63A5\u5F53\u524D\u4E0D\u53EF\u7528\u3002\u91CD\u65B0\u9009\u62E9\u524D\u4E0D\u4F1A\u53D1\u9001\u6A21\u578B\u8BF7\u6C42\u3002</p>':""}${t.length>7?`<input data-connection-search value="${g(e)}" placeholder="\u641C\u7D22 API \u6216\u6A21\u578B\u2026" aria-label="\u641C\u7D22\u8FDE\u63A5\u4E0E\u6A21\u578B">`:""}<div class="tt-oracle-picker-list">${c}<p data-connection-empty ${l?"hidden":""}>\u6CA1\u6709\u5339\u914D\u7684\u8FDE\u63A5\u6216\u6A21\u578B\u3002</p></div></div>`:""}
  </div>`}p(ao,"renderOracleConnectionPicker");function no(t,o){let r=t.querySelector(".tt-oracle-connection-menu"),e=r?.querySelector("[data-connection-search]");if(!e)return;let a=[...r.querySelectorAll("[data-connection-search-text]")],i=r.querySelector("[data-connection-empty]"),n=!1,d=p(()=>{o(e.value);let b=se(e.value),f=!1;for(let h of a)h.hidden=!h.dataset.connectionSearchText.includes(b),f||(f=!h.hidden);i.hidden=f},"filter");e.addEventListener("compositionstart",()=>{n=!0}),e.addEventListener("compositionend",()=>{n=!1,d()}),e.addEventListener("input",b=>{!n&&!b.isComposing&&d()})}p(no,"bindOracleConnectionSearch");function co({container:t,document:o,logSelector:r,messageAttr:e,messageCount:a,lastMessageId:i,messages:n=null,liveText:d="",assistantLabel:b="\u63A5\u6536\u4E2D",waitingPlaceholder:f=!1,waitingLabel:h="\u7B49\u5F85\u54CD\u5E94",waitingText:l="\u6B63\u5728\u7B49\u5F85\u6A21\u578B\u8FD4\u56DE\u5185\u5BB9\u2026",taskId:c="",clearTaskId:m=""}){let v=t?.querySelector(r);if(!v)return!1;let w=Array.isArray(n),S=Number.isInteger(a)?a:w?n.length:0;if((S>0||d||f)&&v.querySelector(".tt-oracle-empty"))return!1;if(e){let x=v.querySelectorAll(`[${e}]`),q=i!==void 0?String(i??""):w&&S>0?String(n[S-1]?.id??""):"",P=x.length>0?String(x[x.length-1].getAttribute(e)??""):"";if(x.length!==S||q!==P)return!1}let j=v.scrollHeight-v.scrollTop-v.clientHeight<48,T=Array.from(v.querySelectorAll("article.live"));if(!d&&!f){if(m)for(let x of T){let q=x.getAttribute("data-live-task")||"";(!q||q===m)&&x.remove()}else if(c)for(let x of T){let q=x.getAttribute("data-live-task")||"";(!q||q===c)&&x.remove()}else for(let x of T)x.remove();return!0}if(c)for(let x of T){let q=x.getAttribute("data-live-task")||"";q&&q!==c&&x.remove()}let L=T.find(x=>{if(!x.isConnected)return!1;let q=x.getAttribute("data-live-task")||"";return!c||!q||q===c})||null,N=!d&&!!f,A=N?h:b,z=N?l:d;if(L){L.classList.toggle("waiting",N),c&&L.setAttribute("data-live-task",c);let x=L.querySelector("small");x&&x.textContent!==A&&(x.textContent=A)}else{let x=o||v.ownerDocument;L=x.createElement("article"),L.className=N?"assistant live waiting":"assistant live",c&&L.setAttribute("data-live-task",c);let q=x.createElement("small");q.textContent=A,L.append(q,x.createElement("div")),v.appendChild(L)}let $=L.querySelector("div");return $&&$.textContent!==z&&($.textContent=z),j&&(v.scrollTop=v.scrollHeight),!0}p(co,"updateOracleStreamLog");function so({container:t,logSelector:o,latestSelector:r,visibleClass:e="visible",onScroll:a=null}){let i=t?.querySelector(o),n=r?t?.querySelector(r):null,d=p(()=>{if(!i)return!0;let f=i.scrollHeight-i.scrollTop-i.clientHeight<48;return n?.classList.toggle(e,!f),f},"syncLatestVisibility");return i?.addEventListener("scroll",()=>{let b=d();a?.({atBottom:b,scrollTop:i.scrollTop,jumped:!1})},{passive:!0}),n?.addEventListener("click",()=>{i&&(i.scrollTo?.({top:i.scrollHeight,behavior:"smooth"}),i.scrollTop=i.scrollHeight,n.classList.remove(e),a?.({atBottom:!0,scrollTop:i.scrollTop,jumped:!0}))}),d(),{syncLatestVisibility:d}}p(so,"bindOracleChatLogScroll");function mo({container:t,inputSelector:o='[name="input"]',sendSelector:r="[data-send]",minHeight:e=40,maxHeight:a=112,getDraft:i,onDraftChange:n,onBlur:d=null,createSendGuard:b=null,onSend:f}){let h=t?.querySelector(o)||null,l=r?t?.querySelector(r):null,c=p(()=>{if(!h)return;h.style.height="auto";let $=Number(h.scrollHeight)||0;$>0?h.style.height=`${Math.min(a,Math.max(e,$))}px`:h.style.height=""},"resize");if(h&&typeof i=="function"){let $=String(i()??"");h.value!==$&&(h.value=$)}let m=p($=>{n?.($.target.value,{source:"input"}),c()},"handleInput"),v=p($=>{n?.($.currentTarget.value,{source:"compositionend"}),c()},"handleCompositionEnd"),w=d?$=>{d($.currentTarget.value)}:null;h?.addEventListener("input",m),h?.addEventListener("compositionend",v),w&&h?.addEventListener("blur",w);let S=!1,j=p(async({settleIme:$=!1}={})=>{if(S)return!1;S=!0;let x=b?.()||null;try{if($&&(h?.blur(),await new Promise(C=>setTimeout(C,0))),x&&typeof x.current=="function"&&!x.current())return!1;let q=t?.querySelector(o),P=typeof i=="function"?String(i()??""):"",s=q?q.value:P;return s!==P&&n?.(s,{source:"submit"}),await f?.(s)}finally{S=!1}},"triggerSend"),T=p(()=>{if(!h)return;let $=typeof i=="function"?String(i()??""):"";h.value!==$&&n?.(h.value,{source:"pointerdown"})},"handleSendPointerDown"),L=p(()=>{j({settleIme:!0})},"handleSendClick"),N=p($=>{if($.key!=="Enter"||$.shiftKey||$.isComposing)return;$.preventDefault();let x=$.currentTarget.value,q=typeof i=="function"?String(i()??""):"";x!==q&&n?.(x,{source:"keydown"}),j({settleIme:!1})},"handleKeyDown");l?.addEventListener("pointerdown",T),l?.addEventListener("click",L),h?.addEventListener("keydown",N);let A=!1,z=p(()=>{A||(A=!0,h?.removeEventListener("input",m),h?.removeEventListener("compositionend",v),w&&h?.removeEventListener("blur",w),h?.removeEventListener("keydown",N),l?.removeEventListener("pointerdown",T),l?.removeEventListener("click",L))},"dispose");return c(),{input:h,resize:c,triggerSend:j,dispose:z}}p(mo,"bindOracleComposerInput");function xo(t,o='[name="input"]'){if(!t)return null;let e=t.ownerDocument?.activeElement||null;if(!e||!t.contains?.(e))return null;let a=o?t.querySelector(o):null;return!a||e!==a?null:{selector:o,selectionStart:typeof a.selectionStart=="number"?a.selectionStart:null,selectionEnd:typeof a.selectionEnd=="number"?a.selectionEnd:null,selectionDirection:typeof a.selectionDirection=="string"?a.selectionDirection:void 0,scrollTop:typeof a.scrollTop=="number"?a.scrollTop:0}}p(xo,"captureComposerFocus");function go(t,o){if(!t||!o?.selector)return!1;let r=t.querySelector(o.selector);if(!r||r.disabled)return!1;try{r.focus?.({preventScroll:!0})}catch{try{r.focus?.()}catch{}}if(typeof r.setSelectionRange=="function"&&typeof o.selectionStart=="number"&&typeof o.selectionEnd=="number"){let e=typeof r.value=="string"?r.value.length:0,a=Math.max(0,Math.min(e,o.selectionStart)),i=Math.max(a,Math.min(e,o.selectionEnd));try{o.selectionDirection?r.setSelectionRange(a,i,o.selectionDirection):r.setSelectionRange(a,i)}catch{}}if(typeof o.scrollTop=="number")try{r.scrollTop=o.scrollTop}catch{}return!0}p(go,"restoreComposerFocus");var nt=6,Bt=new WeakMap;function Oe(t,o){let r=Zt(t.ownerDocument),e={top:r.top+nt,bottom:r.bottom-nt,left:r.left+nt,right:r.right-nt};for(let a=t.parentElement;a;a=a.parentElement){let i=o.getComputedStyle(a),n=/^(auto|scroll|hidden|clip)$/.test(i.overflowX),d=/^(auto|scroll|hidden|clip)$/.test(i.overflowY);if(!n&&!d)continue;let b=a.getBoundingClientRect(),f=b.top+a.clientTop,h=b.left+a.clientLeft;if(n&&(e.left=Math.max(e.left,h),e.right=Math.min(e.right,h+a.clientWidth)),d&&(e.top=Math.max(e.top,f),e.bottom=Math.min(e.bottom,f+a.clientHeight)),a.id==="tavern-toolbox-root")break}return e}p(Oe,"clippingBounds");function zt(t,o,r="below"){let e=t?.ownerDocument?.defaultView;if(!t||!o||!e?.getComputedStyle||!e.requestAnimationFrame)return()=>{};let a=t.closest("#tavern-toolbox-root")||t.offsetParent,i=0,n=0,d=p(()=>{i=0;let l=t.offsetParent;if(!l||!o.isConnected||t.hidden)return;let c=Oe(t,e),m=o.getBoundingClientRect(),v=m.bottom>c.top&&m.top<c.bottom&&c.right>c.left;if(t.style.visibility=v?"":"hidden",!v)return;let w=Math.max(0,c.bottom-m.bottom-nt),S=Math.max(0,m.top-c.top-nt),j=r==="above"?S:w,T=r==="above"?w:S,N=(j>=160||j>=T)===(r==="above"),A=N?S:w,z=l.getBoundingClientRect().top+l.clientTop-l.scrollTop;t.style.setProperty("--tt-oracle-menu-space",`${Math.floor(A)}px`),t.style.maxWidth=`${Math.floor(c.right-c.left)}px`,t.style.top=`${(N?m.top-nt:m.bottom+nt)-z}px`,t.style.bottom="auto";let $=t.getBoundingClientRect(),x=$.left-n;n=Math.max(c.left,Math.min(x,c.right-$.width))-x,t.style.translate=`${n}px ${N?"-100%":"0px"}`},"position"),b=p(()=>{i||(i=e.requestAnimationFrame(d))},"schedule");d();let f=te(e,b),h=e.ResizeObserver?new e.ResizeObserver(b):null;return h?.observe(o),a&&h?.observe(a),a?.addEventListener("scroll",b,!0),()=>{f(),h?.disconnect(),a?.removeEventListener("scroll",b,!0),i&&e.cancelAnimationFrame(i),t.style.removeProperty("--tt-oracle-menu-space");for(let l of["max-width","top","bottom","translate","visibility"])t.style.removeProperty(l)}}p(zt,"bindOracleAnchoredMenu");function Ie(t){Bt.get(t)?.forEach(o=>o()),Bt.delete(t)}p(Ie,"disposeOracleMenus");function fo(t){Ie(t);let o=[];for(let r of t.querySelectorAll("[data-oracle-menu-owner]")){let e=r.querySelector("[data-oracle-menu-content]");if(!e)continue;let a=r.querySelector("[data-oracle-menu-anchor]"),i=p(()=>zt(e,a,e.dataset.oracleMenuSide),"bind");if(r.localName!=="details"){o.push(i());continue}let n=r.open?i():null,d=p(()=>{n?.(),n=r.open?i():null},"toggle");r.addEventListener("toggle",d),o.push(()=>{r.removeEventListener("toggle",d),n?.()})}o.length&&Bt.set(t,o)}p(fo,"bindOracleMenus");function me(t){if(!t?.querySelectorAll)return{closeAll(){},sync(){},destroy(){}};let o=le(t);return{closeAll(r={focus:!1}){o?.closeAll?.(r)},sync(){o?.sync?.()},destroy(){o?.destroy?.(),o=null}}}p(me,"mountOracleChoiceSelects");function Lo({title:t,back:o,backAttribute:r,refreshAttribute:e="data-refresh",iconOnly:a=!1}){return`<header class="tt-oracle-settings-head tt-prompt-head${a?" tt-prompt-head--icon-only":""}"><button type="button" ${r} ${a?`class="tt-prompt-head-icon" title="${g(o)}" aria-label="${g(o)}"`:""}>${a?H("back"):`\u2039 ${g(o)}`}</button><div><strong>${g(t)}</strong><small>Prompt \u5DE5\u4F5C\u533A \xB7 \u914D\u7F6E\u4E0E\u672C\u8F6E\u4E0A\u4E0B\u6587</small></div><button type="button" ${e} ${a?'class="tt-prompt-head-icon" aria-label="\u91CD\u8BFB"':""} title="\u91CD\u8BFB\uFF1A\u53EA\u91CD\u65B0\u8BFB\u53D6\u5B9E\u65F6\u4E0A\u4E0B\u6587\uFF0C\u4E0D\u4FEE\u6539\u8BBE\u7F6E\u3001\u8349\u7A3F\u6216\u8D44\u6599\u9009\u62E9">${a?H("refresh"):"\u21BB \u91CD\u8BFB"}</button></header>`}p(Lo,"renderPromptHeader");function Eo(t,o,r="data-prompt-tab"){return`<nav class="tt-prompt-tabs" aria-label="Prompt \u5DE5\u4F5C\u533A">${t.map(e=>{let[a,i,n]=e;if(n&&typeof n=="object"){let d=n.dirty?'<span class="tt-prompt-tab-dot" aria-label="\u6709\u672A\u4FDD\u5B58\u4FEE\u6539"></span>':"";return`<button type="button" ${r}="${a}" class="${a===o?"active":""}" aria-selected="${a===o}"><span class="tt-prompt-tab-lbl">${g(i)}</span>${d}</button>`}return`<button type="button" ${r}="${a}" class="${a===o?"active":""}" aria-selected="${a===o}">${i}</button>`}).join("")}</nav>`}p(Eo,"renderPromptTabs");function To(t,{officialLabel:o="\u{1F512} \u5B98\u65B9\u9ED8\u8BA4"}={}){let r=t.promptProfiles;if(!r)return"";let e=r.activeId==="official",a=e&&!String(o||"").includes("\u{1F512}");return`<section class="tt-prompt-profile" data-prompt-profile-context="${g(r.activeId)}">
    <div class="tt-prompt-profile-current"><span><small>\u914D\u7F6E</small><strong>${a?H("lock","tt-prompt-inline-ico"):""}<span>${e?g(o):g(xt(t))}</span></strong></span><small>${e?"\u53EA\u8BFB \xB7 \u968F\u7248\u672C\u7EF4\u62A4":"\u5F53\u524D\u4F7F\u7528 \xB7 \u4FEE\u6539\u540E\u4FDD\u5B58\u751F\u6548"}</small></div>
    <button type="button" data-prompt-manage><span>\u7BA1\u7406</span>${H("chevron-right","tt-prompt-inline-ico")}</button>
  </section>`}p(To,"renderPromptProfile");function dt(t){return t?.enabled===!1||t?.status?.startsWith("\u5DF2\u505C\u7528")?{text:"\u5DF2\u505C\u7528",kind:"neutral"}:/尚未|未填写|未输入/.test(t?.status||"")?{text:"\u5C1A\u672A\u586B\u5199",kind:"warning"}:t?.warning?{text:t.status||"\u672A\u8BFB\u53D6",kind:"warning"}:t?.omitted?{text:t.status||"\u5F53\u524D\u4E3A\u7A7A\uFF0C\u4E0D\u53D1\u9001",kind:"warning"}:{text:"\u5DF2\u53D1\u9001",kind:"success"}}p(dt,"promptNodeStatus");var bt=p(t=>`~${Math.max(0,Number(t)||0).toLocaleString()}t`,"tokenText");function Be(t){return t==="success"?"is-sent":t==="warning"?"is-warn":"is-muted"}p(Be,"previewStatusClass");function Ao(t,o,{compactSummary:r=!1,loading:e=!1}={}){let a=t?.sections||[],i=a.filter(v=>!v.omitted),n=Math.max(0,a.length-i.length),d=[...i].sort((v,w)=>w.estimatedTokens-v.estimatedTokens),b=t?.estimatedTokens||0,f=d.slice(0,3),h=Math.max(0,b-f.reduce((v,w)=>v+w.estimatedTokens,0)),l=t?.warnings||[],c='<div class="tt-prompt-preview-head-acts"><button type="button" class="tt-prompt-preview-all-btn" data-prompt-preview-all aria-pressed="false">\u5168\u90E8\u5C55\u5F00\u957F\u5377</button><button type="button" data-prompt-copy-all>\u590D\u5236\u5B8C\u6574 Prompt</button></div>',m=r?`<header class="tt-prompt-preview-compact-head"><div class="tt-prompt-preview-compact-stats"><strong>\u7EA6 ${b.toLocaleString()} tokens \xB7 ${a.length} \u4E2A\u8282\u70B9${n?` \xB7 \u5DF2\u8DF3\u8FC7 ${n}`:""}</strong>${e?'<small class="tt-prompt-preview-refreshing">\u5237\u65B0\u4E2D\u2026</small>':""}</div>${c}</header>`:`<header><div><strong>\u672C\u8F6E Prompt</strong><small>\u6309\u5F53\u524D\u914D\u7F6E\u8349\u7A3F\u9884\u89C8\uFF1B\u4FDD\u5B58\u540E\u7528\u4E8E\u8BF7\u6C42</small></div>${c}</header>
    <div class="tt-prompt-summary"><span class="profile"><small>\u914D\u7F6E</small><b>${g(xt(o))}</b></span><span><small>\u53C2\u4E0E\u8282\u70B9</small><b>${i.length} / ${a.length}</b></span><span><small>\u4E3B\u804A\u5929</small><b>${t?.historyCount??"\u2014"} \u6761</b></span>${t?.selectedEntryCount!=null?`<span><small>\u4E16\u754C\u4E66</small><b>${t.selectedEntryCount} \u6761</b></span>`:""}<span class="total"><small>\u9884\u8BA1</small><b>${b.toLocaleString()} tokens</b></span></div>
    ${f.length?`<section class="tt-prompt-breakdown"><strong>\u4E3B\u8981\u6765\u6E90</strong><p>${f.map(v=>`${g(v.title)} ${bt(v.estimatedTokens)}`).join(" \xB7 ")}${h?` \xB7 \u5176\u4ED6 ${bt(h)}`:""}</p></section>`:""}`;return`<section class="tt-prompt-preview${r?" is-compact":""}" data-prompt-preview>
    ${m}
    ${t?.blockedReason?`<p class="tt-prompt-blocked">${g(t.blockedReason)}</p>`:""}
    ${l.length?`<details class="tt-prompt-warning-list"><summary>${H("alert-triangle","tt-prompt-inline-ico")}<span>\u672C\u8F6E\u4E0A\u4E0B\u6587\u5B58\u5728 ${l.length} \u9879\u9700\u8981\u6CE8\u610F</span></summary><div>${l.map(v=>`<p>${g(v)}</p>`).join("")}</div></details>`:""}
    <div class="tt-prompt-preview-workbench">
      <div class="tt-prompt-preview-list">${a.map((v,w)=>{let S=dt(v),j=v.editable!==!1,T=r&&v.omitted?`<small class="tt-prompt-warning">${g(v.status||S.text)}</small>`:`<small>${g(v.role)} \xB7 ${bt(v.estimatedTokens)}</small>`,L=r&&v.omitted?"":`<em class="tt-prompt-${S.kind}">${g(S.text)}</em>`;return`<details class="${Be(S.kind)}${v.omitted?" omitted":""}" data-prompt-section="${g(v.id)}"><summary><span class="tt-prompt-preview-index">${w+1}</span><div><strong>${v.protected?H("lock","tt-prompt-inline-ico"):""}<span>${g(v.title)}</span></strong>${T}${v.scopeLabel?`<small data-prompt-section-scope>\u89C4\u5219\u8303\u56F4\uFF1A${g(v.scopeLabel)}</small>`:""}</div>${L}<span class="tt-prompt-chevron" aria-hidden="true">${H("chevron-right")}</span></summary><div class="tt-prompt-preview-body">${j?`<button type="button" data-prompt-edit="${g(v.id)}">\u7F16\u8F91\u6B64\u8282\u70B9</button>`:""}<pre></pre></div></details>`}).join("")}</div>
      <aside class="tt-prompt-preview-inspector" data-prompt-preview-inspector aria-label="Prompt \u8282\u70B9\u5168\u6587\u68C0\u89C6"></aside>
    </div>
  </section>`}p(Ao,"renderPromptPreview");function Ht(t){let o=t?.closest?.(".tt-oracle-settings")||t,r=t?.ownerDocument||o?.ownerDocument;return Number(o?.getBoundingClientRect?.().width||o?.clientWidth||r?.defaultView?.innerWidth||1024)}p(Ht,"promptWorkspaceWidth");function ge(t){let o=Ht(t);return o<=620?"narrow":o<=920?"medium":"wide"}p(ge,"promptLayoutMode");function He(t){return Ht(t)>=680?"split":"overlay"}p(He,"promptPreviewLayoutMode");function st(t){return Ht(t)<=920?"compact":"wide"}p(st,"promptNodeLayoutMode");function Fe(t){let o=t?.closest?.(".tt-oracle-settings")||t,r=t?.ownerDocument||o?.ownerDocument;return Number(r?.documentElement?.clientWidth||r?.defaultView?.innerWidth||1024)<=620?"sheet":"dialog"}p(Fe,"promptDialogPresentation");function ct(t,o,{contained:r=!1}={}){let a=[...t.querySelectorAll(".tt-prompt-dialog-layer")].at(-1);if(!a)return null;a.dataset.layoutWidth=ge(o),a.dataset.presentation=Fe(o);let i=o?.closest?.(".tt-oracle-settings")||o?.querySelector?.(".tt-oracle-settings"),n=t?.defaultView;if(i&&typeof n?.getComputedStyle=="function")try{let d=n.getComputedStyle(i),b=d.getPropertyValue("--prompt-accent")?.trim(),f=d.getPropertyValue("--tt-oracle-on-accent")?.trim();b&&a.style.setProperty("--tt-dialog-accent",b),f&&a.style.setProperty("--tt-dialog-on-accent",f)}catch{}return r&&i&&(a.dataset.contained="true",i.append(a)),a}p(ct,"markPromptDialogLayout");var ut=new WeakMap,_e=0,ve=p(t=>t?.querySelector?.(".tt-oracle-settings")||t?.closest?.(".tt-oracle-settings")||t,"detailWorkspace");function Ft(t,{backLabel:o="\u8FD4\u56DE",eyebrow:r="\u8BE6\u60C5",title:e="",meta:a=[],status:i=null,layerClass:n="",surfaceClass:d="",restoreTarget:b=null,onClose:f=null,observeResize:h=!0,backIconOnly:l=!1,compactHeader:c=!1,headerActionsHtml:m="",modeResolver:v=ge}={}){let w=ve(t);if(!w?.ownerDocument)return null;ut.get(w)?.close({restoreFocus:!1});let S=w.ownerDocument,j=S.createElement("section"),T=`tt-prompt-detail-${++_e}`;j.className=`tt-prompt-detail-layer ${n}`.trim();let L=`<button type="button" class="${l?"icon-only":""}" data-detail-close aria-label="${g(o)}" title="${g(o)}">${l?H("back"):`${H("back","tt-prompt-inline-ico")}<span>${g(o)}</span>`}</button>`,N=`<strong id="${T}">${g(e)}</strong>${a.map(y=>`<small>${g(y)}</small>`).join("")}`,A=c?`<header class="tt-prompt-detail-head-compact">${L}<div class="tt-prompt-detail-title">${N}</div>${m||i?`<div class="tt-prompt-detail-head-acts">${i&&!m?`<em class="${g(i.className||"")}">${g(i.text||"")}</em>`:""}${m}</div>`:""}</header>`:`<header>${L}${m?`<div class="tt-prompt-detail-head-acts">${m}</div>`:`<span>${g(r)}</span>`}</header><div class="tt-prompt-detail-title">${N}${i?`<em class="${g(i.className||"")}">${g(i.text||"")}</em>`:""}</div>`;j.innerHTML=`<button type="button" class="tt-prompt-detail-backdrop" data-detail-close aria-label="\u5173\u95ED${g(r)}" tabindex="-1"></button><section class="tt-prompt-detail-surface ${d}" role="dialog" aria-modal="true" aria-labelledby="${T}">${A}</section>`;let z=j.querySelector(".tt-prompt-detail-surface"),$=[...w.children].map(y=>({element:y,inert:y.hasAttribute("inert"),ariaHidden:y.getAttribute("aria-hidden")}));$.forEach(({element:y})=>{y.setAttribute("inert",""),y.setAttribute("aria-hidden","true")});let x=p(()=>{j.classList.remove("narrow","medium","compact","wide"),j.classList.add(v(w))},"applyMode");x();let q=S.defaultView?.ResizeObserver,P=h&&q?new q(x):null,s=S.defaultView;h&&s?.addEventListener?.("resize",x);let C=p(()=>$.forEach(({element:y,inert:M,ariaHidden:V})=>{M||y.removeAttribute("inert"),V==null?y.removeAttribute("aria-hidden"):y.setAttribute("aria-hidden",V)}),"restoreUnderlay"),E=!1,R=p(({restoreFocus:y=!0,notify:M=!0}={})=>E?!1:(E=!0,P?.disconnect(),h&&s?.removeEventListener?.("resize",x),S.removeEventListener("keydown",B),ut.get(w)?.layer===j&&ut.delete(w),j.remove(),w.classList.remove("tt-prompt-detail-open"),C(),f?.({layer:j,surface:z,notify:M}),y&&!ut.has(w)&&b?.isConnected&&b.focus?.({preventScroll:!0}),!0),"close"),B=p(y=>{if(S.querySelector(".tt-dialog-layer"))return;if(y.key==="Escape"){y.preventDefault(),R();return}if(y.key!=="Tab")return;let M=[...z.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]')];if(!M.length)return;let V=M[0],tt=M.at(-1);y.shiftKey&&S.activeElement===V?(y.preventDefault(),tt.focus()):!y.shiftKey&&S.activeElement===tt&&(y.preventDefault(),V.focus())},"keydown");j.querySelectorAll("[data-detail-close]").forEach(y=>{y.onclick=()=>R()}),S.addEventListener("keydown",B),w.classList.add("tt-prompt-detail-open"),w.append(j),P?.observe(w);let F={layer:j,surface:z,workspace:w,close:R,applyMode:x};return ut.set(w,F),z.querySelector("[data-detail-close]")?.focus({preventScroll:!0}),F}p(Ft,"mountPromptDetailLayer");function xe(t,o){let r=ve(t),e=r&&ut.get(r);return e?e.close(o):!1}p(xe,"closePromptDetail");var $t=new WeakMap;function Ve(t){let o=$t.get(t);o?.observer?.disconnect?.(),o?.disposeResize?.(),o?.close?.({restoreFocus:!1,notify:!1}),$t.delete(t)}p(Ve,"disposePromptPreview");function We(t,o,r,e,a){let i=!!(e&&o?.editable!==!1),n=i?`<button type="button" class="tt-prompt-detail-head-edit" data-detail-edit><span>\u7F16\u8F91\u6B64\u8282\u70B9</span>${H("chevron-right","tt-prompt-inline-ico")}</button>`:"",d=Ft(t,{backLabel:"\u672C\u8F6E\u9884\u89C8",backIconOnly:!0,compactHeader:!0,eyebrow:"Prompt \u8282\u70B9\u8BE6\u60C5",title:o.title,meta:[`${o.protected?"\u53D7\u4FDD\u62A4\u534F\u8BAE \xB7 ":""}${o.role} \xB7 ${bt(o.estimatedTokens)}`,...o.scopeLabel?[`\u89C4\u5219\u8303\u56F4\uFF1A${o.scopeLabel}`]:[]],status:{text:r.text,className:`tt-prompt-${r.kind}`},headerActionsHtml:n,layerClass:"tt-prompt-preview-layer",surfaceClass:"tt-prompt-preview-detail",restoreTarget:a,onClose:p(()=>{let l=$t.get(t);l&&(l.close=null)},"onClose")});if(!d)return;d.layer.dataset.promptDetailPanel=o.id;let b=t.ownerDocument.createElement("pre");b.textContent=o.content||"\u5F53\u524D\u4E3A\u7A7A\uFF0C\u4E0D\u53D1\u9001",d.surface.append(b);let f=d.surface.querySelector("[data-detail-edit]");f&&i&&(f.onclick=()=>{d.close({restoreFocus:!1}),e(o.id)});let h=$t.get(t);h&&(h.close=d.close)}p(We,"openPromptPreviewPanel");function Po(t,o,r,e){Ve(t);let a=t.querySelector("[data-prompt-preview]");if(!a)return;let i=o?.sections||[],n=a.querySelector("[data-prompt-preview-inspector]"),d=a.querySelector("[data-prompt-preview-all]"),b=a.ownerDocument||r?.host?.document,f={close:null,observer:null,disposeResize:null};$t.set(t,f);let h=i.find(z=>!z.omitted)||i[0]||null,l=h?.id||"",c=!1,m=p(()=>He(a)==="split","isSplit"),v=p(()=>{a.querySelectorAll("[data-prompt-section]").forEach(z=>{let $=z.dataset.promptSection===l;z.classList.toggle("is-active",$);let x=z.querySelector("summary");x&&x.setAttribute("aria-current",$?"true":"false")})},"syncActiveRow"),w=p(()=>{if(!n||!b)return;if(!m()){n.innerHTML="";return}if(!i.length){n.innerHTML='<p class="tt-prompt-preview-inspector-empty">\u5F53\u524D\u6CA1\u6709\u53EF\u9884\u89C8\u7684\u8282\u70B9\u3002</p>';return}if(c){n.classList.add("is-all"),n.innerHTML=`<div class="tt-prompt-preview-scroll-all">${i.map((s,C)=>{let E=dt(s),R=!!(e&&s?.editable!==!1);return`<article class="tt-prompt-preview-chunk${s.omitted?" is-omitted":""}${s.id===l?" is-active":""}" data-preview-chunk="${g(s.id)}">
          <header class="tt-prompt-preview-chunk-head">
            <div class="tt-prompt-preview-chunk-title">
              <span class="tt-prompt-preview-index">${C+1}</span>
              <strong>${s.protected?H("lock","tt-prompt-inline-ico"):""}<span>${g(s.title)}</span></strong>
              <small>${g(s.role)} \xB7 ${bt(s.estimatedTokens)}${s.scopeLabel?` \xB7 \u89C4\u5219\u8303\u56F4\uFF1A${g(s.scopeLabel)}`:""}</small>
            </div>
            <div class="tt-prompt-preview-chunk-acts">
              <em class="tt-prompt-${E.kind}">${g(E.text)}</em>
              ${R?`<button type="button" class="tt-prompt-preview-inspector-edit" data-inspector-edit="${g(s.id)}"><span>\u7F16\u8F91\u6B64\u8282\u70B9</span>${H("chevron-right","tt-prompt-inline-ico")}</button>`:""}
            </div>
          </header>
          <pre data-chunk-pre="${g(s.id)}"></pre>
        </article>`}).join("")}</div>`,i.forEach(s=>{let C=n.querySelector(`[data-chunk-pre="${s.id.replace(/"/g,'\\"')}"]`);C&&(C.textContent=s.content||"\u5F53\u524D\u4E3A\u7A7A\uFF0C\u4E0D\u53D1\u9001")}),n.querySelectorAll("[data-inspector-edit]").forEach(s=>{s.onclick=()=>e?.(s.dataset.inspectorEdit)});return}n.classList.remove("is-all");let z=i.find(s=>s.id===l)||h;if(!z){n.innerHTML='<p class="tt-prompt-preview-inspector-empty">\u70B9\u51FB\u5DE6\u4FA7\u8282\u70B9\u67E5\u770B\u5B8C\u6574\u5185\u5BB9\u3002</p>';return}l=z.id;let $=dt(z),x=!!(e&&z?.editable!==!1);n.innerHTML=`<header class="tt-prompt-preview-inspector-head">
      <div class="tt-prompt-preview-inspector-title">
        <strong>${z.protected?H("lock","tt-prompt-inline-ico"):""}<span>${g(z.title)}</span></strong>
        <small>${z.protected?"\u53D7\u4FDD\u62A4\u534F\u8BAE \xB7 ":""}${g(z.role)} \xB7 ${bt(z.estimatedTokens)}${z.scopeLabel?` \xB7 \u89C4\u5219\u8303\u56F4\uFF1A${g(z.scopeLabel)}`:""}</small>
      </div>
      <div class="tt-prompt-preview-inspector-acts">
        <em class="tt-prompt-${$.kind}">${g($.text)}</em>
        ${x?`<button type="button" class="tt-prompt-preview-inspector-edit" data-inspector-edit="${g(z.id)}"><span>\u7F16\u8F91\u6B64\u8282\u70B9</span>${H("chevron-right","tt-prompt-inline-ico")}</button>`:""}
      </div>
    </header>
    <pre class="tt-prompt-preview-inspector-pre"></pre>`;let q=n.querySelector(".tt-prompt-preview-inspector-pre");q&&(q.textContent=z.content||"\u5F53\u524D\u4E3A\u7A7A\uFF0C\u4E0D\u53D1\u9001");let P=n.querySelector("[data-inspector-edit]");P&&x&&(P.onclick=()=>e?.(z.id))},"renderInspector"),S=p(()=>{let z=m();a.dataset.previewLayout=z?"split":"overlay",z?(f.close?.({restoreFocus:!1,notify:!1}),f.close=null,v(),w()):n&&(n.innerHTML="")},"syncLayout");d&&(d.onclick=()=>{c=!c,d.setAttribute("aria-pressed",String(c)),d.classList.toggle("is-on",c),d.textContent=c?"\u8FD4\u56DE\u5355\u8282\u70B9\u89C6\u56FE":"\u5168\u90E8\u5C55\u5F00\u957F\u5377",w()}),a.querySelectorAll("[data-prompt-edit]").forEach(z=>{let $=i.find(q=>q.id===z.dataset.promptEdit),x=!!(e&&$?.editable!==!1);z.hidden=!x,z.onclick=()=>x&&e?.(z.dataset.promptEdit)}),a.querySelectorAll("[data-prompt-section]").forEach(z=>{let $=i.find(x=>x.id===z.dataset.promptSection);z.querySelector("summary").addEventListener("click",x=>{if(x.preventDefault(),!!$){if(m()){if(l=$.id,v(),c){n?.querySelectorAll("[data-preview-chunk]").forEach(s=>{s.classList.toggle("is-active",s.dataset.previewChunk===l)});let q=n?.querySelector(`[data-preview-chunk="${$.id.replace(/"/g,'\\"')}"]`),P=n?.querySelector(".tt-prompt-preview-scroll-all");q&&P&&(P.scrollTop=Math.max(0,q.offsetTop-P.offsetTop-6))}else w();return}We(t,$,dt($),e,z.querySelector("summary"))}}),z.addEventListener("toggle",()=>{if(!m()){z.open=!1;return}let x=z.querySelector("pre");x&&(x.textContent=z.open?$?.content||"\u5F53\u524D\u4E3A\u7A7A\uFF0C\u4E0D\u53D1\u9001":"")})}),a.querySelector("[data-prompt-copy-all]").onclick=async()=>{let z=(o?.messages||i.flatMap($=>$.messages||[])).map($=>`[${$.role}]
${$.content}`).join(`

`);try{await ee(r.host.document,z),r.notifications.success("\u5DF2\u590D\u5236\u5B8C\u6574 Prompt")}catch{r.notifications.error("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u526A\u8D34\u677F\u6743\u9650")}},S();let j=m(),T=p(()=>{let z=m();z!==j&&(j=z,S())},"handleResize"),L=b?.defaultView,N=L?.ResizeObserver,A=a.closest(".tt-oracle-settings")||a;N&&A&&(f.observer=new N(T),f.observer.observe(A)),L?.addEventListener&&(L.addEventListener("resize",T),f.disposeResize=()=>L.removeEventListener("resize",T))}p(Po,"bindPromptPreview");function Ke(t,o,r=null){return new Promise(e=>{if(o?.aborted){e("cancel");return}let a=oe(t,"tt-prompt-dialog-layer");a.innerHTML='<section class="tt-dialog tt-prompt-dialog" role="dialog" aria-modal="true"><h3>\u6709\u672A\u4FDD\u5B58\u4FEE\u6539</h3><p>\u4FDD\u5B58\u914D\u7F6E\u540E\u7EE7\u7EED\uFF0C\u6216\u653E\u5F03\u672C\u6B21\u8349\u7A3F\u3002</p><div class="tt-dialog-actions"><button data-cancel data-choice="cancel">\u53D6\u6D88</button><button data-choice="discard">\u653E\u5F03\u4FEE\u6539</button><button class="primary" data-choice="save">\u4FDD\u5B58\u4FEE\u6539</button></div></section>';let i=p(f=>{o?.removeEventListener("abort",n),t.removeEventListener("keydown",d),b(),a.remove(),e(f)},"close"),n=p(()=>i("cancel"),"abort");o?.addEventListener("abort",n,{once:!0});let d=p(f=>{f.key==="Escape"&&re(a)&&i("cancel")},"keydown");a.querySelectorAll("[data-choice]").forEach(f=>f.onclick=()=>i(f.dataset.choice)),t.addEventListener("keydown",d);let b=ie(a);ct(t,r),a.querySelector("button")?.focus({preventScroll:!0})})}p(Ke,"resolvePromptDraft");function Mo({context:t,definition:o,getSaved:r,getDraft:e,apply:a,persist:i,render:n,reread:d,templates:b=null,copyIdPrefix:f=null,officialLabel:h="\u{1F512} \u5B98\u65B9\u9ED8\u8BA4"}){let l=!0,c=!1,m=new AbortController,v=null,w=null,S=null,j=p(()=>{let x=e(),q=r();if(!x||!q)return JSON.stringify(x)!==JSON.stringify(q);let P=x.promptProfiles?.activeId||"official";if(q.promptProfiles?.items&&P!=="official"){let s=q.promptProfiles.items.find(C=>C.id===P);return s?JSON.stringify(ot(x,o))!==JSON.stringify(ot(s.payload,o)):!0}return JSON.stringify(ot(x,o))!==JSON.stringify(ot(q,o))},"dirty"),T=p((x,q={})=>{let P=q?.op==="save-draft",s=x?.promptProfiles?.activeId||"official",C=P?JSON.stringify(ot(x,o)):"",E=Nt(x,o),R=p(y=>{if(!y)return l&&!m.signal.aborted&&t.notifications.error("\u914D\u7F6E\u4FDD\u5B58\u5931\u8D25\uFF0C\u8349\u7A3F\u5DF2\u4FDD\u7559"),!1;if(!l||m.signal.aborted)return!1;let M=at(r()||E);if(P){let V=e(),tt=V?.promptProfiles?.activeId||"official";if(tt===s&&JSON.stringify(ot(V,o))!==C){let X=at(ot(V,o)),G={...M,...X};return G.promptProfiles&&M?.promptProfiles?.items?.some(W=>W.id===tt)&&(G.promptProfiles={...at(M.promptProfiles),activeId:tt}),a(G,{editedDuringSave:!0}),!0}return a(M,{editedDuringSave:!1}),!0}return a(M,{editedDuringSave:!1}),!0},"finalize"),B=p(y=>{if(!l||m.signal.aborted)return!1;let M=String(y?.message||y);return t.notifications.error(M.includes("\u8349\u7A3F\u5DF2\u4FDD\u7559")?M:`${M}\uFF1B\u8349\u7A3F\u5DF2\u4FDD\u7559`),!1},"handleError"),F;try{F=i(E,q)}catch(y){return B(y)}if(F&&typeof F.then=="function"){let y={op:q?.op||"",submittedActiveId:s,submittedPayloadJson:C,promise:null};return y.promise=F.then(R,B).finally(()=>{S===y&&(S=null)}),S=y,y.promise}return R(F)},"commitRaw"),L=p(async(x,q={})=>await T(x,q),"commit"),N=p(async()=>{if(!j()){if(S){let C=await S.promise;return!!(l&&C&&!j())}return!0}let x=await Ke(t.host.document,m.signal,w);if(!l||x==="cancel")return!1;if(x==="save"){if(S){let R=S,B=e(),F=B?.promptProfiles?.activeId||"official",y=JSON.stringify(ot(B,o)),M=R.op==="save-draft"&&F===R.submittedActiveId&&y===R.submittedPayloadJson,V=await R.promise;if(!l||!V)return!1;if(!j())return!0;if(M)return!1}if(!j())return!0;let C=e(),E=await L(C,{op:"save-draft",targetProfileId:C?.promptProfiles?.activeId||"official"});return E&&n(),E&&!j()}if(S)return t.notifications.warning?.("\u5F53\u524D\u914D\u7F6E\u6B63\u5728\u4FDD\u5B58\u4E2D\uFF0C\u8BF7\u7B49\u5F85\u4FDD\u5B58\u5B8C\u6210\u540E\u518D\u653E\u5F03\u4FEE\u6539"),!1;if(!j())return!0;let q=e(),P=q?.promptProfiles?.activeId||"official",s=at(ot(q,o));return a(at(r()),{discarded:!0,discardedProfileId:P,discardedPayload:s}),n(),d?.(),!0},"settleDraft"),A=p(()=>v||(v=N().finally(()=>{v=null})),"settle"),z=p(async x=>{if(!c){c=!0;try{await x()}catch(q){t.notifications.error(q.message||String(q))}finally{c=!1}}},"action"),$=p(({focusTemplates:x=!1,anchor:q=null}={})=>void z(async()=>{m.signal.aborted&&(m=new AbortController),l=!0;let P=q||w;if(!await A())return;let s=!!x;for(;l&&!m.signal.aborted;){let C=Nt(r(),o),E=typeof b=="function"?b():b,R=Array.isArray(E)?E:[],B=It(t.host.document,{title:"\u7BA1\u7406 Prompt \u914D\u7F6E",layerClass:"tt-prompt-dialog-layer",signal:m.signal,groups:[{label:"\u5185\u7F6E\u914D\u7F6E",actions:[{value:"official",label:h||"\u{1F512} \u5B98\u65B9\u9ED8\u8BA4",description:"\u53EA\u8BFB \xB7 \u968F\u7248\u672C\u7EF4\u62A4",badge:C.promptProfiles.activeId==="official"?"\u5F53\u524D\u4F7F\u7528":"",chevron:!1}]},{label:"\u6211\u7684\u914D\u7F6E",actions:C.promptProfiles.items.map(W=>({value:W.id,label:W.name,badge:C.promptProfiles.activeId===W.id?"\u5F53\u524D\u4F7F\u7528":"",chevron:!1,secondary:{value:`__manage:${W.id}`,label:`\u7BA1\u7406\u914D\u7F6E ${W.name}`}}))},...R.length?[{label:"\u5B98\u65B9\u6A21\u677F\uFF08\u521B\u5EFA\u4E3A\u6211\u7684\u914D\u7F6E\uFF09",actions:R.map(W=>({value:`__template:${W.id}`,label:W.name,description:W.description||""}))}]:[],{actions:[{value:"__new",label:"\uFF0B \u65B0\u5EFA\u914D\u7F6E",description:"\u4ECE\u5B98\u65B9\u9ED8\u8BA4\u521B\u5EFA\u81EA\u5DF1\u7684\u914D\u7F6E"}]}]}),F=ct(t.host.document,P);if(s&&F){s=!1;let W=F.querySelector('[data-dialog-choice^="__template:"]');W?.closest?.(".tt-action-group")?.scrollIntoView?.({block:"start"}),W?.focus?.({preventScroll:!0})}let y=await B;if(!l||!y)return;if(y.startsWith("__template:")){let W=y.slice(11),u=R.find(J=>J.id===W);if(!u)return;let k=vt(t.host.document,{title:"\u4ECE\u5B98\u65B9\u6A21\u677F\u521B\u5EFA\u914D\u7F6E",layerClass:"tt-prompt-dialog-layer",signal:m.signal,fields:[{label:"\u914D\u7F6E\u540D\u79F0",value:u.name,maxLength:80}]});ct(t.host.document,P);let D=await k;if(!l||!D?.[0]?.trim())return;let U=typeof u.buildPayload=="function"?u.buildPayload(o):u.payload;await L(Xt(C,o,D[0],U,{idPrefix:u.idPrefix||"prompt-"}),{op:"catalog",action:"template"})&&(n(),d?.());return}if(y==="__new"){let W=vt(t.host.document,{title:"\u65B0\u5EFA\u914D\u7F6E",layerClass:"tt-prompt-dialog-layer",signal:m.signal,fields:[{label:"\u914D\u7F6E\u540D\u79F0",value:"\u65B0\u914D\u7F6E",maxLength:80}]});ct(t.host.document,P);let u=await W;if(!l||!u?.[0]?.trim())return;let k=yt(C,o,"official");await L(Ot(k,o,u[0]),{op:"catalog",action:"new"})&&n();return}if(!y.startsWith("__manage:")){if(C.promptProfiles.activeId===y)return;await L(yt(C,o,y),{op:"catalog",action:"select",targetProfileId:y})&&(n(),d?.());return}let M=y.slice(9),V=yt(C,o,M),tt=[{value:"copy",label:"\u590D\u5236\u914D\u7F6E",description:"\u57FA\u4E8E\u8FD9\u4EFD\u81EA\u5B9A\u4E49\u914D\u7F6E\u7EE7\u7EED\u5206\u53C9"},{value:"rename",label:"\u91CD\u547D\u540D"},{value:"delete",label:"\u5220\u9664",danger:!0}],wt=It(t.host.document,{title:xt(V),backLabel:"\u8FD4\u56DE\u4E0A\u4E00\u7EA7",backIconOnly:!0,layerClass:"tt-prompt-dialog-layer",signal:m.signal,groups:[{actions:tt}]});ct(t.host.document,P);let X=await wt;if(!l||!X)return;if(X==="__back")continue;let G=at(C);if(X==="copy"||X==="rename"){let W=vt(t.host.document,{title:X==="copy"?"\u590D\u5236\u914D\u7F6E":"\u91CD\u547D\u540D\u914D\u7F6E",layerClass:"tt-prompt-dialog-layer",signal:m.signal,fields:[{label:"\u540D\u79F0",value:xt(V)+(X==="copy"?" \u526F\u672C":""),maxLength:80}]});ct(t.host.document,P);let u=await W;if(!l||!u?.[0]?.trim())return;if(X==="copy"){let k=typeof f=="function"?f(M):"prompt-";G=Ot(V,o,u[0],{idPrefix:k})}else G.promptProfiles.items.find(k=>k.id===M).name=u[0].trim()}else if(X==="delete"){let W=gt(t.host.document,{title:"\u5220\u9664\u914D\u7F6E",message:`\u5220\u9664\u201C${xt(V)}\u201D\uFF1F${C.promptProfiles.activeId===M?"\u5C06\u6539\u7528\u5B98\u65B9\u9ED8\u8BA4\u3002":""}`,confirmText:"\u5220\u9664",danger:!0,layerClass:"tt-prompt-dialog-layer",signal:m.signal});if(ct(t.host.document,P),!await W||!l)return;G.promptProfiles.activeId===M&&(G=yt(G,o,"official")),G.promptProfiles.items=G.promptProfiles.items.filter(u=>u.id!==M)}await L(G,{op:"catalog",action:X,targetProfileId:M})&&(n(),X!=="rename"&&d?.());return}}),"openManager");return{dispose(){l=!1,xe(w,{restoreFocus:!1,notify:!1}),m.abort(),c=!1,S=null,v=null,w=null},leave(){return xe(w)?Promise.resolve(!1):A()},openManager:$,save(){if(S)return S.promise.then(()=>{});let x=e(),q={op:"save-draft",targetProfileId:x?.promptProfiles?.activeId||"official"},P=p(C=>{C&&l&&!m.signal.aborted&&(t.notifications.success("\u914D\u7F6E\u5DF2\u4FDD\u5B58"),n())},"done"),s=T(x,q);return s&&typeof s.then=="function"?s.then(P):(P(s),Promise.resolve())},discard(){if(S){t.notifications.warning?.("\u6B63\u5728\u4FDD\u5B58\u914D\u7F6E\uFF0C\u8BF7\u7B49\u5F85\u5F53\u524D\u4FDD\u5B58\u5B8C\u6210");return}let x=e(),q=x?.promptProfiles?.activeId||"official",P=at(ot(x,o));a(at(r()),{discarded:!0,discardedProfileId:q,discardedPayload:P}),n(),d?.()},bind(x,{fieldsSelector:q=""}={}){m.signal.aborted&&(m=new AbortController),l=!0,w=x;let P=x.querySelector(".tt-prompt-profile");if(!P)return;let s=e().promptProfiles?.activeId==="official";x.querySelectorAll("[data-oracle-recipe] input, [data-oracle-recipe] select, [data-oracle-recipe] textarea, [data-oracle-recipe] button, [data-prompt-save-dock] button"+(q?`, ${q}`:"")).forEach(E=>{s&&(E.disabled=!0)});let C=P.querySelector("[data-prompt-manage]");C&&(C.onclick=()=>$({anchor:x}))}}}p(Mo,"createPromptWorkspace");function Ro(t,o){let r=[...t.querySelectorAll("[data-recipe-detail]")].find(a=>a.dataset.recipeDetail===o);if(!r)return;let e=r.closest("[data-oracle-recipe]")||r;if(st(e)==="compact"){r.querySelector("summary")?.click();return}r.open=!0,r.querySelector("summary")?.focus(),r.scrollIntoView?.({block:"center"})}p(Ro,"openPromptNode");var fe=p(t=>t?"checked":"","checked"),Vt=p(t=>t?"selected":"","selected"),ft=new WeakMap,qt=p(t=>t?.content||"\uFF08\u5F53\u524D\u4E3A\u7A7A\uFF09","previewText");function ht(t){if(!t)return;t.style.height="auto";let o=Number(t.scrollHeight)||0;o>0?t.style.height=`${Math.max(140,o)}px`:t.style.height=""}p(ht,"autoGrowRecipeTextarea");function Y(t,o,r,e){t?.addEventListener&&(t.addEventListener(o,r),e.addEventListener("abort",()=>t.removeEventListener(o,r),{once:!0}))}p(Y,"listen");function Ue(t,o,r){let e=(t?.options||[]).find(i=>i.key===o);if(!e||e.type!=="select")return"";let a=(e.values||[]).find(i=>typeof i=="string"?i===r:i.value===r);return a?typeof a=="string"?a:a.scopeLabel||a.label||a.value:""}p(Ue,"optionDisplayLabel");function he(t,o){if(!t||t.type!=="select")return"";let r=(t.values||[]).find(e=>typeof e=="string"?e===o:e.value===o);return typeof r=="object"&&r?.description?r.description:""}p(he,"optionDescription");function Je(t){let o=t?.statusBanner;if(!o?.text)return'<div class="tt-oracle-recipe-status-banner" data-recipe-node-status-banner hidden></div>';let r=o.kind==="warning"?"warning":"info";return`<div class="tt-oracle-recipe-status-banner ${r}" data-recipe-node-status-banner role="${r==="warning"?"alert":"status"}">${g(o.text)}</div>`}p(Je,"renderStatusBanner");function we(t,o,r=null){return`${t.type==="text"?"\u666E\u901A\u6587\u672C":t.type==="protected"?"\u53D7\u4FDD\u62A4\u534F\u8BAE":o?.kindLabel||"\u8D44\u6599\u8282\u70B9"} \xB7 ${t.role}${r?` \xB7 ~${r.estimatedTokens.toLocaleString()}t`:""}`}p(we,"nodeMetaText");function ye(t,o,r=0){return t.kind==="success"?o:`${t.text}${r?` \xB7 \u88C1\u526A ${r} \u6761`:""}${o?` \xB7 ${o}`:""}`}p(ye,"formatNodeStatusText");function ke(t){return(t?.sections||[]).map(o=>`<details data-recipe-preview-node="${g(o.id)}" class="${o.omitted?"omitted":""}"><summary><span>${o.protected?H("lock","tt-prompt-inline-ico"):""}<span>${g(o.title)}</span></span><small>${o.omitted?"\u672A\u53D1\u9001":`${g(o.role)} \xB7 \u7EA6 ${o.estimatedTokens.toLocaleString()} tokens`}${o.scopeLabel?` \xB7 \u89C4\u5219\u8303\u56F4\uFF1A${g(o.scopeLabel)}`:""}${o.trimmedCount?` \xB7 \u88C1\u6389 ${o.trimmedCount} \u6761`:""}</small></summary><pre></pre></details>`).join("")}p(ke,"renderPreview");function Ye(t,o){return(o?.options||[]).map(r=>{let e=t.options?.[r.key];if(r.type==="select"){let a=(r.values||[]).some(n=>typeof n=="object"&&n.description),i=a?he(r,e):"";return`<div class="tt-oracle-recipe-option-block"><label class="tt-oracle-recipe-option-row"><span>${g(r.label)}</span><select data-recipe-option="${g(r.key)}">${r.values.map(n=>{let d=typeof n=="string"?{value:n,label:n}:n;return`<option value="${g(d.value)}" ${Vt(e===d.value)}>${g(d.label)}</option>`}).join("")}</select></label>${a?`<small class="tt-oracle-recipe-option-help" data-recipe-option-help="${g(r.key)}">${g(i)}</small>`:""}</div>`}return r.type==="number"?`<div class="tt-oracle-recipe-option-block"><label class="tt-oracle-recipe-option-row"><span>${g(r.label)}</span><input data-recipe-option="${g(r.key)}" type="number" min="${r.min??""}" max="${r.max??""}" value="${g(e)}"></label>${r.help?`<small class="tt-oracle-recipe-option-help">${g(r.help)}</small>`:""}</div>`:`<label class="tt-oracle-recipe-option-toggle"><span>${g(r.label)}</span><span class="tt-oracle-recipe-toggle"><input data-recipe-option="${g(r.key)}" type="checkbox" ${fe(e)}><span aria-hidden="true"></span></span></label>`}).join("")}p(Ye,"renderOptions");function ze(t,o=null,r=null){return r?.scopeLabel?`\u8303\u56F4\uFF1A${r.scopeLabel}`:t.options?.mode&&t.options.mode!=="off"?`\u8303\u56F4\uFF1A${Ue(o,"mode",t.options.mode)||t.options.mode}`:t.source==="main-chat"&&Number.isFinite(Number(t.options?.depth))?`\u8303\u56F4\uFF1A${Number(t.options.depth)<0?"\u5168\u90E8\u804A\u5929":`${Number(t.options.depth)} \u6761`}`:""}p(ze,"recipeNodeScope");function Ge(t,o){return o.length<2?"":`<label class="tt-oracle-recipe-role"><span>Role</span><select data-recipe-role>${o.map(r=>`<option value="${r}" ${Vt(t.role===r)}>${r}</option>`).join("")}</select></label>`}p(Ge,"renderRoleControl");function Xe({node:t,index:o,recipe:r,definition:e,source:a}){if(t.type==="protected"||a?.fixed||!r||!e)return"";let{min:i,max:n}=Yt(r,e);if(n<=i)return"";let d=[];for(let b=i;b<=n;b+=1)d.push(`<option value="${b}" ${Vt(b===o)}>\u7B2C ${b+1} \u4F4D</option>`);return`<label class="tt-oracle-recipe-pos"><span>\u4F4D\u7F6E</span><select data-recipe-position aria-label="\u8282\u70B9\u987A\u5E8F\u4F4D\u7F6E">${d.join("")}</select></label>`}p(Xe,"renderPositionControl");function ue({node:t,source:o}){let r=[];return t.type==="text"&&r.push(`<button type="button" data-recipe-duplicate>${H("copy")}<span>\u590D\u5236\u8282\u70B9</span></button>`),t.type!=="protected"&&o?.removable!==!1&&r.push(`<button type="button" class="danger" data-recipe-remove>${H("trash")}<span>\u5220\u9664\u8282\u70B9</span></button>`),r.length?`<footer class="tt-oracle-recipe-node-actions" aria-label="\u8282\u70B9\u64CD\u4F5C">${r.join("")}</footer>`:""}p(ue,"renderNodeActions");function $e({node:t,index:o=0,recipe:r=null,definition:e=null,source:a,built:i,renderSourceTools:n=null}){let d=a?.allowedRoles||["system","user","assistant"],b=!!a?.fixed,f=i?.sections?.find(v=>v.id===t.id)||null,h=Ge(t,d),l=Xe({node:t,index:o,recipe:r,definition:e,source:a}),c=(h?1:0)+(l?1:0);if(t.type==="text")return`<div class="tt-oracle-recipe-attr-grid is-text${c===1?" is-single":""}${c===0?" is-title-only":""}"><label class="tt-oracle-recipe-field-title"><span>\u6807\u9898</span><input data-recipe-title value="${g(t.title)}"></label>${h}${l}</div><label class="tt-oracle-recipe-field-content"><span>\u6B63\u6587</span><textarea data-recipe-content rows="6">${g(t.content)}</textarea></label>${b?"<small>\u56FA\u5B9A\u4F4D\u7F6E\uFF0C\u4E0D\u53EF\u79FB\u52A8\u3002</small>":""}${ue({node:t,source:a})}`;let m=c>0?`<div class="tt-oracle-recipe-attr-grid${c===1?" is-single":""}">${h}${l}</div>`:"";return`<p>${g(a?.description||"")}</p>${m}${Ye(t,a)}${n?.(t,i)||""}${Je(f)}<label class="tt-oracle-recipe-field-material"><span>\u672C\u8F6E\u5B9E\u9645\u5185\u5BB9</span><pre data-recipe-material></pre></label>${t.type==="protected"?"<small>\u6B64\u8282\u70B9\u662F\u5E94\u7528\u6210\u7ACB\u6240\u9700\u7684\u4E1A\u52A1\u8F93\u5165\u6216\u673A\u5668\u534F\u8BAE\uFF0C\u56E0\u6B64\u4E0D\u80FD\u5173\u95ED\u3001\u5220\u9664\u6216\u6539\u5199\u6B63\u6587\u3002</small>":""}${b?"<small>\u56FA\u5B9A\u4F4D\u7F6E\uFF0C\u4E0D\u53EF\u79FB\u52A8\u3002</small>":""}${ue({node:t,source:a})}`}p($e,"renderNodeBodyInner");function Qe({recipe:t,definition:o,built:r,dirty:e=!1,label:a="Prompt \u914D\u7F6E",workspace:i=!1,readonly:n=!1,renderSourceTools:d=null}){let b=new Map((o?.sources||[]).map(c=>[c.id,c])),f=new Map((r?.sections||[]).map(c=>[c.id,c])),h=(t?.nodes||[]).map((c,m)=>{let v=b.get(c.source),w=f.get(c.id),S=!!v?.fixed,j=c.type!=="protected"&&!S,T=Dt(t,o,c.id,"up"),L=Dt(t,o,c.id,"down"),N=w?.warning||w?.status||v?.status||(c.type==="text"?"\u666E\u901A\u6587\u672C":v?.description||"\u5B9E\u65F6\u8D44\u6599"),A=dt(w||{enabled:c.enabled,status:N}),z=ze(c,v,w),$=ye(A,z,w?.trimmedCount);return`<article class="tt-oracle-recipe-node ${c.enabled?"":"disabled"} ${c.type==="protected"?"protected":""}" data-recipe-node="${g(c.id)}">
      <details data-recipe-detail="${g(c.id)}"><summary><header>
        <span class="tt-oracle-recipe-index" aria-label="\u7B2C ${m+1} \u4E2A\u8282\u70B9">${m+1}</span>
        <div class="tt-oracle-recipe-copy"><strong data-recipe-node-title>${g(c.title)}</strong><small data-recipe-node-meta>${g(we(c,v,w))}</small><span class="tt-oracle-recipe-status ${A.kind}" data-recipe-scope="${g(z)}" ${A.kind==="success"&&!z?"hidden":""}>${g($)}</span></div>
        <div class="tt-oracle-recipe-controls">${j?`<button type="button" class="tt-oracle-recipe-move" data-recipe-move="up" aria-label="\u4E0A\u79FB ${g(c.title)}" title="\u4E0A\u79FB" ${T?"":"disabled"}>${H("up")}</button><button type="button" class="tt-oracle-recipe-move" data-recipe-move="down" aria-label="\u4E0B\u79FB ${g(c.title)}" title="\u4E0B\u79FB" ${L?"":"disabled"}>${H("down")}</button>`:""}${c.type==="protected"||v?.disableable===!1?`<span class="tt-oracle-recipe-fixed" aria-label="\u7CFB\u7EDF\u534F\u8BAE\u8282\u70B9\u5DF2\u542F\u7528">${H("lock","tt-oracle-recipe-lock-ico")}</span>`:`<label class="tt-oracle-recipe-toggle" aria-label="${c.enabled?"\u505C\u7528":"\u542F\u7528"}\u8282\u70B9"><input data-recipe-toggle type="checkbox" ${fe(c.enabled)}><span aria-hidden="true"></span></label>`}<span class="tt-oracle-recipe-chevron" aria-hidden="true">${H("chevron-right")}</span></div>
      </header></summary>
        <div class="tt-oracle-recipe-node-body">
          ${$e({node:c,index:m,recipe:t,definition:o,source:v,built:r,renderSourceTools:d})}
        </div>
      </details>
    </article>`}).join(""),l=Rt(t,o);return`<section class="tt-oracle-recipe" data-oracle-recipe="${g(o.id)}" data-workspace="${i}" data-readonly="${n}">
    <header class="tt-oracle-recipe-head"><div><strong>${g(a)}</strong><small>\u4ECE\u4E0A\u5230\u4E0B\u5373\u672C\u8F6E\u63D0\u4F9B\u7ED9\u6A21\u578B\u7684\u987A\u5E8F</small></div><div class="tt-oracle-recipe-head-tools"><span data-recipe-total>${r?`\u7EA6 ${r.estimatedTokens.toLocaleString()} tokens`:"\u672C\u5730\u9884\u89C8"}</span><span class="tt-oracle-recipe-head-state${e?" is-dirty":""}" data-recipe-head-state>${e?"\u672A\u4FDD\u5B58":"\u5DF2\u4FDD\u5B58"}</span><div class="tt-oracle-recipe-add-control"><button type="button" data-recipe-add-toggle aria-expanded="false" aria-label="\u6DFB\u52A0\u8282\u70B9" title="\u6DFB\u52A0\u8282\u70B9">${H("plus")}</button><div class="tt-oracle-recipe-add-menu" data-recipe-add-menu hidden><button type="button" data-recipe-add-text>\u6587\u672C\u8282\u70B9</button>${l.map(c=>`<button type="button" data-recipe-add-source="${g(c.id)}">${g(c.title)}</button>`).join("")}</div></div></div></header>
    <details class="tt-oracle-recipe-warnings" data-recipe-warnings hidden><summary data-recipe-warning-summary></summary><div data-recipe-warning-list></div></details>
    <div class="tt-oracle-recipe-list">${h}</div>
    <footer class="tt-prompt-save-dock" data-prompt-save-dock data-dirty="${e}" data-readonly="${n}"><span data-recipe-dirty><i aria-hidden="true"></i><span data-recipe-dirty-text>${e?"\u6709\u672A\u4FDD\u5B58\u4FEE\u6539":"\u5DF2\u4FDD\u5B58"}</span></span><div data-recipe-save-actions ${e?"":"hidden"}><button type="button" data-recipe-reset ${n||!e?"disabled":""}>${i?"\u653E\u5F03\u4FEE\u6539":"\u6062\u590D\u5B98\u65B9\u9ED8\u8BA4"}</button><button type="button" class="primary" data-recipe-save ${n||!e?"disabled":""}>\u4FDD\u5B58\u914D\u7F6E</button></div></footer>
    ${i?"":`<details class="tt-oracle-recipe-preview" open><summary><span>\u5B9E\u9645 Prompt \u9884\u89C8</span><small data-recipe-participating>${r?.sections?.filter(c=>!c.omitted).length||0} \u4E2A\u53C2\u4E0E\u8282\u70B9 \xB7 \u603B\u8BA1\u7EA6 ${r?.estimatedTokens?.toLocaleString?.()||0} tokens</small></summary><div data-recipe-preview-list>${ke(r)}</div></details>`}
  </section>`}p(Qe,"renderOracleRecipeEditor");function Tt(t,o){return[...t.root.querySelectorAll("[data-recipe-node]")].find(r=>r.dataset.recipeNode===o)||null}p(Tt,"getNodeElement");function jt(t,o,r=null){return t.panel?.nodeId===o?t.panel.body:(r||Tt(t,o))?.querySelector(".tt-oracle-recipe-node-body")||null}p(jt,"getNodeBody");function Et(t,o,r=null){let e=t.recipe?.nodes?.find(c=>c.id===o),a=Tt(t,o);if(!e||!a)return;let i=t.catalog.get(e.source),n=r||t.built?.sections?.find(c=>c.id===o)||null,d=a.querySelector("[data-recipe-node-title]");d&&(d.textContent=e.title);let b=we(e,i,n),f=a.querySelector("[data-recipe-node-meta]");f&&(f.textContent=b);let h=a.querySelector(".tt-oracle-recipe-status");if(h){let c=n?.warning||n?.status||i?.status||(e.type==="text"?"\u666E\u901A\u6587\u672C":i?.description||"\u5B9E\u65F6\u8D44\u6599"),m=dt(n||{enabled:e.enabled,status:c}),v=ze(e,i,n);h.dataset.recipeScope=v,h.hidden=m.kind==="success"&&!v,h.textContent=ye(m,v,n?.trimmedCount),h.className=`tt-oracle-recipe-status ${m.kind}`}let l=jt(t,o,a);if(l){if(i?.options?.length)for(let m of i.options){if(m.type!=="select")continue;let v=l.querySelector(`[data-recipe-option-help="${m.key}"]`);v&&(v.textContent=he(m,e.options?.[m.key]))}let c=l.querySelector("[data-recipe-node-status-banner]");if(c){let m=n?.statusBanner;if(m?.text){let v=m.kind==="warning"?"warning":"info";c.hidden=!1,c.className=`tt-oracle-recipe-status-banner ${v}`,c.setAttribute("role",v==="warning"?"alert":"status"),c.textContent=m.text}else c.hidden=!0,c.className="tt-oracle-recipe-status-banner",c.removeAttribute("role"),c.textContent=""}}if(t.panel?.nodeId===o){let c=t.panel.controller.surface,m=c.querySelector(".tt-prompt-detail-title strong");m&&(m.textContent=e.title);let v=c.querySelector(".tt-prompt-detail-title small");v&&(v.textContent=b)}}p(Et,"syncNodeChrome");function Wt(t,o){!o||!t||t.querySelectorAll("input,select,textarea,button").forEach(r=>{r.hasAttribute("data-workspace-action")||(r.disabled=!0)})}p(Wt,"applyReadonlyToBody");function _t(t){if(t?.bodyChoices)for(let o of t.bodyChoices.values())o.closeAll({focus:!1})}p(_t,"closeAllChoiceSelects");function Se(t,o){let r=t?.bodyChoices?.get(o);r&&(r.destroy(),t.bodyChoices.delete(o))}p(Se,"destroyNodeChoiceSelects");function qe(t){if(t?.bodyChoices){for(let o of t.bodyChoices.values())o.destroy();t.bodyChoices.clear()}}p(qe,"destroyAllChoiceSelects");function je(t,o,r){Se(t,o),r&&t.bodyChoices.set(o,me(r))}p(je,"mountNodeChoiceSelects");function Ze(t,o,{focusSelector:r=""}={}){let e=(t.recipe?.nodes||[]).findIndex(l=>l.id===o),a=e>=0?t.recipe.nodes[e]:null,i=Tt(t,o),n=jt(t,o,i);if(!a||!n)return;let d=t.catalog.get(a.source),b=n.scrollTop||0,f=t.buildPreview?.()||t.built;f&&(t.built=f),Se(t,o),n.innerHTML=$e({node:a,index:e,recipe:t.recipe,definition:t.definition,source:d,built:f,renderSourceTools:t.renderSourceTools}),Wt(n,t.root.dataset.readonly==="true"),je(t,o,n),ht(n.querySelector("[data-recipe-content]"));let h=n.querySelector("[data-recipe-material]");if(h&&(i?.querySelector("details")?.open||t.panel?.nodeId===o)&&(h.textContent=qt(f?.sections?.find(l=>l.id===o))),n.scrollTop=b,r){let l=n.querySelector(r);(l?.closest?.(".tt-choice")?.querySelector?.(".tt-choice-trigger")||l)?.focus?.({preventScroll:!0})}}p(Ze,"replaceNodeBody");function to(t,o,r,{emit:e,isCurrent:a}){if(!r)return;let i=t.lifetime.signal;Y(r,"input",n=>{if(!a())return;let d=n.target;!d||!r.contains(d)||(d.hasAttribute?.("data-recipe-title")?e({type:"patch",nodeId:o,patch:{title:d.value}}):d.hasAttribute?.("data-recipe-content")&&(ht(d),e({type:"patch",nodeId:o,patch:{content:d.value}})))},i),Y(r,"change",n=>{if(!a())return;let d=n.target;if(!(!d||!r.contains(d))){if(d.hasAttribute?.("data-recipe-role")){e({type:"set-role",nodeId:o,role:d.value});return}if(d.hasAttribute?.("data-recipe-position")){e({type:"move-to",nodeId:o,targetIndex:Number(d.value)});return}if(d.hasAttribute?.("data-recipe-option")){let b=d.dataset.recipeOption,f=t.recipe.nodes.find(l=>l.id===o),h=d.type==="checkbox"?d.checked:d.type==="number"?Number(d.value):d.value;e({type:"patch-source",nodeId:o,optionKey:b,patch:{options:{...f?.options,[b]:h}}})}}},i),Y(r,"click",n=>{if(!a())return;let d=n.target?.closest?.("[data-recipe-duplicate]");if(d&&r.contains(d)){e({type:"duplicate",nodeId:o});return}let b=n.target?.closest?.("[data-recipe-remove]");b&&r.contains(b)&&e({type:"remove",nodeId:o})},i)}p(to,"bindNodeBody");function St(t,{keepExpanded:o=!1}={}){let r=t.panel;r&&(_t(t),r.keepExpanded=o,r.controller.close({restoreFocus:!o}))}p(St,"closeResponsivePanel");function Lt(t,o,r,e){if(st(t.root)==="wide")return!1;if(t.panel?.nodeId===e)return t.panel.controller.applyMode(),!0;St(t);let i=r.querySelector(".tt-oracle-recipe-node-body");if(!i)return!1;_t(t);let n=t.root.dataset.readonly==="true";Wt(i,n);let d=i.querySelector("[data-recipe-material]");d&&(d.textContent=qt(t.built?.sections?.find(A=>A.id===e)));let f=t.container.ownerDocument.createComment(`recipe-detail:${e}`);i.before(f);let h=o.querySelector("[data-recipe-node-title]")?.textContent||"Prompt \u8282\u70B9",l=o.querySelector("[data-recipe-node-meta]")?.textContent||"",c=t.recipe?.nodes?.find(A=>A.id===e)||null,m=c?t.catalog.get(c.source):null,v=[];!n&&c?.type==="text"&&v.push(`<button type="button" class="tt-prompt-detail-ico-btn" data-detail-duplicate aria-label="\u590D\u5236\u8282\u70B9" title="\u590D\u5236\u8282\u70B9">${H("copy")}</button>`),!n&&c&&c.type!=="protected"&&m?.removable!==!1&&v.push(`<button type="button" class="tt-prompt-detail-ico-btn danger" data-detail-remove aria-label="\u5220\u9664\u8282\u70B9" title="\u5220\u9664\u8282\u70B9">${H("trash")}</button>`);let w=t.root.closest(".tt-prompt-scroll"),S=w?.scrollTop||0,j=null,T=Ft(t.container,{backLabel:"\u8FD4\u56DE Prompt \u914D\u7F6E",backIconOnly:!0,compactHeader:!0,eyebrow:"\u8282\u70B9\u8BE6\u60C5",title:h,meta:[l],headerActionsHtml:v.join(""),layerClass:"tt-oracle-recipe-detail-layer",surfaceClass:"tt-oracle-recipe-detail",restoreTarget:r.querySelector("summary"),observeResize:!1,modeResolver:st,onClose(){j&&(_t(t),t.panel=null,j.placeholder.parentNode?j.placeholder.replaceWith(j.body):j.body.remove(),t.dock&&j.workspace.append(t.dock),j.keepExpanded||(t.panelClosing=!0,j.details.open=!1,t.panelClosing=!1,t.expanded.delete(j.nodeId)),j.scrollOwner?.isConnected&&(j.scrollOwner.scrollTop=j.scrollTop))}});if(!T)return f.replaceWith(i),!1;T.layer.dataset.promptDetailPanel=e,T.surface.append(i),ht(i.querySelector("[data-recipe-content]"));let L=T.surface.querySelector("[data-detail-duplicate]");L&&(L.onclick=()=>t.emit?.({type:"duplicate",nodeId:e}));let N=T.surface.querySelector("[data-detail-remove]");return N&&(N.onclick=()=>t.emit?.({type:"remove",nodeId:e})),t.dock?.isConnected&&(T.surface.append(t.dock),t.dock.removeAttribute("inert"),t.dock.removeAttribute("aria-hidden")),j={body:i,details:r,element:o,nodeId:e,placeholder:f,workspace:T.workspace,controller:T,keepExpanded:!1,scrollOwner:w,scrollTop:S},t.panel=j,!0}p(Lt,"openResponsivePanel");function Ce(t,o){t.dirty=!!o;let r=t.root?.querySelector?.("[data-recipe-head-state]");if(r&&(r.textContent=t.dirty?"\u672A\u4FDD\u5B58":"\u5DF2\u4FDD\u5B58",r.classList.toggle("is-dirty",t.dirty)),!t.dock)return;let e=t.root.dataset.readonly==="true",a=t.dock.querySelector("[data-recipe-dirty]");if(a){let n=a.querySelector("[data-recipe-dirty-text]");n&&(n.textContent=t.dirty?"\u6709\u672A\u4FDD\u5B58\u4FEE\u6539":"\u5DF2\u4FDD\u5B58")}t.dock.dataset.dirty=String(t.dirty);let i=t.dock.querySelector("[data-recipe-save-actions]");i&&(i.hidden=!t.dirty),t.dock.querySelectorAll("button").forEach(n=>{n.disabled=e||!t.dirty})}p(Ce,"updateDockState");function eo(t,o={}){let r=ft.get(t),e=t.querySelector("[data-oracle-recipe]"),a=!!(r&&e&&r.root===e);if(r&&(clearTimeout(r.timer),r.observer?.disconnect(),r.lifetime.abort(),qe(r),St(r,{keepExpanded:!0}),a||r.dock?.remove()),!e)return;let{definition:i,onChange:n,onSave:d,onReset:b,buildPreview:f}=o,h=r?.definitionId===i.id?r.expanded:new Set,l={root:e,recipe:o.recipe,definition:i,catalog:new Map((i?.sources||[]).map(s=>[s.id,s])),definitionId:i.id,container:t,expanded:h,built:null,dirty:!!o.dirty,timer:null,panel:null,panelClosing:!1,bodyChoices:new Map,workspaceActions:o.workspaceActions||null,renderSourceTools:o.renderSourceTools||null,buildPreview:f||null,observer:null,lifetime:new AbortController,dock:e.querySelector("[data-prompt-save-dock]")||(a?r.dock:null)};ft.set(t,l);let c=t.querySelector(".tt-oracle-settings")||t;l.dock&&c.append(l.dock);let m=p(()=>ft.get(t)===l&&t.contains(e),"current"),v=o.label||e.querySelector(".tt-oracle-recipe-head strong")?.textContent||"Prompt \u914D\u7F6E",w=p(()=>{let s=e.closest(".tt-prompt-scroll")||e.parentElement,C=s?.scrollTop||0;e.outerHTML=Qe({label:v,recipe:l.recipe,definition:i,built:f?.(),dirty:!0,workspace:e.dataset.workspace==="true",readonly:e.dataset.readonly==="true",renderSourceTools:o.renderSourceTools}),eo(t,{...o,label:v,recipe:l.recipe,dirty:!0}),s&&(s.scrollTop=C)},"redraw"),S=p(()=>{clearTimeout(l.timer),m()&&be(t,f?.(),!0)},"updatePreview"),j=p(()=>{clearTimeout(l.timer),l.timer=setTimeout(S,120)},"schedulePreview"),T=p(s=>{if(e.dataset.readonly==="true")return;let C=new Set(l.recipe.nodes.map(E=>E.id));if(l.recipe=Gt(l.recipe,i,s),s.type==="add-text"||s.type==="add-source"){let E=l.recipe.nodes.find(R=>!C.has(R.id));E&&(l.expanded.clear(),l.expanded.add(E.id))}if(s.type==="remove"&&l.expanded.delete(s.nodeId),n?.(l.recipe,s),Ce(l,!0),!!m()){if(s.type==="patch"){Et(l,s.nodeId),j();return}if(s.type==="set-role"){let E=l.recipe.nodes.find(F=>F.id===s.nodeId),B=jt(l,s.nodeId)?.querySelector("[data-recipe-role]");if(E&&B&&B.value!==E.role)try{B.value=E.role}catch{}Et(l,s.nodeId),j();return}if(s.type==="patch-source"){let E=l.recipe.nodes.find(F=>F.id===s.nodeId),R=E?l.catalog.get(E.source):null,B=s.optionKey?(R?.options||[]).find(F=>F.key===s.optionKey):null;if(l.renderSourceTools&&B?.affectsTools)Ze(l,s.nodeId,{focusSelector:`[data-recipe-option="${s.optionKey}"]`});else if(E&&s.optionKey){let y=jt(l,s.nodeId)?.querySelector(`[data-recipe-option="${s.optionKey}"]`);y?.type==="number"&&y.value!==String(E.options?.[s.optionKey]??"")&&(y.value=String(E.options?.[s.optionKey]??""))}Et(l,s.nodeId),j();return}w()}},"emit");l.emit=T;let L=l.lifetime.signal;e.querySelectorAll("[data-recipe-node]").forEach(s=>{let C=s.dataset.recipeNode;Y(s.querySelector("[data-recipe-toggle]"),"change",()=>{m()&&T({type:"toggle",nodeId:C})},L),Y(s.querySelector("[data-recipe-toggle]"),"click",y=>y.stopPropagation(),L),Y(s.querySelector(".tt-oracle-recipe-toggle"),"click",y=>y.stopPropagation(),L),Y(s.querySelector(".tt-oracle-recipe-fixed"),"click",y=>{y.preventDefault(),y.stopPropagation()},L),s.querySelectorAll("[data-recipe-move]").forEach(y=>{Y(y,"click",M=>{M.preventDefault(),M.stopPropagation(),m()&&!y.disabled&&T({type:"move",nodeId:C,direction:y.dataset.recipeMove})},L)});let E=s.querySelector("[data-recipe-detail]"),R=E?.querySelector("summary"),B=E?.querySelector(".tt-oracle-recipe-node-body");to(l,C,B,{emit:T,isCurrent:m}),Wt(B,e.dataset.readonly==="true"),je(l,C,B);let F=p(()=>st(l.root)==="compact","isCompact");R&&Y(R,"click",y=>{!m()||!F()||y.target?.closest?.("[data-recipe-move], [data-recipe-toggle], .tt-oracle-recipe-toggle, .tt-oracle-recipe-fixed")||(y.preventDefault(),l.expanded.clear(),l.expanded.add(C),Lt(l,s,E,C))},L),l.expanded.has(C)&&!F()&&(E.open=!0),Y(E,"toggle",()=>{if(!m())return;if(E.open){for(let M of e.querySelectorAll("[data-recipe-detail]"))M!==E&&(M.open=!1);if(l.expanded.clear(),l.expanded.add(C),F()){l.panelClosing=!0,E.open=!1,l.panelClosing=!1,Lt(l,s,E,C);return}ht(E.querySelector("[data-recipe-content]"))}else l.panel?.nodeId===C&&!l.panelClosing&&!F()&&St(l),l.panel?.nodeId!==C&&l.expanded.delete(C);let y=E.querySelector("[data-recipe-material]");y&&(y.textContent=E.open?qt(l.built?.sections?.find(M=>M.id===C)):"")},L),l.expanded.has(C)&&(F()?Lt(l,s,E,C):E.open&&ht(E.querySelector("[data-recipe-content]")))});let N=e.querySelector("[data-recipe-add-toggle]"),A=e.querySelector("[data-recipe-add-menu]"),z,$=p(()=>{z?.(),z=null,!(!A||!N)&&(A.hidden=!0,N.setAttribute("aria-expanded","false"))},"closeAddMenu");Y(N,"click",s=>{if(!m())return;if(s.stopPropagation(),Rt(l.recipe,i).length===0){$(),T({type:"add-text",node:{title:"\u65B0\u6587\u672C\u89C4\u5219",content:""}});return}let C=A.hidden;A.hidden=!C,N.setAttribute("aria-expanded",String(C)),C?z=zt(A,N):$()},L),Y(A,"click",s=>s.stopPropagation(),L),L.addEventListener("abort",$,{once:!0}),Y(e.ownerDocument,"pointerdown",s=>{s.target.closest?.(".tt-oracle-recipe-add-control")||$()},L),Y(e.ownerDocument,"keydown",s=>{s.key==="Escape"&&A&&!A.hidden&&(s.preventDefault(),$(),N?.focus())},L),Y(e.querySelector("[data-recipe-add-text]"),"click",()=>{m()&&($(),T({type:"add-text",node:{title:"\u65B0\u6587\u672C\u89C4\u5219",content:""}}))},L),e.querySelectorAll("[data-recipe-add-source]").forEach(s=>Y(s,"click",()=>{m()&&($(),T({type:"add-source",source:s.dataset.recipeAddSource}))},L)),Y(l.dock?.querySelector("[data-recipe-save]"),"click",()=>{m()&&(S(),o.workspaceActions?o.workspaceActions.save():d?.())},L),Y(l.dock?.querySelector("[data-recipe-reset]"),"click",()=>{if(m()){if(o.workspaceActions){o.workspaceActions.discard();return}l.recipe=Jt(i),b?.(l.recipe),m()&&w()}},L),e.dataset.readonly==="true"&&(e.querySelectorAll("input,select,textarea,button").forEach(s=>{s.hasAttribute("data-workspace-action")||(s.disabled=!0)}),l.dock?.querySelectorAll("button").forEach(s=>{s.disabled=!0}));let x=e.ownerDocument.defaultView?.ResizeObserver,q=st(e),P=p(()=>{if(!m())return;let s=st(e);if(s===q)return;q=s;let C=l.panel?.nodeId||[...l.expanded][0];if(!C)return;let E=Tt(l,C),R=E?.querySelector("[data-recipe-detail]");R&&(s==="wide"?(St(l,{keepExpanded:!0}),R.open=!0,ht(R.querySelector("[data-recipe-content]"))):l.panel||(l.panelClosing=!0,R.open=!1,l.panelClosing=!1,Lt(l,E,R,C)))},"resize");x&&(l.observer=new x(P),l.observer.observe(e.closest(".tt-oracle-settings")||e)),Y(e.ownerDocument.defaultView,"resize",P,L),f&&be(t,f(),o.dirty??!1)}p(eo,"bindOracleRecipeEditor");function be(t,o,r=!0){let e=ft.get(t);if(!e||!t.contains(e.root)||!o)return;e.built=o,Ce(e,r);let a=e.root;a.querySelector("[data-recipe-total]").textContent=`\u7EA6 ${o.estimatedTokens.toLocaleString()} tokens`;let i=a.querySelector("[data-recipe-warnings]");i.hidden=!o.warnings?.length,i.querySelector("[data-recipe-warning-summary]").innerHTML=`${H("alert-triangle","tt-prompt-inline-ico")}<span>\u672C\u8F6E\u4E0A\u4E0B\u6587\u5B58\u5728 ${o.warnings?.length||0} \u9879\u9700\u8981\u6CE8\u610F</span>`,i.querySelector("[data-recipe-warning-list]").innerHTML=(o.warnings||[]).map(b=>`<p>${g(b)}</p>`).join("");for(let b of a.querySelectorAll("[data-recipe-node]")){let f=b.dataset.recipeNode,h=o.sections.find(m=>m.id===f);if(!h)continue;Et(e,f,h);let c=jt(e,f,b)?.querySelector("[data-recipe-material]");c&&(b.querySelector("details")?.open||e.panel?.nodeId===f)&&(c.textContent=qt(h))}if(!a.querySelector("[data-recipe-participating]"))return;a.querySelector("[data-recipe-participating]").textContent=`${o.sections.filter(b=>!b.omitted).length} \u4E2A\u53C2\u4E0E\u8282\u70B9 \xB7 \u603B\u8BA1\u7EA6 ${o.estimatedTokens.toLocaleString()} tokens`;let n=a.querySelector("[data-recipe-preview-list]"),d=new Set([...n.querySelectorAll("details[open]")].map(b=>b.dataset.recipePreviewNode));n.innerHTML=ke(o),n.querySelectorAll("details").forEach(b=>{let f=b.dataset.recipePreviewNode,h=p(()=>{b.querySelector("pre").textContent=b.open?qt(o.sections.find(l=>l.id===f)):""},"show");d.has(f)&&(b.open=!0),h(),b.addEventListener("toggle",h)})}p(be,"refreshOracleRecipeEditor");function Vo(t){let o=ft.get(t);o&&(clearTimeout(o.timer),o.observer?.disconnect(),o.lifetime.abort(),qe(o),St(o,{keepExpanded:!0}),o.dock?.remove()),ft.delete(t)}p(Vo,"disposeOracleRecipeEditor");var Le=String.raw`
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
`;var Ee=String.raw`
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
`;var Te=String.raw`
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
`;var Ae=String.raw`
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
`;var Pe=String.raw`
/* Oracle Evolution: warm amber-brown accent, unified single-row nav, <460 / 460-679 / >=680 responsive layout, Kaleido 3 ink net-white polish. */
#tavern-toolbox-root :is(.tt-shell-main,.tt-advisor-provider-body):has(.tt-evolution){display:flex;flex-direction:column;overflow:hidden}
#tavern-toolbox-root .tt-shell-main:has(.tt-evolution){padding:9px 10px!important}
.tt-advisor-provider-body>.tt-evolution{flex:1;min-height:0}
.tt-evolution [hidden],.tt-evo-modal-layer [hidden],.tt-evo-edit-layer [hidden]{display:none!important}
.tt-evolution{
  --evo-s1:4px;
  --evo-s2:6px;
  --evo-s3:8px;
  --evo-s4:12px;
  --evo-s5:16px;
  --evo-r-ctl:8px;
  --evo-r-card:12px;
  --evo-r-pill:999px;
  --evo-h-sm:32px;
  --evo-h-md:36px;
  --evo-h-lg:40px;
  --evo-nav-h:40px;
  --evo-fs-meta:11.5px;
  --evo-fs-ctl:12.5px;
  --evo-fs-body:13.5px;
  --evo-fs-title:14.5px;
  --evo-fs-h:17px;
  --tt-evo-accent:#9a6b3b;
  --tt-evo-on-accent:#fff;
  --tt-evo-ok:#2f7d55;
  --tt-evo-warn:#a5671a;
  --tt-evo-danger:#b4372c;
  --tt-evo-bw:1px;
  --tt-evo-shadow:0 6px 16px rgba(50,45,36,.08);
  --tt-oracle-accent:var(--tt-evo-accent);
  --tt-oracle-on-accent:var(--tt-evo-on-accent);
  --prompt-accent:var(--tt-evo-accent);
  --app-accent:var(--tt-evo-accent);
  container-type:inline-size;
  container-name:evo-root;
  display:flex;
  height:100%;
  min-height:0;
  padding:0!important;
  flex-direction:column;
  color:var(--tt-text);
  font-size:var(--evo-fs-body);
  line-height:1.6;
}
.tt-oracle-settings.tt-evolution{--prompt-accent:var(--tt-evo-accent);--app-accent:var(--tt-evo-accent);--tt-oracle-accent:var(--tt-evo-accent);gap:0}
.tt-evolution .tt-oracle-quick-trigger{color:var(--tt-evo-accent)!important}
#tavern-toolbox-root[data-theme="dark"] .tt-evolution{
  --tt-evo-accent:#d69e43;
  --tt-evo-on-accent:#211b14;
  --tt-evo-ok:#5bc287;
  --tt-evo-warn:#eeb274;
  --tt-evo-danger:#ffaaa3;
  --tt-evo-shadow:0 8px 22px rgba(0,0,0,.32);
  --tt-oracle-accent:var(--tt-evo-accent);
}
@media(prefers-color-scheme:dark){
  #tavern-toolbox-root[data-theme="auto"] .tt-evolution{
    --tt-evo-accent:#d69e43;
    --tt-evo-on-accent:#211b14;
    --tt-evo-ok:#5bc287;
    --tt-evo-warn:#eeb274;
    --tt-evo-danger:#ffaaa3;
    --tt-evo-shadow:0 8px 22px rgba(0,0,0,.32);
    --tt-oracle-accent:var(--tt-evo-accent);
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
  --tt-oracle-muted:#454440;
  --tt-oracle-surface:#ffffff;
  --tt-oracle-page:#f7f7f5;
  --tt-oracle-raised:#ffffff;
  --tt-oracle-subtle:#f0f0ec;
  --tt-oracle-accent:var(--tt-evo-accent);
  --tt-line:#3a3935;
}
.tt-evolution button{font-family:inherit}
.tt-evo-num-txt{font-variant-numeric:tabular-nums}
.tt-evo-ico-svg{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;flex:none;color:currentColor!important}
.tt-evo-ico-svg svg{display:block;width:100%;height:100%;pointer-events:none}
.tt-evo-ico-text-btn{display:inline-flex;align-items:center;justify-content:center;gap:4px}
.tt-evo-chev-rot svg{transform:translateY(.5px);transition:transform .12s ease}
[aria-expanded="true"]>.tt-evo-chev-rot svg,[aria-expanded="true"] .tt-evo-chev-rot svg{transform:translateY(.5px) rotate(180deg)}
.tt-evo-spin svg{animation:tt-evo-spin 1s linear infinite}
@keyframes tt-evo-spin{to{transform:rotate(360deg)}}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-chev-rot svg,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-spin svg{transition:none;animation:none}
@media(prefers-reduced-motion:reduce){
  .tt-evo-chev-rot svg,.tt-evo-spin svg{transition:none;animation:none}
}
.tt-evo-icon-plain{display:inline-flex;align-items:center;justify-content:center;width:32px!important;min-width:32px!important;height:32px!important;min-height:32px!important;padding:0!important;border:0!important;border-radius:var(--evo-r-ctl)!important;background:transparent!important;color:var(--tt-oracle-muted)!important}
.tt-evo-icon-plain:hover:not(:disabled){background:var(--tt-oracle-subtle)!important;color:var(--tt-text)!important}
.tt-evo-icon-plain.danger{color:var(--tt-evo-danger)!important}
.tt-evo-lock-w{display:inline-flex;align-items:center;justify-content:center;gap:5px}

/* Unified Single-Row Top Nav Bar (never wraps, constant across all 3 pages) */
.tt-evo-navbar{box-sizing:border-box;display:flex;flex:none;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:6px;height:auto;min-height:var(--evo-nav-h);padding:2px 2px 4px;border-bottom:var(--tt-evo-bw) solid var(--tt-line);position:relative;z-index:18}
.tt-evo-nav-tabs{box-sizing:border-box;display:inline-flex;flex:none;align-items:center;gap:2px;height:36px;padding:1px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-page)}
.tt-evo-nav-tab{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:32px!important;height:32px;padding:0 10px!important;border:0!important;border-radius:8px!important;background:transparent!important;color:var(--tt-oracle-muted)!important;font-size:var(--evo-fs-ctl)!important;font-weight:600!important;line-height:1.2;white-space:nowrap}
.tt-evo-nav-tab:hover:not(:disabled):not(.is-on){color:var(--tt-text)!important;background:var(--tt-oracle-subtle)!important}
.tt-evo-nav-tab.is-on{background:var(--tt-evo-accent)!important;color:var(--tt-evo-on-accent)!important;font-weight:650!important}
.tt-evo-nav-ico{position:relative;display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;flex:none}
.tt-evo-nav-ico .tt-evo-ico-svg{width:18px;height:18px}
.tt-evo-nav-cnt{font-size:11.5px;font-variant-numeric:tabular-nums;line-height:1;opacity:.92}
.tt-evo-nav-cnt[hidden]{display:none}
.tt-evo-nav-dot{position:absolute;top:-2px;right:-3px;width:6px;height:6px;border-radius:999px;background:var(--tt-evo-warn);pointer-events:none}
.tt-evo-nav-tab.is-on .tt-evo-nav-dot{background:var(--tt-evo-on-accent)}
.tt-evo-nav-right{display:flex;flex:1;min-width:0;align-items:center;justify-content:flex-end;gap:5px}
.tt-evo-nav-act{width:34px!important;min-width:34px!important;min-height:34px!important;height:34px!important;padding:0!important;border-radius:var(--evo-r-ctl)!important}
.tt-evo-nav-act .tt-evo-ico-svg{width:18px;height:18px}
.tt-evo-nav-act.is-accent{border-color:var(--tt-evo-accent)!important;color:var(--tt-evo-accent)!important}
.tt-evo-navbar .tt-oracle-connection-picker{flex:1 1 auto;min-width:96px;max-width:320px}
.tt-evo-navbar .tt-oracle-picker-current{box-sizing:border-box;min-height:34px!important;height:34px!important;padding:0 8px 0 10px!important;border-width:var(--tt-evo-bw);border-radius:var(--evo-r-ctl)!important;background:var(--tt-oracle-raised)!important;font-size:var(--evo-fs-ctl)!important;line-height:1.2}
.tt-evo-navbar .tt-oracle-picker-menu{right:0;left:auto;min-width:260px;max-width:min(340px,calc(100vw - 16px));z-index:30}
.tt-evo-navbar .tt-oracle-picker-list>button{min-height:48px!important}
.tt-evo-navbar .tt-thread-switcher.is-icon-only .tt-thread-current{border-width:var(--tt-evo-bw);border-radius:var(--evo-r-ctl)!important}
.tt-evo-navbar .tt-thread-switcher .tt-thread-menu{top:calc(100% + 6px);right:0;left:auto;min-width:244px;max-width:min(320px,calc(100vw - 16px));z-index:30}
.tt-thread-menu-new{display:flex;align-items:center;justify-content:center;gap:5px;width:100%;min-height:34px!important;height:34px!important;padding:0 10px!important;border:var(--tt-evo-bw) dashed color-mix(in srgb,var(--tt-evo-accent) 55%,var(--tt-line))!important;border-radius:var(--evo-r-ctl)!important;background:color-mix(in srgb,var(--tt-evo-accent) 8%,transparent)!important;color:var(--tt-evo-accent)!important;font-size:var(--evo-fs-ctl)!important;font-weight:650!important;margin-bottom:4px}
.tt-thread-menu-new:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-accent) 16%,transparent)!important}

/* Shared Buttons, Controls & Banners */
.tt-evo-ico-btn{display:inline-flex;align-items:center;justify-content:center;gap:4px;box-sizing:border-box;min-width:32px;height:32px;min-height:32px;padding:0 6px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:var(--evo-r-ctl)!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important;font-size:13px!important;white-space:nowrap}
.tt-evo-ico-btn:hover:not(:disabled){background:var(--tt-oracle-subtle)!important}
.tt-evo-ico-btn .tt-action-icon,.tt-evo-ico-btn svg{display:block;width:16px;height:16px;pointer-events:none}
.tt-evo-ghost-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:var(--evo-h-sm)!important;height:var(--evo-h-sm);padding:0 11px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:var(--evo-r-ctl)!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important;font-size:var(--evo-fs-ctl)!important;font-weight:600!important;line-height:1.2;white-space:nowrap}
.tt-evo-ghost-btn:hover:not(:disabled){background:var(--tt-oracle-subtle)!important}
.tt-evo-primary-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:var(--evo-h-md)!important;height:var(--evo-h-md);padding:0 14px!important;border:0!important;border-radius:var(--evo-r-ctl)!important;background:var(--tt-evo-accent)!important;color:var(--tt-evo-on-accent)!important;font-size:13px!important;font-weight:650!important;line-height:1.2;white-space:nowrap}
.tt-evo-sm-primary{min-height:var(--evo-h-sm)!important;height:var(--evo-h-sm);padding:0 11px!important;font-size:var(--evo-fs-ctl)!important}
.tt-evo-link-btn{display:inline-flex;align-items:center;justify-content:center;gap:3px;min-height:var(--evo-h-sm)!important;height:var(--evo-h-sm);padding:0 8px!important;border:0!important;border-radius:var(--evo-r-ctl)!important;background:transparent!important;color:var(--tt-evo-accent)!important;font-size:var(--evo-fs-ctl)!important;font-weight:650!important;line-height:1.2;white-space:nowrap}
.tt-evo-link-btn:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-accent) 10%,transparent)!important}
.tt-evo-danger-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:var(--evo-h-sm)!important;height:var(--evo-h-sm);padding:0 11px!important;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-danger) 48%,var(--tt-line))!important;border-radius:var(--evo-r-ctl)!important;background:transparent!important;color:var(--tt-evo-danger)!important;font-size:var(--evo-fs-ctl)!important;font-weight:600!important;line-height:1.2;white-space:nowrap}
.tt-evo-danger-btn:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-danger) 10%,transparent)!important}
.tt-evo-sm-btn{min-width:32px!important;height:var(--evo-h-sm)!important;min-height:var(--evo-h-sm)!important;padding:0 10px!important;font-size:12px!important;font-weight:550!important}
.tt-evo-inp{box-sizing:border-box;min-width:0;height:var(--evo-h-md);min-height:var(--evo-h-md);padding:0 10px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-ctl);background:var(--tt-oracle-page);color:var(--tt-text);font:inherit;font-size:13px}
.tt-evo-flex-inp{flex:1 1 140px}
.tt-evo-sel{box-sizing:border-box;min-height:var(--evo-h-md);height:var(--evo-h-md);max-width:100%;padding:0 10px!important;line-height:normal!important;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-ctl);background:var(--tt-oracle-page);color:var(--tt-text);font:inherit;font-size:var(--evo-fs-ctl)}
.tt-evo-num{box-sizing:border-box;width:60px;height:var(--evo-h-md);min-height:var(--evo-h-md);padding:0 8px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-ctl);background:var(--tt-oracle-page);color:var(--tt-text);font:inherit;font-size:13px;font-variant-numeric:tabular-nums;text-align:center}
.tt-evo-muted{color:var(--tt-oracle-muted)}
.tt-evo-form-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.tt-evo-cap-group{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.tt-evo-field-lbl{color:var(--tt-oracle-muted);font-size:var(--evo-fs-ctl);font-weight:600;flex:none}
.tt-evo-short{display:none}
.tt-evo-drawer-hint{width:100%;color:var(--tt-oracle-muted);font-size:12px;line-height:1.45}
.tt-evo-drawer-switch{display:inline-flex;align-items:center;gap:8px;min-height:32px;font-size:var(--evo-fs-ctl);color:var(--tt-text);cursor:pointer}
.tt-evo-seg{display:inline-flex;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-ctl);overflow:hidden;background:transparent}
.tt-evo-seg.is-full{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));width:100%}
.tt-evo-seg button{min-height:var(--evo-h-md)!important;height:var(--evo-h-md);padding:0 10px!important;border:0!important;border-radius:0!important;background:transparent!important;color:var(--tt-text)!important;font-size:var(--evo-fs-ctl)!important;font-weight:550!important;line-height:1.2;white-space:nowrap}
.tt-evo-seg button+button{border-left:var(--tt-evo-bw) solid var(--tt-line)!important}
.tt-evo-seg button.is-on{background:var(--tt-evo-accent)!important;color:var(--tt-evo-on-accent)!important;font-weight:650!important}
.tt-evo-cap{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-width:44px;min-height:var(--evo-h-sm)!important;height:var(--evo-h-sm);padding:0 11px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:var(--evo-r-pill)!important;background:transparent!important;color:var(--tt-text)!important;font-size:var(--evo-fs-ctl)!important;font-weight:550!important;line-height:1.2;white-space:nowrap}
.tt-evo-cap.is-on{border-color:var(--tt-evo-accent)!important;background:color-mix(in srgb,var(--tt-evo-accent) 12%,transparent)!important;color:var(--tt-evo-accent)!important;font-weight:650!important}
.tt-evo-search-wrap{display:flex;align-items:center;gap:6px;min-width:0;height:var(--evo-h-md);box-sizing:border-box;padding:0 8px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-ctl);background:var(--tt-oracle-page);color:var(--tt-oracle-muted)}
.tt-evo-search-wrap .tt-evo-inp{border:0!important;background:transparent!important;padding:0!important;height:32px!important;min-height:32px!important;flex:1 1 auto;min-width:0}
.tt-evo-search-wrap .tt-evo-inp:focus{outline:none}
.tt-evo-search-grow{flex:1 1 160px}

/* Ownership & Sync Banners (fixed directly under navbar) */
.tt-evo-banner{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;flex:none;padding:8px 10px;border:0;border-left:3px solid var(--tt-evo-warn);border-radius:0 10px 10px 0;background:color-mix(in srgb,var(--tt-evo-warn) 10%,var(--tt-oracle-raised));font-size:var(--evo-fs-ctl)}
.tt-evo-banner.is-highlight{background:color-mix(in srgb,var(--tt-evo-warn) 14%,var(--tt-oracle-raised))}
.tt-evo-banner-text{display:flex;align-items:flex-start;gap:6px;flex:1 1 200px;min-width:0;color:var(--tt-evo-warn);font-weight:600;line-height:1.45}
.tt-evo-banner-ico{margin-top:2px}
.tt-evo-banner-actions{display:flex;flex:none;flex-wrap:wrap;gap:6px;align-items:center}
.tt-evo-inline-warn{display:flex;align-items:flex-start;gap:6px;flex:none;padding:7px 10px;border:0;border-left:3px solid var(--tt-evo-danger);border-radius:0 9px 9px 0;background:color-mix(in srgb,var(--tt-evo-danger) 8%,var(--tt-oracle-raised));color:var(--tt-evo-danger);font-size:12px;line-height:1.45}
.tt-evo-inline-warn .tt-evo-ico-svg{margin-top:1px}

/* Chat Workbench (Surface Ladder: L0 stream, L1 reply bubble, L2 embedded patch card) */
.tt-evo-workbench{display:flex;min-height:0;flex:1;flex-direction:column;gap:6px;overflow:hidden}
.tt-evo-main{position:relative;display:flex;min-height:0;flex:1;flex-direction:column}
.tt-evo-chat-wrap{flex:1;min-height:0}
.tt-evo-chat-scroll{box-sizing:border-box;width:100%;height:100%;min-height:0;overflow-y:auto;overflow-x:hidden;padding:12px 6px 20px;border:0;border-radius:0;background:transparent;overscroll-behavior:contain;scrollbar-gutter:stable}
.tt-evo-chat-col{display:flex;flex-direction:column;gap:10px;max-width:760px;min-height:100%;margin:0 auto}
.tt-evo-chat-col.is-empty{justify-content:center}
.tt-evo-empty{max-width:360px;margin:auto;padding:16px 8px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.tt-evo-empty strong{color:var(--tt-text);font-size:15px;font-weight:650}
.tt-evo-empty p{margin:0;color:var(--tt-oracle-muted);font-size:var(--evo-fs-ctl);line-height:1.6}
.tt-evo-empty-starters{display:flex;flex-direction:column;width:100%;gap:8px;margin-top:4px}
.tt-evo-empty-starters button{width:100%;height:var(--evo-h-lg)!important;min-height:var(--evo-h-lg)!important;padding:0 14px!important;border-radius:10px!important;font-size:13px!important;font-weight:600!important}
.tt-evo-starter-primary{border:var(--tt-evo-bw) solid var(--tt-evo-accent)!important;background:var(--tt-oracle-raised)!important;color:var(--tt-evo-accent)!important}
.tt-evo-starter-primary:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-accent) 10%,var(--tt-oracle-raised))!important}
.tt-evo-starter-secondary{border:var(--tt-evo-bw) solid var(--tt-line)!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important}
.tt-evo-starter-secondary:hover:not(:disabled){background:var(--tt-oracle-subtle)!important}
.tt-evolution .tt-oracle-latest.tt-evo-latest{bottom:8px;z-index:12;display:inline-flex;align-items:center;justify-content:center;gap:4px;height:32px!important;min-height:32px!important;padding:0 12px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:var(--evo-r-pill)!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important;font-size:12px!important;font-weight:600!important;box-shadow:var(--tt-evo-shadow)}
.tt-evolution .tt-oracle-latest.tt-evo-latest .tt-evo-ico-svg{width:14px;height:14px}

/* Single-Row 40px Bottom Composer & Unified Scope Popover */
.tt-evo-composer{box-sizing:border-box;position:relative;display:flex;flex-direction:column;gap:0;padding:6px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-card);background:var(--tt-oracle-raised)}
.tt-evo-compose-row{display:grid!important;grid-template-columns:36px auto minmax(0,1fr) 40px!important;align-items:end;gap:6px}
.tt-evolution .tt-oracle-quick-trigger{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:36px!important;min-width:36px!important;height:var(--evo-h-lg)!important;min-height:var(--evo-h-lg)!important;padding:0!important;border:var(--tt-evo-bw) solid transparent!important;border-radius:var(--evo-r-ctl)!important;background:var(--tt-oracle-subtle)!important;color:var(--tt-evo-accent)!important}
.tt-evolution .tt-oracle-quick-trigger:hover:not(:disabled){border-color:color-mix(in srgb,var(--tt-evo-accent) 45%,var(--tt-line))!important}
.tt-evolution .tt-oracle-quick-trigger .tt-evo-ico-svg{width:18px;height:18px}
.tt-evo-scope-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:5px;max-width:220px;height:var(--evo-h-lg)!important;min-height:var(--evo-h-lg)!important;padding:0 10px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:var(--evo-r-ctl)!important;background:var(--tt-oracle-page)!important;color:var(--tt-text)!important;font-size:var(--evo-fs-ctl)!important;font-weight:550!important;line-height:1.2;white-space:nowrap}
.tt-evo-scope-btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--tt-evo-accent) 55%,var(--tt-line))!important}
.tt-evo-scope-btn.is-open{border-color:var(--tt-evo-accent)!important;background:color-mix(in srgb,var(--tt-evo-accent) 11%,var(--tt-oracle-raised))!important;color:var(--tt-evo-accent)!important}
.tt-evo-scope-btn.is-custom .tt-evo-scope-ico{color:var(--tt-evo-accent)}
.tt-evo-scope-btn.is-warn{border-color:var(--tt-evo-warn)!important;color:var(--tt-evo-warn)!important}
.tt-evo-scope-ico{position:relative;display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;flex:none}
.tt-evo-scope-ico .tt-evo-ico-svg{width:18px;height:18px}
.tt-evo-scope-dot{position:absolute;top:-2px;right:-3px;width:6px;height:6px;border-radius:999px;background:var(--tt-evo-accent);pointer-events:none}
.tt-evo-scope-dot.is-warn{background:var(--tt-evo-warn)}
.tt-evo-scope-lbl{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-scope-caret{display:inline-flex;align-items:center;justify-content:center;flex:none;color:var(--tt-oracle-muted)}
.tt-evo-scope-caret .tt-evo-ico-svg{width:14px;height:14px}
.tt-evo-composer textarea{box-sizing:border-box;width:100%;height:var(--evo-h-lg);min-height:var(--evo-h-lg)!important;max-height:100px!important;padding:9px 11px!important;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-ctl);background:var(--tt-oracle-page);color:var(--tt-text);font-family:inherit;font-size:var(--evo-fs-body);line-height:20px!important;overflow-y:auto;resize:none}
.tt-evo-composer textarea::placeholder{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--tt-oracle-muted)}
.tt-evolution .tt-oracle-submit.tt-evo-submit{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:var(--evo-h-lg)!important;min-width:var(--evo-h-lg)!important;height:var(--evo-h-lg)!important;min-height:var(--evo-h-lg)!important;padding:0!important;border-radius:var(--evo-r-ctl)!important}
.tt-evolution .tt-oracle-submit.tt-evo-submit .tt-evo-ico-svg{width:20px;height:20px}
.tt-evolution .tt-oracle-submit.primary{border:0!important;background:var(--tt-evo-accent)!important;color:var(--tt-evo-on-accent)!important}
.tt-evolution .tt-oracle-submit.stop{border:0!important;background:var(--tt-evo-danger)!important;color:#fff!important}
.tt-evolution .tt-oracle-submit.is-busy{border:var(--tt-evo-bw) solid var(--tt-line)!important;background:var(--tt-oracle-subtle)!important;color:var(--tt-oracle-muted)!important}

/* Unified Scope Popover (overlay, anchored 6px above composer) */
.tt-evo-popover{box-sizing:border-box;position:absolute;bottom:calc(100% + 6px);left:42px;right:auto;width:360px;max-width:calc(100% - 16px);z-index:26;display:flex;flex-direction:column;gap:10px;max-height:min(60vh,440px);overflow-y:auto;overscroll-behavior:contain;padding:12px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-card);background:var(--tt-oracle-raised);box-shadow:var(--tt-evo-shadow)}
.tt-evo-pop-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tt-evo-pop-head strong{font-size:var(--evo-fs-title);font-weight:650}
.tt-evo-pop-section{display:flex;flex-direction:column;gap:8px}
.tt-evo-pop-divider{height:1px;background:var(--tt-line);flex:none}
.tt-evo-pop-coord{color:var(--tt-oracle-muted);font-size:12px;line-height:1.45}
.tt-evo-pop-note{color:var(--tt-oracle-muted);font-size:12px;line-height:1.45}
.tt-evo-pop-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
.tt-evo-pop-num-wrap{display:inline-flex;align-items:center;gap:5px;font-size:var(--evo-fs-ctl);color:var(--tt-oracle-muted);font-weight:600}
.tt-evo-recent-num{width:60px}
.tt-evo-range-inputs{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--tt-oracle-muted)}
.tt-evo-pop-fill-btn{height:var(--evo-h-md)!important;min-height:var(--evo-h-md)!important}
.tt-evo-pop-field{display:flex;flex-direction:column;gap:6px}
.tt-evo-pop-lbl{color:var(--tt-oracle-muted);font-size:12px;font-weight:600}
.tt-evo-pop-pills{display:flex;flex-wrap:wrap;gap:6px}
.tt-evo-pop-switch-row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:36px;font-size:13px;color:var(--tt-text);cursor:pointer}
.tt-evo-pop-asset-row{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:32px;font-size:12.5px}
.tt-evo-pop-asset-txt{display:inline-flex;align-items:center;gap:6px;min-width:0;color:var(--tt-text)}
.tt-evo-pop-asset-txt .tt-evo-ico-svg{color:var(--tt-evo-accent)!important}

/* Messages (L1 assistant reply bubble, borderless tint user bubble, lightweight embedded patch card) */
.tt-evo-msg{box-sizing:border-box;overflow-wrap:anywhere}
.tt-evo-msg.user{align-self:flex-end;max-width:min(82%,560px);padding:10px 13px 4px;border:0;border-radius:14px 14px 4px 14px;background:color-mix(in srgb,var(--tt-evo-accent) 10%,var(--tt-oracle-page))}
.tt-evo-msg.user.is-editing{width:min(94%,560px);max-width:100%;padding:10px;border:var(--tt-evo-bw) solid var(--tt-evo-accent);border-radius:var(--evo-r-card);background:var(--tt-oracle-raised);display:flex;flex-direction:column;gap:8px}
.tt-evo-user-edit-ta{box-sizing:border-box;width:100%;min-height:60px;padding:8px 10px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-ctl);background:var(--tt-oracle-page);color:var(--tt-text);font:inherit;font-size:var(--evo-fs-body);line-height:1.6;resize:none;overflow-y:auto}
.tt-evo-user-edit-acts{display:flex;justify-content:flex-end;gap:6px}
.tt-evo-msg-body{font-size:var(--evo-fs-body);line-height:1.6;white-space:pre-wrap}
.tt-evo-msg.assistant{align-self:flex-start;max-width:100%;display:flex;flex-direction:column;gap:8px;padding:11px 13px 9px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:14px 14px 14px 4px;background:var(--tt-oracle-raised);box-shadow:none}
.tt-evo-msg.assistant:has(.tt-evo-patch,.tt-evo-applied,.tt-evo-fail-card){align-self:stretch;width:100%}
.tt-evo-msg-head{color:var(--tt-oracle-muted);font-size:var(--evo-fs-meta);font-weight:600;line-height:1.4}
.tt-evo-msg.assistant.live{padding:10px 13px;border:var(--tt-evo-bw) dashed var(--tt-evo-accent);border-radius:14px 14px 14px 4px;background:var(--tt-oracle-raised);white-space:pre-wrap;font-size:var(--evo-fs-body);line-height:1.65}
.tt-evo-msg.assistant.live>small{color:var(--tt-oracle-muted);font-size:var(--evo-fs-meta);font-weight:650}
.tt-evo-msg.assistant.live.waiting>div{color:var(--tt-oracle-muted);font-size:13px}
.tt-evo-markdown{font-size:var(--evo-fs-body);line-height:1.65}
.tt-evo-markdown p{margin:0 0 7px}
.tt-evo-markdown p:last-child{margin-bottom:0}
.tt-evo-markdown ul,.tt-evo-markdown ol{margin:5px 0;padding-left:20px}
.tt-evo-fail-card{display:flex;flex-direction:column;gap:8px;padding:10px 12px;border:0;border-left:3px solid var(--tt-evo-danger);border-radius:0 10px 10px 0;background:color-mix(in srgb,var(--tt-evo-danger) 8%,var(--tt-oracle-page))}
.tt-evo-fail-body{display:flex;align-items:flex-start;gap:7px;color:var(--tt-evo-danger);font-size:13px;line-height:1.55}
.tt-evo-fail-body .tt-evo-ico-svg{margin-top:2px}
.tt-evo-fail-acts{display:flex;align-items:center;justify-content:flex-end;gap:4px}
.tt-evo-retry-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:var(--evo-h-sm)!important;height:var(--evo-h-sm);padding:0 11px!important;border:var(--tt-evo-bw) solid var(--tt-evo-accent)!important;border-radius:var(--evo-r-ctl)!important;background:var(--tt-oracle-raised)!important;color:var(--tt-evo-accent)!important;font-size:var(--evo-fs-ctl)!important;font-weight:650!important;white-space:nowrap}
.tt-evo-retry-btn:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-accent) 10%,var(--tt-oracle-raised))!important}
.tt-evo-msg-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:32px}
.tt-evo-msg-meta{color:var(--tt-oracle-muted);font-size:var(--evo-fs-meta);line-height:1.4;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-msg-actions{display:flex;flex:none;justify-content:flex-end;gap:2px}
.tt-evo-msg.user .tt-evo-msg-actions{margin-top:2px;margin-right:-6px}
.tt-evo-msg-ico-btn{display:inline-flex;align-items:center;justify-content:center;width:32px!important;min-width:32px!important;height:32px!important;min-height:32px!important;padding:0!important;border:0!important;border-radius:var(--evo-r-ctl)!important;background:transparent!important;color:var(--tt-oracle-muted)!important}
.tt-evo-msg-ico-btn:hover:not(:disabled){background:var(--tt-oracle-subtle)!important;color:var(--tt-text)!important}
.tt-evo-msg-ico-btn.danger{color:var(--tt-evo-danger)!important}
.tt-evo-msg-ico-btn.danger:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-danger) 10%,transparent)!important;color:var(--tt-evo-danger)!important}

/* <EvolutionPatch> Review Card (natural-flow footer, lightweight inset when inside assistant bubble) */
.tt-evo-patch{border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-card);background:var(--tt-oracle-raised);overflow:hidden}
.tt-evo-msg.assistant .tt-evo-patch{box-shadow:none;background:var(--tt-oracle-surface)}
.tt-evo-msg.assistant .tt-evo-patch-foot{background:var(--tt-oracle-surface)}
.tt-evo-patch.is-incomplete{border-color:color-mix(in srgb,var(--tt-evo-warn) 56%,var(--tt-line))}
.tt-evo-conflict{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-left:3px solid var(--tt-evo-danger);border-bottom:var(--tt-evo-bw) solid var(--tt-line);background:color-mix(in srgb,var(--tt-evo-danger) 9%,var(--tt-oracle-raised));color:var(--tt-evo-danger);font-size:var(--evo-fs-ctl);font-weight:600}
.tt-evo-conflict-txt{display:flex;align-items:flex-start;gap:6px;flex:1 1 180px;min-width:0;line-height:1.45}
.tt-evo-incomplete{display:flex;align-items:flex-start;gap:6px;padding:8px 12px;border-left:3px solid var(--tt-evo-warn);border-bottom:var(--tt-evo-bw) solid var(--tt-line);background:color-mix(in srgb,var(--tt-evo-warn) 10%,var(--tt-oracle-raised));color:var(--tt-evo-warn);font-size:var(--evo-fs-ctl);font-weight:600;line-height:1.45}
.tt-evo-patch-head{box-sizing:border-box;display:flex;align-items:center;gap:8px;min-height:40px;padding:6px 12px;background:var(--tt-oracle-subtle);border-bottom:var(--tt-evo-bw) solid var(--tt-line)}
.tt-evo-patch-head strong{font-size:var(--evo-fs-body);font-weight:650}
.tt-evo-patch-meta{color:var(--tt-oracle-muted);font-size:12px}

.tt-evo-card-row{display:flex;align-items:center;gap:8px;min-height:44px;padding:5px 12px;border-top:var(--tt-evo-bw) solid var(--tt-line)}
.tt-evo-card-group:first-child>.tt-evo-card-row{border-top:0}
.tt-evo-card-row.is-readonly{color:var(--tt-oracle-muted);font-size:var(--evo-fs-ctl)}
.tt-evo-card-row.is-err{color:var(--tt-evo-danger)}
.tt-evo-card-expand{display:flex;flex:1;min-width:0;align-items:center;gap:7px;min-height:34px!important;padding:4px!important;border:0!important;border-radius:var(--evo-r-ctl)!important;background:transparent!important;color:var(--tt-text)!important;text-align:left}
.tt-evo-card-expand:hover{background:color-mix(in srgb,var(--tt-evo-accent) 7%,transparent)!important}
.tt-evo-card-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:650}
.tt-evo-card-meta{margin-left:auto;display:inline-flex;align-items:center;gap:4px;flex:none;color:var(--tt-oracle-muted);font-size:12px;white-space:nowrap}
.tt-evo-card-meta .tt-evo-ico-svg{width:15px;height:15px}

.tt-evo-tag,.tt-evo-tag-soft{display:inline-flex;align-items:center;gap:4px;flex:none;padding:2px 7px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:6px;color:var(--tt-oracle-muted);font-size:var(--evo-fs-meta);font-weight:600;line-height:1.3;white-space:nowrap}
.tt-evo-tag-soft{border-color:transparent;background:var(--tt-oracle-subtle)}
.tt-evo-tag.is-upd{color:var(--tt-evo-accent);border-color:color-mix(in srgb,var(--tt-evo-accent) 44%,var(--tt-line))}
.tt-evo-tag-soft.is-upd{color:var(--tt-evo-accent);border-color:transparent;background:color-mix(in srgb,var(--tt-evo-accent) 13%,transparent)}
.tt-evo-tag.is-new{color:var(--tt-evo-ok);border-color:color-mix(in srgb,var(--tt-evo-ok) 44%,var(--tt-line))}
.tt-evo-tag-soft.is-new{color:var(--tt-evo-ok);border-color:transparent;background:color-mix(in srgb,var(--tt-evo-ok) 13%,transparent)}
.tt-evo-tag.is-off{color:var(--tt-evo-warn);border-color:color-mix(in srgb,var(--tt-evo-warn) 44%,var(--tt-line))}
.tt-evo-tag-soft.is-off{color:var(--tt-evo-warn);border-color:transparent;background:color-mix(in srgb,var(--tt-evo-warn) 14%,transparent)}
.tt-evo-tag.is-staged{color:var(--tt-evo-accent);border-color:color-mix(in srgb,var(--tt-evo-accent) 44%,var(--tt-line))}
.tt-evo-tag-soft.is-staged{color:var(--tt-evo-accent);border-color:transparent;background:color-mix(in srgb,var(--tt-evo-accent) 12%,transparent)}

/* Custom themed tri-state checkbox (20px visual, 32x32 hit area, pure SVG check) */
.tt-evo-cb{position:relative;flex:none;width:20px!important;min-width:20px!important;height:20px!important;min-height:20px!important;padding:0!important;border:1.5px solid var(--tt-line)!important;border-radius:6px!important;background:var(--tt-oracle-raised)!important;color:transparent!important;display:inline-flex;align-items:center;justify-content:center}
.tt-evo-cb::before{content:"";position:absolute;inset:-6px}
.tt-evo-cb.is-on{border-color:var(--tt-evo-accent)!important;background:var(--tt-evo-accent)!important;color:var(--tt-evo-on-accent)!important}
.tt-evo-cb-ico{width:13px;height:13px}
.tt-evo-cb.is-part{border-color:var(--tt-evo-accent)!important;color:var(--tt-evo-accent)!important}
.tt-evo-cb-part{display:block;width:10px;height:2px;border-radius:1px;background:currentColor}
.tt-evo-cb.is-dis{opacity:.42;cursor:not-allowed}

/* Patch Sections (L2 divider-separated, left-aligned to checkbox column) */
.tt-evo-secs{display:flex;flex-direction:column;padding:0 12px 6px}
.tt-evo-sec{display:flex;flex-direction:column;gap:5px;padding:8px 0;border-top:1px solid color-mix(in srgb,var(--tt-line) 70%,transparent)}
.tt-evo-sec.is-locked{flex-direction:row;align-items:center;gap:6px;padding-left:28px;color:var(--tt-oracle-muted);font-size:var(--evo-fs-ctl)}
.tt-evo-sec.is-locked .tt-evo-ico-svg{width:14px;height:14px}
.tt-evo-sec.is-invalid{border-left:3px solid var(--tt-evo-danger);padding-left:8px}
.tt-evo-sec-top{display:flex;flex-wrap:nowrap;align-items:center;gap:8px;min-height:32px}
.tt-evo-sec-head-txt{flex:1;min-width:0;line-height:1.4;overflow-wrap:anywhere}
.tt-evo-sec-title{font-size:var(--evo-fs-body);font-weight:650;min-width:0}
.tt-evo-sec-mode{color:var(--tt-oracle-muted);font-size:12px;font-weight:450;white-space:nowrap}
.tt-evo-asset-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-sec-right{margin-left:auto;display:flex;align-items:center;gap:4px;flex:none}
.tt-evo-edited{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--tt-evo-accent) 12%,transparent);color:var(--tt-evo-accent);font-size:var(--evo-fs-meta);font-weight:600}
.tt-evo-edit-btn{display:inline-flex;align-items:center;justify-content:center;width:32px!important;min-width:32px!important;height:32px!important;min-height:32px!important;padding:0!important;border:0!important;border-radius:var(--evo-r-ctl)!important;background:transparent!important;color:var(--tt-oracle-muted)!important}
.tt-evo-edit-btn:hover:not(:disabled){background:var(--tt-oracle-subtle)!important;color:var(--tt-text)!important}
.tt-evo-edit-btn.is-active{background:color-mix(in srgb,var(--tt-evo-accent) 14%,transparent)!important;color:var(--tt-evo-accent)!important}
.tt-evo-sec-indent{margin-left:28px}
.tt-evo-sec-err{display:flex;align-items:flex-start;gap:5px;color:var(--tt-evo-danger);font-size:12px;font-weight:550;line-height:1.45}
.tt-evo-sec-err .tt-evo-ico-svg{width:14px;height:14px;margin-top:2px}

/* Semantic Left-Bar Diff (L2: no strikethrough, 2-line clamp >80 chars) */
.tt-evo-diff-old,.tt-evo-diff-new{display:flex;align-items:flex-start;gap:7px;padding:5px 9px;border-radius:0 7px 7px 0;font-size:13px;line-height:1.6;overflow-wrap:anywhere}
.tt-evo-diff-old{border-left:2px dashed color-mix(in srgb,var(--tt-oracle-muted) 65%,var(--tt-line));background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted)}
.tt-evo-diff-new{border-left:3px solid var(--tt-evo-accent);background:color-mix(in srgb,var(--tt-evo-accent) 7%,transparent);color:var(--tt-text);white-space:pre-wrap}
.tt-evo-diff-new.is-clear{border-left-color:var(--tt-evo-danger);background:color-mix(in srgb,var(--tt-evo-danger) 6%,transparent);color:var(--tt-oracle-muted);font-style:italic}
.tt-evo-diff-lbl{flex:none;font-size:var(--evo-fs-meta);font-weight:700;color:var(--tt-oracle-muted);padding-top:1px}
.tt-evo-diff-new .tt-evo-diff-lbl{color:var(--tt-evo-accent)}
.tt-evo-diff-new.is-clear .tt-evo-diff-lbl{color:var(--tt-evo-danger);font-style:normal}
.tt-evo-diff-body{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:2px}
.tt-evo-diff-txt{flex:1;min-width:0;width:100%;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-evo-diff-txt.is-clamped{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.tt-evo-diff-more{min-height:24px!important;height:24px!important;padding:0!important;font-size:12px!important}

/* Inline Patch Section Editor */
.tt-evo-inline-editor{display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:var(--evo-r-ctl);background:var(--tt-oracle-subtle)}
.tt-evo-inline-ta{box-sizing:border-box;width:100%;min-height:92px;max-height:276px;padding:8px 10px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-ctl);background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:var(--evo-fs-body);line-height:1.65;resize:none;overflow-y:auto}
.tt-evo-inline-ta:focus{outline:none;border-color:var(--tt-evo-accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--tt-evo-accent) 26%,transparent)}
.tt-evo-inline-err{display:flex;align-items:flex-start;gap:5px;color:var(--tt-evo-danger);font-size:12px;font-weight:600;line-height:1.4}
.tt-evo-inline-acts{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:12px}
.tt-evo-inline-reset{padding:0 4px!important;font-size:12px!important}

.tt-evo-asset-prev-btn{flex:none;font-size:12px!important;padding:0 6px!important}
.tt-evo-asset-prev-btn .tt-evo-ico-svg{width:14px;height:14px}
.tt-evo-asset-note{color:var(--tt-oracle-muted);font-size:12px;line-height:1.45}
.tt-evo-asset-preview{padding:7px 10px;border-radius:var(--evo-r-ctl);background:var(--tt-oracle-subtle);color:var(--tt-text);font-size:var(--evo-fs-ctl);line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}

/* Natural-Flow Single-Row 48px Patch Footer (never sticky, never wraps) */
.tt-evo-patch-foot{box-sizing:border-box;position:static;display:flex;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:8px;min-height:48px;height:48px;padding:6px 12px;border-top:var(--tt-evo-bw) solid var(--tt-line);background:var(--tt-oracle-raised)}
.tt-evo-patch-foot-actions{display:flex;flex:none;flex-wrap:nowrap;align-items:center;justify-content:flex-end;gap:6px}
.tt-evo-foot-hint{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tt-oracle-muted);font-size:var(--evo-fs-ctl)}
.tt-evo-foot-hint.is-danger{color:var(--tt-evo-danger);font-weight:600}
.tt-evo-apply-btn{min-width:96px;height:var(--evo-h-md)!important;min-height:var(--evo-h-md)!important;padding:0 14px!important}
.tt-evo-foot-mark-btn{height:var(--evo-h-md)!important;min-height:var(--evo-h-md)!important}

.tt-evo-applied{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 10px;min-height:40px;padding:7px 12px;border:0;border-left:3px solid var(--tt-evo-ok);border-radius:0 10px 10px 0;background:color-mix(in srgb,var(--tt-evo-ok) 9%,var(--tt-oracle-raised));font-size:13px}
.tt-evo-applied-text{display:inline-flex;align-items:center;gap:6px;flex:1 1 180px;min-width:0;color:var(--tt-evo-ok);font-weight:650;line-height:1.4}
.tt-evo-applied-actions{display:flex;flex:none;align-items:center;gap:6px}
.tt-evo-applied.is-past{border-left-color:var(--tt-line);background:var(--tt-oracle-subtle)}
.tt-evo-applied.is-past .tt-evo-applied-text{color:var(--tt-oracle-muted);font-weight:500}
.tt-evo-applied.is-warn{border-left-color:var(--tt-evo-warn);background:color-mix(in srgb,var(--tt-evo-warn) 10%,var(--tt-oracle-raised))}
.tt-evo-applied.is-warn .tt-evo-applied-text{color:var(--tt-evo-warn);font-weight:650}

/* Cards Library: >=1024px Dual-Pane [240px list][detail max-width 760]; <1024px Single-Row 38px Strip + Filter + Search */
.tt-evo-cards-page{gap:6px;overflow:hidden}
.tt-evo-cards-narrow-bar{display:none;flex:none;flex-direction:column;gap:0;position:relative;z-index:12;min-height:38px;padding:2px 0}
.tt-evo-cards-narrow-row{display:flex;align-items:center;gap:6px;min-height:36px}
.tt-evo-cards-strip-wrap{flex:1;min-width:0;position:relative;overflow:hidden}
.tt-evo-cards-strip-empty{color:var(--tt-oracle-muted);font-size:12.5px;line-height:32px;padding:0 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tt-evo-cards-narrow-acts{display:flex;flex:none;align-items:center;gap:5px}
.tt-evo-cat-filter-wrap{position:relative;flex:none}
.tt-evo-filter-btn,.tt-evo-search-btn{position:relative;width:34px!important;min-width:34px!important;height:34px!important;min-height:34px!important;padding:0!important}
.tt-evo-filter-btn.is-filtered{border-color:var(--tt-evo-accent)!important;color:var(--tt-evo-accent)!important}
.tt-evo-filter-dot{position:absolute;top:5px;right:5px;width:6px;height:6px;border-radius:999px;background:var(--tt-evo-accent);pointer-events:none}
.tt-evo-cat-menu{position:absolute;top:calc(100% + 4px);right:0;min-width:156px;max-width:min(240px,calc(100vw - 24px));z-index:26;display:flex;flex-direction:column;gap:2px;padding:4px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-raised);box-shadow:var(--tt-evo-shadow)}
.tt-evo-cat-opt{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:36px!important;height:36px;padding:0 10px!important;border:0!important;border-radius:7px!important;background:transparent!important;color:var(--tt-text)!important;font-size:13px!important;font-weight:500!important;text-align:left}
.tt-evo-cat-opt:hover{background:var(--tt-oracle-subtle)!important}
.tt-evo-cat-opt.is-on{background:color-mix(in srgb,var(--tt-evo-accent) 14%,transparent)!important;color:var(--tt-evo-accent)!important;font-weight:650!important}
.tt-evo-cat-opt-cnt{color:var(--tt-oracle-muted);font-size:12px}
.tt-evo-cat-opt.is-on .tt-evo-cat-opt-cnt{color:var(--tt-evo-accent)}
.tt-evo-cards-narrow-search{width:100%;height:36px;min-height:36px}
.tt-evo-cards-narrow-search .tt-evo-cards-search{height:36px;min-height:36px;padding-right:34px}
.tt-evo-search-clear{position:absolute;right:2px;top:50%;transform:translateY(-50%);width:30px!important;min-width:30px!important;height:30px!important;min-height:30px!important}

.tt-evo-cards-wide-bar{display:flex;flex:none;align-items:center;gap:8px;padding:2px 0 4px}
.tt-evo-cat-strip{display:flex;flex:1 1 240px;min-width:0;gap:5px;overflow-x:auto;scrollbar-width:none;padding:1px 0}
.tt-evo-cat-strip::-webkit-scrollbar{display:none}
.tt-evo-cards-wide-bar .tt-evo-search-wrap{flex:0 1 220px;min-width:150px}

/* Shared Horizontal Capsule Strip (Cards & Templates <1024px) */
.tt-evo-cards-strip{display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 16px 2px 1px;-webkit-mask-image:linear-gradient(to right,#000 calc(100% - 16px),transparent);mask-image:linear-gradient(to right,#000 calc(100% - 16px),transparent)}
.tt-evo-cards-strip::-webkit-scrollbar{display:none}
.tt-evo-pill{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:var(--evo-h-sm)!important;height:var(--evo-h-sm);padding:0 11px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:999px!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important;font-size:var(--evo-fs-ctl)!important;font-weight:550!important;white-space:nowrap}
.tt-evo-pill.is-on{border-color:var(--tt-evo-accent)!important;background:var(--tt-evo-accent)!important;color:var(--tt-evo-on-accent)!important;font-weight:650!important}
.tt-evo-pill.is-off{color:var(--tt-oracle-muted)!important}
.tt-evo-pill.is-on.is-off{color:var(--tt-evo-on-accent)!important}
.tt-evo-pill-dot{box-sizing:border-box;width:6px;height:6px;border-radius:999px;background:var(--tt-evo-ok);flex:none}
.tt-evo-pill.is-off .tt-evo-pill-dot{background:transparent;border:1.5px solid var(--tt-oracle-muted)}
.tt-evo-pill.is-on .tt-evo-pill-dot{background:var(--tt-evo-on-accent);border-color:var(--tt-evo-on-accent)}
.tt-evo-pill.is-on.is-off .tt-evo-pill-dot{background:transparent;border:1.5px solid var(--tt-evo-on-accent)}
.tt-evo-pill-add{border-style:dashed!important;color:var(--tt-evo-accent)!important;border-color:color-mix(in srgb,var(--tt-evo-accent) 52%,var(--tt-line))!important}

.tt-evo-cards-split{flex:1;min-height:0;display:grid;grid-template-columns:240px minmax(0,1fr);border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-card);overflow:hidden;background:var(--tt-oracle-surface)}
.tt-evo-cards-list-scroll{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:8px;border-right:var(--tt-evo-bw) solid var(--tt-line);display:flex;flex-direction:column;gap:6px;background:var(--tt-oracle-page)}
.tt-evo-card-detail-scroll{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:12px 14px;background:var(--tt-oracle-surface)}
.tt-evo-card-detail-inner{width:100%;max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:10px}
.tt-evo-narrow-notes{display:none;flex-direction:column;gap:6px}

.tt-evo-status-dot{box-sizing:border-box;width:6px;height:6px;border-radius:999px;background:var(--tt-evo-ok);flex:none}
.tt-evo-status-dot.is-off{background:transparent;border:1.5px solid var(--tt-oracle-muted)}
.tt-evo-status-ind{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;color:var(--tt-evo-ok);flex:none;white-space:nowrap}
.tt-evo-status-ind.is-off{color:var(--tt-oracle-muted)}
.tt-evo-status-ind.is-off .tt-evo-status-dot{background:transparent;border:1.5px solid var(--tt-oracle-muted)}

.tt-evo-citem{display:flex;flex-direction:column;gap:4px;width:100%;min-height:52px;padding:8px 10px!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:10px!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important;text-align:left}
.tt-evo-citem:hover{background:var(--tt-oracle-subtle)!important}
.tt-evo-citem.is-on{border-color:var(--tt-evo-accent)!important;background:color-mix(in srgb,var(--tt-evo-accent) 11%,var(--tt-oracle-raised))!important}
.tt-evo-citem.is-off strong{color:var(--tt-oracle-muted)}
.tt-evo-citem-top{display:flex;align-items:center;gap:6px;width:100%;min-width:0}
.tt-evo-citem-top strong{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:650}
.tt-evo-citem-sub{width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tt-oracle-muted);font-size:12px}

.tt-evo-detail-card{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-card);background:var(--tt-oracle-raised)}
.tt-evo-detail-head{display:flex;flex-wrap:nowrap;align-items:center;gap:7px;min-height:32px}
.tt-evo-detail-head h3{margin:0;font-size:var(--evo-fs-h);font-weight:700;line-height:1.3;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-detail-more{margin-left:auto;flex:none}
.tt-evo-deact-note{padding:4px 0 2px;color:var(--tt-oracle-muted);font-size:12px;line-height:1.45}

.tt-evo-trig-box{display:flex;flex-direction:column;gap:8px}
.tt-evo-trig-summary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:32px;font-size:var(--evo-fs-ctl);color:var(--tt-oracle-muted)}
.tt-evo-trig-text{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-trig-text strong{color:var(--tt-text);font-weight:650}
.tt-evo-trig-edit-btn.is-active{background:color-mix(in srgb,var(--tt-evo-accent) 14%,transparent)!important;color:var(--tt-evo-accent)!important}
.tt-evo-trig-editor{display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:10px;background:var(--tt-oracle-subtle)}
.tt-evo-trig-grid{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;grid-template-areas:"strat keys depth acts";align-items:center;gap:8px}
.tt-evo-trig-strat-area{grid-area:strat;display:inline-flex;align-items:center;gap:6px;min-width:0}
.tt-evo-trig-seg{height:var(--evo-h-md);min-height:var(--evo-h-md);background:var(--tt-oracle-raised)}
.tt-evo-trig-seg button{height:34px!important;min-height:34px!important;padding:0 10px!important;font-size:12px!important}
.tt-evo-trig-depth-wrap{grid-area:depth;display:inline-flex;align-items:center;gap:5px;color:var(--tt-oracle-muted);font-size:var(--evo-fs-ctl);font-weight:600;justify-self:end}
.tt-evo-trig-depth{width:56px!important;height:var(--evo-h-md)!important;min-height:var(--evo-h-md)!important;background:var(--tt-oracle-raised)}
.tt-evo-trig-keys{grid-area:keys;width:100%;height:var(--evo-h-md)!important;min-height:var(--evo-h-md)!important;background:var(--tt-oracle-raised)}
.tt-evo-trig-hint{grid-area:hint;display:none;color:var(--tt-oracle-muted);font-size:12px;line-height:1.35}
.tt-evo-trig-acts{grid-area:acts;display:inline-flex;align-items:center;gap:6px;justify-self:end}
.tt-evo-trig-note{color:var(--tt-oracle-muted);font-size:12px;line-height:1.45}
.tt-evo-trig-note.is-warn{color:var(--tt-evo-warn)}

.tt-evo-origin-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:32px;padding:6px 0 0;margin-top:2px;border-top:var(--tt-evo-bw) solid var(--tt-line);font-size:var(--evo-fs-ctl)}
.tt-evo-origin-txt{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tt-oracle-muted)}
.tt-evo-origin-txt strong{color:var(--tt-text);font-weight:600}
.tt-evo-origin-act{padding:0 4px!important;gap:2px}
.tt-evo-ico-xs{width:14px;height:14px}

/* Mounted Formal Assets Card: L1 card with divider-separated compact 2-row items (<=72px narrow) */
.tt-evo-mounted-card{display:flex;flex-direction:column;gap:4px;padding:10px 14px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-card);background:var(--tt-oracle-raised)}
.tt-evo-mounted-head{display:flex;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:8px;min-height:32px}
.tt-evo-mounted-title{display:inline-flex;align-items:center;gap:6px;min-width:0;color:var(--tt-text);flex-wrap:wrap}
.tt-evo-mounted-title strong{font-size:var(--evo-fs-title);font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tt-evo-mounted-cap{color:var(--tt-oracle-muted);font-size:12px;font-weight:600;white-space:nowrap}
.tt-evo-mounted-cap.is-near{color:var(--tt-evo-warn)}
.tt-evo-mounted-cap.is-full{color:var(--tt-evo-danger)}
.tt-evo-mounted-warn{display:flex;align-items:flex-start;gap:6px;padding:6px 9px;border-radius:8px;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-warn) 38%,var(--tt-line));background:color-mix(in srgb,var(--tt-evo-warn) 9%,transparent);color:var(--tt-evo-warn);font-size:12px;line-height:1.45}
.tt-evo-mounted-warn .tt-evo-ico-svg{flex:none;margin-top:1px}
.tt-evo-mounted-list{display:flex;flex-direction:column;gap:0}
.tt-evo-mnt-row{display:flex;flex-direction:column;gap:2px;padding:6px 0;border-top:var(--tt-evo-bw) solid var(--tt-line)}
.tt-evo-mnt-row:first-child{border-top:0;padding-top:2px}
.tt-evo-mnt-row:last-child{padding-bottom:2px}
.tt-evo-mnt-row.is-paused .tt-evo-mnt-name{color:var(--tt-oracle-muted)}
.tt-evo-mnt-top{display:flex;flex-wrap:nowrap;align-items:center;gap:6px;min-height:32px}
.tt-evo-mnt-name{min-width:0;font-size:14px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-mnt-acts{margin-left:auto;display:flex;flex:none;flex-wrap:nowrap;align-items:center;gap:4px}
.tt-evo-mnt-switch{display:inline-flex;align-items:center;gap:5px;min-height:32px;padding:0 2px;cursor:pointer;flex:none}
.tt-evo-mnt-switch-lbl{color:var(--tt-oracle-muted);font-size:12px;font-weight:600;white-space:nowrap}
.tt-evo-mnt-sub{display:flex;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:6px;min-height:24px}
.tt-evo-mnt-meta-group{display:flex;align-items:center;gap:6px;min-width:0;flex:1;overflow:hidden}
.tt-evo-mnt-meta{color:var(--tt-oracle-muted);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tt-evo-mnt-stale-btn{height:24px!important;min-height:24px!important;padding:0 4px!important;font-size:12px!important;color:var(--tt-evo-warn)!important;flex:none}
.tt-evo-mnt-preview-btn{height:24px!important;min-height:24px!important;padding:0 4px!important;font-size:12px!important;flex:none}
.tt-evo-mnt-empty{padding:4px 0 2px;color:var(--tt-oracle-muted);font-size:12.5px;line-height:1.5}

/* Section Cards: Uniform 36px single-row header, 40px collapsed empty section bar */
.tt-evo-sec-card{display:flex;flex-direction:column;gap:6px;padding:8px 14px 12px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-card);background:var(--tt-oracle-raised)}
.tt-evo-sec-card.is-locked{border-color:var(--tt-line)}
.tt-evo-sec-card-head{display:flex;flex-wrap:nowrap;align-items:center;gap:6px;height:36px;min-height:36px}
.tt-evo-sec-accent-bar{width:3px;height:14px;border-radius:2px;background:var(--tt-evo-accent);flex:none}
.tt-evo-sec-lock-lead{display:inline-flex;align-items:center;justify-content:center;width:15px;height:15px;color:var(--tt-oracle-muted);flex:none}
.tt-evo-sec-lock-lead .tt-evo-ico-svg{width:15px;height:15px}
.tt-evo-sec-card-title{font-size:var(--evo-fs-title);font-weight:650;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tt-text)}
.tt-evo-sec-card-mode{color:var(--tt-oracle-muted);font-size:12px;flex:none;white-space:nowrap}
.tt-evo-sec-card-acts{margin-left:auto;display:flex;flex:none;align-items:center;gap:2px}
.tt-evo-sec-card-acts .is-locked-btn{color:var(--tt-evo-accent)!important}
.tt-evo-sec-card-acts button:disabled{opacity:.42;cursor:not-allowed}
.tt-evo-sec-card-body{font-size:var(--evo-fs-body);line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--tt-text)}
.tt-evo-sec-card-body.is-empty{color:var(--tt-oracle-muted)}

.tt-evo-sec-empty-row{display:flex;align-items:center;justify-content:space-between;gap:4px;min-height:40px;height:40px;padding:0 6px 0 10px;border-radius:10px;background:var(--tt-oracle-subtle)}
.tt-evo-sec-empty-btn{display:flex;align-items:center;gap:6px;flex:1;min-width:0;height:36px!important;min-height:36px!important;padding:0 4px!important;border:0!important;border-radius:8px!important;background:transparent!important;color:var(--tt-text)!important;font-size:var(--evo-fs-body)!important;text-align:left}
.tt-evo-sec-empty-btn:hover:not(:disabled){color:var(--tt-evo-accent)!important}
.tt-evo-sec-empty-ico{color:var(--tt-oracle-muted)}
.tt-evo-sec-empty-title{font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-sec-empty-hint{color:var(--tt-oracle-muted);font-size:12px;flex:none;white-space:nowrap}

.tt-evo-add-sec-wrap{display:flex;flex-direction:column;gap:8px}
.tt-evo-add-sec-trigger{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:40px!important;min-height:40px!important;padding:0 12px!important;border:var(--tt-evo-bw) dashed var(--tt-line)!important;border-radius:10px!important;background:transparent!important;color:var(--tt-oracle-muted)!important;font-size:13px!important;font-weight:600!important}
.tt-evo-add-sec-trigger:hover:not(:disabled){border-color:var(--tt-evo-accent)!important;color:var(--tt-evo-accent)!important;background:color-mix(in srgb,var(--tt-evo-accent) 6%,transparent)!important}
.tt-evo-add-sec-box{display:flex;flex-direction:column;gap:8px;padding:10px 12px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-subtle)}
.tt-evo-add-sec-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tt-evo-add-sec-head strong{font-size:12.5px;font-weight:650;color:var(--tt-text)}
.tt-evo-add-sec-close{display:inline-flex;align-items:center;justify-content:center;gap:3px;height:28px!important;min-height:28px!important;padding:0 8px!important;border:0!important;border-radius:7px!important;background:transparent!important;color:var(--tt-oracle-muted)!important;font-size:12px!important;font-weight:600!important}
.tt-evo-add-sec-close:hover:not(:disabled){background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important}
.tt-evo-add-sec-custom-row{display:flex;align-items:center;gap:6px;flex-wrap:nowrap}
.tt-evo-add-sec-custom-row .tt-evo-flex-inp{flex:1 1 auto;min-width:0;background:var(--tt-oracle-raised)}
.tt-evo-add-sec-custom-row .tt-choice{width:120px!important;flex:0 0 120px;min-width:108px}
.tt-evo-add-sec-custom-row .tt-choice-trigger{height:var(--evo-h-md)!important;min-height:var(--evo-h-md)!important;background:var(--tt-oracle-raised)!important}
.tt-evo-add-sec-mode{width:120px;flex:0 0 120px;background:var(--tt-oracle-raised)}
.tt-evo-add-sec-submit{width:36px!important;min-width:36px!important;height:36px!important;min-height:36px!important;padding:0!important;flex:none}
.tt-evo-mode-hint{color:var(--tt-oracle-muted);font-size:12px;line-height:1.4;margin-top:-2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

.tt-evo-cards-empty{display:flex;flex-direction:column;align-items:center;gap:8px;padding:30px 16px;border:var(--tt-evo-bw) dashed var(--tt-line);border-radius:var(--evo-r-card);text-align:center;color:var(--tt-oracle-muted)}
.tt-evo-cards-empty strong{display:block;color:var(--tt-text);font-size:14px}
.tt-evo-cards-empty p{margin:0;font-size:12.5px;line-height:1.55}
.tt-evo-detail-empty{margin:auto 0}
.tt-evo-unsupported-note{padding:8px 10px;border-radius:9px;background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted);font-size:12px}

/* Settings: Keep both oracle-workspace and evo-root active */
.tt-oracle-settings.tt-evolution{container-type:inline-size;container-name:evo-root oracle-workspace}
.tt-evo-nav-ico-btn{display:inline-flex;align-items:center;justify-content:center;flex:none;width:34px!important;min-width:34px!important;height:34px!important;min-height:34px!important;padding:0!important;border:var(--tt-evo-bw) solid var(--tt-line)!important;border-radius:var(--evo-r-ctl)!important;background:var(--tt-oracle-raised)!important;color:var(--tt-text)!important}
.tt-evo-nav-ico-btn:hover:not(:disabled){background:var(--tt-oracle-subtle)!important;border-color:var(--tt-evo-accent)!important;color:var(--tt-evo-accent)!important}
.tt-evo-nav-ico-btn.is-spinning .tt-evo-ico-svg svg{animation:tt-evo-spin 1s linear infinite}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-nav-ico-btn.is-spinning .tt-evo-ico-svg svg{animation:none}
@media(prefers-reduced-motion:reduce){.tt-evo-nav-ico-btn.is-spinning .tt-evo-ico-svg svg{animation:none}}

.tt-evo-accent-outline-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;flex:none;min-height:var(--evo-h-sm)!important;height:var(--evo-h-sm);padding:0 11px!important;border:var(--tt-evo-bw) solid var(--tt-evo-accent)!important;border-radius:var(--evo-r-ctl)!important;background:transparent!important;color:var(--tt-evo-accent)!important;font-size:var(--evo-fs-ctl)!important;font-weight:650!important;line-height:1.2;white-space:nowrap}
.tt-evo-accent-outline-btn:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-accent) 10%,transparent)!important}
.tt-evo-ico-tag{display:inline-flex;align-items:center;gap:4px}
.tt-evo-link-btn.is-danger{color:var(--tt-evo-danger)!important}
.tt-evo-link-btn.is-danger:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-danger) 10%,transparent)!important}
.tt-evo-ta{box-sizing:border-box;width:100%;min-width:0;padding:8px 10px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-ctl);background:var(--tt-oracle-page);color:var(--tt-text);font:inherit;font-size:13px;line-height:1.6;overflow-y:auto;resize:none}
.tt-evo-ta:focus{outline:none;border-color:var(--tt-evo-accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--tt-evo-accent) 26%,transparent)}
.tt-evo-ta:disabled{opacity:.62;cursor:not-allowed}

/* Underline subtabs (single solid-fill tab stays on top navbar; subtabs use 2px bottom bar) */
.tt-oracle-settings.tt-evolution .tt-prompt-tabs{display:flex;align-items:stretch;gap:2px;flex:none;width:100%;height:36px;min-height:36px;margin:0;padding:0;border:0;border-bottom:var(--tt-evo-bw) solid var(--tt-line);border-radius:0;background:transparent;overflow-x:auto;overflow-y:hidden;scrollbar-width:none}
.tt-oracle-settings.tt-evolution .tt-prompt-tabs::-webkit-scrollbar{display:none}
.tt-oracle-settings.tt-evolution .tt-prompt-tabs button{position:relative;flex:1 0 auto;display:inline-flex;align-items:center;justify-content:center;gap:0;min-width:max-content;height:36px;min-height:36px;padding:0 10px;border:0;border-bottom:2px solid transparent;border-radius:0;background:transparent!important;color:var(--tt-oracle-muted);font-size:12.5px;font-weight:550;line-height:1.2;white-space:nowrap;outline:none!important}
.tt-oracle-settings.tt-evolution .tt-prompt-tabs button:hover:not(.active){color:var(--tt-text)}
.tt-oracle-settings.tt-evolution .tt-prompt-tabs button.active{color:var(--tt-evo-accent);font-weight:650;border-bottom-color:var(--tt-evo-accent)}
.tt-oracle-settings.tt-evolution .tt-prompt-tabs button:focus-visible{outline:2px solid var(--tt-evo-accent)!important;outline-offset:-3px;border-radius:4px}
.tt-oracle-settings.tt-evolution .tt-prompt-tabs .tt-prompt-tab-dot{background:var(--tt-evo-warn);margin-left:4px;align-self:flex-start;margin-top:8px}

/* Uniform scroll container across all 4 settings subtabs (symmetric gutters, zero horizontal jump) */
.tt-oracle-settings.tt-evolution .tt-evo-set-scroll{display:block;width:100%;min-width:0;min-height:0;flex:1;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;padding:12px 2px 18px;scrollbar-gutter:stable both-edges;scrollbar-width:thin;touch-action:pan-y}
.tt-oracle-settings.tt-evolution .tt-evo-set-scroll>.tt-evo-sources{width:100%;max-width:760px;margin-inline:auto}
.tt-oracle-settings.tt-evolution .tt-evo-set-scroll>.tt-evo-tpl-page{width:100%;max-width:1016px;margin-inline:auto}
.tt-oracle-settings.tt-evolution .tt-evo-set-scroll>.tt-evo-prompt-page{width:100%;max-width:1036px;margin-inline:auto}

/* Subtab 1: Sources & Formal Assets */
.tt-evo-sources{display:flex;flex-direction:column;gap:12px;min-width:0}
.tt-evo-settings-top-slot{display:flex;flex-direction:column;gap:12px;min-width:0}
.tt-oracle-settings.tt-evolution .tt-evo-set-card,
.tt-oracle-settings.tt-evolution .tt-evo-lore-card{display:flex;flex-direction:column;gap:12px;padding:14px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-card);background:var(--tt-oracle-raised)}
.tt-evo-set-stack{display:flex;flex-direction:column;gap:10px}
.tt-evo-set-block{display:flex;flex-direction:column;gap:7px}
.tt-evo-set-lbl{color:var(--tt-oracle-muted);font-size:12px;font-weight:650}
.tt-evo-set-divider{height:0;border-top:var(--tt-evo-bw) solid var(--tt-line);margin:2px 0}
.tt-evo-set-toggle-row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.tt-evo-set-toggle-row>div{display:flex;flex-direction:column;gap:2px;min-width:0}
.tt-evo-set-toggle-row strong{font-size:13.5px;font-weight:650;line-height:1.35}
.tt-evo-set-toggle-row small{color:var(--tt-oracle-muted);font-size:12px;line-height:1.45}

/* Multi-select check pills: clean plain text when unchecked, centered checkmark + accent fill when selected */
.tt-evo-cap-check{gap:5px;font-weight:600!important;border-width:var(--tt-evo-bw)!important;padding:0 11px!important}
.tt-evo-cap-check.is-on{font-weight:600!important;border-width:var(--tt-evo-bw)!important}
.tt-evo-cap-ico{display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;flex:none}
.tt-evo-cap-ico .tt-evo-ico-svg{width:14px;height:14px}
.tt-evo-cap-lbl{line-height:1.2}
.tt-evo-cap-cnt{color:var(--tt-oracle-muted);font-size:11.5px;font-weight:500;margin-left:1px}
.tt-evo-cap-check.is-on .tt-evo-cap-cnt{color:var(--tt-evo-accent);opacity:.85}

.tt-evo-sec-pref-bar{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px}
.tt-evo-sec-override-box{display:flex;flex-direction:column;gap:8px;padding:10px 12px;border:0;border-radius:10px;background:var(--tt-oracle-subtle)}
.tt-evo-sec-pref-group{display:flex;flex-direction:column;gap:5px}
.tt-evo-sec-pref-tpl{font-size:12px;color:var(--tt-oracle-muted);font-weight:650}

.tt-evo-asset-prov-block{display:flex;flex-direction:column;gap:8px}
.tt-evo-asset-prov-head{min-height:32px}
.tt-evo-asset-prov-title{display:inline-flex!important;flex-direction:row!important;flex-wrap:wrap;align-items:center;gap:6px 8px;min-width:0}
.tt-evo-asset-cat-row,.tt-evo-asset-pool-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px}
.tt-evo-asset-lbl{color:var(--tt-oracle-muted);font-size:12px;font-weight:600;white-space:nowrap}
.tt-evo-roll-ctrl{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px}
.tt-oracle-settings.tt-evolution .tt-prompt-business-card .tt-evo-roll-num{width:64px;height:36px!important;min-height:36px!important;padding:0 8px!important;background:var(--tt-oracle-page);border-radius:var(--evo-r-ctl)}
.tt-evo-roll-btn{height:36px!important;min-height:36px!important}

/* Advanced Headers Fold inside Assets Card (L2 subtle surface, auto-grow textareas) */
.tt-evo-headers-details{border-top:var(--tt-evo-bw) solid var(--tt-line);padding-top:8px}
.tt-evo-headers-summary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:34px;cursor:pointer;font-size:12.5px;font-weight:600;color:var(--tt-text);list-style:none}
.tt-evo-headers-summary::-webkit-details-marker{display:none}
.tt-evo-headers-sum-lbl{display:inline-flex;align-items:center;min-width:0}
.tt-evo-headers-sum-right{display:inline-flex;align-items:center;gap:6px;flex:none}
.tt-evo-fold-chev{display:inline-flex;align-items:center;justify-content:center;color:var(--tt-oracle-muted);transition:transform .12s ease}
.tt-evo-fold-chev .tt-evo-ico-svg{width:15px;height:15px}
.tt-evo-headers-details[open] .tt-evo-fold-chev{transform:rotate(180deg)}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-fold-chev{transition:none}
.tt-evo-headers-body{display:flex;flex-direction:column;gap:8px;margin-top:8px;padding:10px 12px;border-radius:10px;background:var(--tt-oracle-subtle)}
.tt-evo-headers-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 10px;font-size:12px}
.tt-evo-hdr-field{display:flex;flex-direction:column;gap:4px}
.tt-evo-hdr-field>span{color:var(--tt-oracle-muted);font-size:12px;font-weight:600}
.tt-evo-hdr-ta{min-height:72px;max-height:200px;background:var(--tt-oracle-raised)}
.tt-evo-inline-save-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-accent) 46%,var(--tt-line));border-radius:9px;background:var(--tt-oracle-raised);font-size:12.5px;color:var(--tt-evo-accent);font-weight:600}
.tt-evo-inline-save-acts{display:flex;align-items:center;gap:6px}
.tt-evo-hdr-saved-hint{display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:8px;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-ok) 36%,var(--tt-line));background:color-mix(in srgb,var(--tt-evo-ok) 9%,transparent);color:var(--tt-evo-ok);font-size:12px;font-weight:600}

/* Reference Lore Card (explicit horizontal 36px book select row) */
.tt-oracle-settings.tt-evolution .tt-prompt-business-card>header.tt-evo-lore-head{display:flex;flex-direction:row;flex-wrap:nowrap;align-items:flex-start;justify-content:space-between;gap:8px}
.tt-evo-lore-head>div{min-width:0;flex:1}
.tt-evo-lore-book-row{display:flex;flex-direction:row;flex-wrap:nowrap;align-items:center;gap:8px;min-width:0}
.tt-evo-lore-book-lbl{flex:none;width:40px;color:var(--tt-oracle-muted);font-size:12.5px;font-weight:600;white-space:nowrap}
.tt-evo-lore-book-row .tt-choice{flex:1 1 auto;min-width:0;width:auto!important}
.tt-oracle-settings.tt-evolution .tt-prompt-business-card .tt-evo-lore-book-sel{flex:1 1 auto;min-width:0;height:36px!important;min-height:36px!important;padding:0 10px!important}
.tt-evo-lore-book-row .tt-choice-trigger{height:36px!important;min-height:36px!important;padding:0 10px!important;border-radius:var(--evo-r-ctl)!important;background:var(--tt-oracle-page)!important;font-size:12.5px!important}

/* Subtab 2: Templates (single outer scroll, accordion sections, L2 wand zone, sticky 44px save dock) */
.tt-evo-tpl-page{display:flex;flex-direction:column;gap:10px;min-height:100%}
.tt-evo-tpl-topbar{display:flex;flex:none;align-items:center;justify-content:flex-end;gap:8px;min-height:36px}
.tt-evo-tpl-strip-row{display:none;flex:1;min-width:0}
.tt-evo-wand-cfg-btn{flex:none;height:34px!important;min-height:34px!important}
.tt-evo-tpl-split{display:grid;grid-template-columns:240px minmax(0,760px);justify-content:center;align-items:start;gap:16px}
.tt-evo-tpl-rail{position:sticky;top:0;max-height:calc(100vh - 200px);overflow-y:auto;overscroll-behavior:contain;padding:10px;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-card);display:flex;flex-direction:column;gap:6px;background:var(--tt-oracle-raised)}
.tt-evo-rail-lbl{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:2px 2px 0;color:var(--tt-oracle-muted);font-size:12px;font-weight:650}
.tt-evo-rail-lbl-gap{margin-top:6px}
.tt-evo-tpl-rail-empty{padding:10px 8px;border:var(--tt-evo-bw) dashed var(--tt-line);border-radius:9px;color:var(--tt-oracle-muted);font-size:12px;line-height:1.5}
.tt-evo-tpl-main{display:flex;flex-direction:column;gap:10px;min-width:0}
.tt-evo-tpl-main.has-dirty-dock{padding-bottom:52px}

.tt-evo-tpl-card{gap:10px;padding:14px}
.tt-evo-tpl-card-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;min-height:32px}
.tt-evo-tpl-head-main{display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex:1 1 auto;min-width:0}
.tt-evo-tpl-head-main h3{margin:0;font-size:15.5px;font-weight:700;line-height:1.3;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-tpl-head-acts{display:flex;flex-wrap:wrap;align-items:center;gap:6px;flex:none}
.tt-evo-tpl-readonly-desc{margin:0;font-size:13px;color:var(--tt-text);line-height:1.55}
.tt-evo-tpl-readonly-meta{display:flex;flex-wrap:wrap;gap:6px 14px;color:var(--tt-oracle-muted);font-size:12.5px}
.tt-evo-tpl-readonly-meta strong{color:var(--tt-text);font-weight:650}
.tt-evo-tpl-ro-list{display:flex;flex-direction:column;border-top:var(--tt-evo-bw) solid var(--tt-line);margin-top:2px}
.tt-evo-tpl-ro-row{display:flex;flex-direction:column;gap:3px;padding:10px 0;border-top:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-line) 72%,transparent)}
.tt-evo-tpl-ro-row:first-child{border-top:0}
.tt-evo-tpl-ro-row:last-child{padding-bottom:2px}
.tt-evo-tpl-ro-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tt-evo-tpl-ro-title{display:inline-flex;align-items:baseline;gap:5px;min-width:0;font-size:13.5px}
.tt-evo-tpl-ro-title strong{font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-tpl-ro-mode{color:var(--tt-oracle-muted);font-size:12px;white-space:nowrap}
.tt-evo-tpl-ro-guide{color:var(--tt-oracle-muted);font-size:12.5px;line-height:1.5;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}

/* Custom template form grid (>=480px: compact 2-row grid; <480px: single column) */
.tt-evo-tpl-form-grid{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px 14px;align-items:end}
.tt-evo-tpl-vfield{display:flex;flex-direction:column;gap:5px;min-width:0}
.tt-evo-tpl-vfield>span{color:var(--tt-oracle-muted);font-size:12px;font-weight:600}
.tt-evo-tpl-field-name{grid-column:1}
.tt-evo-tpl-field-en{grid-column:2;align-items:flex-end;cursor:pointer}
.tt-evo-tpl-en-box{display:inline-flex;align-items:center;height:var(--evo-h-md)}
.tt-evo-tpl-field-strat{grid-column:1}
.tt-evo-tpl-field-depth{grid-column:2}
.tt-evo-tpl-strat-wrap{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}
.tt-evo-tpl-strat-seg{height:36px}
.tt-evo-tpl-strat-seg button{height:34px!important;min-height:34px!important;padding:0 11px!important}
.tt-evo-tpl-depth-inp{width:72px}
.tt-evo-tpl-field-desc{grid-column:1/-1}
.tt-evo-tpl-desc-ta{min-height:56px;max-height:160px}

.tt-evo-tpl-sec-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:2px 0}
.tt-evo-tpl-sec-head strong{font-size:13.5px;font-weight:650}

/* Accordion section list (single L1 card, 56px collapsed summary rows) */
.tt-evo-tsec-list{display:flex;flex-direction:column;border:var(--tt-evo-bw) solid var(--tt-line);border-radius:var(--evo-r-card);background:var(--tt-oracle-raised);overflow:hidden}
.tt-evo-tsec-row{display:flex;flex-direction:column;border-top:var(--tt-evo-bw) solid var(--tt-line)}
.tt-evo-tsec-row:first-child{border-top:0}
.tt-evo-tsec-summary{box-sizing:border-box;display:flex;align-items:center;gap:10px;min-height:56px;padding:8px 12px;cursor:pointer;user-select:none}
.tt-evo-tsec-summary:hover{background:color-mix(in srgb,var(--tt-evo-accent) 4%,transparent)}
.tt-evo-tsec-idx{flex:none;width:18px;color:var(--tt-oracle-muted);font-size:12px;font-weight:650;font-variant-numeric:tabular-nums;text-align:center}
.tt-evo-tsec-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.tt-evo-tsec-title-line{display:flex;align-items:baseline;gap:5px;min-width:0}
.tt-evo-tsec-title-line strong{font-size:13.5px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-tsec-title-line strong.is-placeholder{color:var(--tt-oracle-muted);font-weight:500}
.tt-evo-tsec-mode-txt{color:var(--tt-oracle-muted);font-size:12px;flex:none;white-space:nowrap}
.tt-evo-tsec-preview{color:var(--tt-oracle-muted);font-size:12px;line-height:1.45;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.tt-evo-tsec-summary-right{display:flex;align-items:center;gap:8px;flex:none}
.tt-evo-tsec-chev{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;color:var(--tt-oracle-muted);transition:transform .12s ease}
.tt-evo-tsec-row.is-open .tt-evo-tsec-chev{transform:rotate(180deg);color:var(--tt-evo-accent)}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-tsec-chev{transition:none}

.tt-evo-tsec-body{display:flex;flex-direction:column;gap:10px;padding:2px 12px 12px 40px}
.tt-evo-tsec-fields{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:end}
.tt-evo-tsec-field{display:flex;flex-direction:column;gap:4px;min-width:0}
.tt-evo-tsec-field>span{color:var(--tt-oracle-muted);font-size:12px;font-weight:600}
.tt-evo-tsec-field .tt-evo-inp,
.tt-evo-tsec-field .tt-evo-sel,
.tt-evo-tsec-field .tt-choice{width:100%!important;min-width:0}
.tt-evo-tsec-field .tt-choice-trigger{height:36px!important;min-height:36px!important;padding:0 10px!important;border-radius:var(--evo-r-ctl)!important;background:var(--tt-oracle-page)!important;font-size:12.5px!important}
.tt-evo-tsec-guide-field{display:flex;flex-direction:column;gap:4px}
.tt-evo-tsec-guide-field>span{color:var(--tt-oracle-muted);font-size:12px;font-weight:600}
.tt-evo-tsec-guide{min-height:92px;max-height:260px}

/* L2 Magic Wand explicit 2-step draft block */
.tt-evo-wand-zone{display:flex;flex-direction:column;gap:6px;padding:9px 10px;border:0;border-radius:9px;background:var(--tt-oracle-subtle)}
.tt-evo-wand-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.tt-evo-wand-lbl{color:var(--tt-oracle-muted);font-size:12px;font-weight:650;white-space:nowrap;flex:none}
.tt-evo-wand-focus{flex:1 1 140px;background:var(--tt-oracle-raised)}
.tt-evo-wand-run-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;flex:none;height:36px!important;min-height:36px!important;padding:0 12px!important;border:var(--tt-evo-bw) solid var(--tt-evo-accent)!important;border-radius:var(--evo-r-ctl)!important;background:var(--tt-oracle-raised)!important;color:var(--tt-evo-accent)!important;font-size:12.5px!important;font-weight:650!important;white-space:nowrap}
.tt-evo-wand-run-btn:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-accent) 12%,var(--tt-oracle-raised))!important}
.tt-evo-wand-run-btn:disabled{opacity:.48;cursor:not-allowed}
.tt-evo-wand-run-btn.is-stop{border-color:var(--tt-evo-danger)!important;background:color-mix(in srgb,var(--tt-evo-danger) 10%,var(--tt-oracle-raised))!important;color:var(--tt-evo-danger)!important}
.tt-evo-wand-reason{color:var(--tt-oracle-muted);font-size:12px;line-height:1.4}
.tt-evo-wand-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 8px;font-size:12px}
.tt-evo-tsec-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:2px}

/* Sticky 44px save dock */
.tt-evo-save-dock{box-sizing:border-box;position:sticky;bottom:0;z-index:12;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px;margin-top:auto;padding:6px 12px;border:var(--tt-evo-bw) solid color-mix(in srgb,var(--tt-evo-accent) 44%,var(--tt-line));border-radius:10px;background:var(--tt-oracle-raised);box-shadow:var(--tt-evo-shadow)}
.tt-evo-save-dock-msg{display:inline-flex;align-items:center;gap:6px;min-width:0;color:var(--tt-evo-accent);font-size:12.5px;font-weight:650}
.tt-evo-save-dock-msg>i{width:6px;height:6px;border-radius:50%;background:var(--tt-evo-warn);flex:none}
.tt-evo-save-dock-acts{display:flex;align-items:center;gap:6px;flex:none}
.tt-evo-save-dock-acts button{height:32px!important;min-height:32px!important;padding:0 12px!important}
.tt-evo-save-dock-acts .tt-evo-primary-btn{min-width:78px}

/* Subtabs 3 & 4: Prompt Mode Switch + Native Wand Status Card */
.tt-evo-prompt-page{display:flex;flex-direction:column;gap:12px;min-width:0}
.tt-evo-prompt-mode-bar{display:flex;align-items:center}
.tt-evo-prompt-mode-seg{height:32px;background:var(--tt-oracle-raised)}
.tt-evo-prompt-mode-seg button{display:inline-flex;align-items:center;justify-content:center;gap:0;height:30px!important;min-height:30px!important;padding:0 12px!important;font-size:12px!important}
.tt-evo-prompt-mode-seg .tt-prompt-tab-dot{background:var(--tt-evo-warn);margin-left:5px}
.tt-evo-prompt-mode-seg button.is-on .tt-prompt-tab-dot{background:var(--tt-evo-on-accent)}
.tt-evo-wand-profile{background:var(--tt-oracle-raised)}
.tt-evo-wand-profile-acts{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:6px;flex:none}

/* Inline choice-select sizing inside evolution flex rows */
.tt-evo-trig-grid .tt-choice,
.tt-evo-add-sec-box .tt-choice{width:auto!important;flex:0 0 auto;min-width:118px}
.tt-evo-cards-filter-row .tt-choice{width:auto!important;flex:0 1 160px;min-width:110px}
.tt-evo-trig-grid .tt-choice-trigger,
.tt-evo-add-sec-box .tt-choice-trigger,
.tt-evo-cards-filter-row .tt-choice-trigger{min-height:36px!important;height:36px!important;padding:0 10px!important;border-radius:8px!important}

/* Section Edit Dialog / Sheet (Card Library) */
.tt-evo-edit-dialog{display:flex;flex-direction:column;gap:10px;width:min(520px,calc(100vw - 24px));max-height:calc(var(--tt-dialog-viewport-height,90vh) - 24px);padding:16px!important}
.tt-evo-edit-layer[data-presentation="sheet"]{align-items:flex-end!important;padding:0!important}
.tt-evo-edit-layer[data-presentation="sheet"] .tt-evo-edit-dialog{width:100%!important;max-width:100%!important;height:min(86dvh,var(--tt-dialog-viewport-height,90vh));max-height:min(90dvh,var(--tt-dialog-viewport-height,90vh));border-radius:16px 16px 0 0!important;border-bottom:0!important}
.tt-evo-edit-head{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:40px}
.tt-evo-edit-head h3{margin:0;font-size:15.5px;font-weight:700;line-height:1.35;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-edit-mode-wrap{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:9px;background:var(--tt-dialog-button);color:var(--tt-dialog-muted);font-size:12px;line-height:1.5}
.tt-evo-edit-mode-text{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-edit-mode-wrap.is-open .tt-evo-edit-mode-text{white-space:normal;overflow:visible}
.tt-evo-edit-mode-toggle{height:22px!important;min-height:22px!important;padding:0 4px!important;font-size:12px!important;flex:none;color:var(--tt-dialog-accent,#9a6b3b)!important}
.tt-evo-edit-fields{display:flex;flex-direction:column;min-height:0;flex:1;overflow:auto}
.tt-evo-edit-textarea{flex:0 0 auto;min-height:148px;max-height:min(46vh,340px);line-height:1.65!important;font-size:13.5px!important;resize:vertical}
.tt-evo-edit-layer[data-presentation="sheet"] .tt-evo-edit-textarea{flex:1;min-height:160px;max-height:none;resize:none}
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
.tt-evo-edit-actions button{height:36px!important;min-height:36px!important;padding:0 13px!important;border-radius:8px!important;font-size:13px!important;font-weight:600}
.tt-evo-edit-spacer{flex:1}
.tt-evo-edit-reset,.tt-evo-edit-copy{background:transparent!important;border:1px solid var(--tt-dialog-line)!important;color:var(--tt-dialog-text,inherit)!important}
.tt-evo-edit-reset{color:var(--tt-dialog-muted)!important}

/* Evolution Modals (Create Card / Origin Picker / Compare / Manual Mount) */
.tt-dialog-layer.tt-evo-modal-layer,
.tt-dialog-layer.tt-evo-edit-layer{
  --evo-r-ctl:8px;
  --evo-r-card:12px;
  --evo-r-pill:999px;
  --evo-h-sm:32px;
  --evo-h-md:36px;
  --evo-fs-ctl:12.5px;
  --tt-evo-accent:var(--tt-dialog-accent,#9a6b3b);
  --tt-evo-on-accent:var(--tt-dialog-on-accent,#fff);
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
.tt-dialog-layer.tt-evo-modal-layer[data-theme="dark"]{--tt-evo-danger:#ffaaa3;--tt-evo-warn:#eeb274}
@media(prefers-color-scheme:dark){.tt-dialog-layer.tt-evo-modal-layer[data-theme="auto"]{--tt-evo-danger:#ffaaa3;--tt-evo-warn:#eeb274}}

.tt-evo-modal{display:flex;flex-direction:column;gap:10px;width:min(640px,calc(var(--tt-host-width,100vw) - 24px),calc(100vw - 24px));max-height:calc(var(--tt-dialog-viewport-height,90vh) - 24px);padding:15px!important}
.tt-evo-create-modal{width:min(520px,calc(var(--tt-host-width,100vw) - 24px),calc(100vw - 24px))}
.tt-evo-cmp-modal{width:min(760px,calc(var(--tt-host-width,100vw) - 24px),calc(100vw - 24px));height:min(78vh,calc(var(--tt-dialog-viewport-height,90vh) - 28px))}
.tt-evo-modal-head{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:36px}
.tt-evo-modal-head h3{margin:0;font-size:15.5px;font-weight:700;line-height:1.35;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-modal-close{flex:none;width:32px!important;min-width:32px!important;height:32px!important;min-height:32px!important;padding:0!important}
.tt-evo-modal-body{display:flex;flex-direction:column;gap:10px;min-height:0;flex:1;overflow-y:auto;overscroll-behavior:contain;padding:1px}
.tt-evo-cmp-body{overflow:hidden;padding:0}
.tt-evo-modal-actions{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:2px!important}
.tt-evo-modal-actions button{height:36px!important;min-height:36px!important;padding:0 14px!important;border-radius:8px!important;font-size:13px!important;font-weight:600}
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
.tt-evo-pick-list{display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;overscroll-behavior:contain;padding-right:2px}
.tt-evo-pick-list-compact{max-height:190px}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-pick-item{display:flex;flex-direction:column;gap:3px;width:100%;min-height:44px;padding:7px 10px!important;border:var(--tt-evo-bw) solid var(--tt-dialog-line)!important;border-radius:9px!important;background:var(--tt-dialog-bg)!important;color:var(--tt-dialog-text,inherit)!important;text-align:left}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-origin-item{flex-direction:row!important;align-items:center!important;justify-content:space-between!important;gap:8px!important}
.tt-evo-pick-main{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}
.tt-evo-pick-check{color:var(--tt-evo-accent);flex:none}
.tt-evo-pick-more{align-self:center;margin-top:4px}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-pick-item.is-on{border-color:var(--tt-evo-accent)!important;background:color-mix(in srgb,var(--tt-evo-accent) 12%,var(--tt-dialog-bg))!important;box-shadow:inset 3px 0 0 var(--tt-evo-accent)}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-cap{border:var(--tt-evo-bw) solid var(--tt-dialog-line)!important;border-radius:999px!important;background:var(--tt-dialog-bg)!important;color:var(--tt-dialog-text,inherit)!important}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-cap.is-on{border-color:var(--tt-evo-accent)!important;background:color-mix(in srgb,var(--tt-evo-accent) 16%,var(--tt-dialog-bg))!important;color:var(--tt-evo-accent)!important;font-weight:650!important}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-seg{border:var(--tt-evo-bw) solid var(--tt-dialog-line);background:var(--tt-dialog-button)}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-seg button{border:0!important;border-radius:0!important;background:transparent!important;color:var(--tt-dialog-text,inherit)!important}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-seg button+button{border-left:var(--tt-evo-bw) solid var(--tt-dialog-line)!important}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-seg button.is-on{background:var(--tt-evo-accent)!important;color:var(--tt-evo-on-accent)!important;font-weight:650!important}
.tt-evo-pick-item strong{font-size:13.5px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-pick-sub{font-size:12px;color:var(--tt-dialog-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-pick-empty{padding:16px 10px;text-align:center;color:var(--tt-dialog-muted);font-size:12.5px}
.tt-evo-pick-empty.is-err{color:var(--tt-evo-danger)}

.tt-evo-mount-top-row{gap:8px 12px}
.tt-evo-mount-filter-row{gap:8px}
.tt-evo-mount-pick-row{flex-direction:row!important;align-items:center!important;gap:8px!important}
.tt-evo-mount-pick-row.is-disabled-owner{opacity:.58;cursor:not-allowed}
.tt-evo-mount-pick-main{display:flex;flex:1;min-width:0;flex-direction:column;gap:2px}
.tt-evo-mount-pick-main>strong{font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* Compare Origin Modal: Dual Independent Scroll (>=640px) + Tabs & Split Toggle (<640px) */
.tt-evo-cmp-bar{display:none;flex:none;align-items:center;justify-content:space-between;gap:8px}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-cmp-bar .tt-evo-seg{border-radius:8px!important;overflow:hidden}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-cmp-bar .tt-evo-seg button{height:32px!important;min-height:32px!important;padding:0 12px!important;font-size:12.5px!important}
.tt-dialog-layer.tt-evo-modal-layer .tt-evo-modal .tt-evo-cmp-split-btn{height:32px!important;min-height:32px!important;padding:0 11px!important;border-radius:8px!important;font-size:12.5px!important;font-weight:600!important}
.tt-evo-cmp-split-btn.is-on{border-color:var(--tt-evo-accent)!important;color:var(--tt-evo-accent)!important;background:color-mix(in srgb,var(--tt-evo-accent) 12%,var(--tt-dialog-bg))!important}
.tt-evo-cmp-grid{display:grid;flex:1;min-height:0;grid-template-columns:1fr 1fr;gap:10px}
.tt-evo-cmp-body>.tt-evo-cmp-col{flex:1;min-height:0}
.tt-evo-cmp-col{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;border:var(--tt-evo-bw) solid var(--tt-dialog-line);border-radius:10px;background:var(--tt-dialog-button)}
.tt-evo-cmp-col-head{flex:none;display:flex;align-items:center;min-height:36px;padding:0 12px;border-bottom:var(--tt-evo-bw) solid var(--tt-dialog-line);background:var(--tt-dialog-bg);font-size:12.5px;color:var(--tt-dialog-muted);font-weight:650}
.tt-evo-cmp-col-head>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-evo-cmp-col-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:12px;padding:10px 12px}
.tt-evo-cmp-sec{display:flex;flex-direction:column;gap:4px}
.tt-evo-cmp-sec-head{display:flex;align-items:center;gap:5px;font-size:13.5px;font-weight:650;color:var(--tt-dialog-text,inherit)}
.tt-evo-cmp-lock{display:inline-flex;color:var(--tt-dialog-muted)}
.tt-evo-cmp-text{font-size:13px;line-height:1.62;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--tt-dialog-text,inherit)}
.tt-evo-cmp-text.is-empty{color:var(--tt-dialog-muted)}
.tt-evo-cmp-missing{display:flex;align-items:center;gap:6px;flex:none;padding:8px 10px;border-left:3px solid var(--tt-evo-warn);border-radius:0 9px 9px 0;background:color-mix(in srgb,var(--tt-evo-warn) 11%,transparent);color:var(--tt-evo-warn);font-size:12.5px;font-weight:600}

@media(max-width:639px){
  .tt-evo-modal-layer{align-items:flex-end!important;padding:0!important}
  .tt-evo-modal{width:100%!important;max-width:100%!important;border-radius:16px 16px 0 0!important;border-bottom:0!important}
  .tt-evo-cmp-modal{height:min(88dvh,var(--tt-dialog-viewport-height,90vh))}
  .tt-evo-cmp-bar{display:flex}
  .tt-evo-cmp-grid{grid-template-columns:minmax(0,1fr)}
  .tt-evo-cmp-grid[data-split="false"][data-side="evo"] .tt-evo-cmp-origin{display:none}
  .tt-evo-cmp-grid[data-split="false"][data-side="origin"] .tt-evo-cmp-evo{display:none}
  .tt-evo-cmp-grid[data-split="true"]{grid-template-rows:minmax(0,1fr) minmax(0,1fr)}
}

/* Medium & Wide (>=600px) settings scroll padding and wide prompt rail */
@container evo-root (min-width:600px){
  .tt-oracle-settings.tt-evolution .tt-evo-set-scroll{padding:16px 6px 20px}
}
@container evo-root (min-width:921px){
  .tt-oracle-settings.tt-evolution .tt-prompt-config-layout{grid-template-columns:260px minmax(0,1fr);gap:16px}
}

/* Medium & Narrow Breakpoint (<1024px container: tablets & floating windows) */
@container evo-root (max-width:1023px){
  .tt-evo-cards-narrow-bar{display:flex}
  .tt-evo-cards-wide-bar{display:none}
  .tt-evo-cards-split{grid-template-columns:minmax(0,1fr);border:0;border-radius:0;background:transparent}
  .tt-evo-cards-list-scroll{display:none}
  .tt-evo-card-detail-scroll{padding:4px 0 14px;background:transparent}
  .tt-evo-narrow-notes{display:flex}

  .tt-oracle-settings.tt-evolution .tt-evo-set-scroll>.tt-evo-tpl-page{max-width:760px}
  .tt-evo-tpl-topbar{justify-content:space-between}
  .tt-evo-tpl-strip-row{display:block}
  .tt-evo-tpl-split{display:block}
  .tt-evo-tpl-rail{display:none}
}

/* Narrow Breakpoint (<600px container: phones, 500px floating window, 7-inch Kaleido 3 portrait) */
@container evo-root (max-width:599px){
  .tt-evo-long{display:none}
  .tt-evo-short{display:inline}
  .tt-evo-hide-m{display:none!important}
  .tt-evo-scope-btn{width:36px;min-width:36px;padding:0!important}
  .tt-evo-scope-lbl,.tt-evo-scope-caret{display:none}
  .tt-evo-popover{left:0;right:0;width:auto;max-width:none}
  .tt-evo-banner{padding:7px 9px}
  .tt-evo-banner-actions{width:100%}
  .tt-evo-secs{padding:0 10px 6px}
  .tt-evo-patch-foot{padding:6px 10px}
  .tt-evo-detail-card{padding:10px 12px}
  .tt-evo-mounted-card{padding:10px 12px}
  .tt-evo-sec-card{padding:8px 12px 10px}
  .tt-evo-trig-grid{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"strat depth" "keys keys" "hint acts";gap:8px 6px}
  .tt-evo-trig-hint{display:block}

  .tt-evo-tsec-body{padding:2px 12px 12px}
  .tt-evo-tsec-fields{grid-template-columns:repeat(2,minmax(0,1fr))}
  .tt-evo-tsec-field-title{grid-column:1/-1}
  .tt-evo-tpl-card-head{gap:6px}
  .tt-evo-tpl-head-acts{width:100%;justify-content:flex-end}
  .tt-evo-wand-cfg-btn>span:not(.tt-evo-ico-svg){display:none}
  .tt-evo-wand-cfg-btn{min-width:34px!important;width:34px!important;padding:0!important;justify-content:center}
}

/* Uniform icon-only left tabs below 560px (zero width jumping across tab switches) */
@container evo-root (max-width:559px){
  .tt-evo-nav-tab{width:36px;min-width:36px;padding:0!important;gap:0}
  .tt-evo-nav-tab .tt-evo-nav-lbl{display:none}
  .tt-evo-nav-tab.has-count{width:auto;min-width:36px;padding:0 7px!important;gap:3px}
  .tt-evo-nav-tab.has-count .tt-evo-nav-cnt{display:inline}
}

/* Phone single-column custom template form (<480px); >=480px keeps compact 2-row grid */
@container evo-root (max-width:479px){
  .tt-evo-tpl-form-grid{grid-template-columns:minmax(0,1fr);gap:10px}
  .tt-evo-tpl-field-name,.tt-evo-tpl-field-en,.tt-evo-tpl-field-strat,.tt-evo-tpl-field-depth{grid-column:1}
  .tt-evo-tpl-field-en,.tt-evo-tpl-field-depth{flex-direction:row;align-items:center;justify-content:space-between;min-height:36px}
  .tt-evo-tpl-en-box{height:auto}
}

/* Micro-Narrow Breakpoint (<400px container: 360-399px floating window & Find N5 narrow window) */
@container evo-root (max-width:399px){
  .tt-evo-navbar .tt-oracle-picker-provider,
  .tt-evo-navbar .tt-oracle-picker-sep{display:none}
  .tt-evo-foot-hint.is-hide-xs{display:none}
  .tt-evo-patch-foot:has(.tt-evo-foot-hint.is-hide-xs){justify-content:flex-end}
  .tt-evo-add-sec-custom-row .tt-choice{width:108px!important;flex:0 0 108px;min-width:98px}
  .tt-evo-add-sec-mode{width:108px;flex:0 0 108px}
  .tt-oracle-settings.tt-evolution .tt-prompt-tabs button{padding:0 7px;font-size:12px}
}

@media(max-height:560px){
  .tt-evo-empty{padding:8px 4px;gap:6px}
  .tt-evo-banner{padding:5px 8px}
}

/* Kaleido 3 Color E-Ink (ink) Net-White Polish: zero muddy fills, clean 1.5px borders & 3px semantic left bars, no heavy inner double-boxes */
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-settings.tt-evolution .tt-prompt-tabs{background:transparent!important;border:0!important;border-bottom:1.5px solid #3a3935!important}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-settings.tt-evolution .tt-prompt-tabs button.active{background:transparent!important;color:#204e66!important;border-bottom:2px solid #204e66!important;outline:none!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-msg.assistant,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-patch,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-patch-foot,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-composer,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-popover,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-cat-menu,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-detail-card,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-sec-card,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-mounted-card,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-tsec-list,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-tpl-rail,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-save-dock,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-inline-editor,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-set-card,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-lore-card,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-wand-profile,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-applied,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-banner,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-inline-warn,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-conflict,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-incomplete,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-fail-card{
  background:#ffffff!important;
  box-shadow:none!important;
}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-msg.assistant{border:1.5px solid #3a3935}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-msg.assistant.live{border:1.5px dashed #204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-cards-strip{-webkit-mask-image:none;mask-image:none;padding-right:2px}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-composer textarea{padding:8.5px 10px!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-msg.user{border:1.5px solid #204e66;background:#ffffff!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-patch-head{background:#f0f0ec!important;border-bottom:1.5px solid #3a3935;box-shadow:none!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-diff-old{background:#f7f7f5!important;border-left:2px dashed #6b6a64;color:#454440;text-decoration:none}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-diff-new{background:#ffffff!important;border-left:3px solid #204e66;color:#141413}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-diff-new.is-clear{border-left-color:#7a2720;color:#454440}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-banner,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-mounted-warn,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-applied.is-warn{border-left:3.5px solid #6b420e}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-mounted-warn{background:#ffffff!important;border:1.5px solid #3a3935;border-left:3.5px solid #6b420e;color:#6b420e;box-shadow:none!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-hdr-saved-hint{background:#ffffff!important;border:1.5px solid #3a3935;border-left:3.5px solid #255432;color:#255432}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-mode-hint{color:#454440}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-mounted-cap{color:#454440}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-mounted-cap.is-near{color:#6b420e}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-mounted-cap.is-full{color:#7a2720}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-applied:not(.is-past):not(.is-warn){border-left:3.5px solid #255432}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-inline-warn,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-conflict,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-fail-card{border-left:3.5px solid #7a2720}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-cap.is-on:not(.tt-evo-cap-check),
#tavern-toolbox-root[data-theme="ink"] .tt-evo-scope-btn.is-open,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-citem.is-on{background:#f0f0ec!important;border-color:#204e66!important;border-width:1.5px!important;color:#141413!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-cap-check.is-on{background:#f0f0ec!important;border-color:#204e66!important;border-width:1.5px!important;color:#204e66!important;box-shadow:none!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-cb{border-color:#3a3935!important;background:#ffffff!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-cb.is-on{border-color:#204e66!important;background:#204e66!important;color:#ffffff!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-tag-soft{background:#f0f0ec!important;border:1px solid #b5b4ad!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-tag-soft.is-upd{border-color:#204e66!important;color:#204e66!important;background:#ffffff!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-tag-soft.is-new{border-color:#255432!important;color:#255432!important;background:#ffffff!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-tag-soft.is-off{border-color:#6b420e!important;color:#6b420e!important;background:#ffffff!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-sec-empty-row,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-trig-editor,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-add-sec-box,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-sec-override-box,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-headers-body,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-wand-zone,
#tavern-toolbox-root[data-theme="ink"] .tt-evo-asset-preview{background:#f0f0ec!important;border:1px solid #8a8880}
#tavern-toolbox-root[data-theme="ink"] .tt-evo-latest{box-shadow:none!important;border:1.5px solid #3a3935!important}
#tavern-toolbox-root[data-theme="ink"] .tt-evolution button:disabled{opacity:1;color:#454440!important;border-style:dashed!important}

/* High-specificity ink modal net-white override (beats late-mounted slot #19 themes.js) */
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"],
.tt-dialog-layer.tt-evo-edit-layer[data-theme="ink"]{
  --tt-dialog-bg:#ffffff;
  --tt-dialog-text:#141413;
  --tt-dialog-muted:#454440;
  --tt-dialog-field:#ffffff;
  --tt-dialog-button:#f0f0ec;
  --tt-dialog-line:#3a3935;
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
  border-width:1.5px!important;
}
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"] .tt-evo-modal .tt-evo-pick-item.is-on,
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"] .tt-evo-modal .tt-evo-cap.is-on{
  background:#f0f0ec!important;
  border-color:#204e66!important;
  border-width:1.5px!important;
  color:#141413!important;
}
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"] .tt-evo-origin-linked-bar{
  background:#f0f0ec!important;
  border-color:#204e66!important;
}
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"] .tt-evo-mounted-warn{
  background:#ffffff!important;
  border:1.5px solid #3a3935!important;
  border-left:3.5px solid #6b420e!important;
  color:#6b420e!important;
}
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"] .tt-evo-cmp-col{background:#ffffff!important}
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"] .tt-evo-cmp-col-head{background:#f0f0ec!important;color:#141413!important}
.tt-dialog-layer.tt-evo-edit-layer[data-theme="ink"] .tt-evo-edit-actions button:not(.primary),
.tt-dialog-layer.tt-evo-modal-layer[data-theme="ink"] .tt-evo-modal-actions button:not(.primary){
  border:1.5px solid #3a3935!important;
  background:#ffffff!important;
  color:#141413!important;
}
`;var Me=String.raw`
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

.tt-prompt-inline-ico{display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;flex:none}
.tt-prompt-inline-ico svg{display:block;width:100%;height:100%;pointer-events:none}
.tt-prompt-tab-lbl{min-width:0;overflow:hidden;text-overflow:ellipsis}
.tt-prompt-tab-dot{display:inline-block;width:6px;height:6px;flex:none;border-radius:50%;background:var(--prompt-accent);margin-left:4px;vertical-align:top}

/* Current profile is context, not the page's dominant card. */
.tt-prompt-profile{
  display:grid;
  grid-template-columns:minmax(0,1fr) auto;
  align-items:center;
  gap:6px 9px;
  min-width:0;
  margin:0;
  padding:8px 10px 8px 12px;
  border:1px solid color-mix(in srgb,var(--tt-line) 78%,transparent);
  border-radius:10px;
  background:color-mix(in srgb,var(--tt-card) 72%,transparent);
}
.tt-prompt-profile-current{display:flex;min-width:0;flex-direction:column;gap:2px;padding-block:1px}
.tt-prompt-profile-current>span{display:flex;min-width:0;align-items:center;gap:7px}
.tt-prompt-profile-current>span>small{flex:none;font-weight:650}
.tt-prompt-profile-current strong{display:inline-flex;align-items:center;gap:5px;min-width:0;overflow:hidden;font-size:13.5px;line-height:1.35;text-overflow:ellipsis;white-space:nowrap}
.tt-prompt-profile-current strong>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-prompt-profile-current small{min-width:0;color:var(--prompt-secondary);font-size:11px;line-height:1.35}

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
.tt-prompt-profile>button{display:inline-flex;align-items:center;gap:2px;min-height:34px;padding:4px 8px;border-color:transparent;background:transparent;color:var(--prompt-accent);font-size:12px;font-weight:650;cursor:pointer;white-space:nowrap}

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
.tt-oracle-recipe-head small,.tt-oracle-recipe-head>span{color:var(--prompt-secondary);font-size:11.5px;line-height:1.4}
.tt-oracle-recipe-head-tools{display:flex;flex:none;align-items:center;gap:8px;color:var(--prompt-secondary);font-size:11.5px;font-variant-numeric:tabular-nums}
.tt-oracle-recipe-head-state{color:var(--prompt-secondary);font-size:11.5px;font-weight:550;white-space:nowrap}
.tt-oracle-recipe-head-state.is-dirty{color:var(--prompt-warning);font-weight:650}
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
.tt-oracle-recipe-node summary header{display:grid;grid-template-columns:20px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:52px;padding:6px 10px}
.tt-oracle-recipe-index{align-self:center;color:var(--prompt-secondary);font-size:11.5px;font-variant-numeric:tabular-nums;text-align:center}
.tt-oracle-recipe-copy{display:flex!important;min-width:0;flex-direction:column;align-items:flex-start!important;gap:2px!important}
.tt-oracle-recipe-copy strong{max-width:100%;overflow:hidden;font-size:13.5px;line-height:1.35;font-weight:650;text-overflow:ellipsis;white-space:nowrap}
.tt-oracle-recipe-copy small{max-width:100%;overflow:hidden;color:var(--prompt-secondary);font-size:11.5px;line-height:1.38;text-overflow:ellipsis;white-space:nowrap}
.tt-oracle-recipe-status{max-width:100%;margin-top:1px;color:var(--prompt-secondary);font-size:11.5px;line-height:1.35;overflow-wrap:anywhere}
.tt-oracle-recipe-status.warning{color:var(--prompt-warning);font-weight:650}
.tt-oracle-recipe-status.neutral{color:var(--prompt-secondary)}
.tt-oracle-recipe-controls{display:flex;align-items:center;gap:4px;align-self:stretch}
.tt-oracle-recipe .tt-oracle-recipe-move{display:grid;width:30px;min-width:30px;height:34px;min-height:34px;place-items:center;padding:0;border-color:transparent;background:transparent;color:var(--prompt-secondary)}
.tt-oracle-recipe-move .tt-action-icon,.tt-oracle-recipe-move svg{display:block;width:15px;height:15px;pointer-events:none}
.tt-oracle-recipe-fixed{display:grid;width:36px;height:36px;place-items:center;color:var(--prompt-secondary)}
.tt-oracle-recipe-lock-ico,.tt-oracle-recipe-lock-ico svg{display:block;width:15px;height:15px}
.tt-oracle-recipe-chevron{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;color:var(--prompt-secondary);transition:transform .12s ease}
.tt-oracle-recipe-chevron svg{display:block;width:16px;height:16px;pointer-events:none}
.tt-oracle-recipe-node details[open] .tt-oracle-recipe-chevron{transform:rotate(90deg)}
.tt-oracle-recipe-toggle{position:relative;display:grid;width:36px;height:36px;place-items:center;cursor:pointer;flex:none}
.tt-oracle-recipe-toggle input{position:absolute;width:1px;height:1px;min-height:0!important;border:0;padding:0;opacity:0;pointer-events:none}
.tt-oracle-recipe-toggle span{box-sizing:border-box;position:relative;width:36px;height:20px;border:1px solid var(--tt-line);border-radius:999px;background:var(--tt-control);transition:.12s ease}
.tt-oracle-recipe-toggle span::after{content:"";position:absolute;top:50%;left:2px;width:14px;height:14px;border-radius:50%;background:var(--prompt-secondary);transform:translateY(-50%);transition:.12s ease}
.tt-oracle-recipe-toggle input:checked+span{border-color:var(--prompt-accent);background:var(--prompt-accent)}
.tt-oracle-recipe-toggle input:checked+span::after{left:calc(100% - 16px);background:var(--tt-oracle-on-accent,#fff)}
.tt-oracle-recipe-toggle input:focus-visible+span{outline:2px solid var(--prompt-accent);outline-offset:2px}
.tt-oracle-recipe-node-body{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;padding:12px;border-top:1px solid var(--tt-line);background:color-mix(in srgb,var(--tt-control) 22%,var(--tt-card))}
.tt-oracle-recipe-node-body p,.tt-oracle-recipe-node-body small{margin:0;color:var(--prompt-secondary);font-size:12px;line-height:1.55}
.tt-oracle-recipe-node-body label{display:flex;min-width:0;flex-direction:column;gap:5px;color:var(--prompt-secondary);font-size:11.5px}
.tt-oracle-recipe-node-body input,.tt-oracle-recipe-node-body select,.tt-oracle-recipe-node-body textarea{width:100%;min-width:0;min-height:36px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-control);color:var(--tt-text);padding:6px 10px;font:inherit;font-size:13px}
.tt-oracle-recipe-node-body textarea{min-height:140px;padding:9px 10px;resize:vertical;line-height:1.6}
.tt-oracle-recipe-attr-grid{display:grid;grid-template-columns:repeat(2,minmax(0,180px));gap:8px;grid-column:1/-1;align-items:end;justify-content:start}
.tt-oracle-recipe-attr-grid.is-single{grid-template-columns:minmax(0,180px)}
.tt-oracle-recipe-attr-grid.is-text{display:flex;flex-wrap:wrap;gap:8px;align-items:end}
.tt-oracle-recipe-attr-grid.is-text .tt-oracle-recipe-field-title{flex:1 1 220px;min-width:0}
.tt-oracle-recipe-attr-grid.is-text .tt-oracle-recipe-role,
.tt-oracle-recipe-attr-grid.is-text .tt-oracle-recipe-pos{flex:0 1 160px;min-width:120px}
.tt-oracle-recipe-attr-grid input,.tt-oracle-recipe-attr-grid select,.tt-oracle-recipe-attr-grid .tt-choice-trigger{height:36px!important;min-height:36px!important}
.tt-oracle-recipe-field-content,.tt-oracle-recipe-field-material{grid-column:1/-1}
.tt-oracle-recipe-option-block{display:flex;flex-direction:column;gap:3px;grid-column:1/-1}
.tt-oracle-recipe-option-row{display:flex!important;flex-direction:row!important;align-items:center;justify-content:space-between;gap:10px;min-height:36px;color:var(--tt-text)!important;font-size:12.5px!important}
.tt-oracle-recipe-option-row>span{font-weight:600;min-width:0;flex:1}
.tt-oracle-recipe-option-row>input,.tt-oracle-recipe-option-row>select,.tt-oracle-recipe-option-row>.tt-choice{width:120px!important;min-width:120px;flex:none;height:36px!important;min-height:36px!important}
.tt-oracle-recipe-option-row>.tt-choice .tt-choice-trigger{height:36px!important;min-height:36px!important}
.tt-oracle-recipe-option-toggle{display:flex!important;flex-direction:row!important;align-items:center;justify-content:space-between;gap:10px;min-height:44px;grid-column:1/-1;color:var(--tt-text)!important;font-size:12.5px!important;cursor:pointer}
.tt-oracle-recipe-option-toggle>span:first-child{font-weight:600;min-width:0;flex:1}
.tt-oracle-recipe-node-body .tt-oracle-recipe-checkbox{min-height:38px;flex-direction:row;align-items:center;cursor:pointer}
.tt-oracle-recipe-checkbox input{width:17px;height:17px;min-height:0;padding:0;accent-color:var(--prompt-accent)}
.tt-oracle-recipe-value{display:flex;min-height:28px;align-items:center;justify-content:space-between;gap:10px;grid-column:1/-1;color:var(--prompt-secondary);font-size:12px}
.tt-oracle-recipe-value strong{color:var(--tt-text);font-size:12px;font-weight:650}
.tt-oracle-recipe-option-help{display:block;margin-top:2px;color:var(--prompt-secondary);font-size:11.5px;line-height:1.45}
.tt-oracle-recipe-status-banner{padding:7px 10px;border:1px solid color-mix(in srgb,var(--tt-line) 82%,transparent);border-radius:8px;background:color-mix(in srgb,var(--tt-card) 72%,var(--tt-control));color:var(--prompt-secondary);font-size:11.5px;line-height:1.45;overflow-wrap:anywhere}
.tt-oracle-recipe-status-banner[hidden]{display:none}
.tt-oracle-recipe-status-banner.warning{border-color:color-mix(in srgb,var(--prompt-warning) 44%,var(--tt-line));border-inline-start:3px solid var(--prompt-warning);background:color-mix(in srgb,var(--prompt-warning) 9%,var(--tt-card));color:var(--prompt-warning);font-weight:650}
.tt-oracle-recipe-node-body pre,.tt-prompt-preview pre{max-height:360px;margin:0;overflow:auto;border-radius:9px;background:var(--tt-desc);padding:11px;color:var(--tt-text);font:12px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}
.tt-oracle-recipe-node-actions{display:flex;flex-wrap:wrap;gap:5px;padding-top:2px}
.tt-oracle-recipe button,.tt-oracle-recipe-detail .tt-oracle-recipe-node-actions button{min-height:36px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-control);color:var(--tt-text);padding:6px 10px;font:inherit;font-size:12px;cursor:pointer}
.tt-oracle-recipe .tt-oracle-recipe-node-actions>button,.tt-oracle-recipe-detail .tt-oracle-recipe-node-actions>button{display:flex;align-items:center;gap:6px;border-color:transparent;background:transparent;color:var(--prompt-secondary);font-weight:650}
.tt-oracle-recipe-node-actions .tt-action-icon,.tt-oracle-recipe-node-actions svg{display:block;width:16px;height:16px;pointer-events:none}
.tt-oracle-recipe button:disabled{opacity:.45;cursor:not-allowed}
.tt-oracle-recipe :focus-visible{outline:2px solid var(--prompt-accent);outline-offset:2px}
.tt-oracle-recipe-node-body button.danger,.tt-oracle-recipe-detail .tt-oracle-recipe-node-actions button.danger{color:#b4372c}
.tt-prompt-save-dock{display:grid;width:100%;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;flex:none;margin:0;padding:7px calc(var(--tt-resize-handle-size,0px) + 8px) 7px 10px;border-top:1px solid color-mix(in srgb,var(--tt-line) 68%,transparent);background:var(--tt-oracle-page,transparent);color:var(--tt-text)}
.tt-prompt-save-dock[data-dirty="false"]{display:none}
.tt-prompt-save-dock>span{display:flex;min-width:0;align-items:center;gap:6px;color:var(--prompt-secondary);font-size:12px}
.tt-prompt-save-dock>span i{display:none;width:7px;height:7px;flex:none;border-radius:50%;background:var(--prompt-warning)}
.tt-prompt-save-dock[data-dirty="true"]>span i{display:block}
.tt-prompt-save-dock>div{display:flex;gap:7px}
.tt-prompt-save-dock>div[hidden]{display:none}
.tt-prompt-save-dock button{min-height:34px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-control);color:var(--tt-text);padding:5px 11px;font:inherit;font-size:12px;font-weight:600;cursor:pointer}
.tt-prompt-save-dock button.primary{border-color:var(--prompt-accent);background:var(--prompt-accent);color:var(--tt-oracle-on-accent,#fff);font-weight:650}
.tt-prompt-save-dock button:disabled{opacity:.42;cursor:not-allowed}
.tt-oracle-recipe[data-readonly="true"] .tt-oracle-recipe-add-control{display:none}
.tt-oracle-recipe[data-readonly="true"] textarea:disabled,.tt-oracle-recipe[data-readonly="true"] input:disabled{opacity:1}
.tt-oracle-recipe-warnings{overflow:hidden;border:1px solid color-mix(in srgb,var(--prompt-warning) 42%,var(--tt-line));border-radius:10px;background:color-mix(in srgb,var(--prompt-warning) 7%,var(--tt-card))}
.tt-oracle-recipe-warnings[hidden]{display:none}
.tt-oracle-recipe-warnings>summary{display:flex;align-items:center;gap:6px;min-height:40px;padding:9px 11px;color:var(--prompt-warning);font-size:12px;font-weight:700;cursor:pointer;list-style:none}
.tt-oracle-recipe-warnings>summary::-webkit-details-marker{display:none}
.tt-oracle-recipe-warnings>div{padding:0 11px 8px}
.tt-oracle-recipe-warnings p{margin:4px 0;color:var(--tt-text);font-size:11.5px;line-height:1.5}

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

/* Actual Prompt preview: full-width container, host-isolated status classes, >=680px desktop split-pane inspector. */
.tt-prompt-preview{display:flex;width:100%;min-width:0;max-width:1160px;margin-inline:auto;flex-direction:column;gap:11px;color:var(--tt-text)}
.tt-prompt-preview>header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:3px 2px}
.tt-prompt-preview>header>div:first-child{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-prompt-preview>header strong{font-size:14px}
.tt-prompt-preview>header small{color:var(--prompt-secondary);font-size:11px}
.tt-prompt-preview-head-acts{display:inline-flex;align-items:center;gap:6px;flex:none}
.tt-prompt-preview-all-btn{display:none;cursor:pointer}
.tt-prompt-preview-all-btn.is-on{border-color:var(--prompt-accent)!important;background:color-mix(in srgb,var(--prompt-accent) 13%,var(--tt-card))!important;color:var(--prompt-accent)!important;font-weight:650}
.tt-prompt-preview-compact-head{padding:2px 0!important}
.tt-prompt-preview-compact-stats{flex-direction:row!important;flex-wrap:wrap;align-items:baseline;gap:4px 8px!important;font-variant-numeric:tabular-nums}
.tt-prompt-preview-compact-stats strong{font-size:13px!important;font-weight:650}
.tt-prompt-preview-refreshing{color:var(--prompt-accent)!important;font-weight:600}
.tt-prompt-preview.is-compact .tt-prompt-preview-head-acts>button{min-height:32px;height:32px;padding:0 10px;font-size:12px;font-weight:600;flex:none}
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
.tt-prompt-warning-list>summary{display:flex;align-items:center;gap:6px;min-height:40px;padding:9px 11px;color:var(--prompt-warning);font-size:12px;font-weight:700;cursor:pointer;list-style:none}
.tt-prompt-warning-list>summary::-webkit-details-marker{display:none}
.tt-prompt-warning-list>div{padding:0 11px 8px}
.tt-prompt-warning-list p{margin:4px 0;font-size:11.5px;line-height:1.5}
.tt-prompt-preview-workbench{display:flex;flex-direction:column;min-width:0;gap:10px}
.tt-prompt-preview-inspector{display:none}
.tt-prompt-preview-list{display:flex;overflow:hidden;flex-direction:column;border:1px solid color-mix(in srgb,var(--tt-line) 80%,transparent);border-radius:11px;background:var(--tt-card)}
.tt-prompt-preview-list>details{overflow:hidden;border-top:1px solid color-mix(in srgb,var(--tt-line) 76%,transparent);background:transparent}
.tt-prompt-preview-list>details:first-child{border-top:0}
.tt-prompt-preview-list>details.omitted{opacity:.68;background:color-mix(in srgb,var(--tt-control) 25%,transparent)}
.tt-prompt-preview-list>details.is-active{background:color-mix(in srgb,var(--prompt-accent) 9%,var(--tt-card));box-shadow:inset 3px 0 0 var(--prompt-accent)}
.tt-prompt-preview-list>details>summary{display:grid;grid-template-columns:20px minmax(0,1fr) auto 16px;align-items:center;gap:8px;min-height:52px;padding:6px 10px;list-style:none;cursor:pointer}
.tt-prompt-preview-list summary::-webkit-details-marker{display:none}
.tt-prompt-preview-index{color:var(--prompt-secondary);font-size:11.5px;font-variant-numeric:tabular-nums;text-align:center}
.tt-prompt-preview-list summary>div{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-prompt-preview-list summary strong{display:inline-flex;align-items:center;gap:5px;color:var(--tt-text);font-size:13.5px;font-weight:650;line-height:1.35;overflow-wrap:anywhere}
.tt-prompt-preview-list summary strong .tt-prompt-inline-ico{color:var(--prompt-secondary)}
.tt-prompt-preview-list>details.is-active>summary strong{color:var(--prompt-accent)}
.tt-prompt-preview-list summary small{color:var(--prompt-secondary);font-size:11.5px}
.tt-prompt-preview-list summary small.tt-prompt-warning{color:var(--prompt-warning);font-weight:600}
.tt-prompt-preview-list summary em{font-size:11.5px;font-style:normal;white-space:nowrap}
.tt-prompt-success{color:var(--prompt-success)}
.tt-prompt-warning{color:var(--prompt-warning)}
.tt-prompt-neutral{color:var(--prompt-secondary)}
.tt-prompt-chevron{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;color:var(--prompt-secondary);transition:transform .12s ease}
.tt-prompt-chevron svg{display:block;width:16px;height:16px;pointer-events:none}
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
.tt-prompt-picker-search{display:grid;grid-template-columns:minmax(0,1fr) 36px;align-items:center;gap:6px}
.tt-prompt-picker-search:has(.tt-prompt-picker-content-toggle){grid-template-columns:minmax(0,1fr) auto 36px}
.tt-prompt-picker-tools input{width:100%;min-width:0}
.tt-prompt-picker-search>input{height:36px!important;min-height:36px!important;padding:0 10px!important;font-size:13px!important;line-height:1.2}
.tt-prompt-picker-search>input::placeholder{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tt-prompt-picker-search>button{display:inline-flex;align-items:center;justify-content:center;width:36px!important;min-width:36px!important;height:36px!important;min-height:36px!important;padding:0!important;line-height:1}
.tt-prompt-picker-search>button svg{display:block;width:16px;height:16px;pointer-events:none}
.tt-prompt-picker-content-toggle{position:relative;box-sizing:border-box;display:inline-flex;align-items:center;gap:5px;height:36px!important;min-height:36px!important;padding:0 9px!important;border:1px solid var(--tt-line);border-radius:999px;background:var(--tt-control);color:var(--tt-text);font-size:12px;font-weight:600;line-height:1;white-space:nowrap;cursor:pointer;user-select:none}
.tt-prompt-picker-content-toggle>input{position:absolute!important;width:1px!important;height:1px!important;min-height:0!important;padding:0!important;border:0!important;opacity:0!important;pointer-events:none}
.tt-picker-switch-ind{box-sizing:border-box;position:relative;display:inline-block;width:26px;height:15px;flex:none;border:1px solid var(--tt-line);border-radius:999px;background:var(--tt-oracle-raised,var(--tt-card));transition:.12s ease}
.tt-picker-switch-ind::after{content:"";position:absolute;top:50%;left:1px;width:11px;height:11px;border-radius:50%;background:var(--prompt-secondary);transform:translateY(-50%);transition:.12s ease}
.tt-prompt-picker-content-toggle:has(input:checked){border-color:var(--prompt-accent);background:color-mix(in srgb,var(--prompt-accent) 12%,var(--tt-control));color:var(--prompt-accent)}
.tt-prompt-picker-content-toggle input:checked~.tt-picker-switch-ind{border-color:var(--prompt-accent);background:var(--prompt-accent)}
.tt-prompt-picker-content-toggle input:checked~.tt-picker-switch-ind::after{left:calc(100% - 12px);background:var(--tt-oracle-on-accent,#fff)}
.tt-prompt-picker-content-toggle:has(input:focus-visible){outline:2px solid var(--prompt-accent);outline-offset:2px}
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
.tt-prompt-picker .tt-prompt-warning{display:flex;align-items:center;gap:5px}
.tt-prompt-pagination{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:6px 0 4px}
.tt-prompt-pagination span{color:var(--prompt-secondary);font-size:12px;font-weight:600;font-variant-numeric:tabular-nums;text-align:center}
.tt-prompt-pagination button{display:inline-flex;align-items:center;justify-content:center;width:32px;min-width:32px;height:32px;min-height:32px;padding:0;border-radius:8px;cursor:pointer}
.tt-prompt-pagination button:disabled{opacity:.38;cursor:not-allowed}
.tt-prompt-page-ico{display:block;width:15px;height:15px;flex:none;pointer-events:none}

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
.tt-prompt-detail-surface>header.tt-prompt-detail-head-compact{grid-template-columns:36px minmax(0,1fr) auto;gap:6px;min-height:48px}
.tt-prompt-detail-surface>header button{display:inline-flex;align-items:center;gap:3px;min-height:36px;justify-self:start;border:0;border-radius:8px;background:transparent;color:var(--tt-text);padding:5px 7px;font:inherit;font-size:12px;font-weight:650;cursor:pointer}
.tt-prompt-detail-surface>header button.icon-only{display:grid;width:36px;min-width:36px;place-items:center;padding:7px}
.tt-prompt-detail-surface>header button.icon-only .tt-action-icon,.tt-prompt-detail-surface>header button.icon-only svg{display:block;width:19px;height:19px;pointer-events:none}
.tt-prompt-detail-surface>header>span{color:var(--prompt-secondary);font-size:10px}
.tt-prompt-detail-head-compact .tt-prompt-detail-title{display:flex;flex-direction:column;gap:1px;padding:0;border:0;max-height:none;overflow:hidden;min-width:0}
.tt-prompt-detail-head-compact .tt-prompt-detail-title strong{font-size:14px;font-weight:700;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tt-prompt-detail-head-compact .tt-prompt-detail-title small{font-size:11px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tt-prompt-detail-head-acts{display:flex;align-items:center;gap:2px;flex:none}
.tt-prompt-detail-head-acts em{font-size:11px;font-style:normal;white-space:nowrap;padding-inline:4px}
.tt-prompt-detail-surface>header .tt-prompt-detail-ico-btn{display:inline-flex!important;align-items:center;justify-content:center;width:36px!important;min-width:36px!important;height:36px!important;min-height:36px!important;padding:0!important;color:var(--prompt-secondary)!important}
.tt-prompt-detail-surface>header .tt-prompt-detail-ico-btn:hover{background:var(--tt-control)!important;color:var(--tt-text)!important}
.tt-prompt-detail-surface>header .tt-prompt-detail-ico-btn svg{display:block;width:16px;height:16px;pointer-events:none}
.tt-prompt-detail-surface>header .tt-prompt-detail-ico-btn.danger{color:#b4372c!important}
.tt-prompt-detail-surface>header .tt-prompt-detail-head-edit{color:var(--prompt-accent)!important;padding:4px 8px!important;white-space:nowrap}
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
.tt-oracle-recipe-detail>.tt-oracle-recipe-node-body{min-height:0;overflow-y:auto;flex:1;grid-auto-rows:max-content;align-content:start;border-top:0;border-radius:0;padding:12px;background:transparent}
.tt-oracle-recipe-detail .tt-oracle-recipe-node-body pre{max-height:none;overflow:visible}
.tt-oracle-recipe-detail .tt-oracle-recipe-node-actions{display:none}
.tt-oracle-recipe-detail>.tt-prompt-save-dock{background:var(--prompt-detail-surface)}
.tt-prompt-preview-detail>pre{min-height:0;overflow:auto;flex:1;margin:10px;border-radius:9px;background:var(--tt-desc);padding:11px;color:var(--tt-text);font:12px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}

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

#tavern-toolbox-root[data-theme="ink"] .tt-prompt-tabs{border-width:1.5px;background:#f0f0ec}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-tabs button.active{background:#204e66;color:#ffffff;outline:none}
#tavern-toolbox-root[data-theme="ink"] .tt-diagnosis-lore{--prompt-secondary:#454440}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-picker{--prompt-secondary:#454440;--prompt-help:#454440;border-width:1.5px;background:#ffffff}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-picker-filters button.active{border:1.5px solid #204e66;background:#f0f0ec;color:#204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-entry-list{border-color:#3a3935}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-entry{border-top-color:#8a8880}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-entry.selected{border-inline-start-color:#204e66;background:#f0f0ec}
#tavern-toolbox-root[data-theme="ink"] .tt-diagnosis-lore-range,#tavern-toolbox-root[data-theme="ink"] .tt-prompt-feature-empty{border-width:1.5px}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-recipe-toggle span{border:1.5px solid #3a3935;background:#e6e6e0}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-recipe-toggle input:checked+span{border-color:#204e66;background:#204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-recipe-toggle input:checked+span::after{background:#ffffff}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-picker-content-toggle{border-width:1.5px;border-color:#3a3935;background:#ffffff;color:#141413}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-picker-content-toggle:has(input:checked){border-color:#204e66;background:#f0f0ec;color:#204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-picker-switch-ind{border:1.5px solid #3a3935;background:#e6e6e0}
#tavern-toolbox-root[data-theme="ink"] .tt-picker-switch-ind::after{width:10px;height:10px}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-picker-content-toggle input:checked~.tt-picker-switch-ind{border-color:#204e66;background:#204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-picker-content-toggle input:checked~.tt-picker-switch-ind::after{left:calc(100% - 11px);background:#ffffff}
#tavern-toolbox-root[data-theme="dark"] .tt-oracle-settings{--prompt-warning:#f2b863;--prompt-success:#6bd1a0}
#tavern-toolbox-root[data-theme="dark"] .tt-oracle-recipe-node-body button.danger,#tavern-toolbox-root[data-theme="dark"] .tt-oracle-recipe-detail .tt-oracle-recipe-node-actions button.danger,#tavern-toolbox-root[data-theme="dark"] .tt-prompt-detail-surface>header .tt-prompt-detail-ico-btn.danger{color:#ffaaa3!important}
@media(prefers-color-scheme:dark){
  #tavern-toolbox-root[data-theme="auto"] .tt-oracle-settings{--prompt-warning:#f2b863;--prompt-success:#6bd1a0}
  #tavern-toolbox-root[data-theme="auto"] .tt-oracle-recipe-node-body button.danger,#tavern-toolbox-root[data-theme="auto"] .tt-oracle-recipe-detail .tt-oracle-recipe-node-actions button.danger,#tavern-toolbox-root[data-theme="auto"] .tt-prompt-detail-surface>header .tt-prompt-detail-ico-btn.danger{color:#ffaaa3!important}
}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-settings{--prompt-warning:#6b420e;--prompt-success:#255432;--prompt-secondary:#454440}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-recipe-node-body button.danger,#tavern-toolbox-root[data-theme="ink"] .tt-prompt-detail-surface>header .tt-prompt-detail-ico-btn.danger{color:#7a2720!important}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-recipe-node.protected{box-shadow:inset 3.5px 0 0 #204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-recipe-status-banner{border-color:#3a3935;background:#f0f0ec;color:#141413}
#tavern-toolbox-root[data-theme="ink"] .tt-oracle-recipe-status-banner.warning{border:1.5px dashed #6b420e;border-inline-start:3.5px solid #6b420e;background:#ffffff;color:#6b420e}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-preview-list>details{border-inline-start:3px solid transparent}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-preview-list>details.is-warn{border-inline-start-style:dashed;border-inline-start-color:#6b420e}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-preview-list>details.is-muted{border-inline-start-style:dotted;border-inline-start-color:#6b6a64}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-preview-list>details.is-active{background:#f0f0ec;box-shadow:none;border-inline-start-style:solid;border-inline-start-width:3.5px;border-inline-start-color:#204e66}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-preview-inspector{border-width:1.5px;border-color:#3a3935;background:#ffffff}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-preview-inspector-pre{background:#f7f7f5}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-preview-chunk{border-width:1.5px;border-color:#3a3935;background:#ffffff}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-preview-chunk-head{background:#f0f0ec;border-bottom-color:#3a3935}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-preview-chunk>pre{background:#ffffff}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-success{color:#255432}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-warning{color:#6b420e}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-neutral{color:#454440}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-lore-inspector{border-inline-start-width:1.5px;box-shadow:none}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-dialog-layer[data-contained="true"]{--tt-dialog-bg:var(--tt-oracle-surface);background:rgba(20,20,18,.14);backdrop-filter:none}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-dialog-layer[data-contained="true"] .tt-dialog{border-width:1.5px;box-shadow:none}

@container oracle-workspace (max-width:1023px){
  .tt-oracle-recipe .tt-oracle-recipe-move{display:none!important}
}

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
  .tt-oracle-recipe-node summary header{grid-template-columns:24px minmax(0,1fr) auto;min-height:54px;padding:6px 12px}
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

/* Tablet & desktop Prompt Preview (>=680px): left node outline + right sticky full-text inspector + long-scroll toggle */
@container oracle-workspace (min-width:680px){
  .tt-prompt-preview-all-btn{display:inline-flex;align-items:center;justify-content:center}
  .tt-prompt-preview-workbench{display:grid;grid-template-columns:minmax(260px,300px) minmax(0,1fr);gap:12px;align-items:start}
  .tt-prompt-preview-list .tt-prompt-preview-body{display:none}
  .tt-prompt-preview-list>details>summary .tt-prompt-chevron{display:none}
  .tt-prompt-preview-list>details>summary{grid-template-columns:20px minmax(0,1fr) auto}
  .tt-prompt-preview-inspector{display:flex;flex-direction:column;min-width:0;position:sticky;top:0;max-height:min(68vh,640px);overflow:hidden;border:1px solid color-mix(in srgb,var(--tt-line) 82%,transparent);border-radius:11px;background:var(--tt-card)}
  .tt-prompt-preview-inspector-head{display:flex;flex:none;align-items:flex-start;justify-content:space-between;gap:10px;padding:10px 12px;border-bottom:1px solid var(--tt-line);background:var(--tt-oracle-surface,var(--tt-card))}
  .tt-prompt-preview-inspector-title{display:flex;flex-direction:column;gap:2px;min-width:0}
  .tt-prompt-preview-inspector-title strong{display:inline-flex;align-items:center;gap:5px;color:var(--tt-text);font-size:13.5px;font-weight:700;line-height:1.35;overflow-wrap:anywhere}
  .tt-prompt-preview-inspector-title small{color:var(--prompt-secondary);font-size:11.5px;line-height:1.4;overflow-wrap:anywhere}
  .tt-prompt-preview-inspector-acts{display:inline-flex;flex:none;align-items:center;gap:8px}
  .tt-prompt-preview-inspector-acts em{font-size:11.5px;font-style:normal;white-space:nowrap}
  .tt-prompt-preview-inspector-edit{display:inline-flex;align-items:center;gap:2px;min-height:30px!important;height:30px;padding:0 9px!important;border-color:color-mix(in srgb,var(--prompt-accent) 45%,var(--tt-line))!important;background:transparent!important;color:var(--prompt-accent)!important;font-size:12px!important;font-weight:650;white-space:nowrap;cursor:pointer}
  .tt-prompt-preview-inspector-edit:hover{background:color-mix(in srgb,var(--prompt-accent) 10%,transparent)!important}
  .tt-prompt-preview-inspector-pre{flex:1;min-height:160px;max-height:none!important;margin:0;padding:12px;border-radius:0!important;overflow:auto;overscroll-behavior:contain;background:var(--tt-desc,var(--tt-oracle-subtle));color:var(--tt-text);font:12px/1.62 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}
  .tt-prompt-preview-inspector-empty{margin:0;padding:24px 14px;color:var(--prompt-secondary);font-size:12px;text-align:center}
  .tt-prompt-preview-scroll-all{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:10px;padding:10px}
  .tt-prompt-preview-chunk{flex:none;display:flex;flex-direction:column;border:1px solid var(--tt-line);border-radius:9px;overflow:hidden;background:var(--tt-oracle-surface,var(--tt-card))}
  .tt-prompt-preview-chunk.is-active{border-color:var(--prompt-accent)}
  .tt-prompt-preview-chunk.is-omitted{opacity:.72}
  .tt-prompt-preview-chunk-head{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-bottom:1px solid var(--tt-line);background:var(--tt-oracle-subtle,var(--tt-control))}
  .tt-prompt-preview-chunk-title{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 6px;min-width:0}
  .tt-prompt-preview-chunk-title strong{display:inline-flex;align-items:center;gap:4px;color:var(--tt-text);font-size:12.5px;font-weight:650}
  .tt-prompt-preview-chunk-title small{color:var(--prompt-secondary);font-size:11px}
  .tt-prompt-preview-chunk-acts{display:inline-flex;flex:none;align-items:center;gap:6px}
  .tt-prompt-preview-chunk-acts em{font-size:11px;font-style:normal;white-space:nowrap}
  .tt-prompt-preview-chunk>pre{flex:none;max-height:none!important;margin:0;padding:10px 12px;border-radius:0!important;background:var(--tt-desc,transparent);color:var(--tt-text);font:12px/1.62 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}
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
  .tt-oracle-recipe-node-body>p,.tt-oracle-recipe-node-body>.tt-oracle-recipe-attr-grid,.tt-oracle-recipe-node-body>.tt-oracle-recipe-option-block,.tt-oracle-recipe-node-body>.tt-oracle-recipe-option-toggle,.tt-oracle-recipe-node-body>label:has(textarea),.tt-oracle-recipe-node-body>label:has(pre),.tt-oracle-recipe-node-body>label:has(.tt-oracle-recipe-option-help),.tt-oracle-recipe-node-body>.tt-advisor-material-summary,.tt-oracle-recipe-node-body>[data-recipe-node-status-banner],.tt-oracle-recipe-node-body>small,.tt-oracle-recipe-node-body>footer{grid-column:1/-1;max-width:741px}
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
  .tt-oracle-recipe-node summary header{grid-template-columns:20px minmax(0,1fr) auto;gap:6px;min-height:52px;padding:6px 8px}
  .tt-oracle-recipe-index{font-size:11px}
  .tt-oracle-recipe-copy strong{font-size:13px}
  .tt-oracle-recipe-copy small,.tt-oracle-recipe-status{font-size:11px}
  .tt-oracle-recipe-controls{gap:2px}
  .tt-oracle-recipe-toggle{width:36px}
  .tt-oracle-recipe-fixed{width:36px}
  .tt-oracle-recipe-node-body{padding:10px}
  .tt-oracle-recipe-node-body input,.tt-oracle-recipe-node-body select,.tt-oracle-recipe-node-body textarea,
  .tt-prompt-behavior input,.tt-prompt-behavior select,.tt-prompt-business-card input,.tt-prompt-business-card select,.tt-prompt-picker input,.tt-prompt-picker select{font-size:12px}
  .tt-prompt-save-dock{gap:5px;padding-inline-start:8px;padding-inline-end:calc(var(--tt-resize-handle-size,0px) + 8px)}
  .tt-prompt-save-dock>span{font-size:11px}
  .tt-prompt-save-dock>div{gap:5px}
  .tt-prompt-save-dock button{padding-inline:9px}
  .tt-prompt-summary{grid-template-columns:repeat(2,minmax(0,1fr))}
  .tt-prompt-summary>span{min-height:46px;padding:6px 8px;border-top:1px solid var(--tt-line)}
  .tt-prompt-summary>span:nth-child(-n+2){border-top:0}
  .tt-prompt-summary>span:nth-child(odd){border-inline-start:0}
  .tt-prompt-summary>span:last-child:nth-child(odd){grid-column:1/-1}
  .tt-prompt-preview-list>details>summary{grid-template-columns:20px minmax(0,1fr) 16px;gap:6px;min-height:52px;padding:6px 8px}
  .tt-prompt-preview-list summary em{grid-column:2;font-size:11px;white-space:normal}
  .tt-prompt-preview-list summary .tt-prompt-chevron{grid-column:3;grid-row:1/3}
  .tt-prompt-overview-leading{grid-template-columns:1fr}
  .tt-prompt-overview-leading>span{border-inline-start:0;border-top:1px solid var(--tt-line)}
  .tt-prompt-overview-leading>span:first-child{border-top:0}
  .tt-prompt-picker-search{grid-template-columns:minmax(0,1fr) 36px}
  .tt-prompt-picker-search:has(.tt-prompt-picker-content-toggle){grid-template-columns:minmax(0,1fr) auto 36px}
  .tt-prompt-entry strong{font-size:12px}
  .tt-prompt-entry small{font-size:11px}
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
#tavern-toolbox-root .tt-shell-main:has(.tt-diagnosis .tt-prompt-lore-page),#tavern-toolbox-root .tt-shell-main:has(.tt-lbm .tt-prompt-lore-page){padding:8px;overflow:hidden}
.tt-diagnosis.tt-oracle-settings:has(.tt-prompt-lore-page),.tt-lbm.tt-oracle-settings:has(.tt-prompt-lore-page),.tt-evolution.tt-oracle-settings:has(.tt-prompt-lore-page){height:100%;min-height:0;overflow:hidden}
.tt-prompt-lore-detail{--prompt-secondary:color-mix(in srgb,var(--tt-text) 84%,var(--tt-oracle-surface));--prompt-help:color-mix(in srgb,var(--tt-text) 76%,var(--tt-oracle-surface))}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-lore-detail{--prompt-secondary:#353430;--prompt-help:#484742}
.tt-oracle-settings .tt-prompt-head>button.tt-prompt-head-icon{display:inline-flex;align-items:center;justify-content:center;width:38px;min-width:38px;height:36px;padding:7px;background:transparent;border-color:transparent;box-shadow:none}
.tt-oracle-settings .tt-prompt-head>button.tt-prompt-head-icon:hover{background:var(--tt-oracle-subtle)}
.tt-oracle-settings .tt-prompt-head-icon .tt-action-icon,.tt-oracle-settings .tt-prompt-head-icon svg{display:block;width:20px;height:20px;pointer-events:none}
`;var oo=Object.freeze([Object.freeze(["ai-center",pe]),Object.freeze(["oracle",ce]),Object.freeze(["advisor-provider",Le]),Object.freeze(["oracle-lorebook-manager",Ee]),Object.freeze(["oracle-advisor",Te]),Object.freeze(["oracle-correction",Ae]),Object.freeze(["oracle-evolution",Pe]),Object.freeze(["oracle-recipe",Me]),Object.freeze(["quick-commands",de])]);function lr(t){t?.styles?.ensureMany?.(oo)}p(lr,"ensureOracleStyles");function At(t,{notice:o=!1}={}){let r=typeof t=="string"?t:t?.code||t?.message||String(t||""),e=typeof t=="string"?t:t?.message||String(t||"");return r==="REVISION_CONFLICT"||e==="REVISION_CONFLICT"?o?"\u8D26\u6237\u5DF2\u6709\u65B0\u7248\u672C\uFF0C\u5F53\u524D\u672A\u4FDD\u5B58\u5185\u5BB9\u5DF2\u4FDD\u7559\u3002\u8BF7\u5148\u590D\u5236\uFF0C\u518D\u540C\u6B65\u6838\u5BF9\u3002":"\u8D26\u6237\u5DF2\u6709\u65B0\u7248\u672C\uFF0C\u8BF7\u540C\u6B65\u8D26\u6237\uFF0C\u8BFB\u53D6\u5F53\u524D\u51B2\u7A81\u540E\u518D\u5904\u7406\uFF1B\u672C\u6B21\u6CA1\u6709\u8986\u76D6\u3002":r==="DOCUMENT_SCHEMA_INCOMPATIBLE"||r==="RECORD_SCHEMA_INCOMPATIBLE"||/DOCUMENT_SCHEMA_INCOMPATIBLE|RECORD_SCHEMA_INCOMPATIBLE/.test(e)?"\u8D26\u6237\u6570\u636E\u683C\u5F0F\u7248\u672C\u4E0E\u5F53\u524D\u7AEF\u4E0D\u5339\u914D\uFF0C\u8BF7\u540C\u6B65\u66F4\u65B0\u5DE5\u5177\u7BB1\u811A\u672C\u4E0E\u914D\u5957 Server\uFF08\u73B0\u6709\u8D26\u6237\u6570\u636E\u672A\u4FEE\u6539\uFF09\u3002":r==="DOCUMENT_DATA_INVALID"||r==="RECORD_DATA_INVALID"||/DOCUMENT_DATA_INVALID|RECORD_DATA_INVALID/.test(e)?"\u8D26\u6237\u6570\u636E\u6821\u9A8C\u672A\u901A\u8FC7\uFF0C\u672A\u8986\u76D6\u73B0\u6709\u6570\u636E\uFF1B\u8BF7\u68C0\u67E5\u524D\u540E\u7AEF\u7248\u672C\u6216\u5907\u4EFD\u72B6\u6001\u3002":null}p(At,"translateAccountError");function ur(t,o,r){let e=r.manager,a,i,n,d,b,f,h,l=!1,c=!1,m=null,v=!1,w=new AbortController,S=null,j=!1,T=null,L=!1,N=p(()=>{w.abort(),w=new AbortController,j=!1,T?.abort(),T=null},"closeDialogs"),A=p(u=>c&&!u.aborted,"isCurrent"),z=p(()=>{if(!c||!a)return!1;for(let u=a;u;u=u.parentElement)if(u.hidden||u.hasAttribute?.("hidden"))return!1;return!0},"isViewVisible");function $(u){if(L=u,!!i)if(u){let k=i.offsetHeight;if(k>0&&(i.style.minHeight=k+"px"),i.inert=!0,i.setAttribute("aria-busy","true"),i.classList.add("tt-advisor-provider-body-pending"),!i.querySelector(".tt-advisor-provider-overlay")){let D=t.host.document.createElement("div");D.className="tt-advisor-provider-overlay",D.setAttribute("role","status"),D.textContent="\u6B63\u5728\u8FDE\u63A5\u8D26\u6237\u2026",i.appendChild(D)}}else i.style&&(i.style.minHeight=""),i.inert=!1,i.removeAttribute("aria-busy"),i.classList.remove("tt-advisor-provider-body-pending"),i.querySelector(".tt-advisor-provider-overlay")?.remove()}p($,"setBodyConnecting");let x=p(u=>{let k=e.remote;return u&&u===m&&!u.interrupted&&k?.ready&&!k.error&&!k.chatError&&!k.workbenchError&&k.lifetime===u.providerLifetime&&k.generation===u.generation},"reportIsCurrent");function q(){let u=e.bind({isVisible:z}),k=Ct(t,e.remote,r.recoveryDomain);return r.boundContext({context:t,manager:e,data:u,recovery:k})}p(q,"boundContext");let P=p(()=>m?`\u5DF2\u590D\u5236 ${m.copied}\uFF0C\u76F8\u540C\u8DF3\u8FC7 ${m.skipped}\uFF0C\u51B2\u7A81 ${m.conflicts.length}\uFF0C\u5931\u8D25 ${m.failed.length}${m.pendingChatKeys.length?`\uFF1B\u53E6\u6709 ${m.pendingChatKeys.length} \u4E2A\u672C\u673A\u804A\u5929\u5C1A\u9700\u7ED1\u5B9A`:""}`:"","summary"),s=p(()=>!!(l||e.busy?.()),"isBusy");function C(u){let k=e.remote;return L?["busy","\u6B63\u5728\u8FDE\u63A5\u8D26\u6237\u2026"]:e.mode!=="server"?s()?["busy","\u5904\u7406\u4E2D\u2026"]:["local","\u4EC5\u4FDD\u5B58\u5728\u672C\u8BBE\u5907"]:s()?["busy","\u5904\u7406\u4E2D\u2026"]:u?["error","\u8D26\u6237\u64CD\u4F5C\u672A\u5B8C\u6210"]:k?.ready?!k.identity||!k.index||k.workbenchReady?.()===!1?["busy","\u6B63\u5728\u52A0\u8F7D\u804A\u5929\u2026"]:k.pending?.size||k.hasPendingSettings?.()?["busy","\u6B63\u5728\u4FDD\u5B58\u5230\u8D26\u6237\u2026"]:["ok","\u5DF2\u4FDD\u5B58\u5230\u8D26\u6237"]:["error","\u8D26\u6237\u672A\u8FDE\u63A5"]}p(C,"sourceStatus");function E(u){j=u,T?.abort(),T=null;let k=n?.querySelector("[data-provider-menu]"),D=n?.querySelector("[data-provider-more]");if(k&&(k.hidden=!u),D&&D.setAttribute("aria-expanded",String(u)),!u)return;T=new AbortController;let U=t.host.document,J=T.signal;J.addEventListener("abort",zt(k,D),{once:!0}),U.addEventListener("pointerdown",O=>{n?.querySelector(".tt-advisor-provider-more")?.contains(O.target)||E(!1)},{signal:J,capture:!0}),U.addEventListener("keydown",O=>{O.key==="Escape"&&E(!1)},{signal:J})}p(E,"setMenu");function R(){if(!c)return;let u=e.remote,k=e.mode==="server",D=k&&(u?.error||u?.chatError||u?.workbenchError)||"",U=x(m)?m:null,[J,O]=C(D),rt=Ct(t,u,r.recoveryDomain).list().length,Z=s(),pt=p((I,_,K)=>`<button type="button" role="radio" aria-checked="${e.mode===I}" class="${e.mode===I?"active":""}" data-oracle-provider="${I}" title="${K}" ${Z?"disabled":""}>${_}</button>`,"segment"),et=p((I,_,K,it=!1,Q=!1)=>`<button type="button" role="menuitem" ${I} ${it?"disabled":""} ${Q?"hidden":""}><span>${_}</span>${K?`<small>${K}</small>`:""}</button>`,"item"),Pt=r.extraMenuItems?r.extraMenuItems({server:k,remote:u,busy:Z,item:et}):"",Kt=J==="ok"?"synced":J==="busy"?"syncing":J==="error"?D==="REVISION_CONFLICT"?"conflict":"offline":"local",lt={local:"\u4EC5\u672C\u8BBE\u5907",ok:"\u5DF2\u540C\u6B65",busy:"\u540C\u6B65\u4E2D",error:D==="REVISION_CONFLICT"?"\u51B2\u7A81\u5F85\u6838\u5BF9":"\u672A\u8FDE\u63A5"}[J]||O,Re=`<div class="tt-advisor-provider-more"><div class="tt-advisor-provider-menu tt-pop" role="menu" data-provider-menu ${j?"":"hidden"}>
          ${k?et("data-provider-import","\u590D\u5236\u672C\u673A\u6570\u636E\u5230\u8D26\u6237",r.importHint,Z||!u?.identity||u?.workbenchReady?.()===!1):""}
          ${Pt}
          ${et("data-advisor-recover","\u672A\u4FDD\u5B58\u8349\u7A3F\u4E0E\u56DE\u590D",rt?`${rt} \u6761\u5F02\u5E38\u4E2D\u65AD\u6682\u5B58\uFF0C\u70B9\u51FB\u67E5\u770B\u590D\u5236`:"\u4EC5\u67E5\u770B\u4E0E\u590D\u5236",!1,!rt)}
        </div></div>`;n.dataset.providerMode=e.mode,n.dataset.providerTone=J,n.innerHTML=`${ae({mode:k?"account":"local",sync:Kt,statusLong:O,statusShort:lt,statusClass:"tt-advisor-provider-status",disabled:Z,roleRadio:!0,localAttr:'data-oracle-provider="local" title="\u4EC5\u4FDD\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907"',accountAttr:'data-oracle-provider="server" title="\u4FDD\u5B58\u5728 NAS \u8D26\u6237\uFF0C\u53EF\u591A\u7AEF\u540C\u6B65"',showRefresh:k,refreshAttr:"data-provider-refresh",refreshTitle:"\u540C\u6B65\u8D26\u6237",hasMenu:!0,moreAttr:`data-provider-more data-has-drafts="${rt>0}"`,moreExpanded:j,moreBadge:rt>0,trailingHtml:Re})}
    ${D||u?.recovery||U?`<div class="tt-advisor-provider-notices">
      ${D?`<div class="tt-advisor-provider-notice danger" role="alert"><p>${g(At(D,{notice:!0})||D)}</p><button type="button" data-provider-copy>\u67E5\u770B\u672A\u4FDD\u5B58\u5185\u5BB9</button></div>`:""}
      ${u?.recovery?'<div class="tt-advisor-provider-notice"><p>\u4E0A\u4E2A\u804A\u5929\u6709\u672A\u4FDD\u5B58\u5185\u5BB9\u3002</p><button type="button" data-provider-recovery>\u67E5\u770B\u5E76\u590D\u5236</button></div>':""}
      ${U?`<details class="tt-advisor-provider-report" data-import-report><summary>${g(P())}</summary>${(U.notices||[]).map(I=>`<p>${g(I)}</p>`).join("")}${U.failed.map(I=>`<p>${g(I.name)}\uFF1A${g(At(I.error)||I.error)}</p>`).join("")}${U.conflicts.map((I,_)=>`<p>${g(I.name)}\uFF1A\u5185\u5BB9\u4E0D\u540C <button type="button" data-import-conflict="${_}" ${Z?"disabled":""}>\u67E5\u770B\u5E76\u5904\u7406</button></p>`).join("")}${r.threadConsumer&&U.conflicts.some(I=>I.consumer===r.threadConsumer)?`<button type="button" data-import-copy-conflicts ${Z?"disabled":""}>\u51B2\u7A81\u5BF9\u8BDD\u53E6\u5B58\u526F\u672C</button>`:""}</details>`:""}
    </div>`:""}`,E(j&&!Z),n.querySelector("[data-provider-more]").onclick=()=>{E(!j),j&&R()},n.querySelector("[data-source-sheet-trigger]")?.addEventListener("click",I=>{let _=[...n.querySelectorAll('[data-provider-menu] [role="menuitem"]')].filter(K=>!K.hidden).map(K=>({label:K.querySelector("span")?.textContent||K.textContent,hint:K.querySelector("small")?.textContent||"",disabled:K.disabled,onSelect:p(()=>K.click(),"onSelect")}));ne(t.host.document,{mode:k?"account":"local",disabled:Z,onSelectMode:p(K=>n.querySelector(`[data-oracle-provider="${K==="account"?"server":"local"}"]`)?.click(),"onSelectMode"),onRefresh:k?()=>n.querySelector("[data-provider-refresh]")?.click():null,menuItems:_,signal:w.signal,restoreTarget:I.currentTarget})}),n.querySelector("[data-provider-menu]").addEventListener("click",I=>{I.target.closest('[role="menuitem"]')&&E(!1)}),n.querySelectorAll("[data-oracle-provider]").forEach(I=>I.onclick=()=>{let _=I.dataset.oracleProvider;_!==e.mode&&B(async K=>{if(!await y({},K)||!A(K))return;let it=v;if(v=!1,_==="server"){$(!0),R();try{await e.select("server")}catch(Q){if(c&&$(!1),A(K)){let mt=Q?.message||String(Q),Mt=Q?.code==="DOCUMENT_NOT_REGISTERED"||Q?.code==="RECORD_CONSUMER_NOT_REGISTERED"||/NOT_REGISTERED/.test(mt),Ut=At(Q),De=Mt&&r.notRegisteredMessage?r.notRegisteredMessage:Ut?`${Ut} \u4ECD\u5728\u4F7F\u7528\u672C\u673A\uFF0C\u672A\u505A\u4EFB\u4F55\u66F4\u6539\u3002`:`\u8D26\u6237\u6570\u636E\u6E90\u8FDE\u63A5\u5931\u8D25\uFF1A${mt}\u3002\u4ECD\u5728\u4F7F\u7528\u672C\u673A\uFF0C\u672A\u505A\u4EFB\u4F55\u66F4\u6539\u3002`;t.notifications.error(De)}return}if(!A(K)){c&&$(!1);return}$(!1),await M(),m=null,await V();return}await M({flush:!it,discardDrafts:it}),await e.select(_),m=null,await V()})}),n.querySelector("[data-provider-refresh]")?.addEventListener("click",()=>void B(async I=>{let _=e.mode==="server"?e.remote:null,K=e.chatEpoch,it=t.tavernApi?.getCurrentChatId?.(),Q=_?.ready&&!_.invalidated&&_.identity&&typeof e.captureScope=="function"?e.captureScope():null,mt=p(()=>A(I)&&e.chatEpoch===K&&it===t.tavernApi?.getCurrentChatId?.()&&(!_||e.remote===_),"scopeStillCurrent");if(!await y({refresh:!0,remote:_,assertScope:Q,scopeStillCurrent:mt},I)||!mt())return;let Mt=v;v=!1,await M({flush:!1,discardDrafts:Mt}),mt()&&await tt(I)})),n.querySelector("[data-provider-import]")?.addEventListener("click",()=>void B(wt)),n.querySelector("[data-import-copy-conflicts]")?.addEventListener("click",()=>{x(U)&&B(I=>wt(I,U))}),n.querySelector("[data-provider-copy]")?.addEventListener("click",()=>void kt(t.host.document,{signal:w.signal,layerClass:"tt-oracle-persona-layer",title:"\u672A\u4FDD\u5B58\u7684\u8D26\u6237\u5185\u5BB9",message:"\u8BF7\u590D\u5236\u4FDD\u7559\uFF1B\u540C\u6B65\u4E0D\u4F1A\u81EA\u52A8\u8986\u76D6\u8FDC\u7AEF\u3002",content:JSON.stringify(e.remote?.exportPending(),null,2)})),n.querySelector("[data-advisor-recover]").onclick=()=>{let I=Ct(t,e.remote,r.recoveryDomain).list();kt(t.host.document,{signal:w.signal,layerClass:"tt-oracle-persona-layer",title:"\u672A\u4FDD\u5B58\u8349\u7A3F\u4E0E\u56DE\u590D",message:"\u4EC5\u4F9B\u67E5\u770B\u548C\u590D\u5236\uFF0C\u4FDD\u7559\u539F\u5F52\u5C5E\u3002",content:I.length?JSON.stringify(I,null,2):"\u5F53\u524D\u8D26\u6237\u6CA1\u6709\u6682\u5B58\u5185\u5BB9\u3002"})},n.querySelector("[data-provider-recovery]")?.addEventListener("click",()=>void kt(t.host.document,{signal:w.signal,layerClass:"tt-oracle-persona-layer",title:"\u4E0A\u4E2A\u804A\u5929\u672A\u4FDD\u5B58\u5185\u5BB9",message:"\u53EA\u4F9B\u590D\u5236\uFF1B\u4E0D\u4F1A\u5199\u5165\u5F53\u524D\u804A\u5929\u3002",content:JSON.stringify(e.remote?.recovery,null,2)})),r.bindExtraMenu?.({header:n,run:B,leaveForAction:y,boundContext:q,detach:M,mountBody:V,isAlive:p(()=>c,"isAlive"),manager:e}),n.querySelectorAll("[data-import-conflict]").forEach(I=>I.onclick=()=>void B(async _=>{if(!x(U)||!await y({},_)||!A(_)||!x(U))return;let K=e.remote,it=Number(I.dataset.importConflict),Q=U.conflicts[it];Q&&(await kt(t.host.document,{signal:_,layerClass:"tt-oracle-persona-layer",title:Q.name,message:"\u4E0A\u65B9\u4E3A\u672C\u673A\u5F85\u590D\u5236\u5185\u5BB9\uFF0C\u4E0B\u65B9\u4E3A\u8D26\u6237\u5F53\u524D\u5185\u5BB9\u3002\u5173\u95ED\u540E\u53EF\u660E\u786E\u9009\u62E9\uFF0C\u672A\u81EA\u52A8\u8986\u76D6\u3002",content:`\u672C\u673A
`+JSON.stringify(Q.payload,null,2)+`

\u8D26\u6237
`+JSON.stringify(Q.snapshot.payload,null,2)}),!(_.aborted||!c)&&await gt(t.host.document,{signal:_,layerClass:"tt-oracle-persona-layer",title:"\u91C7\u7528\u672C\u673A\u4E1A\u52A1\u5185\u5BB9\uFF1F",message:"\u4EC5\u66FF\u6362\u8FD9\u6761\u4E1A\u52A1\u8BB0\u5F55\uFF1B\u4F7F\u7528\u521A\u624D\u5C55\u793A\u7684\u8D26\u6237 Revision \u6821\u9A8C\uFF0C\u671F\u95F4\u6709\u53D8\u5316\u4ECD\u4F1A\u51B2\u7A81\u3002\u53D6\u6D88\u5219\u4FDD\u7559\u8D26\u6237\u5185\u5BB9\u3002",confirmText:"\u91C7\u7528\u672C\u673A\u5185\u5BB9",danger:!0})&&(!A(_)||!x(U)||(await r.resolveImport(K,U,it),A(_)&&(await M(),await tt(_)))))}))}p(R,"renderHeader");async function B(u){if(s()||!c)return;let k=w.signal;l=!0,R();try{await u(k)}catch(D){A(k)&&(t.notifications.error(At(D)||D.message||String(D)),d||await V())}finally{l=!1,R(),F()}}p(B,"run");function F(){S!=="ready"||s()||!c||!z()||(S=null,B(()=>V()))}p(F,"mountReadyChat");async function y({refresh:u=!1,remote:k=null,assertScope:D=null,scopeStillCurrent:U=null}={},J=w.signal){v=!1;let O=k??(e.mode==="server"?e.remote:null),rt=e.chatEpoch,Z=t.tavernApi?.getCurrentChatId?.(),pt=D??(O?.ready&&!O.invalidated&&O.identity&&typeof e.captureScope=="function"?e.captureScope():null),et=U??(()=>A(J)&&e.chatEpoch===rt&&Z===t.tavernApi?.getCurrentChatId?.()&&(!O||e.remote===O));if(e.busy?.()||d?.hasActiveBackgroundWork())return t.notifications.warning("\u8BF7\u5148\u505C\u6B62\u5E76\u7B49\u5F85\u5F53\u524D\u751F\u6210\u7ED3\u675F\uFF0C\u518D\u5207\u6362\u6216\u540C\u6B65\u6570\u636E\u6E90"),!1;if(d?.beforeLeave){if(!await d.beforeLeave({refresh:u}))return!1}else if(r.beforeLeave&&!await r.beforeLeave({signal:J,refresh:u}))return!1;if(!et())return!1;if(e.mode==="server"&&O){let Pt=await O.settleConfirmedBeforeLeave?.({signal:J,refresh:u,assertScope:pt});if(!et())return!1;for(let lt of Pt?.warnings||[])t.notifications.warning(lt);if(!u&&!O.error&&(O.pending?.size||O.hasPendingSettings?.())){try{await e.flush()}catch{return t.notifications.warning("\u8D26\u6237\u8349\u7A3F\u5C1A\u672A\u4FDD\u5B58\uFF0C\u8BF7\u5148\u590D\u5236\u5E76\u540C\u6B65\u5904\u7406"),!1}if(!et())return!1}if((typeof O.hasDiscardablePending=="function"?O.hasDiscardablePending():!!(O.error||O.pending?.size||O.hasPendingSettings?.()))&&(u||O.error)){O.pauseAutoSaveTimers?.();let lt=!1;try{return lt=!!await gt(t.host.document,{signal:J,layerClass:"tt-oracle-persona-layer",title:"\u79BB\u5F00\u672A\u4FDD\u5B58\u7684\u8D26\u6237\u8349\u7A3F\uFF1F",message:"\u5C06\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u5230\u8D26\u6237\u7684\u5185\u5B58\u8349\u7A3F\u3002\u8BF7\u5148\u4F7F\u7528\u201C\u67E5\u770B\u672A\u4FDD\u5B58\u5185\u5BB9\u201D\u590D\u5236\uFF1B\u672C\u673A Local \u539F\u6570\u636E\u4FDD\u6301\u4E0D\u53D8\u3002",confirmText:u?"\u653E\u5F03\u8349\u7A3F\u5E76\u540C\u6B65":"\u653E\u5F03\u8349\u7A3F\u5E76\u5207\u6362",danger:!0}),lt&&et()?(O.discardUnsentPending?.(),v=!0,!0):!1}finally{(!lt||!et())&&O.resumeAutoSaveTimers?.()}}}return et()}p(y,"leaveForAction");async function M({flush:u=!0,discardDrafts:k=!1}={}){d?.unmount({discardDrafts:k}),d=null,r.onDetach?.(),i&&(i.innerHTML=""),u&&!e.remote?.error&&await e.flush()}p(M,"detach");async function V(){if(!c)return;if(e.mode==="server"&&(!e.remote?.ready||!e.remote?.identity||e.remote.error||e.remote.chatError||e.remote.workbenchError)){i.innerHTML='<div class="tt-error">\u8D26\u6237\u6570\u636E\u6682\u4E0D\u53EF\u7528\u3002\u8BF7\u70B9\u51FB\u4E0A\u65B9 \u27F3 \u540C\u6B65\u8D26\u6237\uFF0C\u6216\u5207\u6362\u5230\u300C\u672C\u673A\u300D\u3002</div>';return}if(e.mode==="server"&&e.remote.workbenchReady?.()===!1){i.innerHTML='<div class="tt-empty">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u804A\u5929\u2026</div>';return}if(S=null,e.mode==="server"&&e.remote.settingsDocument.snapshot.payload===null){i.innerHTML=`<div class="tt-empty"><p>${g(r.emptySettingsPrompt)}</p><button data-provider-defaults>\u4F7F\u7528\u8D26\u6237\u9ED8\u8BA4</button></div>`,i.querySelector("[data-provider-defaults]").onclick=()=>void B(async()=>{let k=e.remote;r.queueDefaultDocuments(k),await k.flush(),await V()});return}d=o(q());let u=d;await u.mount(i),d===u&&c&&await e.flush()}p(V,"mountBody");async function tt(u){if(!A(u))return;m?.interrupted&&(m=null);let k=m;if(await e.open(),!!A(u)){if(k){let D=await r.refreshImport(e.remote,k);if(!A(u))return;m=D}await e.refreshRuntime(),A(u)&&await V()}}p(tt,"reopenReport");async function wt(u,k=null){if(!await y({},u)||!A(u)||k&&!x(k))return;let D=e.remote,U=D.generation;D.assertChat();let J=r.localChatKeys(t.storage),O=D.identity,rt=typeof r.defaultChatKey=="function"?r.defaultChatKey(J,O):J.includes(O.chat)?O.chat:"",Z=await vt(t.host.document,{signal:u,layerClass:"tt-oracle-persona-layer",title:r.migrateDialog.title,fields:[{label:`\u590D\u5236\u5230 ${O.kind==="group"?"\u7FA4\u7EC4":"\u89D2\u8272"} ${O.owner} / ${O.chat}\u3002\u8F93\u5165\u672C\u673A\u804A\u5929\u952E\uFF08${r.migrateDialog.emptyLabel}\uFF09\u3002\u53EF\u9009\uFF1A${J.join("\u3001")||"\u65E0"}`,value:rt||""}]});if(!Z||!c||u.aborted)return;let pt=Z[0].trim();if(pt&&!await gt(t.host.document,{signal:u,layerClass:"tt-oracle-persona-layer",title:"\u786E\u8BA4\u804A\u5929\u5F52\u5C5E",message:r.migrateDialog.confirmMessage(pt,O),confirmText:"\u786E\u8BA4\u5F52\u5C5E\u5E76\u590D\u5236"})||!A(u)||(await M(),!A(u)))return;if(e.remote!==D||D.generation!==U)throw Error("CONTEXT_CHANGED");e.clearRuntime();let et=await r.importLocal(D,pt,{copyThreads:!!k});A(u)&&(m=et,await tt(u))}p(wt,"migrate");function X({includeMissingChat:u=!1}={}){let k=e.remote;return e.mode==="server"&&(e.openFlight||e.chatFlight||e.upgradeFlight||!k?.ready||k.loading||k.workbenchReady?.()===!1||u&&(!k.identity||!k.index))}p(X,"needsServerPrepare");async function G({forceEnsure:u=!1}={}){u||X()?(i.innerHTML=e.remote?.ready?'<div class="tt-empty">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u804A\u5929\u2026</div>':'<div class="tt-empty">\u6B63\u5728\u8FDE\u63A5\u8D26\u6237\u2026</div>',await B(async()=>{try{await e.ensureOpen()}catch(k){e.remote&&!e.remote.error&&!e.remote.chatError&&!e.remote.workbenchError&&(e.remote.ready&&e.remote.storyLoaded===!0&&typeof e.remote.upgradeToFull=="function"?e.remote.workbenchError=k?.message||String(k):e.remote.chatError=k?.message||String(k))}await V()})):(await V(),R())}p(G,"ensureAndMountBody");function W(){if(!c||!z()||e.mode!=="server"||s())return;if(S==="deferred"||S==="loading"){let D=S==="deferred";S=null,G({forceEnsure:D});return}let u=e.remote,k=!!(u?.error||u?.chatError||u?.workbenchError);!d&&!k&&X({includeMissingChat:!0})&&G({forceEnsure:!0})}return p(W,"resumeVisibleWorkbench"),{hasActiveBackgroundWork:p(()=>s()||!!d?.hasActiveBackgroundWork(),"hasActiveBackgroundWork"),async mount(u){a=u,c=!0,a.classList.add("tt-advisor-provider-host"),a.innerHTML='<header class="tt-advisor-provider"></header><section class="tt-advisor-provider-body"></section>',n=a.querySelector(".tt-advisor-provider"),i=a.querySelector(".tt-advisor-provider-body"),b=e.subscribe(k=>{k==="chat-changing"&&c&&(N(),m=null,S=z()?"loading":"deferred",d?.unmount(),d=null,i.innerHTML='<div class="tt-empty">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u804A\u5929\u2026</div>'),k==="error"&&S&&c&&z()&&(i.innerHTML='<div class="tt-error">\u5F53\u524D\u804A\u5929\u6570\u636E\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u8BD5\u540C\u6B65\u8D26\u6237\u6216\u91CD\u65B0\u6253\u5F00\u5DF2\u4FDD\u5B58\u7684\u804A\u5929\u3002</div>'),k==="ready"&&S&&S!=="deferred"&&c&&z()&&e.remote?.workbenchReady?.()!==!1&&(S="ready"),k==="invalidated"&&c&&(N(),m=null,S=null,d?.unmount(),d=null,r.onInvalidate?.(),i.innerHTML='<div class="tt-error">\u8D26\u6237 Context \u5DF2\u53D8\u5316\uFF0C\u65E7\u89C6\u56FE\u5DF2\u5173\u95ED\uFF0C\u8BF7\u540C\u6B65\u8D26\u6237\u3002</div>'),S==="ready"&&c&&z()&&F(),R()},{isVisible:z}),h=t.bus?.on?.("shell:opened",()=>void W())||null,f=Qt(t,r.recoveryDomain,()=>{c&&R()}),R(),await G()},beforeLeave:p(()=>d?.beforeLeave?d.beforeLeave():r.beforeLeave?r.beforeLeave({signal:w.signal}):!0,"beforeLeave"),unmount(){c=!1,$(!1),N(),b?.(),h?.(),h=null,f?.(),f=null,d?.unmount(),d=null,r.onUnmount?.(),a?.classList.remove("tt-advisor-provider-host"),r.flushOnUnmount&&e.mode==="server"&&(e.remote?.pending?.size||e.remote?.hasPendingSettings?.())&&!e.remote.error&&e.flush().catch(()=>{})}}}p(ur,"wrapOracleProviderApp");export{ao as a,no as b,co as c,so as d,mo as e,xo as f,go as g,Ie as h,fo as i,me as j,Lo as k,Eo as l,To as m,Ao as n,ct as o,Ft as p,Ve as q,Po as r,Ke as s,Mo as t,Ro as u,Qe as v,eo as w,be as x,Vo as y,ur as z,lr as A};
