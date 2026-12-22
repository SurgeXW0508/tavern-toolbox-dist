import{a as de,b as se}from"./chunk-6YMZDQNY.js";import{a as le}from"./chunk-6SMGMVUF.js";import{a as ce}from"./chunk-JIEYPP2V.js";import{a as pe}from"./chunk-TLXGZ7RP.js";import{a as Qt,b as Zt,d as te,e as ee,f as oe,h as re,j as ie,k as ae,l as bt,m as ht,n as ne,o as kt}from"./chunk-ALOLGFHQ.js";import{b as D}from"./chunk-R27DIDL5.js";import{a as Xt,b as Ct}from"./chunk-4D2JW6YU.js";import{a as Ut,c as Rt,d as Dt,e as Jt,f as Yt,j as pt,k as rt,n as Nt,o as gt,p as Ot,q as Gt,r as vt}from"./chunk-SHRYDVVA.js";import{a as g}from"./chunk-56LVAL7P.js";import{a as l}from"./chunk-C5J664ED.js";var me=l(t=>t.trim().toLocaleLowerCase(),"normalizeQuery"),Oe=l(t=>`${t.name} ${t.model||""}`.toLocaleLowerCase(),"searchableText");function po({profiles:t,connectionId:o,open:r=!1,query:e="",disabled:a=!1,invalid:i,structuredLabel:p=!1}){let s=t.find(w=>w.id===o),y=typeof i=="boolean"?i:!!o&&!s,f=s?`${s.name}${s.model?` \xB7 ${s.model}`:""}`:y?o?`\u8FDE\u63A5\u5DF2\u5931\u6548 \xB7 ${o}`:"\u8FDE\u63A5\u5DF2\u5931\u6548":"\u672A\u914D\u7F6E\u8FDE\u63A5",h=me(e),n=!1,d=r?t.map(w=>{let k=Oe(w),v=k.includes(h);n||(n=v);let E=w.id===o,j=p?E?D("check","tt-oracle-picker-check"):"":E?"\u2713":"";return`<button data-connection-select="${g(w.id)}" data-connection-search-text="${g(k)}" title="${g(w.name)}" class="${E?"active":""}" ${v?"":"hidden"}><span><strong>${g(w.name)}</strong><small>${g(w.model||"\u8DDF\u968F\u9152\u9986\u5F53\u524D\u6A21\u578B")}</small></span><em>${j}</em></button>`}).join(""):"",m;p?s&&s.model?m=`<span class="tt-oracle-picker-label"><span class="tt-oracle-picker-provider">${g(s.name)}</span><span class="tt-oracle-picker-sep" aria-hidden="true">\xB7</span><span class="tt-oracle-picker-model">${g(s.model)}</span></span>`:s?m=`<span class="tt-oracle-picker-label"><span class="tt-oracle-picker-model">${g(s.name)}</span></span>`:y?m='<span class="tt-oracle-picker-label"><span class="tt-oracle-picker-model">\u8FDE\u63A5\u5DF2\u5931\u6548</span></span>':m='<span class="tt-oracle-picker-label"><span class="tt-oracle-picker-model">\u672A\u914D\u7F6E\u8FDE\u63A5</span></span>':m=`<span>${g(f)}</span>`;let u=D("chevron-down","tt-oracle-picker-chevron");return`<div class="tt-oracle-connection-picker${p?" is-structured":""}${y?" is-invalid":""}" data-oracle-menu-owner>
    <button type="button" class="tt-oracle-picker-current" data-oracle-menu-anchor data-connection-toggle aria-expanded="${r}" aria-invalid="${y}" title="${g(f)}" ${a?"disabled":""}>${m}<em>${u}</em></button>
    ${r?`<div class="tt-oracle-picker-menu tt-oracle-connection-menu" data-oracle-menu-content><header><strong>\u9009\u62E9\u8FDE\u63A5\u4E0E\u6A21\u578B</strong><small>${t.length} \u4E2A</small></header>${y?'<p class="tt-oracle-picker-warning">\u539F\u5148\u4FDD\u5B58\u7684\u8FDE\u63A5\u5F53\u524D\u4E0D\u53EF\u7528\u3002\u91CD\u65B0\u9009\u62E9\u524D\u4E0D\u4F1A\u53D1\u9001\u6A21\u578B\u8BF7\u6C42\u3002</p>':""}${t.length>7?`<input data-connection-search value="${g(e)}" placeholder="\u641C\u7D22 API \u6216\u6A21\u578B\u2026" aria-label="\u641C\u7D22\u8FDE\u63A5\u4E0E\u6A21\u578B">`:""}<div class="tt-oracle-picker-list">${d}<p data-connection-empty ${n?"hidden":""}>\u6CA1\u6709\u5339\u914D\u7684\u8FDE\u63A5\u6216\u6A21\u578B\u3002</p></div></div>`:""}
  </div>`}l(po,"renderOracleConnectionPicker");function lo(t,o){let r=t.querySelector(".tt-oracle-connection-menu"),e=r?.querySelector("[data-connection-search]");if(!e)return;let a=[...r.querySelectorAll("[data-connection-search-text]")],i=r.querySelector("[data-connection-empty]"),p=!1,s=l(()=>{o(e.value);let y=me(e.value),f=!1;for(let h of a)h.hidden=!h.dataset.connectionSearchText.includes(y),f||(f=!h.hidden);i.hidden=f},"filter");e.addEventListener("compositionstart",()=>{p=!0}),e.addEventListener("compositionend",()=>{p=!1,s()}),e.addEventListener("input",y=>{!p&&!y.isComposing&&s()})}l(lo,"bindOracleConnectionSearch");function mo({container:t,document:o,logSelector:r,messageAttr:e,messageCount:a,lastMessageId:i,messages:p=null,liveText:s="",assistantLabel:y="\u63A5\u6536\u4E2D",waitingPlaceholder:f=!1,waitingLabel:h="\u7B49\u5F85\u54CD\u5E94",waitingText:n="\u6B63\u5728\u7B49\u5F85\u6A21\u578B\u8FD4\u56DE\u5185\u5BB9\u2026",taskId:d="",clearTaskId:m=""}){let u=t?.querySelector(r);if(!u)return!1;let w=Array.isArray(p),k=Number.isInteger(a)?a:w?p.length:0;if((k>0||s||f)&&u.querySelector(".tt-oracle-empty"))return!1;if(e){let c=u.querySelectorAll(`[${e}]`),b=i!==void 0?String(i??""):w&&k>0?String(p[k-1]?.id??""):"",q=c.length>0?String(c[c.length-1].getAttribute(e)??""):"";if(c.length!==k||b!==q)return!1}let v=u.scrollHeight-u.scrollTop-u.clientHeight<48,E=Array.from(u.querySelectorAll("article.live"));if(!s&&!f){if(m)for(let c of E){let b=c.getAttribute("data-live-task")||"";(!b||b===m)&&c.remove()}else if(d)for(let c of E){let b=c.getAttribute("data-live-task")||"";(!b||b===d)&&c.remove()}else for(let c of E)c.remove();return!0}if(d)for(let c of E){let b=c.getAttribute("data-live-task")||"";b&&b!==d&&c.remove()}let j=E.find(c=>{if(!c.isConnected)return!1;let b=c.getAttribute("data-live-task")||"";return!d||!b||b===d})||null,I=!s&&!!f,T=I?h:y,N=I?n:s;if(j){j.classList.toggle("waiting",I),d&&j.setAttribute("data-live-task",d);let c=j.querySelector("small");c&&c.textContent!==T&&(c.textContent=T)}else{let c=o||u.ownerDocument;j=c.createElement("article"),j.className=I?"assistant live waiting":"assistant live",d&&j.setAttribute("data-live-task",d);let b=c.createElement("small");b.textContent=T,j.append(b,c.createElement("div")),u.appendChild(j)}let O=j.querySelector("div");return O&&O.textContent!==N&&(O.textContent=N),v&&(u.scrollTop=u.scrollHeight),!0}l(mo,"updateOracleStreamLog");function xo({container:t,logSelector:o,latestSelector:r,visibleClass:e="visible",onScroll:a=null}){let i=t?.querySelector(o),p=r?t?.querySelector(r):null,s=l(()=>{if(!i)return!0;let f=i.scrollHeight-i.scrollTop-i.clientHeight<48;return p?.classList.toggle(e,!f),f},"syncLatestVisibility");return i?.addEventListener("scroll",()=>{let y=s();a?.({atBottom:y,scrollTop:i.scrollTop,jumped:!1})},{passive:!0}),p?.addEventListener("click",()=>{i&&(i.scrollTo?.({top:i.scrollHeight,behavior:"smooth"}),i.scrollTop=i.scrollHeight,p.classList.remove(e),a?.({atBottom:!0,scrollTop:i.scrollTop,jumped:!0}))}),s(),{syncLatestVisibility:s}}l(xo,"bindOracleChatLogScroll");function go({container:t,inputSelector:o='[name="input"]',sendSelector:r="[data-send]",minHeight:e=40,maxHeight:a=112,getDraft:i,onDraftChange:p,onBlur:s=null,createSendGuard:y=null,onSend:f}){let h=t?.querySelector(o)||null,n=r?t?.querySelector(r):null,d=l(()=>{let c=h?.ownerDocument?.defaultView,b=typeof t?.getBoundingClientRect=="function"?t.getBoundingClientRect():null,q=Number(b?.width||c?.innerWidth||1024),P=Number(b?.height||c?.innerHeight||760),R=q<600?96:q<1024?128:164,x=P>0?Math.round(P*(q<600?.18:.22)):R,C=Math.min(a,R,Math.max(e+36,x));return Math.max(e,C)},"resolveMaxHeight"),m=l(()=>{if(!h)return;if(!String(h.value||"")){h.style.height=`${e}px`,h.style.overflowY="hidden";return}let c=d();h.style.height="auto";let b=Number(h.scrollHeight)||0;b>0?(h.style.height=`${Math.min(c,Math.max(e,b))}px`,h.style.overflowY=b>c+1?"auto":"hidden"):(h.style.height="",h.style.overflowY="hidden")},"resize");if(h&&typeof i=="function"){let c=String(i()??"");h.value!==c&&(h.value=c)}let u=l(c=>{p?.(c.target.value,{source:"input"}),m()},"handleInput"),w=l(c=>{p?.(c.currentTarget.value,{source:"compositionend"}),m()},"handleCompositionEnd"),k=s?c=>{s(c.currentTarget.value)}:null;h?.addEventListener("input",u),h?.addEventListener("compositionend",w),k&&h?.addEventListener("blur",k);let v=!1,E=l(async({settleIme:c=!1}={})=>{if(v)return!1;v=!0;let b=y?.()||null;try{if(c&&(h?.blur(),await new Promise(x=>setTimeout(x,0))),b&&typeof b.current=="function"&&!b.current())return!1;let q=t?.querySelector(o),P=typeof i=="function"?String(i()??""):"",R=q?q.value:P;return R!==P&&p?.(R,{source:"submit"}),await f?.(R)}finally{v=!1}},"triggerSend"),j=l(()=>{if(!h)return;let c=typeof i=="function"?String(i()??""):"";h.value!==c&&p?.(h.value,{source:"pointerdown"})},"handleSendPointerDown"),I=l(()=>{E({settleIme:!0})},"handleSendClick"),T=l(c=>{if(c.key!=="Enter"||c.isComposing)return;if(c.altKey){c.preventDefault(),c.stopPropagation();return}if(c.shiftKey)return;c.preventDefault(),c.stopPropagation();let b=c.currentTarget.value,q=typeof i=="function"?String(i()??""):"";b!==q&&p?.(b,{source:"keydown"}),E({settleIme:!1})},"handleKeyDown");n?.addEventListener("pointerdown",j),n?.addEventListener("click",I),h?.addEventListener("keydown",T);let N=!1,O=l(()=>{N||(N=!0,h?.removeEventListener("input",u),h?.removeEventListener("compositionend",w),k&&h?.removeEventListener("blur",k),h?.removeEventListener("keydown",T),n?.removeEventListener("pointerdown",j),n?.removeEventListener("click",I))},"dispose");return m(),{input:h,resize:m,triggerSend:E,dispose:O}}l(go,"bindOracleComposerInput");function vo(t,o='[name="input"]'){if(!t)return null;let e=t.ownerDocument?.activeElement||null;if(!e||!t.contains?.(e))return null;let a=o?t.querySelector(o):null;return!a||e!==a?null:{selector:o,selectionStart:typeof a.selectionStart=="number"?a.selectionStart:null,selectionEnd:typeof a.selectionEnd=="number"?a.selectionEnd:null,selectionDirection:typeof a.selectionDirection=="string"?a.selectionDirection:void 0,scrollTop:typeof a.scrollTop=="number"?a.scrollTop:0}}l(vo,"captureComposerFocus");function bo(t,o){if(!t||!o?.selector)return!1;let r=t.querySelector(o.selector);if(!r||r.disabled)return!1;try{r.focus?.({preventScroll:!0})}catch{try{r.focus?.()}catch{}}if(typeof r.setSelectionRange=="function"&&typeof o.selectionStart=="number"&&typeof o.selectionEnd=="number"){let e=typeof r.value=="string"?r.value.length:0,a=Math.max(0,Math.min(e,o.selectionStart)),i=Math.max(a,Math.min(e,o.selectionEnd));try{o.selectionDirection?r.setSelectionRange(a,i,o.selectionDirection):r.setSelectionRange(a,i)}catch{}}if(typeof o.scrollTop=="number")try{r.scrollTop=o.scrollTop}catch{}return!0}l(bo,"restoreComposerFocus");var lt=6,It=new WeakMap;function Ie(t,o){let r=Qt(t.ownerDocument),e={top:r.top+lt,bottom:r.bottom-lt,left:r.left+lt,right:r.right-lt};for(let a=t.parentElement;a;a=a.parentElement){let i=o.getComputedStyle(a),p=/^(auto|scroll|hidden|clip)$/.test(i.overflowX),s=/^(auto|scroll|hidden|clip)$/.test(i.overflowY);if(!p&&!s)continue;let y=a.getBoundingClientRect(),f=y.top+a.clientTop,h=y.left+a.clientLeft;if(p&&(e.left=Math.max(e.left,h),e.right=Math.min(e.right,h+a.clientWidth)),s&&(e.top=Math.max(e.top,f),e.bottom=Math.min(e.bottom,f+a.clientHeight)),a.id==="tavern-toolbox-root")break}return e}l(Ie,"clippingBounds");function zt(t,o,r="below"){let e=t?.ownerDocument?.defaultView;if(!t||!o||!e?.getComputedStyle||!e.requestAnimationFrame)return()=>{};let a=t.closest("#tavern-toolbox-root")||t.offsetParent,i=0,p=0,s=l(()=>{i=0;let n=t.offsetParent;if(!n||!o.isConnected||t.hidden)return;let d=Ie(t,e),m=o.getBoundingClientRect(),u=m.bottom>d.top&&m.top<d.bottom&&d.right>d.left;if(t.style.visibility=u?"":"hidden",!u)return;let w=Math.max(0,d.bottom-m.bottom-lt),k=Math.max(0,m.top-d.top-lt),v=r==="above"?k:w,E=r==="above"?w:k,I=(v>=160||v>=E)===(r==="above"),T=I?k:w,N=n.getBoundingClientRect().top+n.clientTop-n.scrollTop;t.style.setProperty("--tt-oracle-menu-space",`${Math.floor(T)}px`),t.style.maxWidth=`${Math.floor(d.right-d.left)}px`,t.style.top=`${(I?m.top-lt:m.bottom+lt)-N}px`,t.style.bottom="auto";let O=t.getBoundingClientRect(),c=O.left-p;p=Math.max(d.left,Math.min(c,d.right-O.width))-c,t.style.translate=`${p}px ${I?"-100%":"0px"}`},"position"),y=l(()=>{i||(i=e.requestAnimationFrame(s))},"schedule");s();let f=Zt(e,y),h=e.ResizeObserver?new e.ResizeObserver(y):null;return h?.observe(o),a&&h?.observe(a),a?.addEventListener("scroll",y,!0),()=>{f(),h?.disconnect(),a?.removeEventListener("scroll",y,!0),i&&e.cancelAnimationFrame(i),t.style.removeProperty("--tt-oracle-menu-space");for(let n of["max-width","top","bottom","translate","visibility"])t.style.removeProperty(n)}}l(zt,"bindOracleAnchoredMenu");function Be(t){It.get(t)?.forEach(o=>o()),It.delete(t)}l(Be,"disposeOracleMenus");function wo(t){Be(t);let o=[];for(let r of t.querySelectorAll("[data-oracle-menu-owner]")){let e=r.querySelector("[data-oracle-menu-content]");if(!e)continue;let a=r.querySelector("[data-oracle-menu-anchor]"),i=l(()=>zt(e,a,e.dataset.oracleMenuSide),"bind");if(r.localName!=="details"){o.push(i());continue}let p=r.open?i():null,s=l(()=>{p?.(),p=r.open?i():null},"toggle");r.addEventListener("toggle",s),o.push(()=>{r.removeEventListener("toggle",s),p?.()})}o.length&&It.set(t,o)}l(wo,"bindOracleMenus");function xe(t){if(!t?.querySelectorAll)return{closeAll(){},sync(){},destroy(){}};let o=ce(t);return{closeAll(r={focus:!1}){o?.closeAll?.(r)},sync(){o?.sync?.()},destroy(){o?.destroy?.(),o=null}}}l(xe,"mountOracleChoiceSelects");function Ao({title:t,back:o,backAttribute:r,refreshAttribute:e="data-refresh",iconOnly:a=!1}){return`<header class="tt-oracle-settings-head tt-prompt-head${a?" tt-prompt-head--icon-only":""}"><button type="button" ${r} ${a?`class="tt-prompt-head-icon" title="${g(o)}" aria-label="${g(o)}"`:""}>${a?D("back"):`\u2039 ${g(o)}`}</button><div><strong>${g(t)}</strong><small>Prompt \u5DE5\u4F5C\u533A \xB7 \u914D\u7F6E\u4E0E\u672C\u8F6E\u4E0A\u4E0B\u6587</small></div><button type="button" ${e} ${a?'class="tt-prompt-head-icon" aria-label="\u91CD\u8BFB"':""} title="\u91CD\u8BFB\uFF1A\u53EA\u91CD\u65B0\u8BFB\u53D6\u5B9E\u65F6\u4E0A\u4E0B\u6587\uFF0C\u4E0D\u4FEE\u6539\u8BBE\u7F6E\u3001\u8349\u7A3F\u6216\u8D44\u6599\u9009\u62E9">${a?D("refresh"):"\u21BB \u91CD\u8BFB"}</button></header>`}l(Ao,"renderPromptHeader");function To(t,o,r="data-prompt-tab"){return`<nav class="tt-prompt-tabs" aria-label="Prompt \u5DE5\u4F5C\u533A">${t.map(e=>{let[a,i,p]=e;if(p&&typeof p=="object"){let s=p.dirty?'<span class="tt-prompt-tab-dot" aria-label="\u6709\u672A\u4FDD\u5B58\u4FEE\u6539"></span>':"";return`<button type="button" ${r}="${a}" class="${a===o?"active":""}" aria-selected="${a===o}"><span class="tt-prompt-tab-lbl">${g(i)}</span>${s}</button>`}return`<button type="button" ${r}="${a}" class="${a===o?"active":""}" aria-selected="${a===o}">${i}</button>`}).join("")}</nav>`}l(To,"renderPromptTabs");function Mo(t,{officialLabel:o="\u{1F512} \u5B98\u65B9\u9ED8\u8BA4"}={}){let r=t.promptProfiles;if(!r)return"";let e=r.activeId==="official",a=e&&!String(o||"").includes("\u{1F512}");return`<section class="tt-prompt-profile" data-prompt-profile-context="${g(r.activeId)}">
    <div class="tt-prompt-profile-current"><span><small>\u914D\u7F6E</small><strong>${a?D("lock","tt-prompt-inline-ico"):""}<span>${e?g(o):g(vt(t))}</span></strong></span><small>${e?"\u53EA\u8BFB \xB7 \u968F\u7248\u672C\u7EF4\u62A4":"\u5F53\u524D\u4F7F\u7528 \xB7 \u4FEE\u6539\u540E\u4FDD\u5B58\u751F\u6548"}</small></div>
    <button type="button" data-prompt-manage><span>\u7BA1\u7406</span>${D("chevron-right","tt-prompt-inline-ico")}</button>
  </section>`}l(Mo,"renderPromptProfile");function st(t){return t?.enabled===!1||t?.status?.startsWith("\u5DF2\u505C\u7528")?{text:"\u5DF2\u505C\u7528",kind:"neutral"}:/尚未|未填写|未输入/.test(t?.status||"")?{text:"\u5C1A\u672A\u586B\u5199",kind:"warning"}:t?.warning?{text:t.status||"\u672A\u8BFB\u53D6",kind:"warning"}:t?.omitted?{text:t.status||"\u5F53\u524D\u4E3A\u7A7A\uFF0C\u4E0D\u53D1\u9001",kind:"warning"}:{text:"\u5DF2\u53D1\u9001",kind:"success"}}l(st,"promptNodeStatus");var ft=l(t=>`~${Math.max(0,Number(t)||0).toLocaleString()}t`,"tokenText");function He(t){return t==="success"?"is-sent":t==="warning"?"is-warn":"is-muted"}l(He,"previewStatusClass");function Po(t,o,{compactSummary:r=!1,loading:e=!1,modeLabel:a=""}={}){let i=t?.sections||[],p=i.filter(v=>!v.omitted),s=Math.max(0,i.length-p.length),y=[...p].sort((v,E)=>E.estimatedTokens-v.estimatedTokens),f=t?.estimatedTokens||0,h=y.slice(0,3),n=Math.max(0,f-h.reduce((v,E)=>v+E.estimatedTokens,0)),d=t?.warnings||[],m=a?`<span class="tt-prompt-preview-mode">${g(a)}</span>`:"",u='<div class="tt-prompt-preview-head-acts"><button type="button" class="tt-prompt-preview-all-btn" data-prompt-preview-all aria-pressed="false">\u5168\u90E8\u5C55\u5F00\u957F\u5377</button><button type="button" data-prompt-copy-all>\u590D\u5236\u5B8C\u6574 Prompt</button></div>',w=r?`<header class="tt-prompt-preview-compact-head"><div class="tt-prompt-preview-compact-stats"><div class="tt-prompt-preview-compact-top"><strong>\u7EA6 ${f.toLocaleString()} tokens</strong>${d.length?`<button type="button" class="tt-prompt-warn-chip" data-preview-warning-toggle aria-expanded="false" title="\u67E5\u770B\u672C\u8F6E\u4E0A\u4E0B\u6587\u6CE8\u610F\u4E8B\u9879">${D("alert-triangle","tt-prompt-inline-ico")}<span>${d.length} \u9879\u6CE8\u610F</span></button>`:""}${e?'<small class="tt-prompt-preview-refreshing">\u5237\u65B0\u4E2D\u2026</small>':""}</div><small class="tt-prompt-preview-compact-sub">${m}${a?" \xB7 ":""}${i.length} \u4E2A\u8282\u70B9${s?` \xB7 \u5DF2\u8DF3\u8FC7 ${s}`:""}</small></div>${u}</header>`:`<header><div><strong>\u672C\u8F6E Prompt</strong><small>\u6309\u5F53\u524D\u914D\u7F6E\u8349\u7A3F\u9884\u89C8\uFF1B\u4FDD\u5B58\u540E\u7528\u4E8E\u8BF7\u6C42</small></div>${u}</header>
    <div class="tt-prompt-summary"><span class="profile"><small>\u914D\u7F6E</small><b>${g(vt(o))}</b></span><span><small>\u53C2\u4E0E\u8282\u70B9</small><b>${p.length} / ${i.length}</b></span><span><small>\u4E3B\u804A\u5929</small><b>${t?.historyCount??"\u2014"} \u6761</b></span>${t?.selectedEntryCount!=null?`<span><small>\u4E16\u754C\u4E66</small><b>${t.selectedEntryCount} \u6761</b></span>`:""}<span class="total"><small>\u9884\u8BA1</small><b>${f.toLocaleString()} tokens</b></span></div>
    ${h.length?`<section class="tt-prompt-breakdown"><strong>\u4E3B\u8981\u6765\u6E90</strong><p>${h.map(v=>`${g(v.title)} ${ft(v.estimatedTokens)}`).join(" \xB7 ")}${n?` \xB7 \u5176\u4ED6 ${ft(n)}`:""}</p></section>`:""}`,k=d.length?r?`<div class="tt-prompt-warning-drawer" data-preview-warning-drawer hidden>${d.map(v=>`<p>${g(v)}</p>`).join("")}</div>`:`<details class="tt-prompt-warning-list"><summary>${D("alert-triangle","tt-prompt-inline-ico")}<span>\u672C\u8F6E\u4E0A\u4E0B\u6587\u5B58\u5728 ${d.length} \u9879\u9700\u8981\u6CE8\u610F</span></summary><div>${d.map(v=>`<p>${g(v)}</p>`).join("")}</div></details>`:"";return`<section class="tt-prompt-preview${r?" is-compact":""}" data-prompt-preview>
    ${w}
    ${t?.blockedReason?`<p class="tt-prompt-blocked">${g(t.blockedReason)}</p>`:""}
    ${k}
    <div class="tt-prompt-preview-workbench">
      <div class="tt-prompt-preview-list">${i.map((v,E)=>{let j=st(v),I=v.editable!==!1,T=r&&v.omitted?`<small class="tt-prompt-warning">${g(v.status||j.text)}</small>`:`<small>${g(v.role)} \xB7 ${ft(v.estimatedTokens)}</small>`,N=r&&v.omitted?"":`<em class="tt-prompt-${j.kind}">${g(j.text)}</em>`;return`<details class="${He(j.kind)}${v.omitted?" omitted":""}" data-prompt-section="${g(v.id)}"><summary><span class="tt-prompt-preview-index">${E+1}</span><div><strong>${v.protected?D("lock","tt-prompt-inline-ico"):""}<span>${g(v.title)}</span></strong>${T}${v.scopeLabel?`<small data-prompt-section-scope>\u89C4\u5219\u8303\u56F4\uFF1A${g(v.scopeLabel)}</small>`:""}</div>${N}<span class="tt-prompt-chevron" aria-hidden="true">${D("chevron-right")}</span></summary><div class="tt-prompt-preview-body">${I?`<button type="button" data-prompt-edit="${g(v.id)}">\u7F16\u8F91\u6B64\u8282\u70B9</button>`:""}<pre></pre></div></details>`}).join("")}</div>
      <aside class="tt-prompt-preview-inspector" data-prompt-preview-inspector aria-label="Prompt \u8282\u70B9\u5168\u6587\u68C0\u89C6"></aside>
    </div>
  </section>`}l(Po,"renderPromptPreview");function Bt(t){let o=t?.closest?.(".tt-oracle-settings")||t,r=t?.ownerDocument||o?.ownerDocument;return Number(o?.getBoundingClientRect?.().width||o?.clientWidth||r?.defaultView?.innerWidth||1024)}l(Bt,"promptWorkspaceWidth");function ve(t){let o=Bt(t);return o<=620?"narrow":o<=920?"medium":"wide"}l(ve,"promptLayoutMode");function Fe(t){return Bt(t)>=680?"split":"overlay"}l(Fe,"promptPreviewLayoutMode");function mt(t){return Bt(t)<=920?"compact":"wide"}l(mt,"promptNodeLayoutMode");function _e(t){let o=t?.closest?.(".tt-oracle-settings, .tt-oracle")||t,r=t?.ownerDocument||o?.ownerDocument;return Number(r?.documentElement?.clientWidth||r?.defaultView?.innerWidth||1024)<600?"sheet":"dialog"}l(_e,"promptDialogPresentation");function dt(t,o,{contained:r=!1}={}){let a=[...t.querySelectorAll(".tt-prompt-dialog-layer")].at(-1);if(!a)return null;a.dataset.layoutWidth=ve(o),a.dataset.presentation=_e(o);let i=o?.closest?.(".tt-oracle-settings")||o?.querySelector?.(".tt-oracle-settings"),p=i||o?.closest?.(".tt-oracle")||o?.querySelector?.(".tt-oracle");if(p){let{accent:s,onAccent:y}=ie(t,p);s&&a.style.setProperty("--tt-dialog-accent",s),y&&a.style.setProperty("--tt-dialog-on-accent",y)}return r&&i&&(a.dataset.contained="true",i.append(a)),a}l(dt,"markPromptDialogLayout");var ut=new WeakMap,Ve=0,be=l(t=>t?.querySelector?.(".tt-oracle-settings")||t?.closest?.(".tt-oracle-settings")||t,"detailWorkspace");function Ht(t,{backLabel:o="\u8FD4\u56DE",eyebrow:r="\u8BE6\u60C5",title:e="",meta:a=[],status:i=null,layerClass:p="",surfaceClass:s="",restoreTarget:y=null,onClose:f=null,observeResize:h=!0,backIconOnly:n=!1,compactHeader:d=!1,headerActionsHtml:m="",modeResolver:u=ve}={}){let w=be(t);if(!w?.ownerDocument)return null;ut.get(w)?.close({restoreFocus:!1});let k=w.ownerDocument,v=k.createElement("section"),E=`tt-prompt-detail-${++Ve}`;v.className=`tt-prompt-detail-layer ${p}`.trim();let j=`<button type="button" class="${n?"icon-only":""}" data-detail-close aria-label="${g(o)}" title="${g(o)}">${n?D("back"):`${D("back","tt-prompt-inline-ico")}<span>${g(o)}</span>`}</button>`,I=`<strong id="${E}">${g(e)}</strong>${a.map($=>`<small>${g($)}</small>`).join("")}`,T=d?`<header class="tt-prompt-detail-head-compact">${j}<div class="tt-prompt-detail-title">${I}</div>${m||i?`<div class="tt-prompt-detail-head-acts">${i&&!m?`<em class="${g(i.className||"")}">${g(i.text||"")}</em>`:""}${m}</div>`:""}</header>`:`<header>${j}${m?`<div class="tt-prompt-detail-head-acts">${m}</div>`:`<span>${g(r)}</span>`}</header><div class="tt-prompt-detail-title">${I}${i?`<em class="${g(i.className||"")}">${g(i.text||"")}</em>`:""}</div>`;v.innerHTML=`<button type="button" class="tt-prompt-detail-backdrop" data-detail-close aria-label="\u5173\u95ED${g(r)}" tabindex="-1"></button><section class="tt-prompt-detail-surface ${s}" role="dialog" aria-modal="true" aria-labelledby="${E}">${T}</section>`;let N=v.querySelector(".tt-prompt-detail-surface"),O=[...w.children].map($=>({element:$,inert:$.hasAttribute("inert"),ariaHidden:$.getAttribute("aria-hidden")}));O.forEach(({element:$})=>{$.setAttribute("inert",""),$.setAttribute("aria-hidden","true")});let c=l(()=>{v.classList.remove("narrow","medium","compact","wide"),v.classList.add(u(w))},"applyMode");c();let b=k.defaultView?.ResizeObserver,q=h&&b?new b(c):null,P=k.defaultView;h&&P?.addEventListener?.("resize",c);let R=l(()=>O.forEach(({element:$,inert:M,ariaHidden:A})=>{M||$.removeAttribute("inert"),A==null?$.removeAttribute("aria-hidden"):$.setAttribute("aria-hidden",A)}),"restoreUnderlay"),x=!1,C=l(({restoreFocus:$=!0,notify:M=!0}={})=>x?!1:(x=!0,q?.disconnect(),h&&P?.removeEventListener?.("resize",c),k.removeEventListener("keydown",L),ut.get(w)?.layer===v&&ut.delete(w),v.remove(),w.classList.remove("tt-prompt-detail-open"),R(),f?.({layer:v,surface:N,notify:M}),$&&!ut.has(w)&&y?.isConnected&&y.focus?.({preventScroll:!0}),!0),"close"),L=l($=>{if(k.querySelector(".tt-dialog-layer"))return;if($.key==="Escape"){$.preventDefault(),C();return}if($.key!=="Tab")return;let M=[...N.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]')];if(!M.length)return;let A=M[0],U=M.at(-1);$.shiftKey&&k.activeElement===A?($.preventDefault(),U.focus()):!$.shiftKey&&k.activeElement===U&&($.preventDefault(),A.focus())},"keydown");v.querySelectorAll("[data-detail-close]").forEach($=>{$.onclick=()=>C()}),k.addEventListener("keydown",L),w.classList.add("tt-prompt-detail-open"),w.append(v),q?.observe(w);let F={layer:v,surface:N,workspace:w,close:C,applyMode:c};return ut.set(w,F),N.querySelector("[data-detail-close]")?.focus({preventScroll:!0}),F}l(Ht,"mountPromptDetailLayer");function ge(t,o){let r=be(t),e=r&&ut.get(r);return e?e.close(o):!1}l(ge,"closePromptDetail");var $t=new WeakMap;function We(t){let o=$t.get(t);o?.observer?.disconnect?.(),o?.disposeResize?.(),o?.close?.({restoreFocus:!1,notify:!1}),$t.delete(t)}l(We,"disposePromptPreview");function Ke(t,o,r,e,a){let i=!!(e&&o?.editable!==!1),p=i?`<button type="button" class="tt-prompt-detail-head-edit" data-detail-edit><span>\u7F16\u8F91\u6B64\u8282\u70B9</span>${D("chevron-right","tt-prompt-inline-ico")}</button>`:"",s=Ht(t,{backLabel:"\u672C\u8F6E\u9884\u89C8",backIconOnly:!0,compactHeader:!0,eyebrow:"Prompt \u8282\u70B9\u8BE6\u60C5",title:o.title,meta:[`${o.protected?"\u53D7\u4FDD\u62A4\u534F\u8BAE \xB7 ":""}${o.role} \xB7 ${ft(o.estimatedTokens)}`,...o.scopeLabel?[`\u89C4\u5219\u8303\u56F4\uFF1A${o.scopeLabel}`]:[]],status:{text:r.text,className:`tt-prompt-${r.kind}`},headerActionsHtml:p,layerClass:"tt-prompt-preview-layer",surfaceClass:"tt-prompt-preview-detail",restoreTarget:a,onClose:l(()=>{let n=$t.get(t);n&&(n.close=null)},"onClose")});if(!s)return;s.layer.dataset.promptDetailPanel=o.id;let y=t.ownerDocument.createElement("pre");y.textContent=o.content||"\u5F53\u524D\u4E3A\u7A7A\uFF0C\u4E0D\u53D1\u9001",s.surface.append(y);let f=s.surface.querySelector("[data-detail-edit]");f&&i&&(f.onclick=()=>{s.close({restoreFocus:!1}),e(o.id)});let h=$t.get(t);h&&(h.close=s.close)}l(Ke,"openPromptPreviewPanel");function Ro(t,o,r,e){We(t);let a=t.querySelector("[data-prompt-preview]");if(!a)return;let i=o?.sections||[],p=a.querySelector("[data-prompt-preview-inspector]"),s=a.querySelector("[data-prompt-preview-all]"),y=a.ownerDocument||r?.host?.document,f={close:null,observer:null,disposeResize:null};$t.set(t,f);let h=i.find(c=>!c.omitted)||i[0]||null,n=h?.id||"",d=!1,m=l(()=>Fe(a)==="split","isSplit"),u=l(()=>{a.querySelectorAll("[data-prompt-section]").forEach(c=>{let b=c.dataset.promptSection===n;c.classList.toggle("is-active",b);let q=c.querySelector("summary");q&&q.setAttribute("aria-current",b?"true":"false")})},"syncActiveRow"),w=l(()=>{if(!p||!y)return;if(!m()){p.innerHTML="";return}if(!i.length){p.innerHTML='<p class="tt-prompt-preview-inspector-empty">\u5F53\u524D\u6CA1\u6709\u53EF\u9884\u89C8\u7684\u8282\u70B9\u3002</p>';return}if(d){p.classList.add("is-all"),p.innerHTML=`<div class="tt-prompt-preview-scroll-all">${i.map((x,C)=>{let L=st(x),F=!!(e&&x?.editable!==!1);return`<article class="tt-prompt-preview-chunk${x.omitted?" is-omitted":""}${x.id===n?" is-active":""}" data-preview-chunk="${g(x.id)}">
          <header class="tt-prompt-preview-chunk-head">
            <div class="tt-prompt-preview-chunk-title">
              <span class="tt-prompt-preview-index">${C+1}</span>
              <strong>${x.protected?D("lock","tt-prompt-inline-ico"):""}<span>${g(x.title)}</span></strong>
              <small>${g(x.role)} \xB7 ${ft(x.estimatedTokens)}${x.scopeLabel?` \xB7 \u89C4\u5219\u8303\u56F4\uFF1A${g(x.scopeLabel)}`:""}</small>
            </div>
            <div class="tt-prompt-preview-chunk-acts">
              <em class="tt-prompt-${L.kind}">${g(L.text)}</em>
              ${F?`<button type="button" class="tt-prompt-preview-inspector-edit" data-inspector-edit="${g(x.id)}"><span>\u7F16\u8F91\u6B64\u8282\u70B9</span>${D("chevron-right","tt-prompt-inline-ico")}</button>`:""}
            </div>
          </header>
          <pre data-chunk-pre="${g(x.id)}"></pre>
        </article>`}).join("")}</div>`,i.forEach(x=>{let C=p.querySelector(`[data-chunk-pre="${x.id.replace(/"/g,'\\"')}"]`);C&&(C.textContent=x.content||"\u5F53\u524D\u4E3A\u7A7A\uFF0C\u4E0D\u53D1\u9001")}),p.querySelectorAll("[data-inspector-edit]").forEach(x=>{x.onclick=()=>e?.(x.dataset.inspectorEdit)});return}p.classList.remove("is-all");let c=i.find(x=>x.id===n)||h;if(!c){p.innerHTML='<p class="tt-prompt-preview-inspector-empty">\u70B9\u51FB\u5DE6\u4FA7\u8282\u70B9\u67E5\u770B\u5B8C\u6574\u5185\u5BB9\u3002</p>';return}n=c.id;let b=st(c),q=!!(e&&c?.editable!==!1);p.innerHTML=`<header class="tt-prompt-preview-inspector-head">
      <div class="tt-prompt-preview-inspector-title">
        <strong>${c.protected?D("lock","tt-prompt-inline-ico"):""}<span>${g(c.title)}</span></strong>
        <small>${c.protected?"\u53D7\u4FDD\u62A4\u534F\u8BAE \xB7 ":""}${g(c.role)} \xB7 ${ft(c.estimatedTokens)}${c.scopeLabel?` \xB7 \u89C4\u5219\u8303\u56F4\uFF1A${g(c.scopeLabel)}`:""}</small>
      </div>
      <div class="tt-prompt-preview-inspector-acts">
        <em class="tt-prompt-${b.kind}">${g(b.text)}</em>
        ${q?`<button type="button" class="tt-prompt-preview-inspector-edit" data-inspector-edit="${g(c.id)}"><span>\u7F16\u8F91\u6B64\u8282\u70B9</span>${D("chevron-right","tt-prompt-inline-ico")}</button>`:""}
      </div>
    </header>
    <pre class="tt-prompt-preview-inspector-pre"></pre>`;let P=p.querySelector(".tt-prompt-preview-inspector-pre");P&&(P.textContent=c.content||"\u5F53\u524D\u4E3A\u7A7A\uFF0C\u4E0D\u53D1\u9001");let R=p.querySelector("[data-inspector-edit]");R&&q&&(R.onclick=()=>e?.(c.id))},"renderInspector"),k=l(()=>{let c=m();a.dataset.previewLayout=c?"split":"overlay",c?(f.close?.({restoreFocus:!1,notify:!1}),f.close=null,u(),w()):p&&(p.innerHTML="")},"syncLayout");s&&(s.onclick=()=>{d=!d,s.setAttribute("aria-pressed",String(d)),s.classList.toggle("is-on",d),s.textContent=d?"\u8FD4\u56DE\u5355\u8282\u70B9\u89C6\u56FE":"\u5168\u90E8\u5C55\u5F00\u957F\u5377",w()});let v=a.querySelector("[data-preview-warning-toggle]"),E=a.querySelector("[data-preview-warning-drawer]");v&&E&&(v.onclick=()=>{let c=E.hidden;E.hidden=!c,v.setAttribute("aria-expanded",String(c)),v.classList.toggle("is-open",c)}),a.querySelectorAll("[data-prompt-edit]").forEach(c=>{let b=i.find(P=>P.id===c.dataset.promptEdit),q=!!(e&&b?.editable!==!1);c.hidden=!q,c.onclick=()=>q&&e?.(c.dataset.promptEdit)}),a.querySelectorAll("[data-prompt-section]").forEach(c=>{let b=i.find(q=>q.id===c.dataset.promptSection);c.querySelector("summary").addEventListener("click",q=>{if(q.preventDefault(),!!b){if(m()){if(n=b.id,u(),d){p?.querySelectorAll("[data-preview-chunk]").forEach(x=>{x.classList.toggle("is-active",x.dataset.previewChunk===n)});let P=p?.querySelector(`[data-preview-chunk="${b.id.replace(/"/g,'\\"')}"]`),R=p?.querySelector(".tt-prompt-preview-scroll-all");P&&R&&(R.scrollTop=Math.max(0,P.offsetTop-R.offsetTop-6))}else w();return}Ke(t,b,st(b),e,c.querySelector("summary"))}}),c.addEventListener("toggle",()=>{if(!m()){c.open=!1;return}let q=c.querySelector("pre");q&&(q.textContent=c.open?b?.content||"\u5F53\u524D\u4E3A\u7A7A\uFF0C\u4E0D\u53D1\u9001":"")})}),a.querySelector("[data-prompt-copy-all]").onclick=async()=>{let c=(o?.messages||i.flatMap(b=>b.messages||[])).map(b=>`[${b.role}]
${b.content}`).join(`

`);try{await te(r.host.document,c),r.notifications.success("\u5DF2\u590D\u5236\u5B8C\u6574 Prompt")}catch{r.notifications.error("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u526A\u8D34\u677F\u6743\u9650")}},k();let j=m(),I=l(()=>{let c=m();c!==j&&(j=c,k())},"handleResize"),T=y?.defaultView,N=T?.ResizeObserver,O=a.closest(".tt-oracle-settings")||a;N&&O&&(f.observer=new N(I),f.observer.observe(O)),T?.addEventListener&&(T.addEventListener("resize",I),f.disposeResize=()=>T.removeEventListener("resize",I))}l(Ro,"bindPromptPreview");function Ue(t,o,r=null){return new Promise(e=>{if(o?.aborted){e("cancel");return}let a=ee(t,"tt-prompt-dialog-layer");a.innerHTML='<section class="tt-dialog tt-prompt-dialog" role="dialog" aria-modal="true"><h3>\u6709\u672A\u4FDD\u5B58\u4FEE\u6539</h3><p>\u4FDD\u5B58\u914D\u7F6E\u540E\u7EE7\u7EED\uFF0C\u6216\u653E\u5F03\u672C\u6B21\u8349\u7A3F\u3002</p><div class="tt-dialog-actions"><button data-cancel data-choice="cancel">\u53D6\u6D88</button><button data-choice="discard">\u653E\u5F03\u4FEE\u6539</button><button class="primary" data-choice="save">\u4FDD\u5B58\u4FEE\u6539</button></div></section>';let i=l(f=>{o?.removeEventListener("abort",p),t.removeEventListener("keydown",s),y(),a.remove(),e(f)},"close"),p=l(()=>i("cancel"),"abort");o?.addEventListener("abort",p,{once:!0});let s=l(f=>{f.key==="Escape"&&oe(a)&&i("cancel")},"keydown");a.querySelectorAll("[data-choice]").forEach(f=>f.onclick=()=>i(f.dataset.choice)),t.addEventListener("keydown",s);let y=re(a);dt(t,r),a.querySelector("button")?.focus({preventScroll:!0})})}l(Ue,"resolvePromptDraft");function Je(t,{anchor:o=null,settings:r,officialLabel:e="\u{1F512} \u5B98\u65B9\u9ED8\u8BA4",templateList:a=[],signal:i}){let p=r.promptProfiles.activeId,s=r.promptProfiles.items||[],y=String(e||"\u{1F512} \u5B98\u65B9\u9ED8\u8BA4"),f=p==="official",h=`tt-pm-title-${Math.random().toString(36).slice(2,8)}`,n=s.length?`<div class="tt-pm-list">${s.map(u=>{let w=p===u.id,k=g(u.id),v=g(u.name);return`<div class="tt-pm-card tt-action-choice-row${w?" is-active":""}">
          <button type="button" class="tt-pm-card-main tt-action-choice" data-dialog-choice="${k}">
            <span class="tt-pm-lead${w?" is-checked":""}" aria-hidden="true">${w?D("check"):""}</span>
            <span class="tt-pm-card-copy">
              <strong>${v}</strong>
            </span>
            ${w?'<span class="tt-pm-active-tag">\u5F53\u524D</span>':""}
          </button>
          <div class="tt-pm-card-acts">
            <button type="button" class="tt-pm-ic" data-dialog-choice="__op:rename:${k}" title="\u91CD\u547D\u540D" aria-label="\u91CD\u547D\u540D ${v}">${D("edit")}</button>
            <button type="button" class="tt-pm-ic" data-dialog-choice="__op:copy:${k}" title="\u590D\u5236\u914D\u7F6E" aria-label="\u590D\u5236 ${v}">${D("copy")}</button>
            <button type="button" class="tt-pm-ic is-danger" data-dialog-choice="__op:delete:${k}" title="\u5220\u9664\u914D\u7F6E" aria-label="\u5220\u9664 ${v}">${D("trash")}</button>
            <button type="button" class="tt-action-choice-more tt-pm-more" data-dialog-choice="__manage:${k}" title="\u7BA1\u7406\u914D\u7F6E ${v}" aria-label="\u7BA1\u7406\u914D\u7F6E ${v}">${D("more")}</button>
          </div>
        </div>`}).join("")}</div>`:`<p class="tt-pm-empty-inline">${a.length?"\u6682\u65E0\u81EA\u5B9A\u4E49\u914D\u7F6E\uFF0C\u53EF\u9009\u7528\u4E0B\u65B9\u6A21\u677F\u6216\u57FA\u4E8E\u9ED8\u8BA4\u65B0\u5EFA":"\u6682\u65E0\u81EA\u5B9A\u4E49\u914D\u7F6E\uFF0C\u57FA\u4E8E\u9ED8\u8BA4\u65B0\u5EFA\u540E\u53EF\u81EA\u7531\u7F16\u8F91\u8282\u70B9"}</p>`,d=a.length?`<section class="tt-pm-section tt-action-group">
        <div class="tt-pm-sec-head"><h4>\u5B98\u65B9\u6A21\u677F\uFF08\u521B\u5EFA\u4E3A\u6211\u7684\u914D\u7F6E\uFF09</h4></div>
        <div class="tt-pm-tpl-grid">${a.map(u=>`<button type="button" class="tt-pm-tpl-card" data-dialog-choice="__template:${g(u.id)}"${u.description?` title="${g(u.description)}"`:""}>
          <span class="tt-pm-tpl-top"><strong>${g(u.name)}</strong><span class="tt-pm-tpl-use">${D("plus")}<span>\u4F7F\u7528</span></span></span>
          ${u.description?`<small>${g(u.description)}</small>`:""}
        </button>`).join("")}</div>
      </section>`:"",m=`<div class="tt-dialog tt-action-dialog tt-pm-dialog" role="dialog" aria-modal="true" aria-labelledby="${h}">
    <header class="tt-pm-head">
      <div class="tt-pm-head-copy">
        <h3 id="${h}">\u7BA1\u7406 Prompt \u914D\u7F6E</h3>
      </div>
      <div class="tt-pm-head-acts">
        <button type="button" class="tt-pm-close" data-cancel title="\u5173\u95ED" aria-label="\u5173\u95ED">${D("x")}</button>
      </div>
    </header>
    <div class="tt-pm-body">
      <section class="tt-pm-section tt-action-group">
        <div class="tt-pm-sec-head"><h4>\u5185\u7F6E\u914D\u7F6E</h4><small>\u53EA\u8BFB \xB7 \u968F\u7248\u672C\u7EF4\u62A4</small></div>
        <div class="tt-pm-card${f?" is-active":""}">
          <button type="button" class="tt-pm-card-main" data-dialog-choice="official">
            <span class="tt-pm-lead${f?" is-checked":""}" aria-hidden="true">${f?D("check"):""}</span>
            <span class="tt-pm-card-copy">
              <strong>${g(y)}</strong>
            </span>
            ${f?'<span class="tt-pm-active-tag">\u5F53\u524D</span>':""}
          </button>
        </div>
      </section>
      <section class="tt-pm-section tt-action-group">
        <div class="tt-pm-sec-head"><div class="tt-pm-sec-title"><h4>\u6211\u7684\u914D\u7F6E</h4><span class="tt-pm-count">${s.length} \u4EFD</span></div><button type="button" class="tt-pm-add-btn" data-dialog-choice="__new" title="\u57FA\u4E8E\u5B98\u65B9\u9ED8\u8BA4\u65B0\u5EFA\u53EF\u7F16\u8F91\u914D\u7F6E" aria-label="\u4ECE\u5B98\u65B9\u9ED8\u8BA4\u65B0\u5EFA\u6211\u7684\u914D\u7F6E">${D("plus")}<span>\u65B0\u5EFA</span></button></div>
        ${n}
      </section>
      ${d}
    </div>
  </div>`;return ae(t,{layerClass:"tt-prompt-dialog-layer tt-pm-layer",anchor:o,html:m,scrollSelector:".tt-pm-body",responsiveSheetBreakpoint:600,signal:i,setup({overlay:u,close:w}){u.querySelectorAll("[data-dialog-choice]").forEach(v=>{v.onclick=()=>w(v.getAttribute("data-dialog-choice"))});let k=u.querySelector(".tt-dialog");k&&(k.tabIndex=-1,k.focus?.({preventScroll:!0}))}})}l(Je,"promptProfileManagerDialog");function Do({context:t,definition:o,getSaved:r,getDraft:e,apply:a,persist:i,render:p,reread:s,templates:y=null,copyIdPrefix:f=null,officialLabel:h="\u{1F512} \u5B98\u65B9\u9ED8\u8BA4"}){let n=!0,d=!1,m=new AbortController,u=null,w=null,k=null,v=l(()=>{let c=e(),b=r();if(!c||!b)return JSON.stringify(c)!==JSON.stringify(b);let q=c.promptProfiles?.activeId||"official";if(b.promptProfiles?.items&&q!=="official"){let P=b.promptProfiles.items.find(R=>R.id===q);return P?JSON.stringify(rt(c,o))!==JSON.stringify(rt(P.payload,o)):!0}return JSON.stringify(rt(c,o))!==JSON.stringify(rt(b,o))},"dirty"),E=l((c,b={})=>{let q=b?.op==="save-draft",P=c?.promptProfiles?.activeId||"official",R=q?JSON.stringify(rt(c,o)):"",x=Nt(c,o),C=l($=>{if(!$)return n&&!m.signal.aborted&&t.notifications.error("\u914D\u7F6E\u4FDD\u5B58\u5931\u8D25\uFF0C\u8349\u7A3F\u5DF2\u4FDD\u7559"),!1;if(!n||m.signal.aborted)return!1;let M=pt(r()||x);if(q){let A=e(),U=A?.promptProfiles?.activeId||"official";if(U===P&&JSON.stringify(rt(A,o))!==R){let J=pt(rt(A,o)),_={...M,...J};return _.promptProfiles&&M?.promptProfiles?.items?.some(X=>X.id===U)&&(_.promptProfiles={...pt(M.promptProfiles),activeId:U}),a(_,{editedDuringSave:!0}),!0}return a(M,{editedDuringSave:!1}),!0}return a(M,{editedDuringSave:!1}),!0},"finalize"),L=l($=>{if(!n||m.signal.aborted)return!1;let M=String($?.message||$);return t.notifications.error(M.includes("\u8349\u7A3F\u5DF2\u4FDD\u7559")?M:`${M}\uFF1B\u8349\u7A3F\u5DF2\u4FDD\u7559`),!1},"handleError"),F;try{F=i(x,b)}catch($){return L($)}if(F&&typeof F.then=="function"){let $={op:b?.op||"",submittedActiveId:P,submittedPayloadJson:R,promise:null};return $.promise=F.then(C,L).finally(()=>{k===$&&(k=null)}),k=$,$.promise}return C(F)},"commitRaw"),j=l(async(c,b={})=>await E(c,b),"commit"),I=l(async()=>{if(!v()){if(k){let R=await k.promise;return!!(n&&R&&!v())}return!0}let c=await Ue(t.host.document,m.signal,w);if(!n||c==="cancel")return!1;if(c==="save"){if(k){let C=k,L=e(),F=L?.promptProfiles?.activeId||"official",$=JSON.stringify(rt(L,o)),M=C.op==="save-draft"&&F===C.submittedActiveId&&$===C.submittedPayloadJson,A=await C.promise;if(!n||!A)return!1;if(!v())return!0;if(M)return!1}if(!v())return!0;let R=e(),x=await j(R,{op:"save-draft",targetProfileId:R?.promptProfiles?.activeId||"official"});return x&&p(),x&&!v()}if(k)return t.notifications.warning?.("\u5F53\u524D\u914D\u7F6E\u6B63\u5728\u4FDD\u5B58\u4E2D\uFF0C\u8BF7\u7B49\u5F85\u4FDD\u5B58\u5B8C\u6210\u540E\u518D\u653E\u5F03\u4FEE\u6539"),!1;if(!v())return!0;let b=e(),q=b?.promptProfiles?.activeId||"official",P=pt(rt(b,o));return a(pt(r()),{discarded:!0,discardedProfileId:q,discardedPayload:P}),p(),s?.(),!0},"settleDraft"),T=l(()=>u||(u=I().finally(()=>{u=null})),"settle"),N=l(async c=>{if(!d){d=!0;try{await c()}catch(b){t.notifications.error(b.message||String(b))}finally{d=!1}}},"action"),O=l(({focusTemplates:c=!1,anchor:b=null}={})=>void N(async()=>{m.signal.aborted&&(m=new AbortController),n=!0;let q=b||w;if(!await T())return;let P=!!c;for(;n&&!m.signal.aborted;){let R=Nt(r(),o),x=typeof y=="function"?y():y,C=Array.isArray(x)?x:[],L=Je(t.host.document,{anchor:q,settings:R,officialLabel:h,templateList:C,signal:m.signal}),F=dt(t.host.document,q);if(P&&F){P=!1;let J=F.querySelector('[data-dialog-choice^="__template:"]');J?.closest?.(".tt-pm-section,.tt-action-group")?.scrollIntoView?.({block:"start"}),J?.focus?.({preventScroll:!0})}let $=await L;if(!n||!$)return;if($.startsWith("__template:")){let J=$.slice(11),_=C.find(B=>B.id===J);if(!_)continue;let X=ht(t.host.document,{title:"\u4ECE\u5B98\u65B9\u6A21\u677F\u521B\u5EFA\u914D\u7F6E",layerClass:"tt-prompt-dialog-layer",signal:m.signal,fields:[{label:"\u914D\u7F6E\u540D\u79F0",value:_.name,maxLength:80}]});dt(t.host.document,q);let z=await X;if(!n||m.signal.aborted)return;if(!z?.[0]?.trim())continue;let S=typeof _.buildPayload=="function"?_.buildPayload(o):_.payload;await j(Gt(R,o,z[0],S,{idPrefix:_.idPrefix||"prompt-"}),{op:"catalog",action:"template"})&&(p(),s?.());return}if($==="__new"){let J=ht(t.host.document,{title:"\u65B0\u5EFA\u914D\u7F6E",layerClass:"tt-prompt-dialog-layer",signal:m.signal,fields:[{label:"\u914D\u7F6E\u540D\u79F0",value:"\u65B0\u914D\u7F6E",maxLength:80}]});dt(t.host.document,q);let _=await J;if(!n||m.signal.aborted)return;if(!_?.[0]?.trim())continue;let X=gt(R,o,"official");await j(Ot(X,o,_[0]),{op:"catalog",action:"new"})&&p();return}let M="",A="";if($.startsWith("__op:")){let J=$.slice(5),_=J.indexOf(":");if(_<=0)continue;M=J.slice(0,_),A=J.slice(_+1)}else if($.startsWith("__manage:")){A=$.slice(9);let J=gt(R,o,A),_=[{value:"copy",label:"\u590D\u5236\u914D\u7F6E",description:"\u57FA\u4E8E\u8FD9\u4EFD\u81EA\u5B9A\u4E49\u914D\u7F6E\u7EE7\u7EED\u5206\u53C9"},{value:"rename",label:"\u91CD\u547D\u540D"},{value:"delete",label:"\u5220\u9664",danger:!0}],X=ne(t.host.document,{title:vt(J),backLabel:"\u8FD4\u56DE\u4E0A\u4E00\u7EA7",backIconOnly:!0,layerClass:"tt-prompt-dialog-layer",signal:m.signal,groups:[{actions:_}]});if(dt(t.host.document,q),M=await X,!n||m.signal.aborted)return;if(!M||M==="__back")continue}else{if(R.promptProfiles.activeId===$)return;await j(gt(R,o,$),{op:"catalog",action:"select",targetProfileId:$})&&(p(),s?.());return}let U=gt(R,o,A),Z=pt(R);if(M==="copy"||M==="rename"){let J=ht(t.host.document,{title:M==="copy"?"\u590D\u5236\u914D\u7F6E":"\u91CD\u547D\u540D\u914D\u7F6E",layerClass:"tt-prompt-dialog-layer",signal:m.signal,fields:[{label:"\u540D\u79F0",value:vt(U)+(M==="copy"?" \u526F\u672C":""),maxLength:80}]});dt(t.host.document,q);let _=await J;if(!n||m.signal.aborted)return;if(!_?.[0]?.trim())continue;if(M==="copy"){let X=typeof f=="function"?f(A):"prompt-";Z=Ot(U,o,_[0],{idPrefix:X})}else Z.promptProfiles.items.find(X=>X.id===A).name=_[0].trim()}else if(M==="delete"){let J=bt(t.host.document,{title:"\u5220\u9664\u914D\u7F6E",message:`\u5220\u9664\u201C${vt(U)}\u201D\uFF1F${R.promptProfiles.activeId===A?"\u5C06\u6539\u7528\u5B98\u65B9\u9ED8\u8BA4\u3002":""}`,confirmText:"\u5220\u9664",danger:!0,layerClass:"tt-prompt-dialog-layer",signal:m.signal});dt(t.host.document,q);let _=await J;if(!n||m.signal.aborted)return;if(!_)continue;Z.promptProfiles.activeId===A&&(Z=gt(Z,o,"official")),Z.promptProfiles.items=Z.promptProfiles.items.filter(X=>X.id!==A)}await j(Z,{op:"catalog",action:M,targetProfileId:A})&&(p(),M!=="rename"&&s?.());return}}),"openManager");return{dispose(){n=!1,ge(w,{restoreFocus:!1,notify:!1}),m.abort(),d=!1,k=null,u=null,w=null},leave(){return ge(w)?Promise.resolve(!1):T()},openManager:O,save(){if(k)return k.promise.then(()=>{});let c=e(),b={op:"save-draft",targetProfileId:c?.promptProfiles?.activeId||"official"},q=l(R=>{R&&n&&!m.signal.aborted&&(t.notifications.success("\u914D\u7F6E\u5DF2\u4FDD\u5B58"),p())},"done"),P=E(c,b);return P&&typeof P.then=="function"?P.then(q):(q(P),Promise.resolve())},discard(){if(k){t.notifications.warning?.("\u6B63\u5728\u4FDD\u5B58\u914D\u7F6E\uFF0C\u8BF7\u7B49\u5F85\u5F53\u524D\u4FDD\u5B58\u5B8C\u6210");return}let c=e(),b=c?.promptProfiles?.activeId||"official",q=pt(rt(c,o));a(pt(r()),{discarded:!0,discardedProfileId:b,discardedPayload:q}),p(),s?.()},bind(c,{fieldsSelector:b=""}={}){m.signal.aborted&&(m=new AbortController),n=!0,w=c;let q=c.querySelector(".tt-prompt-profile");if(!q)return;let P=e().promptProfiles?.activeId==="official";c.querySelectorAll("[data-oracle-recipe] input, [data-oracle-recipe] select, [data-oracle-recipe] textarea, [data-oracle-recipe] button, [data-prompt-save-dock] button"+(b?`, ${b}`:"")).forEach(x=>{P&&!x.hasAttribute("data-workspace-action")&&(x.disabled=!0)});let R=q.querySelector("[data-prompt-manage]");R&&(R.onclick=()=>O({anchor:c}))}}}l(Do,"createPromptWorkspace");function No(t,o){let r=[...t.querySelectorAll("[data-recipe-detail]")].find(a=>a.dataset.recipeDetail===o);if(!r)return;let e=r.closest("[data-oracle-recipe]")||r;if(mt(e)==="compact"){r.querySelector("summary")?.click();return}r.open=!0,r.querySelector("summary")?.focus(),r.scrollIntoView?.({block:"center"})}l(No,"openPromptNode");var fe=l(t=>t?"checked":"","checked"),_t=l(t=>t?"selected":"","selected"),wt=new WeakMap,jt=l(t=>t?.content||"\uFF08\u5F53\u524D\u4E3A\u7A7A\uFF09","previewText");function yt(t){if(!t)return;t.style.height="auto";let o=Number(t.scrollHeight)||0;o>0?t.style.height=`${Math.max(140,o)}px`:t.style.height=""}l(yt,"autoGrowRecipeTextarea");function Y(t,o,r,e){t?.addEventListener&&(t.addEventListener(o,r),e.addEventListener("abort",()=>t.removeEventListener(o,r),{once:!0}))}l(Y,"listen");function Ye(t,o,r){let e=(t?.options||[]).find(i=>i.key===o);if(!e||e.type!=="select")return"";let a=(e.values||[]).find(i=>typeof i=="string"?i===r:i.value===r);return a?typeof a=="string"?a:a.scopeLabel||a.label||a.value:""}l(Ye,"optionDisplayLabel");function we(t,o){if(!t||t.type!=="select")return"";let r=(t.values||[]).find(e=>typeof e=="string"?e===o:e.value===o);return typeof r=="object"&&r?.description?r.description:""}l(we,"optionDescription");function Ge(t){let o=t?.statusBanner;if(!o?.text)return'<div class="tt-oracle-recipe-status-banner" data-recipe-node-status-banner hidden></div>';let r=o.kind==="warning"?"warning":"info";return`<div class="tt-oracle-recipe-status-banner ${r}" data-recipe-node-status-banner role="${r==="warning"?"alert":"status"}">${g(o.text)}</div>`}l(Ge,"renderStatusBanner");function ye(t,o,r=null){return`${t.type==="text"?"\u666E\u901A\u6587\u672C":t.type==="protected"?"\u53D7\u4FDD\u62A4\u534F\u8BAE":o?.kindLabel||"\u8D44\u6599\u8282\u70B9"} \xB7 ${t.role}${r?` \xB7 ~${r.estimatedTokens.toLocaleString()}t`:""}`}l(ye,"nodeMetaText");function ke(t,o,r=0){return t.kind==="success"?o:`${t.text}${r?` \xB7 \u88C1\u526A ${r} \u6761`:""}${o?` \xB7 ${o}`:""}`}l(ke,"formatNodeStatusText");function ze(t){return(t?.sections||[]).map(o=>`<details data-recipe-preview-node="${g(o.id)}" class="${o.omitted?"omitted":""}"><summary><span>${o.protected?D("lock","tt-prompt-inline-ico"):""}<span>${g(o.title)}</span></span><small>${o.omitted?"\u672A\u53D1\u9001":`${g(o.role)} \xB7 \u7EA6 ${o.estimatedTokens.toLocaleString()} tokens`}${o.scopeLabel?` \xB7 \u89C4\u5219\u8303\u56F4\uFF1A${g(o.scopeLabel)}`:""}${o.trimmedCount?` \xB7 \u88C1\u6389 ${o.trimmedCount} \u6761`:""}</small></summary><pre></pre></details>`).join("")}l(ze,"renderPreview");function Xe(t,o){return(o?.options||[]).map(r=>{let e=t.options?.[r.key];if(r.type==="select"){let a=(r.values||[]).some(p=>typeof p=="object"&&p.description),i=a?we(r,e):"";return`<div class="tt-oracle-recipe-option-block"><label class="tt-oracle-recipe-option-row"><span>${g(r.label)}</span><select data-recipe-option="${g(r.key)}">${r.values.map(p=>{let s=typeof p=="string"?{value:p,label:p}:p;return`<option value="${g(s.value)}" ${_t(e===s.value)}>${g(s.label)}</option>`}).join("")}</select></label>${a?`<small class="tt-oracle-recipe-option-help" data-recipe-option-help="${g(r.key)}">${g(i)}</small>`:""}</div>`}return r.type==="number"?`<div class="tt-oracle-recipe-option-block"><label class="tt-oracle-recipe-option-row"><span>${g(r.label)}</span><input data-recipe-option="${g(r.key)}" type="number" min="${r.min??""}" max="${r.max??""}" value="${g(e)}"></label>${r.help?`<small class="tt-oracle-recipe-option-help">${g(r.help)}</small>`:""}</div>`:`<label class="tt-oracle-recipe-option-toggle"><span>${g(r.label)}</span><span class="tt-oracle-recipe-toggle"><input data-recipe-option="${g(r.key)}" type="checkbox" ${fe(e)}><span aria-hidden="true"></span></span></label>`}).join("")}l(Xe,"renderOptions");function $e(t,o=null,r=null){return r?.scopeLabel?`\u8303\u56F4\uFF1A${r.scopeLabel}`:t.options?.mode&&t.options.mode!=="off"?`\u8303\u56F4\uFF1A${Ye(o,"mode",t.options.mode)||t.options.mode}`:t.source==="main-chat"&&Number.isFinite(Number(t.options?.depth))?`\u8303\u56F4\uFF1A${Number(t.options.depth)<0?"\u5168\u90E8\u804A\u5929":`${Number(t.options.depth)} \u6761`}`:""}l($e,"recipeNodeScope");function Qe(t,o){return o.length<2?"":`<label class="tt-oracle-recipe-role"><span>Role</span><select data-recipe-role>${o.map(r=>`<option value="${r}" ${_t(t.role===r)}>${r}</option>`).join("")}</select></label>`}l(Qe,"renderRoleControl");function Ze({node:t,index:o,recipe:r,definition:e,source:a}){if(t.type==="protected"||a?.fixed||!r||!e)return"";let{min:i,max:p}=Jt(r,e);if(p<=i)return"";let s=[];for(let y=i;y<=p;y+=1)s.push(`<option value="${y}" ${_t(y===o)}>\u7B2C ${y+1} \u4F4D</option>`);return`<label class="tt-oracle-recipe-pos"><span>\u4F4D\u7F6E</span><select data-recipe-position aria-label="\u8282\u70B9\u987A\u5E8F\u4F4D\u7F6E">${s.join("")}</select></label>`}l(Ze,"renderPositionControl");function he({node:t,source:o}){let r=[];return t.type==="text"&&r.push(`<button type="button" data-recipe-duplicate>${D("copy")}<span>\u590D\u5236\u8282\u70B9</span></button>`),t.type!=="protected"&&o?.removable!==!1&&r.push(`<button type="button" class="danger" data-recipe-remove>${D("trash")}<span>\u5220\u9664\u8282\u70B9</span></button>`),r.length?`<footer class="tt-oracle-recipe-node-actions" aria-label="\u8282\u70B9\u64CD\u4F5C">${r.join("")}</footer>`:""}l(he,"renderNodeActions");function Se({node:t,index:o=0,recipe:r=null,definition:e=null,source:a,built:i,renderSourceTools:p=null}){let s=a?.allowedRoles||["system","user","assistant"],y=!!a?.fixed,f=i?.sections?.find(u=>u.id===t.id)||null,h=Qe(t,s),n=Ze({node:t,index:o,recipe:r,definition:e,source:a}),d=(h?1:0)+(n?1:0);if(t.type==="text")return`<div class="tt-oracle-recipe-attr-grid is-text${d===1?" is-single":""}${d===0?" is-title-only":""}"><label class="tt-oracle-recipe-field-title"><span>\u6807\u9898</span><input data-recipe-title value="${g(t.title)}"></label>${h}${n}</div><label class="tt-oracle-recipe-field-content"><span>\u6B63\u6587</span><textarea data-recipe-content rows="6">${g(t.content)}</textarea></label>${y?"<small>\u56FA\u5B9A\u4F4D\u7F6E\uFF0C\u4E0D\u53EF\u79FB\u52A8\u3002</small>":""}${he({node:t,source:a})}`;let m=d>0?`<div class="tt-oracle-recipe-attr-grid${d===1?" is-single":""}">${h}${n}</div>`:"";return`<p>${g(a?.description||"")}</p>${m}${Xe(t,a)}${p?.(t,i)||""}${Ge(f)}<label class="tt-oracle-recipe-field-material"><span>\u672C\u8F6E\u5B9E\u9645\u5185\u5BB9</span><pre data-recipe-material></pre></label>${t.type==="protected"?"<small>\u6B64\u8282\u70B9\u662F\u5E94\u7528\u6210\u7ACB\u6240\u9700\u7684\u4E1A\u52A1\u8F93\u5165\u6216\u673A\u5668\u534F\u8BAE\uFF0C\u56E0\u6B64\u4E0D\u80FD\u5173\u95ED\u3001\u5220\u9664\u6216\u6539\u5199\u6B63\u6587\u3002</small>":""}${y?"<small>\u56FA\u5B9A\u4F4D\u7F6E\uFF0C\u4E0D\u53EF\u79FB\u52A8\u3002</small>":""}${he({node:t,source:a})}`}l(Se,"renderNodeBodyInner");function to({recipe:t,definition:o,built:r,dirty:e=!1,label:a="Prompt \u914D\u7F6E",workspace:i=!1,readonly:p=!1,renderSourceTools:s=null}){let y=new Map((o?.sources||[]).map(d=>[d.id,d])),f=new Map((r?.sections||[]).map(d=>[d.id,d])),h=(t?.nodes||[]).map((d,m)=>{let u=y.get(d.source),w=f.get(d.id),k=!!u?.fixed,v=d.type!=="protected"&&!k,E=Dt(t,o,d.id,"up"),j=Dt(t,o,d.id,"down"),I=w?.warning||w?.status||u?.status||(d.type==="text"?"\u666E\u901A\u6587\u672C":u?.description||"\u5B9E\u65F6\u8D44\u6599"),T=st(w||{enabled:d.enabled,status:I}),N=$e(d,u,w),O=ke(T,N,w?.trimmedCount);return`<article class="tt-oracle-recipe-node ${d.enabled?"":"disabled"} ${d.type==="protected"?"protected":""}" data-recipe-node="${g(d.id)}">
      <details data-recipe-detail="${g(d.id)}"><summary><header>
        <span class="tt-oracle-recipe-index" aria-label="\u7B2C ${m+1} \u4E2A\u8282\u70B9">${m+1}</span>
        <div class="tt-oracle-recipe-copy"><strong data-recipe-node-title>${g(d.title)}</strong><small data-recipe-node-meta>${g(ye(d,u,w))}</small><span class="tt-oracle-recipe-status ${T.kind}" data-recipe-scope="${g(N)}" ${T.kind==="success"&&!N?"hidden":""}>${g(O)}</span></div>
        <div class="tt-oracle-recipe-controls">${v?`<button type="button" class="tt-oracle-recipe-move" data-recipe-move="up" aria-label="\u4E0A\u79FB ${g(d.title)}" title="\u4E0A\u79FB" ${E?"":"disabled"}>${D("up")}</button><button type="button" class="tt-oracle-recipe-move" data-recipe-move="down" aria-label="\u4E0B\u79FB ${g(d.title)}" title="\u4E0B\u79FB" ${j?"":"disabled"}>${D("down")}</button>`:""}${d.type==="protected"||u?.disableable===!1?`<span class="tt-oracle-recipe-fixed" aria-label="\u7CFB\u7EDF\u534F\u8BAE\u8282\u70B9\u5DF2\u542F\u7528">${D("lock","tt-oracle-recipe-lock-ico")}</span>`:`<label class="tt-oracle-recipe-toggle" aria-label="${d.enabled?"\u505C\u7528":"\u542F\u7528"}\u8282\u70B9"><input data-recipe-toggle type="checkbox" ${fe(d.enabled)}><span aria-hidden="true"></span></label>`}<span class="tt-oracle-recipe-chevron" aria-hidden="true">${D("chevron-right")}</span></div>
      </header></summary>
        <div class="tt-oracle-recipe-node-body">
          ${Se({node:d,index:m,recipe:t,definition:o,source:u,built:r,renderSourceTools:s})}
        </div>
      </details>
    </article>`}).join(""),n=Rt(t,o);return`<section class="tt-oracle-recipe" data-oracle-recipe="${g(o.id)}" data-workspace="${i}" data-readonly="${p}">
    <header class="tt-oracle-recipe-head"><strong>${g(a)}</strong><div class="tt-oracle-recipe-head-tools"><button type="button" class="tt-prompt-warn-chip" data-recipe-warning-toggle data-workspace-action aria-expanded="false" title="\u67E5\u770B\u672C\u8F6E\u4E0A\u4E0B\u6587\u6CE8\u610F\u4E8B\u9879" hidden>${D("alert-triangle","tt-prompt-inline-ico")}<span data-recipe-warning-count>0 \u9879\u6CE8\u610F</span></button><span data-recipe-total>${r?`\u7EA6 ${r.estimatedTokens.toLocaleString()} tokens`:"\u672C\u5730\u9884\u89C8"}</span><span class="tt-oracle-recipe-head-state${e?" is-dirty":""}" data-recipe-head-state>${e?"\u672A\u4FDD\u5B58":"\u5DF2\u4FDD\u5B58"}</span><div class="tt-oracle-recipe-add-control"><button type="button" data-recipe-add-toggle aria-expanded="false" aria-label="\u6DFB\u52A0\u8282\u70B9" title="\u6DFB\u52A0\u8282\u70B9">${D("plus")}</button><div class="tt-oracle-recipe-add-menu" data-recipe-add-menu hidden><button type="button" data-recipe-add-text>\u6587\u672C\u8282\u70B9</button>${n.map(d=>`<button type="button" data-recipe-add-source="${g(d.id)}">${g(d.title)}</button>`).join("")}</div></div></div></header>
    <details class="tt-oracle-recipe-warnings tt-prompt-warning-drawer" data-recipe-warnings hidden><summary data-recipe-warning-summary hidden></summary><div data-recipe-warning-list></div></details>
    <div class="tt-oracle-recipe-list">${h}</div>
    <footer class="tt-prompt-save-dock" data-prompt-save-dock data-dirty="${e}" data-readonly="${p}"><span data-recipe-dirty><i aria-hidden="true"></i><span data-recipe-dirty-text>${e?"\u6709\u672A\u4FDD\u5B58\u4FEE\u6539":"\u5DF2\u4FDD\u5B58"}</span></span><div data-recipe-save-actions ${e?"":"hidden"}><button type="button" data-recipe-reset ${p||!e?"disabled":""}>${i?"\u653E\u5F03\u4FEE\u6539":"\u6062\u590D\u5B98\u65B9\u9ED8\u8BA4"}</button><button type="button" class="primary" data-recipe-save ${p||!e?"disabled":""}>\u4FDD\u5B58\u914D\u7F6E</button></div></footer>
    ${i?"":`<details class="tt-oracle-recipe-preview" open><summary><span>\u5B9E\u9645 Prompt \u9884\u89C8</span><small data-recipe-participating>${r?.sections?.filter(d=>!d.omitted).length||0} \u4E2A\u53C2\u4E0E\u8282\u70B9 \xB7 \u603B\u8BA1\u7EA6 ${r?.estimatedTokens?.toLocaleString?.()||0} tokens</small></summary><div data-recipe-preview-list>${ze(r)}</div></details>`}
  </section>`}l(to,"renderOracleRecipeEditor");function At(t,o){return[...t.root.querySelectorAll("[data-recipe-node]")].find(r=>r.dataset.recipeNode===o)||null}l(At,"getNodeElement");function qt(t,o,r=null){return t.panel?.nodeId===o?t.panel.body:(r||At(t,o))?.querySelector(".tt-oracle-recipe-node-body")||null}l(qt,"getNodeBody");function Lt(t,o,r=null){let e=t.recipe?.nodes?.find(d=>d.id===o),a=At(t,o);if(!e||!a)return;let i=t.catalog.get(e.source),p=r||t.built?.sections?.find(d=>d.id===o)||null,s=a.querySelector("[data-recipe-node-title]");s&&(s.textContent=e.title);let y=ye(e,i,p),f=a.querySelector("[data-recipe-node-meta]");f&&(f.textContent=y);let h=a.querySelector(".tt-oracle-recipe-status");if(h){let d=p?.warning||p?.status||i?.status||(e.type==="text"?"\u666E\u901A\u6587\u672C":i?.description||"\u5B9E\u65F6\u8D44\u6599"),m=st(p||{enabled:e.enabled,status:d}),u=$e(e,i,p);h.dataset.recipeScope=u,h.hidden=m.kind==="success"&&!u,h.textContent=ke(m,u,p?.trimmedCount),h.className=`tt-oracle-recipe-status ${m.kind}`}let n=qt(t,o,a);if(n){if(i?.options?.length)for(let m of i.options){if(m.type!=="select")continue;let u=n.querySelector(`[data-recipe-option-help="${m.key}"]`);u&&(u.textContent=we(m,e.options?.[m.key]))}let d=n.querySelector("[data-recipe-node-status-banner]");if(d){let m=p?.statusBanner;if(m?.text){let u=m.kind==="warning"?"warning":"info";d.hidden=!1,d.className=`tt-oracle-recipe-status-banner ${u}`,d.setAttribute("role",u==="warning"?"alert":"status"),d.textContent=m.text}else d.hidden=!0,d.className="tt-oracle-recipe-status-banner",d.removeAttribute("role"),d.textContent=""}}if(t.panel?.nodeId===o){let d=t.panel.controller.surface,m=d.querySelector(".tt-prompt-detail-title strong");m&&(m.textContent=e.title);let u=d.querySelector(".tt-prompt-detail-title small");u&&(u.textContent=y)}}l(Lt,"syncNodeChrome");function Vt(t,o){!o||!t||t.querySelectorAll("input,select,textarea,button").forEach(r=>{r.hasAttribute("data-workspace-action")||(r.disabled=!0)})}l(Vt,"applyReadonlyToBody");function Ft(t){if(t?.bodyChoices)for(let o of t.bodyChoices.values())o.closeAll({focus:!1})}l(Ft,"closeAllChoiceSelects");function je(t,o){let r=t?.bodyChoices?.get(o);r&&(r.destroy(),t.bodyChoices.delete(o))}l(je,"destroyNodeChoiceSelects");function qe(t){if(t?.bodyChoices){for(let o of t.bodyChoices.values())o.destroy();t.bodyChoices.clear()}}l(qe,"destroyAllChoiceSelects");function Ce(t,o,r){je(t,o),r&&t.bodyChoices.set(o,xe(r))}l(Ce,"mountNodeChoiceSelects");function eo(t,o,{focusSelector:r=""}={}){let e=(t.recipe?.nodes||[]).findIndex(n=>n.id===o),a=e>=0?t.recipe.nodes[e]:null,i=At(t,o),p=qt(t,o,i);if(!a||!p)return;let s=t.catalog.get(a.source),y=p.scrollTop||0,f=t.buildPreview?.()||t.built;f&&(t.built=f),je(t,o),p.innerHTML=Se({node:a,index:e,recipe:t.recipe,definition:t.definition,source:s,built:f,renderSourceTools:t.renderSourceTools}),Vt(p,t.root.dataset.readonly==="true"),Ce(t,o,p),yt(p.querySelector("[data-recipe-content]"));let h=p.querySelector("[data-recipe-material]");if(h&&(i?.querySelector("details")?.open||t.panel?.nodeId===o)&&(h.textContent=jt(f?.sections?.find(n=>n.id===o))),p.scrollTop=y,r){let n=p.querySelector(r);(n?.closest?.(".tt-choice")?.querySelector?.(".tt-choice-trigger")||n)?.focus?.({preventScroll:!0})}}l(eo,"replaceNodeBody");function oo(t,o,r,{emit:e,isCurrent:a}){if(!r)return;let i=t.lifetime.signal;Y(r,"input",p=>{if(!a())return;let s=p.target;!s||!r.contains(s)||(s.hasAttribute?.("data-recipe-title")?e({type:"patch",nodeId:o,patch:{title:s.value}}):s.hasAttribute?.("data-recipe-content")&&(yt(s),e({type:"patch",nodeId:o,patch:{content:s.value}})))},i),Y(r,"change",p=>{if(!a())return;let s=p.target;if(!(!s||!r.contains(s))){if(s.hasAttribute?.("data-recipe-role")){e({type:"set-role",nodeId:o,role:s.value});return}if(s.hasAttribute?.("data-recipe-position")){e({type:"move-to",nodeId:o,targetIndex:Number(s.value)});return}if(s.hasAttribute?.("data-recipe-option")){let y=s.dataset.recipeOption,f=t.recipe.nodes.find(n=>n.id===o),h=s.type==="checkbox"?s.checked:s.type==="number"?Number(s.value):s.value;e({type:"patch-source",nodeId:o,optionKey:y,patch:{options:{...f?.options,[y]:h}}})}}},i),Y(r,"click",p=>{if(!a())return;let s=p.target?.closest?.("[data-recipe-duplicate]");if(s&&r.contains(s)){e({type:"duplicate",nodeId:o});return}let y=p.target?.closest?.("[data-recipe-remove]");y&&r.contains(y)&&e({type:"remove",nodeId:o})},i)}l(oo,"bindNodeBody");function St(t,{keepExpanded:o=!1}={}){let r=t.panel;r&&(Ft(t),r.keepExpanded=o,r.controller.close({restoreFocus:!o}))}l(St,"closeResponsivePanel");function Et(t,o,r,e){if(mt(t.root)==="wide")return!1;if(t.panel?.nodeId===e)return t.panel.controller.applyMode(),!0;St(t);let i=r.querySelector(".tt-oracle-recipe-node-body");if(!i)return!1;Ft(t);let p=t.root.dataset.readonly==="true";Vt(i,p);let s=i.querySelector("[data-recipe-material]");s&&(s.textContent=jt(t.built?.sections?.find(T=>T.id===e)));let f=t.container.ownerDocument.createComment(`recipe-detail:${e}`);i.before(f);let h=o.querySelector("[data-recipe-node-title]")?.textContent||"Prompt \u8282\u70B9",n=o.querySelector("[data-recipe-node-meta]")?.textContent||"",d=t.recipe?.nodes?.find(T=>T.id===e)||null,m=d?t.catalog.get(d.source):null,u=[];!p&&d?.type==="text"&&u.push(`<button type="button" class="tt-prompt-detail-ico-btn" data-detail-duplicate aria-label="\u590D\u5236\u8282\u70B9" title="\u590D\u5236\u8282\u70B9">${D("copy")}</button>`),!p&&d&&d.type!=="protected"&&m?.removable!==!1&&u.push(`<button type="button" class="tt-prompt-detail-ico-btn danger" data-detail-remove aria-label="\u5220\u9664\u8282\u70B9" title="\u5220\u9664\u8282\u70B9">${D("trash")}</button>`);let w=t.root.closest(".tt-prompt-scroll"),k=w?.scrollTop||0,v=null,E=Ht(t.container,{backLabel:"\u8FD4\u56DE Prompt \u914D\u7F6E",backIconOnly:!0,compactHeader:!0,eyebrow:"\u8282\u70B9\u8BE6\u60C5",title:h,meta:[n],headerActionsHtml:u.join(""),layerClass:"tt-oracle-recipe-detail-layer",surfaceClass:"tt-oracle-recipe-detail",restoreTarget:r.querySelector("summary"),observeResize:!1,modeResolver:mt,onClose(){v&&(Ft(t),t.panel=null,v.placeholder.parentNode?v.placeholder.replaceWith(v.body):v.body.remove(),t.dock&&v.workspace.append(t.dock),v.keepExpanded||(t.panelClosing=!0,v.details.open=!1,t.panelClosing=!1,t.expanded.delete(v.nodeId)),v.scrollOwner?.isConnected&&(v.scrollOwner.scrollTop=v.scrollTop))}});if(!E)return f.replaceWith(i),!1;E.layer.dataset.promptDetailPanel=e,E.surface.append(i),yt(i.querySelector("[data-recipe-content]"));let j=E.surface.querySelector("[data-detail-duplicate]");j&&(j.onclick=()=>t.emit?.({type:"duplicate",nodeId:e}));let I=E.surface.querySelector("[data-detail-remove]");return I&&(I.onclick=()=>t.emit?.({type:"remove",nodeId:e})),t.dock?.isConnected&&(E.surface.append(t.dock),t.dock.removeAttribute("inert"),t.dock.removeAttribute("aria-hidden")),v={body:i,details:r,element:o,nodeId:e,placeholder:f,workspace:E.workspace,controller:E,keepExpanded:!1,scrollOwner:w,scrollTop:k},t.panel=v,!0}l(Et,"openResponsivePanel");function Ee(t,o){t.dirty=!!o;let r=t.root?.querySelector?.("[data-recipe-head-state]");if(r&&(r.textContent=t.dirty?"\u672A\u4FDD\u5B58":"\u5DF2\u4FDD\u5B58",r.classList.toggle("is-dirty",t.dirty)),!t.dock)return;let e=t.root.dataset.readonly==="true",a=t.dock.querySelector("[data-recipe-dirty]");if(a){let p=a.querySelector("[data-recipe-dirty-text]");p&&(p.textContent=t.dirty?"\u6709\u672A\u4FDD\u5B58\u4FEE\u6539":"\u5DF2\u4FDD\u5B58")}t.dock.dataset.dirty=String(t.dirty);let i=t.dock.querySelector("[data-recipe-save-actions]");i&&(i.hidden=!t.dirty),t.dock.querySelectorAll("button").forEach(p=>{p.disabled=e||!t.dirty})}l(Ee,"updateDockState");function ro(t,o={}){let r=wt.get(t),e=t.querySelector("[data-oracle-recipe]"),a=!!(r&&e&&r.root===e);if(r&&(clearTimeout(r.timer),r.observer?.disconnect(),r.lifetime.abort(),qe(r),St(r,{keepExpanded:!0}),a||r.dock?.remove()),!e)return;let{definition:i,onChange:p,onSave:s,onReset:y,buildPreview:f}=o,h=r?.definitionId===i.id?r.expanded:new Set,n={root:e,recipe:o.recipe,definition:i,catalog:new Map((i?.sources||[]).map(x=>[x.id,x])),definitionId:i.id,container:t,expanded:h,built:null,dirty:!!o.dirty,timer:null,panel:null,panelClosing:!1,bodyChoices:new Map,workspaceActions:o.workspaceActions||null,renderSourceTools:o.renderSourceTools||null,buildPreview:f||null,observer:null,lifetime:new AbortController,dock:e.querySelector("[data-prompt-save-dock]")||(a?r.dock:null)};wt.set(t,n);let d=t.querySelector(".tt-oracle-settings")||t;n.dock&&d.append(n.dock);let m=l(()=>wt.get(t)===n&&t.contains(e),"current"),u=o.label||e.querySelector(".tt-oracle-recipe-head strong")?.textContent||"Prompt \u914D\u7F6E",w=l(()=>{let x=e.closest(".tt-prompt-scroll")||e.parentElement,C=x?.scrollTop||0;e.outerHTML=to({label:u,recipe:n.recipe,definition:i,built:f?.(),dirty:!0,workspace:e.dataset.workspace==="true",readonly:e.dataset.readonly==="true",renderSourceTools:o.renderSourceTools}),ro(t,{...o,label:u,recipe:n.recipe,dirty:!0}),x&&(x.scrollTop=C)},"redraw"),k=l(()=>{clearTimeout(n.timer),m()&&ue(t,f?.(),!0)},"updatePreview"),v=l(()=>{clearTimeout(n.timer),n.timer=setTimeout(k,120)},"schedulePreview"),E=l(x=>{if(e.dataset.readonly==="true")return;let C=new Set(n.recipe.nodes.map(L=>L.id));if(n.recipe=Yt(n.recipe,i,x),x.type==="add-text"||x.type==="add-source"){let L=n.recipe.nodes.find(F=>!C.has(F.id));L&&(n.expanded.clear(),n.expanded.add(L.id))}if(x.type==="remove"&&n.expanded.delete(x.nodeId),p?.(n.recipe,x),Ee(n,!0),!!m()){if(x.type==="patch"){Lt(n,x.nodeId),v();return}if(x.type==="set-role"){let L=n.recipe.nodes.find(M=>M.id===x.nodeId),$=qt(n,x.nodeId)?.querySelector("[data-recipe-role]");if(L&&$&&$.value!==L.role)try{$.value=L.role}catch{}Lt(n,x.nodeId),v();return}if(x.type==="patch-source"){let L=n.recipe.nodes.find(M=>M.id===x.nodeId),F=L?n.catalog.get(L.source):null,$=x.optionKey?(F?.options||[]).find(M=>M.key===x.optionKey):null;if(n.renderSourceTools&&$?.affectsTools)eo(n,x.nodeId,{focusSelector:`[data-recipe-option="${x.optionKey}"]`});else if(L&&x.optionKey){let A=qt(n,x.nodeId)?.querySelector(`[data-recipe-option="${x.optionKey}"]`);A?.type==="number"&&A.value!==String(L.options?.[x.optionKey]??"")&&(A.value=String(L.options?.[x.optionKey]??""))}Lt(n,x.nodeId),v();return}w()}},"emit");n.emit=E;let j=n.lifetime.signal;e.querySelectorAll("[data-recipe-node]").forEach(x=>{let C=x.dataset.recipeNode;Y(x.querySelector("[data-recipe-toggle]"),"change",()=>{m()&&E({type:"toggle",nodeId:C})},j),Y(x.querySelector("[data-recipe-toggle]"),"click",A=>A.stopPropagation(),j),Y(x.querySelector(".tt-oracle-recipe-toggle"),"click",A=>A.stopPropagation(),j),Y(x.querySelector(".tt-oracle-recipe-fixed"),"click",A=>{A.preventDefault(),A.stopPropagation()},j),x.querySelectorAll("[data-recipe-move]").forEach(A=>{Y(A,"click",U=>{U.preventDefault(),U.stopPropagation(),m()&&!A.disabled&&E({type:"move",nodeId:C,direction:A.dataset.recipeMove})},j)});let L=x.querySelector("[data-recipe-detail]"),F=L?.querySelector("summary"),$=L?.querySelector(".tt-oracle-recipe-node-body");oo(n,C,$,{emit:E,isCurrent:m}),Vt($,e.dataset.readonly==="true"),Ce(n,C,$);let M=l(()=>mt(n.root)==="compact","isCompact");F&&Y(F,"click",A=>{!m()||!M()||A.target?.closest?.("[data-recipe-move], [data-recipe-toggle], .tt-oracle-recipe-toggle, .tt-oracle-recipe-fixed")||(A.preventDefault(),n.expanded.clear(),n.expanded.add(C),Et(n,x,L,C))},j),n.expanded.has(C)&&!M()&&(L.open=!0),Y(L,"toggle",()=>{if(!m())return;if(L.open){for(let U of e.querySelectorAll("[data-recipe-detail]"))U!==L&&(U.open=!1);if(n.expanded.clear(),n.expanded.add(C),M()){n.panelClosing=!0,L.open=!1,n.panelClosing=!1,Et(n,x,L,C);return}yt(L.querySelector("[data-recipe-content]"))}else n.panel?.nodeId===C&&!n.panelClosing&&!M()&&St(n),n.panel?.nodeId!==C&&n.expanded.delete(C);let A=L.querySelector("[data-recipe-material]");A&&(A.textContent=L.open?jt(n.built?.sections?.find(U=>U.id===C)):"")},j),n.expanded.has(C)&&(M()?Et(n,x,L,C):L.open&&yt(L.querySelector("[data-recipe-content]")))});let I=e.querySelector("[data-recipe-warning-toggle]"),T=e.querySelector("[data-recipe-warnings]");Y(I,"click",()=>{if(!m()||!T)return;let x=T.hidden;T.hidden=!x,T.open=x,I.setAttribute("aria-expanded",String(x)),I.classList.toggle("is-open",x)},j);let N=e.querySelector("[data-recipe-add-toggle]"),O=e.querySelector("[data-recipe-add-menu]"),c,b=l(()=>{c?.(),c=null,!(!O||!N)&&(O.hidden=!0,N.setAttribute("aria-expanded","false"))},"closeAddMenu");Y(N,"click",x=>{if(!m())return;if(x.stopPropagation(),Rt(n.recipe,i).length===0){b(),E({type:"add-text",node:{title:"\u65B0\u6587\u672C\u89C4\u5219",content:""}});return}let C=O.hidden;O.hidden=!C,N.setAttribute("aria-expanded",String(C)),C?c=zt(O,N):b()},j),Y(O,"click",x=>x.stopPropagation(),j),j.addEventListener("abort",b,{once:!0}),Y(e.ownerDocument,"pointerdown",x=>{x.target.closest?.(".tt-oracle-recipe-add-control")||b()},j),Y(e.ownerDocument,"keydown",x=>{x.key==="Escape"&&O&&!O.hidden&&(x.preventDefault(),b(),N?.focus())},j),Y(e.querySelector("[data-recipe-add-text]"),"click",()=>{m()&&(b(),E({type:"add-text",node:{title:"\u65B0\u6587\u672C\u89C4\u5219",content:""}}))},j),e.querySelectorAll("[data-recipe-add-source]").forEach(x=>Y(x,"click",()=>{m()&&(b(),E({type:"add-source",source:x.dataset.recipeAddSource}))},j)),Y(n.dock?.querySelector("[data-recipe-save]"),"click",()=>{m()&&(k(),o.workspaceActions?o.workspaceActions.save():s?.())},j),Y(n.dock?.querySelector("[data-recipe-reset]"),"click",()=>{if(m()){if(o.workspaceActions){o.workspaceActions.discard();return}n.recipe=Ut(i),y?.(n.recipe),m()&&w()}},j),e.dataset.readonly==="true"&&(e.querySelectorAll("input,select,textarea,button").forEach(x=>{x.hasAttribute("data-workspace-action")||(x.disabled=!0)}),n.dock?.querySelectorAll("button").forEach(x=>{x.disabled=!0}));let q=e.ownerDocument.defaultView?.ResizeObserver,P=mt(e),R=l(()=>{if(!m())return;let x=mt(e);if(x===P)return;P=x;let C=n.panel?.nodeId||[...n.expanded][0];if(!C)return;let L=At(n,C),F=L?.querySelector("[data-recipe-detail]");F&&(x==="wide"?(St(n,{keepExpanded:!0}),F.open=!0,yt(F.querySelector("[data-recipe-content]"))):n.panel||(n.panelClosing=!0,F.open=!1,n.panelClosing=!1,Et(n,L,F,C)))},"resize");q&&(n.observer=new q(R),n.observer.observe(e.closest(".tt-oracle-settings")||e)),Y(e.ownerDocument.defaultView,"resize",R,j),f&&ue(t,f(),o.dirty??!1)}l(ro,"bindOracleRecipeEditor");function ue(t,o,r=!0){let e=wt.get(t);if(!e||!t.contains(e.root)||!o)return;e.built=o,Ee(e,r);let a=e.root;a.querySelector("[data-recipe-total]").textContent=`\u7EA6 ${o.estimatedTokens.toLocaleString()} tokens`;let i=a.querySelector("[data-recipe-warnings]"),p=a.querySelector("[data-recipe-warning-toggle]"),s=o.warnings?.length||0,y=!!(i&&!i.hidden&&i.open);if(p){p.hidden=!s;let n=p.querySelector("[data-recipe-warning-count]");n&&(n.textContent=`${s} \u9879\u6CE8\u610F`),s||(p.setAttribute("aria-expanded","false"),p.classList.remove("is-open"))}if(i){i.hidden=!s||!y,i.open=!!(s&&y);let n=i.querySelector("[data-recipe-warning-summary]");n&&(n.innerHTML=`${D("alert-triangle","tt-prompt-inline-ico")}<span>\u672C\u8F6E\u4E0A\u4E0B\u6587\u5B58\u5728 ${s} \u9879\u9700\u8981\u6CE8\u610F</span>`),i.querySelector("[data-recipe-warning-list]").innerHTML=(o.warnings||[]).map(d=>`<p>${g(d)}</p>`).join("")}for(let n of a.querySelectorAll("[data-recipe-node]")){let d=n.dataset.recipeNode,m=o.sections.find(k=>k.id===d);if(!m)continue;Lt(e,d,m);let w=qt(e,d,n)?.querySelector("[data-recipe-material]");w&&(n.querySelector("details")?.open||e.panel?.nodeId===d)&&(w.textContent=jt(m))}if(!a.querySelector("[data-recipe-participating]"))return;a.querySelector("[data-recipe-participating]").textContent=`${o.sections.filter(n=>!n.omitted).length} \u4E2A\u53C2\u4E0E\u8282\u70B9 \xB7 \u603B\u8BA1\u7EA6 ${o.estimatedTokens.toLocaleString()} tokens`;let f=a.querySelector("[data-recipe-preview-list]"),h=new Set([...f.querySelectorAll("details[open]")].map(n=>n.dataset.recipePreviewNode));f.innerHTML=ze(o),f.querySelectorAll("details").forEach(n=>{let d=n.dataset.recipePreviewNode,m=l(()=>{n.querySelector("pre").textContent=n.open?jt(o.sections.find(u=>u.id===d)):""},"show");h.has(d)&&(n.open=!0),m(),n.addEventListener("toggle",m)})}l(ue,"refreshOracleRecipeEditor");function Ko(t){let o=wt.get(t);o&&(clearTimeout(o.timer),o.observer?.disconnect(),o.lifetime.abort(),qe(o),St(o,{keepExpanded:!0}),o.dock?.remove()),wt.delete(t)}l(Ko,"disposeOracleRecipeEditor");var Le=String.raw`
.tt-advisor-provider-host{display:flex;flex-direction:column;min-width:0;min-height:0;height:100%;overflow:hidden}
.tt-advisor-provider{--tt-provider-ok:#4f9d73;--tt-provider-busy:#c98938;--tt-provider-error:#c0473f;position:relative;z-index:20;flex:none;container:tt-advisor-provider/inline-size;padding:0 0 4px;color:var(--tt-text)}
.tt-advisor-provider .tt-oracle-source-bar{margin-bottom:0;min-height:28px}
.tt-advisor-provider .tt-oracle-source-bar:not([data-sync="conflict"]):not([data-sync="remote"]):not([data-sync="offline"]){padding:0 0 4px;border-bottom:1px solid var(--tt-line);border-radius:0}
.tt-advisor-provider-host:has(.tt-oracle-settings,.tt-dv)>.tt-advisor-provider .tt-oracle-source-bar:not([data-sync="conflict"]):not([data-sync="offline"]):not([data-sync="remote"]){display:none}
.tt-advisor-provider-host:has(.tt-oracle-settings,.tt-dv)>.tt-advisor-provider:not(:has(.tt-advisor-provider-notices)):not(:has(.tt-oracle-source-bar:is([data-sync="conflict"],[data-sync="offline"],[data-sync="remote"]))){padding:0}
.tt-advisor-provider *{box-sizing:border-box}
.tt-advisor-provider button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}
.tt-advisor-provider button:disabled{cursor:not-allowed;opacity:.45}
.tt-advisor-provider button:focus-visible{outline:2px solid var(--app-accent,#a65332);outline-offset:1px}
.tt-advisor-provider-more{position:relative;flex:none}
.tt-advisor-provider-menu{position:absolute;top:calc(100% + 5px);right:0;display:flex;flex-direction:column;gap:2px;width:max-content;min-width:196px;max-width:min(248px,calc(100cqw - 4px));max-height:var(--tt-oracle-menu-space,none);overflow:auto;overscroll-behavior:contain;padding:4px;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-surface,var(--tt-card));box-shadow:var(--tt-window-shadow,0 12px 28px rgba(0,0,0,.16))}
.tt-advisor-provider-menu[hidden],.tt-advisor-provider-menu>button[hidden]{display:none}
.tt-advisor-provider-menu>button{display:flex;flex:none;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;width:100%;min-width:0;min-height:36px;padding:6px 9px;overflow-wrap:anywhere;border:0;border-radius:8px;background:transparent;text-align:left;transition:background .15s}
.tt-advisor-provider-menu>button:not(:disabled):hover{background:var(--tt-panel,var(--tt-hover))}
.tt-advisor-provider-menu>button>span{font-size:12px;font-weight:600;color:var(--tt-text)}
.tt-advisor-provider-menu>button>small{color:var(--tt-muted);font-size:10.5px;line-height:1.35}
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
@container tt-advisor-provider (max-width:440px){.tt-advisor-provider-notice{flex-wrap:wrap}.tt-advisor-provider-notice>button{margin-left:auto}}
@container tt-advisor-provider (max-width:320px){.tt-advisor-provider .tt-sync>span{display:none}}
`;var Ae=String.raw`
/* Lorebook Manager is an independent Oracle application. Keep all selectors under .tt-lbm. */
.tt-lbm{
  --app-accent:#4b6f8f;
  --app-on-accent:#fff;
  --tt-oracle-accent:var(--app-accent);
  --tt-oracle-on-accent:var(--app-on-accent);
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
  --app-accent:#7aa8d1;
  --app-on-accent:#0e2030;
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
@media(prefers-color-scheme:dark){
  #tavern-toolbox-root[data-theme="auto"] .tt-lbm{
    --app-accent:#7aa8d1;
    --app-on-accent:#0e2030;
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
  #tavern-toolbox-root[data-theme="auto"] .tt-lbm button.primary{border-color:#5a89b3;background:#3e6e99;color:#fff}
}
#tavern-toolbox-root[data-theme="dark"] .tt-lbm button.primary{border-color:#5a89b3;background:#3e6e99;color:#fff}
#tavern-toolbox-root[data-theme="ink"] .tt-lbm{
  --app-accent:#204e66;
  --app-on-accent:#fff;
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
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-source-selector,
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-book-select>summary,
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-book-panel,
#tavern-toolbox-root[data-theme="ink"] .tt-lbm-budget{border-width:1.5px;box-shadow:none}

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
.tt-lbm-scope{position:relative;display:inline-grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center;gap:2px;padding:2px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-subtle)}
.tt-lbm-scope label{position:relative;display:inline-flex;align-items:center;justify-content:center;height:26px;min-height:26px;padding:0 9px;border:0;border-radius:7px;background:transparent;color:var(--tt-oracle-muted);cursor:pointer;white-space:nowrap;transition:background .12s ease,color .12s ease}
.tt-lbm-scope label:has(input:checked){background:var(--tt-oracle-accent);color:#fff;box-shadow:0 1px 2px rgba(15,23,42,.12)}
.tt-lbm-scope input{position:absolute;width:1px;height:1px;opacity:0;margin:0;pointer-events:none}
.tt-lbm-scope label:has(input:focus-visible){outline:2px solid var(--tt-oracle-accent);outline-offset:1px}
.tt-lbm-scope span{display:inline-flex;align-items:baseline;gap:4px;font-size:11.5px;font-weight:650;line-height:1}
.tt-lbm-scope em{font-size:11px;font-style:normal;font-weight:550;opacity:.82;font-variant-numeric:tabular-nums}
.tt-lbm-books input,.tt-lbm-entry-row>input{width:16px;height:16px;margin:0;accent-color:var(--tt-oracle-accent);flex:none}
.tt-lbm-books{display:flex;flex-direction:column;gap:0;max-height:min(230px,32vh);overflow-y:auto;overscroll-behavior:contain;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised)}
.tt-lbm-books label{display:grid;grid-template-columns:16px minmax(0,1fr);align-items:center;gap:8px;min-height:36px;padding:6px 9px;border-top:1px solid color-mix(in srgb,var(--tt-line) 76%,transparent);background:transparent;cursor:pointer}
.tt-lbm-books label:first-child{border-top:0}
.tt-lbm-books label:has(input:checked){background:color-mix(in srgb,var(--tt-oracle-accent) 9%,var(--tt-oracle-raised))}
.tt-lbm-books label[hidden]{display:none!important}
.tt-lbm-book-row-main{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:3px 8px;min-width:0}
.tt-lbm-book-row-main>strong{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:600;color:var(--tt-text)}
.tt-lbm-book-row-tags{display:inline-flex;align-items:center;flex-wrap:wrap;gap:4px;flex:none}
.tt-lbm-book-row-tags>small{padding:1px 6px;border-radius:999px;background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted);font-size:11px;font-weight:550;line-height:1.35}
.tt-lbm-book-row-tags>small.is-active{background:var(--tt-lbm-ok-bg);color:var(--tt-lbm-ok)}
.tt-lbm-books>p{padding:12px 10px;text-align:center}
.tt-lbm-book-search-row{margin:0 0 6px}
#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-book-search{box-sizing:border-box;width:100%;height:32px;min-height:32px;padding:0 9px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:12.5px;line-height:1.2}
.tt-lbm-excluded-disabled{display:inline-flex;align-items:center;width:fit-content;padding:1px 6px;border-radius:999px;background:var(--tt-lbm-warn-bg);color:var(--tt-lbm-warn);font-size:11px;font-style:normal;font-weight:600;line-height:1.35}
.tt-lbm-source-meta{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:5px 8px;margin-top:6px;padding-top:6px;border-top:1px solid color-mix(in srgb,var(--tt-line) 70%,transparent)}
.tt-lbm-source-hint{color:var(--tt-oracle-muted);font-size:11px;line-height:1.35}
.tt-lbm-active-book-notes,.tt-lbm-selected-chips{display:flex;flex-wrap:wrap;align-items:center;gap:5px}
.tt-lbm-selected-chips{margin-top:6px}
.tt-lbm-book-select[open]+.tt-lbm-selected-chips{display:none}
.tt-lbm-book-chip{display:inline-flex;align-items:center;flex-wrap:wrap;gap:5px;padding:2px 7px;border:1px solid color-mix(in srgb,var(--tt-line) 82%,transparent);border-radius:999px;background:var(--tt-oracle-raised);font-size:11px}
.tt-lbm-book-chip strong{font-size:11.5px;font-weight:650}
.tt-lbm-book-chip .tt-lbm-excluded-disabled{margin-top:0}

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
#tavern-toolbox-root .tt-shell-main:has(.tt-lbm-workbench){padding:5px 8px 6px}
.tt-lbm.tt-oracle-focus>.tt-oracle-body{display:flex;min-height:0;flex:1}
.tt-lbm .tt-lbm-workbench{display:flex;min-width:0;min-height:0;flex:1;flex-direction:column;gap:5px}
.tt-lbm-focusbar{grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr) 34px 34px;gap:5px}
.tt-lbm-focusbar>button{width:34px;min-width:34px;height:34px;min-height:34px}
.tt-lbm-readiness{display:flex;min-width:0;align-items:center;flex-wrap:wrap;gap:5px;padding:5px 7px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-surface);scrollbar-width:none}
.tt-lbm-readiness::-webkit-scrollbar{display:none}
.tt-lbm-readiness>*{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:3px;flex:none;height:24px;min-height:24px;padding:0 9px;border:0;border-radius:999px;background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted);font-size:11px;font-weight:650;line-height:1.25;white-space:nowrap}
#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-readiness>button{height:24px;min-height:24px;padding:0 9px;border:0;border-radius:999px;background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted);font-size:11px;font-weight:650;line-height:1.25;cursor:pointer;transition:filter .12s ease}
#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-readiness>button.ok{background:var(--tt-lbm-ok-bg);color:var(--tt-lbm-ok)}
#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-readiness>button.warn{background:var(--tt-lbm-warn-bg);color:var(--tt-lbm-warn)}
#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-readiness>button.bad{background:var(--tt-lbm-danger-bg);color:var(--tt-lbm-danger)}
#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-readiness>button:hover:not(:disabled){filter:brightness(.96)}
.tt-lbm-readiness span span,.tt-lbm-readiness button span{color:var(--tt-text);font-weight:750;font-variant-numeric:tabular-nums}
.tt-lbm-readiness>.ok{background:var(--tt-lbm-ok-bg);color:var(--tt-lbm-ok)}
.tt-lbm-readiness>.ok span{color:inherit}
.tt-lbm-readiness>.warn{background:var(--tt-lbm-warn-bg);color:var(--tt-lbm-warn)}
.tt-lbm-readiness>.warn span{color:inherit}
.tt-lbm-readiness>.bad{background:var(--tt-lbm-danger-bg);color:var(--tt-lbm-danger)}
.tt-lbm-readiness>.bad span{color:inherit}
.tt-lbm-inline-state{margin:0;padding:8px 11px;border:1px dashed var(--tt-line);border-radius:9px;background:var(--tt-oracle-surface);color:var(--tt-oracle-muted);font-size:12px}
.tt-lbm-inline-state.error{border-color:var(--tt-lbm-danger-border);background:var(--tt-lbm-danger-bg);color:var(--tt-lbm-danger)}
.tt-lbm-workbench>.tt-oracle-log-wrap{flex:1;min-height:0}
.tt-lbm-log{height:100%;min-height:0}
.tt-lbm-log>article{max-width:94%}
.tt-lbm .tt-lbm-empty-state{gap:8px;padding:22px 18px}
.tt-lbm-empty-ic{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:color-mix(in srgb,var(--tt-oracle-accent) 13%,var(--tt-oracle-raised));color:var(--tt-oracle-accent);margin-bottom:2px}
.tt-lbm-empty-ic .tt-action-icon,.tt-lbm-empty-ic svg{display:block;width:20px;height:20px}
.tt-lbm .tt-lbm-empty-state>strong{font-size:13.5px;font-weight:700;color:var(--tt-text)}
.tt-lbm .tt-lbm-empty-state>p{max-width:340px;margin:0;font-size:12px;line-height:1.55;color:var(--tt-oracle-muted)}
.tt-lbm .tt-lbm-empty-state>div{display:flex;flex-wrap:wrap;justify-content:center;gap:7px;margin-top:4px}
.tt-lbm .tt-lbm-empty-state button{min-height:32px!important;height:32px;padding:0 14px!important;border:1px solid color-mix(in srgb,var(--tt-oracle-accent) 42%,var(--tt-line))!important;border-radius:9px;background:color-mix(in srgb,var(--tt-oracle-accent) 10%,var(--tt-oracle-raised))!important;color:var(--tt-oracle-accent)!important;font-size:12px;font-weight:650}
.tt-lbm .tt-lbm-empty-state button:hover:not(:disabled){border-color:var(--tt-oracle-accent)!important;background:color-mix(in srgb,var(--tt-oracle-accent) 16%,var(--tt-oracle-raised))!important}
.tt-lbm .tt-lbm-composer{flex:none;padding:2px 0 0;border:0;border-radius:0;background:transparent;gap:3px}
.tt-lbm .tt-lbm-composer .tt-oracle-compose-row{grid-template-columns:auto minmax(0,1fr) 36px;align-items:end;gap:5px}
#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-composer textarea{box-sizing:border-box;min-height:36px;max-height:min(22vh,148px);padding:7px 10px;border-radius:9px;background:var(--tt-oracle-raised);resize:none;font-size:13px;line-height:1.45;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--tt-muted) 42%,transparent) transparent}
#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-composer textarea:placeholder-shown{overflow-y:hidden;white-space:nowrap;text-overflow:ellipsis}
#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-composer .tt-oracle-submit{width:36px;min-width:36px;height:36px;min-height:36px;padding:0;border-radius:9px;display:inline-flex;align-items:center;justify-content:center}
.tt-lbm .tt-lbm-composer .tt-oracle-submit .tt-action-icon,.tt-lbm .tt-lbm-composer .tt-oracle-submit svg{display:block;width:17px;height:17px;pointer-events:none}
#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-quick-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:36px;height:36px;min-height:36px;padding:0 10px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised);color:var(--tt-oracle-accent);font-size:11.5px;font-weight:650;white-space:nowrap;cursor:pointer}
.tt-lbm-quick-btn .tt-action-icon,.tt-lbm-quick-btn svg{display:block;width:16px;height:16px;pointer-events:none}
#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-quick-btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--tt-oracle-accent) 45%,var(--tt-line))}
#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-quick-btn:disabled{opacity:.5;cursor:not-allowed}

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
.tt-lbm .tt-prompt-scroll{padding-top:3px}
.tt-lbm .tt-lbm-sources{gap:6px}
.tt-lbm .tt-prompt-picker-summary-warning{margin-top:2px}
.tt-lbm-source-selector{padding:8px 10px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-surface)}
.tt-lbm-source-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 10px}
.tt-lbm-source-title{display:inline-flex;align-items:baseline;flex-wrap:wrap;gap:2px 6px;min-width:0}
.tt-lbm-source-title strong{font-size:12.5px;font-weight:700;color:var(--tt-text)}
.tt-lbm-source-title small{color:var(--tt-oracle-muted);font-size:11px}
.tt-lbm .tt-lbm-source-selector .tt-lbm-scope{margin:0;flex:none}
.tt-lbm-book-select{margin-top:7px}
.tt-lbm-book-select>summary{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:8px;height:34px;min-height:34px;padding:0 10px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised);color:var(--tt-text);font-size:12px;cursor:pointer;list-style:none}
.tt-lbm-book-select>summary::-webkit-details-marker{display:none}
.tt-lbm-book-select[open]>summary{border-color:var(--tt-oracle-accent);border-radius:8px 8px 0 0;background:color-mix(in srgb,var(--tt-oracle-accent) 7%,var(--tt-oracle-raised))}
.tt-lbm-book-trigger-copy{display:inline-flex;align-items:baseline;gap:6px;min-width:0}
.tt-lbm-book-trigger-copy strong{font-size:12px;font-weight:650;color:var(--tt-oracle-accent)}
.tt-lbm-book-trigger-copy small{color:var(--tt-oracle-muted);font-size:11px;font-variant-numeric:tabular-nums}
.tt-lbm-book-chev,.tt-lbm-book-chev svg{display:block;width:15px;height:15px;flex:none;color:var(--tt-oracle-muted);transition:transform .14s ease}
.tt-lbm-book-select[open] .tt-lbm-book-chev svg{transform:rotate(180deg)}
.tt-lbm-book-panel{padding:7px;border:1px solid var(--tt-oracle-accent);border-top:0;border-radius:0 0 8px 8px;background:var(--tt-oracle-surface)}
.tt-lbm .tt-lbm-book-panel>.tt-lbm-note{padding:6px 2px 1px;font-size:11px;line-height:1.35}
.tt-lbm-budget{display:grid;grid-template-columns:minmax(0,1fr) 76px;align-items:center;gap:2px 10px;padding:7px 10px;border:1px solid color-mix(in srgb,var(--tt-line) 82%,transparent);border-radius:9px;background:color-mix(in srgb,var(--tt-card) 78%,transparent)}
.tt-lbm-budget>span{display:flex;min-width:0;flex-direction:column;gap:1px}
.tt-lbm-budget strong{font-size:12.5px;font-weight:700;line-height:1.3;color:var(--tt-text)}
.tt-lbm-budget small{color:var(--tt-oracle-muted);font-size:11px;line-height:1.35}
#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-budget input{box-sizing:border-box;width:76px;height:28px;min-height:28px;padding:0 6px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-oracle-raised);color:var(--tt-text);font:inherit;font-size:12.5px;font-weight:600;font-variant-numeric:tabular-nums;text-align:center}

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
.tt-lbm .tt-prompt-picker-book-mode button{min-height:24px;height:24px;padding:0 10px;font-size:11px}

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
  .tt-lbm-focusbar{grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr) 34px 34px}
  .tt-lbm-readiness{flex-wrap:nowrap;overflow-x:auto;padding:4px 6px}
  .tt-lbm .tt-lbm-composer .tt-oracle-compose-row{grid-template-columns:36px minmax(0,1fr) 36px}
  #tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-composer textarea{max-height:min(18vh,96px)}
  #tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-quick-btn{padding:0;width:36px;min-width:36px}
  .tt-lbm-quick-label{display:none}
  .tt-lbm-source-title small{display:none}
  .tt-lbm-scope label{padding:0 8px}
  .tt-lbm-budget{grid-template-columns:minmax(0,1fr) 72px}
  #tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-budget input{width:72px}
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
}

@container (max-width:440px){
  .tt-lbm .tt-lbm-focusbar{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr) 32px 32px;gap:4px}
  .tt-lbm .tt-lbm-focusbar>button{width:32px!important;min-width:32px!important;height:32px!important;min-height:32px!important}
  .tt-lbm .tt-lbm-focusbar .tt-oracle-picker-current,.tt-lbm .tt-lbm-focusbar .tt-thread-current{height:32px!important;min-height:32px!important}
  .tt-lbm .tt-lbm-composer .tt-oracle-compose-row{grid-template-columns:34px minmax(0,1fr) 34px;gap:5px}
  #tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-quick-btn,#tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-composer .tt-oracle-submit{width:34px;min-width:34px;height:34px;min-height:34px}
  #tavern-toolbox-root .tt-oracle.tt-lbm .tt-lbm-composer textarea{min-height:34px;padding:6px 9px;font-size:13px;line-height:1.45}
}

/* Tier 2: Tablet / Medium (600px–1023px) */
@container (min-width:600px) and (max-width:1023px){
  .tt-lbm-diff>section>div{grid-template-columns:1fr 1fr}
  .tt-lbm-log>article{max-width:90%}
}

/* Tier 3: Desktop / Wide (>=1024px) */
@container (min-width:1024px){
  .tt-lbm-books{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0}
  .tt-lbm-books label:nth-child(2){border-top:0}
  .tt-lbm-books label:nth-child(even){border-left:1px solid color-mix(in srgb,var(--tt-line) 76%,transparent)}
  .tt-lbm-diff>section>div{grid-template-columns:1fr 1fr;gap:10px}
  .tt-lbm-log>article{max-width:86%}
  .tt-lbm-review-head{padding:10px 13px}
}
`;var Te=String.raw`
/* Story Advisor is an independent Oracle application. Its surface styles are consolidated here. */
#tavern-toolbox-root .tt-shell-main:has(.tt-advisor-workbench),
#tavern-toolbox-root .tt-shell-main:has(.tt-advisor-settings){display:flex;flex-direction:column;overflow:hidden}
#tavern-toolbox-root .tt-shell-main:has(.tt-advisor-workbench){padding:5px 8px 6px}
.tt-advisor{--tt-advisor-accent:#a65332;--tt-advisor-on-accent:#fff;--app-accent:var(--tt-advisor-accent);--app-on-accent:var(--tt-advisor-on-accent);--tt-advisor-verified:#2f7d53;--tt-advisor-danger:#9d352f;--tt-oracle-accent:var(--tt-advisor-accent);--tt-oracle-on-accent:var(--tt-advisor-on-accent);--tt-oracle-surface:var(--tt-card);--tt-oracle-raised:var(--tt-card);--tt-oracle-subtle:var(--tt-bg);--tt-oracle-muted:var(--tt-muted);display:flex;height:100%;min-height:0;flex-direction:column;color:var(--tt-text)}
#tavern-toolbox-root[data-theme="dark"] .tt-advisor{--tt-advisor-accent:#e6a17e;--tt-advisor-on-accent:#211b18;--tt-advisor-verified:#5bc287;--tt-advisor-danger:#ffaaa3}
#tavern-toolbox-root[data-theme="ink"] .tt-advisor{--tt-advisor-accent:#204e66;--tt-advisor-on-accent:#fff;--tt-advisor-verified:#204e66;--tt-advisor-danger:#6f3e36}
@media(prefers-color-scheme:dark){#tavern-toolbox-root[data-theme="auto"] .tt-advisor{--tt-advisor-accent:#e6a17e;--tt-advisor-on-accent:#211b18;--tt-advisor-verified:#5bc287;--tt-advisor-danger:#ffaaa3}}
.tt-advisor-body{display:flex;height:100%;min-height:0;flex:1}
.tt-advisor button:disabled{opacity:.46;cursor:not-allowed}

/* Focused conversation */
.tt-advisor-workbench{display:flex;min-height:0;flex:1;flex-direction:column;gap:5px;overflow:hidden}
.tt-advisor-focusbar{grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr) 34px 34px;align-items:center;gap:5px;flex:none}
.tt-advisor-focusbar .tt-oracle-connection-picker,.tt-advisor-focusbar .tt-thread-switcher{min-width:0}
.tt-advisor-focusbar .tt-thread-switcher.compact{display:block}
.tt-advisor-new-thread,.tt-advisor-settings-trigger{display:grid;place-items:center;box-sizing:border-box;width:34px;height:34px;min-width:34px;min-height:34px;padding:0;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised,var(--tt-card));color:var(--tt-text);font-size:16px}
.tt-advisor-new-thread :is(.tt-action-icon,svg),.tt-advisor-settings-trigger :is(.tt-action-icon,svg){display:block;width:16px;height:16px;pointer-events:none}
.tt-advisor-settings-trigger{font-size:15px}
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

/* Frameless compact composer with generic quick-commands trigger */
.tt-advisor .tt-advisor-composer{display:flex;overflow:hidden;flex:none;flex-direction:column;gap:3px;padding:2px 0 0;border:0;border-radius:0;background:transparent}
.tt-advisor .tt-advisor-composer .tt-oracle-compose-row{display:grid;grid-template-columns:auto minmax(0,1fr) 36px;align-items:end;gap:5px}
#tavern-toolbox-root .tt-oracle.tt-advisor .tt-advisor-composer textarea{box-sizing:border-box;width:100%;min-height:36px;max-height:min(22vh,148px);resize:none;margin:0;padding:7px 10px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised,var(--tt-card));color:var(--tt-text);font:13px/1.45 inherit;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--tt-muted) 42%,transparent) transparent}
#tavern-toolbox-root .tt-oracle.tt-advisor .tt-advisor-composer textarea:placeholder-shown{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.tt-advisor .tt-advisor-composer .tt-oracle-submit,.tt-advisor .tt-advisor-composer .tt-advisor-quick-btn{position:relative;z-index:21;display:inline-flex;align-items:center;justify-content:center;gap:4px;box-sizing:border-box;height:36px;min-height:36px;border-radius:9px;touch-action:manipulation}
.tt-advisor .tt-advisor-composer .tt-oracle-submit{width:36px;min-width:36px;padding:0;font-size:18px}
.tt-advisor .tt-advisor-composer .tt-oracle-submit .tt-action-icon,.tt-advisor .tt-advisor-composer .tt-oracle-submit svg{display:block;width:17px;height:17px;pointer-events:none}
.tt-advisor .tt-advisor-composer .tt-advisor-quick-btn{padding:0 10px;border:1px solid var(--tt-line);background:var(--tt-oracle-raised,var(--tt-card));color:var(--tt-advisor-accent);font-size:11.5px;font-weight:650;white-space:nowrap;cursor:pointer}
.tt-advisor-quick-btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--tt-advisor-accent) 45%,var(--tt-line))}

/* Two-tab settings surface + compact hosted guidance preferences card */
.tt-advisor-settings{display:flex;height:100%;min-height:0;flex:1;flex-direction:column;gap:0;overflow:hidden}
.tt-advisor-settings :is([data-materials-back],[data-materials-refresh]){min-height:32px;padding:4px 10px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg);color:var(--tt-text);font-size:12px;font-weight:600}

.tt-oracle-settings .tt-prompt-behavior.tt-advisor-guidance-prefs{
  flex:none;
  display:flex;
  flex-direction:column;
  gap:4px;
  padding:7px 10px;
  border:1px solid color-mix(in srgb,var(--tt-line) 82%,transparent);
  border-radius:9px;
  background:color-mix(in srgb,var(--tt-card) 78%,transparent);
}
.tt-advisor-guidance-prefs-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0}
.tt-advisor-guidance-prefs-head strong{margin:0;font-size:12.5px;font-weight:700;line-height:1.3;color:var(--tt-text)}
.tt-advisor-guidance-prefs-badge{flex:none;padding:1.5px 7px;border-radius:999px;background:color-mix(in srgb,var(--tt-advisor-accent) 12%,var(--tt-bg));color:var(--tt-advisor-accent);font-size:10.5px;font-weight:650;line-height:1.3;white-space:nowrap}
.tt-advisor-guidance-prefs-body{display:flex;flex-direction:column;min-width:0}
.tt-oracle-settings .tt-prompt-behavior.tt-advisor-guidance-prefs .tt-advisor-guidance-depth-row,
.tt-oracle-settings .tt-prompt-behavior.tt-advisor-guidance-prefs label.tt-advisor-guidance-scan-row{
  display:grid;
  grid-template-columns:minmax(0,1fr) auto;
  align-items:center;
  gap:8px;
  min-height:28px;
  padding:4px 0;
  border-top:1px solid color-mix(in srgb,var(--tt-line) 64%,transparent);
  font-size:12px;
}
.tt-oracle-settings .tt-prompt-behavior.tt-advisor-guidance-prefs label.tt-advisor-guidance-scan-row{cursor:pointer}
.tt-oracle-settings .tt-prompt-behavior.tt-advisor-guidance-prefs .tt-advisor-guidance-depth-row:first-child{border-top:0;padding-top:2px}
.tt-advisor-guidance-depth-copy{display:flex;flex-direction:column;gap:1px;min-width:0}
.tt-advisor-guidance-depth-copy>span,.tt-advisor-guidance-scan-row>span:first-child{font-weight:600;line-height:1.3;color:var(--tt-text)}
.tt-advisor-guidance-depth-copy>small{color:var(--prompt-secondary);font-size:10.5px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-advisor-guidance-depth-ctl{display:inline-flex;align-items:center;gap:5px;flex:none}
.tt-advisor-guidance-depth-ctl input[type="number"]{box-sizing:border-box;width:44px!important;min-height:26px!important;height:26px!important;padding:0 4px!important;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-oracle-raised,var(--tt-card));color:var(--tt-text);font:inherit;font-size:12.5px;font-weight:600;font-variant-numeric:tabular-nums;text-align:center}
.tt-advisor-guidance-depth-ctl input[type="number"]::-webkit-outer-spin-button,
.tt-advisor-guidance-depth-ctl input[type="number"]::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.tt-advisor-guidance-depth-ctl input[type="number"]{-moz-appearance:textfield}
.tt-advisor-guidance-depth-ctl button.tt-advisor-guidance-save{flex:none;min-height:26px!important;height:26px;padding:0 10px!important;border:1px solid var(--tt-advisor-accent);border-radius:7px;background:var(--tt-advisor-accent);color:var(--tt-advisor-on-accent);font-size:11px;font-weight:650;line-height:1;white-space:nowrap;cursor:pointer}
.tt-advisor-guidance-depth-ctl button.tt-advisor-guidance-save:disabled{opacity:.42;cursor:not-allowed}
.tt-advisor-guidance-scan-row .tt-oracle-recipe-toggle{justify-self:end;height:24px}
.tt-advisor-guidance-prefs-error{margin:0;color:var(--tt-advisor-danger);font-size:11px;line-height:1.35}
.tt-advisor-guidance-prefs-error:empty{display:none}
@container oracle-workspace (min-width:621px) and (max-width:920px){
  .tt-advisor-guidance-prefs-body{display:grid;grid-template-columns:minmax(0,1.22fr) minmax(0,.78fr);gap:0 14px;align-items:center}
  .tt-oracle-settings .tt-prompt-behavior.tt-advisor-guidance-prefs .tt-advisor-guidance-depth-row,
  .tt-oracle-settings .tt-prompt-behavior.tt-advisor-guidance-prefs label.tt-advisor-guidance-scan-row{border-top:0;padding:1px 0}
  .tt-oracle-settings .tt-prompt-behavior.tt-advisor-guidance-prefs label.tt-advisor-guidance-scan-row{padding-inline-start:12px;border-inline-start:1px solid color-mix(in srgb,var(--tt-line) 74%,transparent)}
}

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
  .tt-advisor .tt-advisor-composer .tt-advisor-quick-btn{width:36px;min-width:36px;padding:0}
  .tt-advisor-quick-label{display:none}
  #tavern-toolbox-root .tt-oracle.tt-advisor .tt-advisor-composer textarea{max-height:min(18vh,96px)}
}
@container(max-width:440px){
  .tt-advisor .tt-advisor-focusbar{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr) 32px 32px;gap:4px}
  .tt-advisor .tt-advisor-focusbar>button,.tt-advisor-new-thread,.tt-advisor-settings-trigger{width:32px;min-width:32px;height:32px;min-height:32px}
  .tt-advisor-focusbar .tt-oracle-picker-current,.tt-advisor-focusbar .tt-thread-current{height:32px!important;min-height:32px!important}
  .tt-advisor .tt-advisor-composer .tt-oracle-compose-row{grid-template-columns:34px minmax(0,1fr) 34px;gap:5px}
  .tt-advisor .tt-advisor-composer .tt-advisor-quick-btn,.tt-advisor .tt-advisor-composer .tt-oracle-submit{width:34px;min-width:34px;height:34px;min-height:34px}
  #tavern-toolbox-root .tt-oracle.tt-advisor .tt-advisor-composer textarea{min-height:34px;padding:6px 9px;font-size:13px;line-height:1.45}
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
`;var Me=String.raw`
/* Reply Correction is an independent Oracle application. Keep selectors under .tt-correction. */
.tt-correction{--tt-correction-accent:#397a75;--tt-correction-on-accent:#fff;--tt-oracle-accent:var(--tt-correction-accent);--tt-oracle-on-accent:var(--tt-correction-on-accent);--prompt-accent:var(--tt-correction-accent);--app-accent:var(--tt-correction-accent);--tt-correction-danger:#a73530;--tt-correction-warning:#9a541b;--tt-correction-insert:#d8f0df;--tt-correction-delete:#f3d9d7;display:flex;flex:1;min-width:0;min-height:0;height:100%;color:var(--tt-text);user-select:none;-webkit-user-select:none}
#tavern-toolbox-root[data-theme="dark"] .tt-correction{--tt-correction-accent:#79c9c0;--tt-correction-on-accent:#0d2220;--tt-correction-danger:#ff9a91;--tt-correction-warning:#ffc078;--tt-correction-insert:#174b2b;--tt-correction-delete:#572927}
#tavern-toolbox-root[data-theme="ink"] .tt-correction{--tt-correction-accent:#174f4a;--tt-correction-on-accent:#fff;--tt-correction-danger:#711f1b;--tt-correction-warning:#6c3b12;--tt-correction-insert:#dbe9db;--tt-correction-delete:#ecd9d4}
@media(prefers-color-scheme:dark){#tavern-toolbox-root[data-theme="auto"] .tt-correction{--tt-correction-accent:#79c9c0;--tt-correction-on-accent:#0d2220;--tt-correction-danger:#ff9a91;--tt-correction-warning:#ffc078;--tt-correction-insert:#174b2b;--tt-correction-delete:#572927}}
.tt-correction button,.tt-correction select,.tt-correction input,.tt-correction textarea{font:inherit}.tt-correction button:focus-visible,.tt-correction select:focus-visible,.tt-correction input:focus-visible,.tt-correction textarea:focus-visible,.tt-correction-source:focus-visible{outline:2px solid var(--tt-correction-accent);outline-offset:2px}
#tavern-toolbox-root .tt-oracle.tt-correction :is(input,textarea):disabled{filter:none!important}

/* Workbench shell, frameless focusbar, connection & target pickers */
#tavern-toolbox-root .tt-shell-main:has(.tt-oracle-focus.tt-correction){padding:5px 8px 6px}
.tt-oracle-focus.tt-correction{gap:3px}
.tt-correction-workbench,.tt-correction-settings{display:flex;flex:1;min-width:0;min-height:0;flex-direction:column;gap:3px}
.tt-correction .tt-correction-settings{gap:0}
.tt-correction-brand{display:flex;min-width:94px;flex-direction:column;gap:1px;padding:0 4px}.tt-correction-brand span{font-size:13px;font-weight:780}.tt-correction-brand small{color:var(--tt-muted);font-size:10px;white-space:nowrap}
.tt-correction-focusbar{position:relative;z-index:5;display:grid;flex:none;grid-template-columns:max-content minmax(0,1fr) 32px 32px;align-items:stretch;gap:4px;padding:0;border:0;border-radius:0;background:transparent}
.tt-correction-focusbar .tt-correction-target-picker,.tt-correction-focusbar .tt-oracle-connection-picker{position:static;display:block;min-width:0;height:32px;align-self:stretch}
.tt-correction .tt-correction-focusbar>button,.tt-correction .tt-correction-focusbar .tt-correction-target-trigger{box-sizing:border-box;height:32px;min-height:32px;max-height:32px;align-self:stretch;margin:0;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised,var(--tt-card));color:var(--tt-text);line-height:1}
.tt-correction .tt-correction-focusbar>button{display:flex;flex:none;width:32px;min-width:32px;align-items:center;justify-content:center;padding:0}
.tt-correction .tt-correction-focusbar>button :is(.tt-action-icon,svg){display:block;width:15px;height:15px;pointer-events:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.tt-correction .tt-correction-focusbar>button:disabled{opacity:.46}
.tt-correction .tt-correction-focusbar .tt-correction-target-trigger{display:flex;width:auto;min-width:74px;align-items:center;justify-content:space-between;gap:6px;padding:0 7px;font-family:inherit;font-size:12px;font-weight:650;text-align:left;vertical-align:top}
.tt-correction-target-trigger>span{overflow:hidden;min-width:0;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-target-trigger em{width:0;height:0;flex:none;border-top:5px solid var(--tt-muted);border-right:4px solid transparent;border-left:4px solid transparent}
.tt-correction .tt-correction-target-trigger em.tt-correction-target-chev{display:inline-flex;width:14px;height:14px;align-items:center;justify-content:center;flex:none;border:0;color:var(--tt-muted)}
.tt-correction .tt-correction-target-trigger em.tt-correction-target-chev :is(.tt-action-icon,svg){display:block;width:14px;height:14px;pointer-events:none}
.tt-correction-focusbar .tt-oracle-picker-current{box-sizing:border-box;height:32px;min-height:32px!important;max-height:32px;align-self:stretch;margin:0;padding:0 7px!important;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-raised,var(--tt-card))!important;color:var(--tt-text);font-family:inherit;font-size:12px!important;font-weight:650;line-height:1}
.tt-correction-focusbar .tt-oracle-picker-current:disabled{opacity:.5}
.tt-correction-focusbar .tt-oracle-connection-picker.is-invalid .tt-oracle-picker-current{border-color:var(--tt-correction-danger)!important;color:var(--tt-correction-danger)}
.tt-correction-focusbar .tt-oracle-connection-menu{box-sizing:border-box;z-index:26;top:calc(100% + 6px);right:3px;left:3px;max-height:min(var(--tt-oracle-menu-space,400px),400px);border-radius:10px;background:var(--tt-oracle-raised,var(--tt-card))}
.tt-correction-focusbar .tt-oracle-picker-warning{background:color-mix(in srgb,var(--tt-correction-danger),var(--tt-oracle-raised,var(--tt-card)) 88%);color:var(--tt-correction-danger)}
.tt-correction-focusbar .tt-oracle-picker-menu>input{box-sizing:border-box;font-size:12px}
.tt-correction-focusbar .tt-oracle-picker-list>button.active{border-color:color-mix(in srgb,var(--tt-correction-accent),var(--tt-line) 45%);background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 89%)!important}
.tt-correction-focusbar .tt-oracle-picker-list em{color:var(--tt-correction-accent)}
.tt-correction-target-menu{position:absolute;z-index:25;top:calc(100% + 6px);right:3px;left:3px;display:flex;overflow-x:hidden;overflow-y:auto;max-height:min(var(--tt-oracle-menu-space,480px),480px);flex-direction:column;padding:0;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-oracle-raised,var(--tt-card));opacity:1;box-shadow:0 10px 28px rgba(0,0,0,.2);overscroll-behavior:contain}
.tt-correction-target-menu>header{display:flex;flex:none;align-items:center;justify-content:space-between;gap:6px;padding:5px 9px;border-bottom:1px solid var(--tt-line)}
.tt-correction-target-menu>header span{flex:none;font-size:11px;font-weight:700;white-space:nowrap}
.tt-correction-target-menu>header small{overflow:hidden;color:var(--tt-muted);font-size:10.5px;text-align:right;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-target-jump{display:grid;flex:none;grid-template-columns:minmax(0,1fr) auto;gap:5px;padding:5px 7px;border-bottom:1px solid var(--tt-line)}
#tavern-toolbox-root .tt-oracle.tt-correction .tt-correction-target-jump input{box-sizing:border-box;min-width:0;height:30px;min-height:30px;padding:4px 8px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-bg);color:var(--tt-text);font-size:12.5px;font-variant-numeric:tabular-nums;line-height:1.2}
.tt-correction .tt-correction-target-jump button{display:flex;width:32px;min-width:32px;height:30px;min-height:30px;align-items:center;justify-content:center;padding:0;border:0;border-radius:7px;background:var(--tt-correction-accent);color:var(--tt-correction-on-accent)}
.tt-correction .tt-correction-target-jump button :is(.tt-action-icon,svg){display:block;width:15px;height:15px;pointer-events:none}
.tt-correction-target-list{min-height:min(48px,100%);overflow-y:auto;padding:3px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.tt-correction-target-menu .tt-correction-target-list>button{display:flex;width:100%;min-height:52px;align-items:flex-start;flex-direction:column;gap:2px;padding:6px 8px;border:0;border-radius:7px;background:transparent;color:var(--tt-text);text-align:left}
.tt-correction-target-menu .tt-correction-target-list>button+button{border-top:1px solid var(--tt-line);border-radius:0}
.tt-correction-target-menu .tt-correction-target-list>button[aria-selected="true"]{background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 89%)}
.tt-correction-target-menu strong{display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px;font-size:11px}
.tt-correction-target-menu strong em{color:var(--tt-muted);font-size:10px;font-style:normal;font-weight:500}
.tt-correction-target-menu small{display:-webkit-box;overflow:hidden;width:100%;color:var(--tt-text);font-size:11px;line-height:1.42;white-space:normal;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:anywhere}
.tt-correction-target-divider{display:flex;align-items:center;gap:6px;padding:5px 7px;color:var(--tt-muted);font-size:10px}
.tt-correction-target-divider:before,.tt-correction-target-divider:after{height:1px;flex:1;background:var(--tt-line);content:''}
.tt-correction-target-menu>footer{display:flex;flex:none;align-items:center;justify-content:space-between;gap:8px;padding:6px 7px;border-top:1px solid var(--tt-line)}
.tt-correction-target-menu>footer span{color:var(--tt-muted);font-size:10px}
.tt-correction .tt-correction-target-menu>footer button{display:flex;width:auto;min-height:31px;align-items:center;justify-content:center;flex-direction:row;padding:4px 9px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-oracle-subtle,var(--tt-bg));color:var(--tt-correction-accent);font-size:10px;font-weight:700}

/* Controlbar & mode tabs */
.tt-correction-controlbar{position:relative;z-index:4;display:flex;flex:none;min-height:26px;align-items:center;justify-content:space-between;padding:0;border:0;border-radius:0;background:transparent;font-family:inherit}
.tt-correction-mode{display:grid;width:100%;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;padding:2px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-subtle,var(--tt-bg))}
.tt-correction .tt-correction-mode label,.tt-correction .tt-correction-mode button{display:flex;min-width:0;height:24px;min-height:24px;align-items:center;justify-content:center;gap:4px;padding:0 7px;border:0;border-radius:6px;background:transparent;color:var(--tt-muted);cursor:pointer;font-family:inherit;font-size:11.5px;font-weight:700;line-height:1}
.tt-correction .tt-correction-mode label.active,.tt-correction .tt-correction-mode button.active{background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 86%);color:var(--tt-text)}
.tt-correction-mode input{position:absolute;opacity:0;pointer-events:none}
.tt-correction-mode em{display:inline-flex;min-width:15px;height:15px;align-items:center;justify-content:center;border-radius:999px;background:var(--tt-card);font-size:10px;font-style:normal}

/* Scroll panes & shared card shells */
.tt-correction-workbench-scroll,.tt-correction-settings-scroll{min-width:0;min-height:0;flex:1;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;scrollbar-gutter:stable}
.tt-correction-workbench-scroll.editor{display:flex;min-height:0;touch-action:auto;scrollbar-gutter:auto}
.tt-correction-workbench-scroll.output{overflow:hidden}
.tt-correction-editor-pane,.tt-correction-candidates-pane,.tt-correction-settings-page{display:flex;min-width:0;flex-direction:column;gap:4px;padding:0}
.tt-correction-editor-pane{flex:1;height:100%;min-height:min-content}
.tt-correction-target-summary,.tt-correction-source-card,.tt-correction-candidate,.tt-correction-review-summary,.tt-correction-card,.tt-correction-preview,.tt-correction-context-metrics,.tt-correction-context-state{overflow:hidden;border:1px solid var(--tt-line);border-radius:13px;background:var(--tt-card)}
.tt-correction-warning{flex:none;overflow:hidden;margin:0;padding:4px 8px;border:1px solid color-mix(in srgb,var(--tt-correction-warning),var(--tt-line) 58%);border-radius:9px;background:color-mix(in srgb,var(--tt-correction-warning),var(--tt-card) 93%);font-size:10px;line-height:1.45;white-space:nowrap;text-overflow:ellipsis}.tt-correction-warning summary{padding:6px 9px;cursor:pointer;font-weight:700}.tt-correction-warning p{margin:0;padding:0 9px 8px;color:var(--tt-text);white-space:normal}
.tt-correction-blocked,.tt-correction-session-error,.tt-correction-risk,.tt-correction-apply-error{margin:0;padding:0;overflow:hidden;border:1px solid color-mix(in srgb,var(--tt-correction-danger),var(--tt-line) 55%);border-radius:9px;background:color-mix(in srgb,var(--tt-correction-danger),var(--tt-card) 94%);color:var(--tt-correction-danger);font-size:10px;line-height:1.5}
.tt-correction-risk{padding:8px 10px}.tt-correction-blocked summary,.tt-correction-session-error summary,.tt-correction-apply-error summary{padding:5px 8px;cursor:pointer;font-size:10px;font-weight:700}.tt-correction-blocked p,.tt-correction-session-error p,.tt-correction-apply-error p{margin:0;padding:0 8px 7px;font-size:10px}.tt-correction-risk p{margin:3px 0}.tt-correction-risk p[data-level="confirm"]{color:var(--tt-correction-warning)}.tt-correction-risk p[data-level="blocked"]{font-weight:700}
.tt-correction-live{margin:0;padding:4px 8px;overflow:hidden;border:0;border-radius:7px;background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 91%);color:var(--tt-correction-accent);font-size:10px}.tt-correction-live summary{display:block;padding:7px 9px;font-size:10px}.tt-correction-live pre,.tt-correction-volatile pre{max-height:180px;overflow:auto;margin:0;padding:9px;border-top:1px solid var(--tt-line);font:10px/1.55 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-correction-volatile{overflow:hidden;margin:0;border:1px dashed var(--tt-line);border-radius:9px;background:var(--tt-bg);font-size:10px}.tt-correction-volatile strong{display:block;padding:7px 9px;font-size:10px}.tt-correction-volatile p{margin:0;padding:0 9px 7px;color:var(--tt-muted);font-size:10px}.tt-correction-volatile button{margin:8px;min-height:34px;padding:6px 10px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg);color:var(--tt-text);font-size:10px}
.tt-correction-generate-feedback{margin:0;padding:6px 9px;border:1px solid color-mix(in srgb,var(--tt-correction-warning),var(--tt-line) 55%);border-radius:8px;background:color-mix(in srgb,var(--tt-correction-warning),var(--tt-card) 93%);color:var(--tt-text);font-size:10px;line-height:1.45}

/* Source reading card, purified capsules, tap & drag selection panels */
.tt-correction-source-card{display:flex;min-height:0;flex:1;flex-direction:column;border-radius:10px}
.tt-correction-source-card>header{display:flex;flex-wrap:nowrap;align-items:center;justify-content:space-between;min-height:26px;gap:6px;padding:3px 8px}
.tt-correction-source-card>header>div:first-child{display:flex;flex:1;min-width:0;flex-direction:row;align-items:baseline;gap:6px}
.tt-correction-source-card>header strong{flex:none;font-size:11.5px;font-weight:700;white-space:nowrap}
.tt-correction-source-card>header span,.tt-correction-source-card small{overflow:hidden;color:var(--tt-muted);font-size:10.5px;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-input-toggle,.tt-correction-source-card>header>.tt-correction-input-toggle{display:inline-grid;flex:none;flex-direction:row;width:auto;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px;padding:1.5px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-bg)}
.tt-correction .tt-correction-input-toggle button{min-width:34px;height:22px;min-height:22px;padding:0 7px;border:0;border-radius:5px;background:transparent;color:var(--tt-muted);cursor:pointer;font-size:11px;font-weight:700;line-height:1;white-space:nowrap;touch-action:manipulation}
.tt-correction .tt-correction-input-toggle button.active{background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 85%);color:var(--tt-text)}
.tt-correction-html-hint{display:flex;flex:none;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-top:1px solid var(--tt-line);background:color-mix(in srgb,var(--tt-correction-warning),var(--tt-card) 92%);color:var(--tt-text);font-size:11px;line-height:1.4}
.tt-correction-html-hint>span{min-width:0;flex:1}
.tt-correction .tt-correction-html-hint>button{flex:none;min-height:32px;padding:4px 10px;border:1px solid var(--tt-correction-accent);border-radius:8px;background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 86%);color:var(--tt-text);cursor:pointer;font-size:11px;font-weight:700;white-space:nowrap;touch-action:manipulation}
.tt-correction-source-wrap{position:relative;isolation:isolate;display:flex;min-height:64px;flex:1;overflow:hidden;border-top:1px solid var(--tt-line);background:var(--tt-bg);contain:layout paint}
.tt-correction-selection-guard *{user-select:none!important;-webkit-user-select:none!important}.tt-correction-selection-guard .tt-correction-source,.tt-correction-selection-guard .tt-correction-source *,.tt-correction-selection-guard :is(textarea,input,[contenteditable="true"]){user-select:text!important;-webkit-user-select:text!important}
.tt-correction-source{min-height:0;max-height:none;overflow-x:hidden;overflow-y:auto;flex:1;padding:8px 10px;border-top:0;background:var(--tt-bg);color:var(--tt-text);font-family:inherit;font-size:12px;line-height:1.68;white-space:normal;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text;touch-action:auto;-webkit-touch-callout:default;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.tt-correction-source.tt-correction-source--tap{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.tt-correction-source.tt-correction-source--drag{user-select:text;-webkit-user-select:text;-webkit-touch-callout:default;touch-action:auto}
@media(hover:none) and (pointer:coarse){.tt-correction-source.tt-correction-source--full{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}}
.tt-correction-source mark{padding:0 1px;border-radius:2px;background:color-mix(in srgb,var(--tt-correction-accent),transparent 72%);color:inherit}
.tt-correction-source--drafting mark{opacity:.34}
.tt-correction-source p,.tt-correction-candidate-text p{margin:0 0 7px}.tt-correction-source p:last-child,.tt-correction-candidate-text p:last-child{margin-bottom:0}
.tt-correction-source h1,.tt-correction-source h2,.tt-correction-source h3,.tt-correction-candidate-text h1,.tt-correction-candidate-text h2,.tt-correction-candidate-text h3{margin:10px 0 6px;line-height:1.32}.tt-correction-source h1,.tt-correction-candidate-text h1{font-size:16px}.tt-correction-source h2,.tt-correction-candidate-text h2{font-size:14px}.tt-correction-source h3,.tt-correction-candidate-text h3{font-size:13px}
.tt-correction-source blockquote{margin:7px 0;padding:3px 0 3px 10px;border-left:3px solid var(--tt-correction-accent);color:var(--tt-muted)}
.tt-correction-source code,.tt-correction-candidate-text code{padding:1px 4px;border-radius:4px;background:var(--tt-oracle-subtle,var(--tt-control));color:var(--tt-text);font:11px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace}
.tt-correction-source pre{overflow:auto;margin:7px 0;padding:9px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-oracle-subtle,var(--tt-control));color:var(--tt-text);font:11px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap}
.tt-correction-source .tt-md-fence+pre{margin-top:7px;margin-bottom:0;border-radius:8px 8px 0 0}.tt-correction-source pre+pre{margin:0;border-top:0;border-radius:0}.tt-correction-source pre:has(+.tt-md-fence){margin-bottom:7px;border-radius:0 0 8px 8px}
.tt-correction-source .tt-md-list{position:relative;display:flex;gap:7px;margin:4px 0;padding-left:16px}.tt-correction-source .tt-md-list:before{position:absolute;left:3px;content:'•';color:var(--tt-correction-accent)}.tt-correction-source .tt-md-list.ordered:before{content:'›'}
.tt-correction-source .tt-md-rule{height:9px}.tt-correction-source .tt-md-rule hr{margin:4px 0;border:0;border-top:1px solid var(--tt-line)}
.tt-correction-source .tt-md-fence{height:0;overflow:hidden}.tt-correction-source .tt-md-gap{display:block;height:7px}
.tt-correction .tt-md-syntax{display:none!important}
.tt-correction-unit{cursor:pointer;border-radius:4px;transition:background-color .12s ease;-webkit-tap-highlight-color:transparent}
@media(hover:hover){.tt-correction-unit:hover{background:color-mix(in srgb,var(--tt-correction-accent),transparent 88%)}}
.tt-correction-unit.is-selected mark,.tt-correction-unit.is-partial mark{padding:1px 2px;border-radius:3px;background:color-mix(in srgb,var(--tt-correction-accent),transparent 72%);color:inherit}
.tt-correction-inline-raw{display:inline;padding:1px 4px;border-radius:4px;background:var(--tt-oracle-subtle,var(--tt-control));color:var(--tt-text);font:11px/1.45 ui-monospace,SFMono-Regular,Consolas,monospace}
.tt-correction-inline-raw.muted{color:var(--tt-muted);opacity:.85}
.tt-correction-tap-blocked-note{margin:0 0 8px;padding:7px 9px;border:1px solid color-mix(in srgb,var(--tt-correction-warning),var(--tt-line) 55%);border-radius:8px;background:color-mix(in srgb,var(--tt-correction-warning),var(--tt-card) 92%);color:var(--tt-text);font-size:11px;line-height:1.45}
.tt-correction-capsule{margin:6px 0;overflow:hidden;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-card)}
.tt-correction .tt-correction-capsule-toggle{display:flex;width:100%;min-height:34px;align-items:center;justify-content:space-between;gap:8px;padding:6px 9px;border:0;background:transparent;color:var(--tt-muted);cursor:pointer;font-size:11px;font-weight:650;text-align:left;touch-action:manipulation}
.tt-correction-capsule-toggle>span{overflow:hidden;min-width:0;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-capsule-toggle>em{flex:none;color:var(--tt-muted);font-style:normal}
.tt-correction-capsule-toggle[aria-expanded="true"]{border-bottom:1px solid var(--tt-line);color:var(--tt-text)}
.tt-correction-capsule-body,.tt-correction-source .tt-correction-capsule-body,.tt-correction-candidate-text .tt-correction-capsule-body{max-height:220px;overflow-x:auto;overflow-y:auto;margin:0;padding:8px 10px;border:0;border-radius:0;background:var(--tt-bg);color:var(--tt-text);font:11px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre;overflow-wrap:normal;user-select:text;-webkit-user-select:text}
.tt-correction-capsule-body[hidden]{display:none!important}

/* Contextual single-line tap/drag selection panels */
.tt-correction-selection-panel{position:relative;display:flex;flex:none;flex-direction:column;border-top:1px solid var(--tt-line);background:var(--tt-card)}
.tt-correction-selection-tools{display:flex;align-items:center;gap:8px;padding:7px 9px}.tt-correction-selection-tools button,.tt-correction-paragraphs button,.tt-correction-candidate button,.tt-correction-card button,.tt-correction-load-more{min-height:34px;padding:6px 10px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg);color:var(--tt-text);font-size:10px}.tt-correction-selection-tools span{color:var(--tt-muted);font-size:10px;line-height:1.4}.tt-correction-paragraphs{display:flex;max-height:118px;overflow:auto;flex-direction:column;gap:4px;padding:0 9px 7px;overscroll-behavior:auto}.tt-correction-paragraphs button{display:grid;grid-template-columns:34px minmax(0,1fr);align-items:start;gap:6px;text-align:left}.tt-correction-paragraphs button.active{border-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 90%)}.tt-correction-paragraphs b{color:var(--tt-correction-accent);font-size:10px}.tt-correction-paragraphs span{line-height:1.4;overflow-wrap:anywhere}.tt-correction-selected{padding:7px 9px;border-top:1px solid var(--tt-line)}.tt-correction-selected strong,.tt-correction-selected small{font-size:10px}.tt-correction-selected small{color:var(--tt-muted)}.tt-correction-selected p{max-height:86px;overflow:auto;margin:4px 0;font-size:10px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-correction-tap-panel{display:flex;flex-direction:column;gap:4px;padding:4px 8px}
.tt-correction-tap-top{display:flex;align-items:center;gap:7px;min-width:0;min-height:26px}
.tt-correction-granularity{display:inline-grid;width:auto;flex:none;grid-template-columns:repeat(3,auto);gap:1.5px;padding:1.5px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-bg)}
.tt-correction .tt-correction-granularity button{min-width:28px;height:22px;min-height:22px;padding:0 7px;border:0;border-radius:5px;background:transparent;color:var(--tt-muted);cursor:pointer;font-size:11px;font-weight:650;line-height:1;white-space:nowrap;touch-action:manipulation}
.tt-correction .tt-correction-granularity button.active{background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 85%);color:var(--tt-text)}
.tt-correction-tap-status{display:flex;align-items:baseline;gap:5px;flex:1;min-width:0;justify-content:flex-start}
.tt-correction-tap-status>strong{flex:none;font-size:11px;font-weight:650;color:var(--tt-correction-accent);white-space:nowrap}
.tt-correction-tap-status>small{overflow:hidden;color:var(--tt-muted);font-size:10.5px;line-height:1.35;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-tap-panel.is-empty .tt-correction-tap-status{justify-content:flex-end}
.tt-correction-tap-panel.is-empty .tt-correction-tap-status>strong{color:var(--tt-muted);font-weight:500}
.tt-correction-tap-panel.is-empty .tt-correction-tap-status>strong::after{content:' ·';font-weight:400;opacity:.7}
.tt-correction-tap-panel.is-empty .tt-correction-tap-actions,.tt-correction-tap-panel.is-empty .tt-correction-tap-controls{display:none}
.tt-correction-tap-panel.has-selection .tt-correction-tap-status>small{display:none}
.tt-correction-tap-actions{display:inline-flex;flex:none;align-items:center;gap:4px;margin-left:auto}
.tt-correction .tt-correction-tap-actions button{height:24px;min-height:24px;padding:0 8px;border:1px solid var(--tt-line);border-radius:6px;background:var(--tt-bg);color:var(--tt-text);cursor:pointer;font-size:11px;font-weight:650;white-space:nowrap;touch-action:manipulation}
.tt-correction .tt-correction-tap-actions .tt-correction-range-btn.active{border-color:var(--tt-correction-accent);background:var(--tt-correction-accent);color:#fff}
.tt-correction-tap-controls{display:grid;min-width:0;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center;gap:6px;padding-top:3px;border-top:1px dashed color-mix(in srgb,var(--tt-line) 75%,transparent)}
.tt-correction-tap-controls .tt-correction-boundary-group{display:inline-flex;flex:none;align-items:center;justify-content:center;gap:3px;padding-left:6px;border-left:1px solid var(--tt-line)}
.tt-correction-tap-controls .tt-correction-boundary-group:first-child{padding-left:0;border-left:0}
.tt-correction-tap-controls .tt-correction-boundary-group b{color:var(--tt-muted);font-size:10.5px;font-weight:600;white-space:nowrap}
.tt-correction .tt-correction-tap-controls .tt-correction-boundary-group button{box-sizing:border-box;width:26px;min-width:26px;height:24px;min-height:24px;padding:0;border:1px solid var(--tt-line);border-radius:6px;background:var(--tt-bg);color:var(--tt-text);cursor:pointer;font-size:12px;font-weight:700;line-height:1;touch-action:manipulation}
.tt-correction-tap-controls button:disabled{opacity:.34;cursor:not-allowed}
.tt-correction-tap-tip{display:none}
.tt-correction-selection-stack{display:grid;align-items:stretch}
.tt-correction-selection-stack>.tt-correction-selection-stable,.tt-correction-selection-stack>.tt-correction-selection-draft{grid-area:1/1;box-sizing:border-box;display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:8px;min-width:0;min-height:32px;padding:4px 8px}
.tt-correction-selection-stack>.is-active{visibility:visible;pointer-events:auto}
.tt-correction-selection-stack>.is-inactive{visibility:hidden;pointer-events:none}
.tt-correction-selection-stack .tt-correction-selection-summary{display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px}
.tt-correction-selection-stack .tt-correction-selection-summary>div:first-child,.tt-correction-selection-stack .tt-correction-selection-draft>div:first-child,.tt-correction-selection-stack .tt-correction-drag-status{display:flex;flex-direction:row;align-items:baseline;gap:5px;min-width:0;flex:1}
.tt-correction-drag-status>strong{flex:none;font-size:11px;font-weight:650;color:var(--tt-correction-accent);white-space:nowrap}
.tt-correction-drag-status>small{overflow:hidden;color:var(--tt-muted);font-size:10.5px;line-height:1.3;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-selection-stack.is-empty .tt-correction-selection-stable .tt-correction-drag-status>strong{color:var(--tt-muted);font-weight:500}
.tt-correction-selection-stack.is-empty .tt-correction-selection-stable .tt-correction-drag-status>strong::after{content:' ·';opacity:.7}
.tt-correction-selection-stack .tt-correction-drag-actions{display:inline-flex;flex-direction:row;flex:none;align-items:center;gap:4px}
.tt-correction .tt-correction-selection-stack .tt-correction-drag-actions button,.tt-correction .tt-correction-selection-stack .tt-correction-selection-draft button{height:24px;min-height:24px;padding:0 8px;border:1px solid var(--tt-line);border-radius:6px;background:var(--tt-bg);color:var(--tt-text);font-size:11px;font-weight:650;white-space:nowrap}
.tt-correction-selection-stack.is-empty .tt-correction-selection-stable [data-clear-selection]:disabled{display:none}
.tt-correction .tt-correction-selection-stack .tt-correction-selection-draft [data-use-selection]{border-color:var(--tt-correction-accent);background:var(--tt-correction-accent);color:var(--tt-correction-on-accent)}

/* Composer, context pills & quick panel */
.tt-correction-composer{position:relative;display:flex;flex:none;flex-direction:column;gap:3px;margin-right:0;padding:2px 0 0;border:0;border-radius:0;background:transparent}
.tt-correction-composer>small{padding-left:43px;color:var(--tt-muted);font-size:10px}
.tt-correction-compose-row{position:relative;display:grid;grid-template-columns:34px minmax(0,1fr) 34px;align-items:end;gap:5px}
#tavern-toolbox-root .tt-oracle.tt-correction .tt-correction-compose-row textarea{box-sizing:border-box;min-width:0;min-height:34px;max-height:min(22vh,164px);overflow-y:auto;padding:6px 9px;border:1px solid var(--tt-line);border-radius:9px;resize:none!important;background:var(--tt-bg);color:var(--tt-text);font-size:13px;line-height:1.45;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--tt-muted) 42%,transparent) transparent}
#tavern-toolbox-root .tt-oracle.tt-correction .tt-correction-compose-row textarea:placeholder-shown{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#tavern-toolbox-root .tt-oracle.tt-correction .tt-correction-compose-row textarea::-webkit-resizer{display:none}
#tavern-toolbox-root .tt-oracle.tt-correction .tt-correction-compose-row textarea::-webkit-scrollbar{width:5px;height:5px}
#tavern-toolbox-root .tt-oracle.tt-correction .tt-correction-compose-row textarea::-webkit-scrollbar-thumb{border-radius:999px;background:color-mix(in srgb,var(--tt-muted) 38%,transparent)}
.tt-correction button.tt-correction-quick-trigger{position:relative;overflow:visible;box-sizing:border-box;display:flex;width:34px;min-width:34px;height:34px;min-height:34px;align-items:center;justify-content:center;padding:0;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-bg);color:var(--tt-correction-accent)}
.tt-correction-submit{position:relative;z-index:21}
.tt-correction button.tt-correction-submit{box-sizing:border-box;display:flex;width:34px;min-width:34px;height:34px;min-height:34px;align-items:center;justify-content:center;padding:0;border:0;border-radius:9px;background:var(--tt-correction-accent);color:var(--tt-correction-on-accent);font-size:18px;font-weight:800;line-height:1}
.tt-correction button.tt-correction-submit.stop{background:var(--tt-correction-danger);color:#fff}
.tt-correction button.tt-correction-submit:disabled{opacity:.45}
.tt-correction button.tt-correction-quick-trigger svg,.tt-correction button.tt-correction-submit svg{display:block;width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.tt-correction-quick-badge{position:absolute;top:-4px;right:-4px;display:inline-flex;min-width:16px;height:16px;align-items:center;justify-content:center;padding:0 4px;border-radius:999px;background:var(--tt-correction-accent);color:var(--tt-correction-on-accent);font-size:10px;font-weight:750;line-height:1;box-shadow:0 1px 4px rgba(0,0,0,.22);pointer-events:none}
.tt-correction-compose-context{display:flex;align-items:center;gap:5px;min-width:0;padding:1px 0}
.tt-correction .tt-correction-context-pill{box-sizing:border-box;display:inline-flex;flex:none;align-items:center;gap:4px;max-width:100%;min-height:24px;height:24px;padding:0 4px 0 8px;border:1px solid color-mix(in srgb,var(--tt-correction-accent),var(--tt-line) 55%);border-radius:999px;background:color-mix(in srgb,var(--tt-correction-accent) 10%,var(--tt-card));color:var(--tt-text);font-size:11px;font-weight:600;line-height:1;white-space:nowrap}
.tt-correction .tt-correction-context-pill--action{padding:0 9px;cursor:pointer;touch-action:manipulation}
.tt-correction .tt-correction-context-pill--action:disabled{opacity:.48;cursor:not-allowed}
.tt-correction-context-pill>span{overflow:hidden;max-width:210px;text-overflow:ellipsis;white-space:nowrap}
.tt-correction .tt-correction-context-pill>button{display:inline-flex;min-width:20px;width:20px;min-height:20px;height:20px;align-items:center;justify-content:center;padding:0;border:0;border-radius:999px;background:transparent;color:var(--tt-muted);cursor:pointer;font-size:11px;line-height:1;touch-action:manipulation}
.tt-correction .tt-correction-context-pill>button:hover,.tt-correction .tt-correction-context-pill>button:focus-visible{background:color-mix(in srgb,var(--tt-correction-accent) 16%,transparent);color:var(--tt-text)}
.tt-correction-quick-menu{position:absolute;z-index:20;right:0;bottom:calc(100% + 7px);left:0;display:flex;flex-direction:column;overflow:hidden;max-height:min(var(--tt-oracle-menu-space,430px),430px);overscroll-behavior:contain;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-oracle-raised,var(--tt-card));opacity:1;box-shadow:0 10px 30px rgba(0,0,0,.18)}
.tt-correction-quick-head{display:flex;flex:none;min-height:34px;align-items:center;gap:8px;padding:4px 6px 4px 11px;border-bottom:1px solid var(--tt-line)}
.tt-correction-quick-head strong{font-size:12px;font-weight:750;white-space:nowrap}
.tt-correction-quick-hint{margin-left:auto;color:var(--tt-muted);font-size:10px;white-space:nowrap}
.tt-correction button.tt-correction-quick-close{display:inline-flex;flex:none;min-width:28px;width:28px;min-height:28px;height:28px;align-items:center;justify-content:center;padding:0;border:0;border-radius:7px;background:transparent;color:var(--tt-muted);cursor:pointer;font-size:13px;line-height:1;touch-action:manipulation}
.tt-correction button.tt-correction-quick-close:hover,.tt-correction button.tt-correction-quick-close:focus-visible{background:var(--tt-oracle-subtle,var(--tt-bg));color:var(--tt-text)}
.tt-correction button.tt-correction-quick-close :is(.tt-action-icon,svg){display:block;width:15px;height:15px;pointer-events:none}
.tt-correction-quick-body{flex:1;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.tt-correction-quick-section{display:flex;flex-direction:column;gap:5px;padding:7px 10px;border-bottom:1px solid var(--tt-line)}
.tt-correction-quick-section:last-child{border-bottom:0;padding-bottom:4px}
.tt-correction-quick-section-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tt-correction-quick-section-head>span{color:var(--tt-muted);font-size:11px;font-weight:700}
.tt-correction button.tt-correction-quick-link{height:26px;min-height:26px;padding:0 7px;border:0;border-radius:7px;background:transparent;color:var(--tt-correction-accent);cursor:pointer;font-size:11px;font-weight:700;line-height:1;white-space:nowrap;touch-action:manipulation}
.tt-correction button.tt-correction-quick-link:hover,.tt-correction button.tt-correction-quick-link:focus-visible{background:color-mix(in srgb,var(--tt-correction-accent) 12%,transparent)}
.tt-correction button.tt-correction-quick-link:disabled{opacity:.45;cursor:not-allowed}
.tt-correction-quick-presets{display:flex;flex-wrap:nowrap;align-items:center;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:thin}
.tt-correction button.tt-correction-preset-pill{display:inline-flex;flex:none;height:28px;min-height:28px;align-items:center;justify-content:center;padding:0 10px;border:1px solid var(--tt-line);border-radius:999px;background:var(--tt-bg);color:var(--tt-text);cursor:pointer;font-size:11.5px;font-weight:650;line-height:1;white-space:nowrap;touch-action:manipulation}
.tt-correction button.tt-correction-preset-pill.active{border-color:var(--tt-correction-accent);background:var(--tt-correction-accent);color:var(--tt-correction-on-accent);cursor:default}
.tt-correction button.tt-correction-preset-pill--action{border-style:dashed;color:var(--tt-correction-accent)}
.tt-correction button.tt-correction-preset-pill:disabled{opacity:.45;cursor:not-allowed}
.tt-correction-quick-preset-desc,.tt-correction-quick-target-summary{margin:0;color:var(--tt-muted);font-size:11px;line-height:1.4}
.tt-correction-target-grid{display:flex;flex-wrap:wrap;gap:6px}
.tt-correction button.tt-correction-target-chip{position:relative;box-sizing:border-box;display:inline-flex;flex:0 1 auto;height:28px;min-height:28px;align-items:center;justify-content:center;gap:4px;padding:0 11px;border:1px solid var(--tt-line);border-radius:999px;background:var(--tt-bg);color:var(--tt-text);cursor:pointer;font-size:11.5px;font-weight:600;line-height:1;text-align:left;touch-action:manipulation;transition:border-color .12s,background .12s,color .12s}
.tt-correction button.tt-correction-target-chip.is-selected{border-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent) 14%,var(--tt-card));color:var(--tt-correction-accent);font-weight:650}
.tt-correction button.tt-correction-target-chip:disabled{opacity:.45;cursor:not-allowed}
.tt-correction-target-check{display:inline-flex;flex:none;width:auto;justify-content:center;color:var(--tt-correction-accent);font-size:11px;font-weight:800;line-height:1}
.tt-correction-target-check:empty{display:none}
.tt-correction-target-label{overflow:hidden;min-width:0;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-target-dot{position:static;width:5px;height:5px;flex:none;margin-left:1px;border-radius:999px;background:var(--tt-correction-accent)}
.tt-correction-target-preview{border:1px solid color-mix(in srgb,var(--tt-correction-accent) 28%,var(--tt-line));border-radius:8px;background:color-mix(in srgb,var(--tt-correction-accent) 5%,var(--tt-bg));overflow:hidden}
.tt-correction-target-preview>summary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:28px;padding:4px 8px;cursor:pointer;font-size:11px;line-height:1.35;list-style:none}
.tt-correction-target-preview>summary::-webkit-details-marker{display:none}
.tt-correction-target-preview>summary>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tt-text);font-weight:550}
.tt-correction-target-preview>summary>em{flex:none;color:var(--tt-correction-accent);font-style:normal;font-weight:650;white-space:nowrap}
.tt-correction-target-preview>summary>em::after{content:' ▸'}
.tt-correction-target-preview[open]>summary>em::after{content:' ▾'}
.tt-correction-target-preview-body{display:flex;flex-direction:column;gap:6px;max-height:150px;overflow-y:auto;overscroll-behavior:contain;padding:6px 8px 8px;border-top:1px solid color-mix(in srgb,var(--tt-correction-accent) 20%,var(--tt-line));background:var(--tt-card)}
.tt-correction-target-preview-body article{display:flex;flex-direction:column;gap:3px}
.tt-correction-target-preview-body article+article{padding-top:6px;border-top:1px dashed var(--tt-line)}
.tt-correction-target-preview-body header{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:0;border:0}
.tt-correction-target-preview-body header strong{font-size:11px;font-weight:650;color:var(--tt-text)}
.tt-correction-target-preview-body header span{font-size:10px;color:var(--tt-correction-accent);font-weight:600}
.tt-correction-target-preview-body pre{margin:0;color:var(--tt-muted);font:11px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text}
.tt-correction-quick-list{min-height:min(44px,100%);overflow-y:auto;overscroll-behavior:contain}
.tt-correction-quick-body .tt-correction-quick-list{overflow:visible;min-height:auto;margin:0 -10px}
.tt-correction .tt-correction-quick-list>button{display:flex;width:100%;min-height:38px;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border:0;border-bottom:1px solid var(--tt-line);border-radius:0;background:var(--tt-oracle-raised,var(--tt-card));color:var(--tt-text);text-align:left}
.tt-correction .tt-correction-quick-list>button:last-child{border-bottom:0}
.tt-correction .tt-correction-quick-list>button:hover{background:color-mix(in srgb,var(--tt-correction-accent) 6%,var(--tt-oracle-raised,var(--tt-card)))}
.tt-correction-quick-list>button>span{display:flex;overflow:hidden;min-width:0;flex:1;flex-direction:column;gap:2px}
.tt-correction-quick-list strong{overflow:hidden;font-size:11px;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-quick-list small{display:-webkit-box;overflow:hidden;color:var(--tt-muted);font-size:10px;line-height:1.35;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:anywhere}
.tt-correction-quick-list em{flex:none;color:var(--tt-muted);font-size:16px;font-style:normal}
.tt-correction-quick-list>p{margin:0;padding:14px;color:var(--tt-muted);font-size:11px;text-align:center}
.tt-correction-quick-foot{display:flex;flex:none;align-items:center;justify-content:flex-end;padding:6px 10px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-subtle,var(--tt-bg));box-shadow:0 -2px 8px rgba(0,0,0,.04)}
.tt-correction .tt-correction-quick-foot button{height:30px;min-height:30px;padding:0 10px;border:1px solid color-mix(in srgb,var(--tt-correction-accent) 36%,var(--tt-line));border-radius:7px;background:var(--tt-card);color:var(--tt-correction-accent);cursor:pointer;font-size:11.5px;font-weight:650;touch-action:manipulation}
.tt-correction .tt-correction-quick-foot button:hover{border-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent) 8%,var(--tt-card))}

/* Empty cards, Output pane & streaming follow */
.tt-correction-output-pane{display:flex;height:100%;min-height:0;padding:0}
.tt-correction-output-pane.is-empty,.tt-correction-candidates-pane.is-empty{display:flex;flex:1;height:100%;min-height:0}
.tt-correction .tt-correction-empty-card{display:flex;flex:1;flex-direction:column;align-items:center;justify-content:center;min-height:0;width:100%;padding:24px 20px;border:1px dashed color-mix(in srgb,var(--tt-line) 95%,transparent);border-radius:11px;background:var(--tt-card);gap:8px;text-align:center}
.tt-correction-empty-ic{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:color-mix(in srgb,var(--tt-correction-accent) 12%,var(--tt-bg));color:var(--tt-correction-accent);margin-bottom:2px}
.tt-correction-empty-ic :is(.tt-action-icon,svg){display:block;width:20px;height:20px}
.tt-correction .tt-correction-empty-card strong{font-size:13.5px;font-weight:700;color:var(--tt-text)}
.tt-correction .tt-correction-empty-card p{margin:0;max-width:276px;font-size:12px;line-height:1.55;color:var(--tt-muted)}
.tt-correction button.tt-correction-empty-btn{height:32px;min-height:32px;margin-top:4px;padding:0 16px;border:1px solid color-mix(in srgb,var(--tt-correction-accent) 42%,var(--tt-line));border-radius:9px;background:color-mix(in srgb,var(--tt-correction-accent) 10%,var(--tt-card));color:var(--tt-correction-accent);font-size:12px;font-weight:650}
.tt-correction button.tt-correction-empty-btn:hover{border-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent) 16%,var(--tt-card))}
.tt-correction-output-card{display:flex;min-width:0;min-height:0;flex:1;overflow:hidden;flex-direction:column;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-card)}
.tt-correction-output-card>header{display:flex;flex:none;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-bottom:1px solid var(--tt-line)}
.tt-correction-output-card>header>div{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-correction-output-card>header strong{font-size:12px;font-weight:700}
.tt-correction-output-card>header small{color:var(--tt-muted);font-size:10px}
.tt-correction-output-card>header>span{flex:none;padding:3px 7px;border-radius:999px;background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 88%);color:var(--tt-correction-accent);font-size:10px;font-weight:700}
.tt-correction-output-card[data-status="failed"]>header>span,.tt-correction-output-card[data-status="stopped"]>header>span{background:color-mix(in srgb,var(--tt-correction-danger),var(--tt-card) 90%);color:var(--tt-correction-danger)}
.tt-correction-output-instruction{display:grid;flex:none;grid-template-columns:auto minmax(0,1fr);gap:7px;margin:0;padding:5px 10px;border-bottom:1px solid var(--tt-line);font-size:11px;line-height:1.45}.tt-correction-output-instruction b{color:var(--tt-muted)}.tt-correction-output-instruction span{overflow-wrap:anywhere}
.tt-correction-output-error{flex:none;padding:6px 10px;border-bottom:1px solid color-mix(in srgb,var(--tt-correction-danger),var(--tt-line) 55%);background:color-mix(in srgb,var(--tt-correction-danger),var(--tt-card) 94%);color:var(--tt-correction-danger);font-size:11px;line-height:1.45}.tt-correction-output-error p{margin:2px 0 0}
.tt-correction-output-body{position:relative;display:flex;min-height:0;flex:1;overflow:hidden;background:var(--tt-bg)}
.tt-correction-output-body pre{min-width:0;min-height:0;overflow:auto;flex:1;margin:0;padding:9px 10px 48px;color:var(--tt-text);font:12px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text;touch-action:pan-y;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.tt-correction-output-wait{display:flex;align-items:center;justify-content:center;flex:1;flex-direction:column;gap:9px;color:var(--tt-muted);font-size:10px}.tt-correction-output-wait span{width:20px;height:20px;border:2px solid var(--tt-line);border-top-color:var(--tt-correction-accent);border-radius:50%;animation:tt-spin .8s linear infinite}
.tt-correction-output-follow{position:absolute;z-index:3;right:12px;bottom:10px;min-height:32px;padding:5px 10px;border:1px solid var(--tt-correction-accent);border-radius:999px;background:color-mix(in srgb,var(--tt-card),transparent 5%);box-shadow:0 4px 14px rgba(0,0,0,.16);color:var(--tt-correction-accent);font-size:10px;font-weight:700;backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}
.tt-correction-output-follow[hidden]{display:none!important}
.tt-correction-output-card>footer{display:flex;flex:none;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:6px;padding:6px 9px;border-top:1px solid var(--tt-line)}
.tt-correction .tt-correction-output-card>footer button{height:30px;min-height:30px;padding:0 11px;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-bg);color:var(--tt-text);font-size:11.5px;font-weight:600}
.tt-correction .tt-correction-output-card>footer button.primary{border-color:var(--tt-correction-accent);background:var(--tt-correction-accent);color:var(--tt-correction-on-accent);font-weight:650}
.tt-correction .tt-correction-output-card>footer button.danger{border-color:color-mix(in srgb,var(--tt-correction-danger) 55%,var(--tt-line));background:color-mix(in srgb,var(--tt-correction-danger) 10%,var(--tt-card));color:var(--tt-correction-danger);font-weight:700}
.tt-correction .tt-correction-output-card>footer button:disabled{opacity:.5}

/* Candidates pane, review workspace & in-place manual edit */
.tt-correction-candidates-pane{height:100%;min-height:min-content;gap:4px;padding:0}
.tt-correction-candidate-list{display:flex;flex:none;overflow:hidden;max-height:92px;flex-direction:column;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-card)}
.tt-correction-candidate-list.is-dimmed{max-height:76px;opacity:.5;pointer-events:none}
.tt-correction-candidate-list>header{display:flex;flex:none;min-height:24px;align-items:center;justify-content:space-between;padding:3px 8px;border-bottom:1px solid var(--tt-line)}
.tt-correction-candidate-list>header strong{font-size:11px;font-weight:700}
.tt-correction-candidate-list>header span{display:flex;min-width:18px;height:18px;align-items:center;justify-content:center;border-radius:999px;background:var(--tt-bg);color:var(--tt-muted);font-size:10px;font-weight:700}
.tt-correction-candidate-list>div{min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.tt-correction-candidate-list article{display:grid;min-height:38px;grid-template-columns:minmax(0,1fr) 32px;align-items:stretch;border-left:3px solid transparent}
.tt-correction-candidate-list article+article{border-top:1px solid var(--tt-line)}
.tt-correction-candidate-list article.active{border-left-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 93%)}
.tt-correction .tt-correction-candidate-list article>button{border:0;background:transparent;color:var(--tt-text)}
.tt-correction .tt-correction-candidate-list [data-active-candidate]{display:grid;min-width:0;min-height:36px;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:6px;padding:4px 7px;text-align:left}
.tt-correction-candidate-list [data-active-candidate]>span{display:flex;overflow:hidden;min-width:0;flex-direction:column;gap:2px}
.tt-correction-candidate-list [data-active-candidate] strong,.tt-correction-candidate-list [data-active-candidate] small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-candidate-list [data-active-candidate] strong{font-size:11px;font-weight:650}
.tt-correction-candidate-list [data-active-candidate] small{color:var(--tt-muted);font-size:10.5px}
.tt-correction-candidate-list [data-active-candidate] em{font-size:10px;font-style:normal;font-weight:700;white-space:nowrap}
.tt-correction-candidate-list article[data-status="applied"] em{color:var(--tt-correction-accent)}
.tt-correction-candidate-list article[data-status="stale"] em,.tt-correction-candidate-list article[data-status="blocked"] em{color:var(--tt-muted)}
.tt-correction .tt-correction-candidate-list .tt-correction-candidate-delete{display:flex;min-width:32px;min-height:36px;align-items:center;justify-content:center;padding:0}
.tt-correction-candidate-delete :is(.tt-action-icon,svg){display:block;width:14px;height:14px;pointer-events:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.tt-correction-candidate-delete:hover,.tt-correction-candidate-delete:focus-visible{color:var(--tt-correction-danger)}
.tt-correction-reviewbar{display:flex;flex:none;min-height:36px;align-items:center;gap:7px;padding:4px 6px;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-card)}.tt-correction-reviewbar label{display:grid;min-width:0;flex:1;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:5px}.tt-correction-reviewbar label>span{color:var(--tt-muted);font-size:10px}.tt-correction-reviewbar select{min-width:0;height:28px;padding:2px 6px;border:0;background:transparent;color:var(--tt-text);font-size:10px;font-weight:650;text-overflow:ellipsis}
.tt-correction-review-summary{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:10px 11px}.tt-correction-review-summary>div{display:flex;flex-direction:column;gap:2px}.tt-correction-review-summary strong{font-size:12px}.tt-correction-review-summary small,.tt-correction-review-summary span{color:var(--tt-muted);font-size:10px}
.tt-correction-candidate>header,.tt-correction-candidate>footer,.tt-correction-card>header,.tt-correction-card>footer,.tt-correction-preview>header{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:9px 11px}.tt-correction-candidate>header>div,.tt-correction-card>header>div,.tt-correction-preview>header>div{display:flex;min-width:0;flex-direction:column;gap:2px}.tt-correction-candidate strong,.tt-correction-card strong,.tt-correction-preview strong{font-size:11px}.tt-correction-candidate small,.tt-correction-card small,.tt-correction-card header span,.tt-correction-preview small,.tt-correction-preview header span{color:var(--tt-muted);font-size:10px}.tt-correction-candidate>header>span{flex:none;padding:4px 7px;border-radius:999px;background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 88%);color:var(--tt-correction-accent);font-size:10px;font-weight:700}.tt-correction-instruction,.tt-correction-application-state{margin:0;padding:9px 11px;border-top:1px solid var(--tt-line);color:var(--tt-muted);font-size:10px;line-height:1.5}.tt-correction-application-state{color:var(--tt-text);font-weight:650}.tt-correction-candidate>details{border-top:1px solid var(--tt-line)}.tt-correction-candidate>details summary{padding:9px 11px;cursor:pointer;font-size:10px;font-weight:700}.tt-correction-candidate>details pre,.tt-correction-diff{max-height:340px;overflow:auto;margin:0;padding:10px 11px;border-top:1px solid var(--tt-line);background:var(--tt-bg);font:10px/1.65 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;overscroll-behavior:contain}.tt-correction-diff ins{background:var(--tt-correction-insert);color:inherit;text-decoration:none}.tt-correction-diff del{background:var(--tt-correction-delete);color:inherit}.tt-correction-diff-omitted{display:block;margin:8px 0;padding:7px;border:1px dashed var(--tt-line);border-radius:7px;color:var(--tt-muted);text-align:center;white-space:normal}.tt-correction-compare{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:var(--tt-line)}.tt-correction-compare section{min-width:0;background:var(--tt-bg)}.tt-correction-compare b{display:block;padding:7px 10px;color:var(--tt-muted);font-size:10px}.tt-correction-expand,.tt-correction-load-more{display:block;width:calc(100% - 22px);min-height:38px;margin:8px 11px;border-style:dashed!important}.tt-correction-candidate>footer{justify-content:flex-start;flex-wrap:wrap;border-top:1px solid var(--tt-line)}.tt-correction-candidate button.primary,.tt-correction-card button.primary{border-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 84%);font-weight:700}.tt-correction-candidate button:disabled{opacity:.48}
.tt-correction-review-workspace{display:flex;min-height:0;flex:1;overflow:hidden;flex-direction:column;border:1px solid var(--tt-line);border-radius:10px;background:var(--tt-card)}
.tt-correction-review-workspace>header{display:flex;flex:none;align-items:center;justify-content:space-between;min-height:32px;gap:8px;padding:5px 9px}
.tt-correction-review-workspace>header>div{display:flex;flex:1;min-width:0;flex-direction:column;gap:1px}
.tt-correction-review-workspace>header strong{font-size:11.5px;font-weight:700}
.tt-correction-review-workspace>header small{overflow:hidden;color:var(--tt-muted);font-size:10.5px;text-overflow:ellipsis;white-space:nowrap}
.tt-correction-candidate-status{flex:none;max-width:55%;overflow-wrap:anywhere;padding:2px 8px;border-radius:999px;background:color-mix(in srgb,var(--tt-correction-accent),var(--tt-card) 88%);color:var(--tt-correction-accent);font-size:10.5px;font-weight:700}
.tt-correction-risk-summary{padding:2px 6px;border-bottom:1px solid var(--tt-line);overflow-wrap:anywhere}
.tt-correction-risk-summary summary{display:flex;align-items:center;min-height:24px;padding:2px 4px;cursor:pointer;color:var(--tt-correction-warning);font-size:11px;font-weight:700}
.tt-correction-risk-summary p{margin:4px 0;color:var(--tt-correction-warning);font-size:10px}
.tt-correction-notes{border-bottom:1px solid var(--tt-line);background:var(--tt-oracle-subtle,var(--tt-card))}
.tt-correction-notes>summary{display:flex;min-height:26px;align-items:center;padding:3px 9px;cursor:pointer;color:var(--tt-text);font-size:11px;font-weight:650}
.tt-correction-notes>pre{box-sizing:border-box;max-height:clamp(120px,36vh,280px);overflow:auto;margin:0;padding:8px 10px;border-top:1px solid var(--tt-line);background:var(--tt-oracle-subtle,var(--tt-card));color:var(--tt-text);font:11px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;overscroll-behavior:contain;user-select:text;-webkit-user-select:text}
.tt-correction-review-tabs{display:grid;flex:none;grid-template-columns:repeat(3,1fr);gap:2px;padding:2px;border-top:1px solid var(--tt-line);border-bottom:1px solid var(--tt-line);background:var(--tt-bg)}
.tt-correction .tt-correction-review-tabs button{height:24px;min-height:24px;padding:0 6px;border:0;border-radius:6px;background:transparent;color:var(--tt-muted);font-size:11.5px;font-weight:650}
.tt-correction .tt-correction-review-tabs button.active{background:var(--tt-card);color:var(--tt-text);box-shadow:0 1px 4px rgba(0,0,0,.08)}
.tt-correction-review-body{min-height:48px;overflow:auto;flex:1;background:var(--tt-bg);overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y}
.tt-correction-candidate-text,.tt-correction-review-body .tt-correction-diff,.tt-correction-review-body .tt-correction-compare pre{box-sizing:border-box;max-height:none;overflow:visible;margin:0;padding:9px 10px;border:0;background:transparent;color:var(--tt-text);font:12px/1.62 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-correction-candidate-text,.tt-correction-review-body .tt-correction-compare pre{user-select:text;-webkit-user-select:text}
.tt-correction-candidate-text{font-family:inherit;white-space:normal}
.tt-correction-review-body .tt-correction-compare{min-height:100%;grid-template-columns:1fr}
.tt-correction-review-body .tt-correction-compare section+section{border-top:1px solid var(--tt-line)}
.tt-correction-review-workspace>footer{display:flex;flex:none;flex-wrap:wrap;align-items:center;gap:5px;padding:5px 8px;border-top:1px solid var(--tt-line)}
.tt-correction .tt-correction-review-workspace>footer button{height:30px;min-height:30px;padding:0 10px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-bg);color:var(--tt-text);font-size:11.5px;font-weight:600;line-height:1.2}
.tt-correction .tt-correction-review-workspace>footer button.primary{border-color:var(--tt-correction-accent);background:var(--tt-correction-accent);color:var(--tt-correction-on-accent);font-weight:650}
.tt-correction .tt-correction-review-workspace>footer button.danger{border-color:color-mix(in srgb,var(--tt-correction-danger),var(--tt-line) 38%);color:var(--tt-correction-danger)}
.tt-correction .tt-correction-review-workspace>footer button:disabled{opacity:.48}
.tt-correction-review-more{position:relative;flex:none}
.tt-correction-review-more>summary{box-sizing:border-box;display:flex;width:32px;height:30px;align-items:center;justify-content:center;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-bg);color:var(--tt-text);cursor:pointer;font-size:14px;font-weight:700;line-height:1;list-style:none;touch-action:manipulation}
.tt-correction-review-more>summary::-webkit-details-marker{display:none}
.tt-correction-review-more[open]>summary{border-color:var(--tt-correction-accent);background:color-mix(in srgb,var(--tt-correction-accent) 12%,var(--tt-card))}
.tt-correction-review-more-menu{position:absolute;z-index:22;bottom:calc(100% + 6px);left:0;display:flex;min-width:148px;max-width:min(82vw,280px);flex-direction:column;padding:4px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised,var(--tt-card));box-shadow:0 8px 24px rgba(0,0,0,.18)}
.tt-correction .tt-correction-review-workspace>footer .tt-correction-review-more-menu>button{min-height:36px;height:auto;padding:6px 10px;border:0;border-radius:6px;background:transparent;color:var(--tt-text);cursor:pointer;font-size:11px;font-weight:650;text-align:left;white-space:nowrap}
.tt-correction .tt-correction-review-workspace>footer .tt-correction-review-more-menu>button+button{border-top:1px solid var(--tt-line);border-radius:0}
.tt-correction .tt-correction-review-workspace>footer .tt-correction-review-more-menu>button:disabled{opacity:.45;cursor:not-allowed}
.tt-correction-review-primary{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;margin-left:auto;max-width:100%}
.tt-correction .tt-correction-review-primary>button{max-width:100%;white-space:normal;text-align:center;line-height:1.35}
.tt-correction-candidate-cleanup{position:relative;display:flex;flex:none;justify-content:flex-start;min-height:24px;padding-right:0}.tt-correction-candidate-cleanup details{position:relative}.tt-correction-candidate-cleanup summary{display:flex;min-height:24px;align-items:center;padding:2px 6px;border-radius:7px;color:var(--tt-muted);cursor:pointer;font-size:11px;font-weight:700;list-style:none}.tt-correction-candidate-cleanup summary::-webkit-details-marker{display:none}.tt-correction-candidate-cleanup details[open] summary{background:var(--tt-bg);color:var(--tt-text)}.tt-correction-candidate-cleanup details>div{position:absolute;z-index:12;bottom:calc(100% + 5px);left:0;display:flex;width:max-content;max-width:min(86vw,430px);max-height:var(--tt-oracle-menu-space,none);overflow:auto;overscroll-behavior:contain;flex-direction:column;padding:4px;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-oracle-raised,var(--tt-card));box-shadow:0 8px 22px rgba(0,0,0,.16)}.tt-correction .tt-correction-candidate-cleanup button{flex:none;min-height:36px;padding:6px 9px;border:0;border-radius:6px;background:transparent;color:var(--tt-text);font-size:10px;text-align:left}.tt-correction .tt-correction-candidate-cleanup button+button{border-top:1px solid var(--tt-line);border-radius:0}.tt-correction .tt-correction-candidate-cleanup button.danger{color:var(--tt-correction-danger);font-weight:700}
.tt-correction-review-body.manual-edit{display:flex;flex-direction:column;padding:8px 10px}
.tt-correction-manual-edit{display:flex;flex:1;min-height:0;flex-direction:column;gap:6px}
.tt-correction-manual-hint{margin:0;color:var(--tt-muted);font-size:11px;line-height:1.45}
.tt-correction-manual-context{padding:6px 8px;border:1px dashed var(--tt-line);border-radius:7px;background:var(--tt-card);color:var(--tt-muted);font-size:11px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text}
#tavern-toolbox-root .tt-oracle.tt-correction .tt-correction-manual-textarea{box-sizing:border-box;width:100%;flex:1;min-height:130px;padding:8px 9px;border:1px solid var(--tt-line);border-radius:8px;resize:vertical;background:var(--tt-card);color:var(--tt-text);font-size:12.5px;line-height:1.6;user-select:text;-webkit-user-select:text}
.tt-correction-manual-error{margin:0;padding:6px 9px;border:1px solid color-mix(in srgb,var(--tt-correction-danger),var(--tt-line) 55%);border-radius:8px;background:color-mix(in srgb,var(--tt-correction-danger),var(--tt-card) 94%);color:var(--tt-correction-danger);font-size:11px;line-height:1.45}
.tt-correction-manual-error[hidden]{display:none!important}
.tt-correction .tt-correction-review-workspace>footer.tt-correction-manual-footer{display:flex;justify-content:flex-end;gap:6px;padding:6px 8px}
.tt-correction .tt-correction-review-workspace>footer.tt-correction-manual-footer>button{height:32px;min-height:32px}

/* Settings surface, selection context & diagnostics */
.tt-correction-settings-page{width:100%;max-width:1160px;margin:0 auto;padding:0;gap:0}
.tt-oracle-settings .tt-prompt-behavior.tt-correction-selection-context{padding:7px 10px;border-radius:9px;background:color-mix(in srgb,var(--tt-card) 78%,transparent)}
.tt-correction-selection-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:3px}
.tt-correction-selection-head>strong{margin:0;font-size:12.5px;font-weight:700;line-height:1.3}
.tt-correction-selection-context-list{display:flex;min-width:0;flex-direction:column}
.tt-oracle-settings .tt-prompt-behavior.tt-correction-selection-context label.tt-correction-selection-setting,
.tt-oracle-settings .tt-prompt-behavior.tt-correction-selection-context label.tt-correction-selection-setting:has(input[type="checkbox"]){display:grid;min-height:28px;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;padding:2px 0;border-top:1px solid color-mix(in srgb,var(--tt-line) 64%,transparent);font-size:12px}
.tt-oracle-settings .tt-prompt-behavior.tt-correction-selection-context label.tt-correction-selection-setting:first-child{border-top:0}
.tt-correction-selection-context label.tt-correction-selection-setting>span:first-child{font-weight:600;line-height:1.3}
.tt-correction-selection-number{display:flex;min-width:0;align-items:center;justify-content:flex-end;gap:5px}
#tavern-toolbox-root .tt-oracle.tt-correction .tt-correction-selection-context .tt-correction-selection-number input[type="number"]{box-sizing:border-box;width:68px;min-height:26px;height:26px;padding:2px 7px;border:1px solid var(--tt-line);border-radius:7px;background:var(--tt-oracle-raised,var(--tt-card));color:var(--tt-text);font-size:12.5px;font-variant-numeric:tabular-nums;text-align:end}
#tavern-toolbox-root .tt-oracle.tt-correction .tt-correction-selection-context .tt-correction-selection-number input[type="number"]:disabled{filter:none!important;background:var(--tt-oracle-subtle,var(--tt-control));color:var(--tt-muted);border-color:color-mix(in srgb,var(--tt-line) 78%,transparent);opacity:.9;cursor:not-allowed}
.tt-correction-selection-number em{color:var(--prompt-secondary);font-size:11px;font-style:normal;white-space:nowrap}
.tt-correction-selection-context>small{display:block;margin-top:2px;font-size:10.5px;line-height:1.35}
.tt-correction-selection-context .tt-oracle-recipe-toggle{justify-self:end;height:24px}
#tavern-toolbox-root .tt-correction .tt-correction-selection-state.warning{display:grid;min-width:0;min-height:32px;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:6px;margin-bottom:4px;padding:4px 7px;border:1px solid color-mix(in srgb,var(--prompt-warning) 24%,var(--tt-line));border-radius:7px;background:color-mix(in srgb,var(--prompt-warning) 5%,var(--tt-oracle-subtle,var(--tt-bg)));color:var(--tt-text)!important;font-weight:400!important}
#tavern-toolbox-root .tt-correction .tt-correction-selection-state.warning>span:first-child{align-self:center;color:var(--prompt-warning);font-size:12px;line-height:1}
#tavern-toolbox-root .tt-correction .tt-correction-selection-state.warning>div{display:flex;min-width:0;flex-direction:column;gap:0}
#tavern-toolbox-root .tt-correction .tt-correction-selection-state.warning strong{color:var(--tt-text)!important;font-size:11.5px;font-weight:650;line-height:1.3}
#tavern-toolbox-root .tt-correction .tt-correction-selection-state.warning small{color:var(--prompt-secondary)!important;font-size:10.5px;font-weight:400;line-height:1.3}
#tavern-toolbox-root .tt-correction .tt-correction-selection-state.warning>button{display:inline-flex;grid-column:auto;justify-self:end;margin-left:0;min-height:24px;height:24px;align-items:center;gap:2px;padding:0 7px;border:1px solid color-mix(in srgb,var(--prompt-accent) 26%,var(--tt-line));border-radius:6px;background:color-mix(in srgb,var(--prompt-accent) 7%,var(--tt-card));color:var(--prompt-accent);font:inherit;font-size:11px;font-weight:600;white-space:nowrap}
.tt-correction-selection-state.success{display:inline-flex;align-items:center;gap:3px;min-height:20px;padding:1px 7px;border:0;border-radius:999px;background:color-mix(in srgb,var(--prompt-success) 12%,transparent);color:var(--prompt-success);font-size:11px;line-height:1.25;white-space:nowrap;flex:none}
.tt-correction-selection-state.success>span:first-child{color:var(--prompt-success);font-size:11px;line-height:1}
.tt-correction-selection-state.success>strong{margin:0;font-size:11px;font-weight:650;color:var(--prompt-success);line-height:1.25}
@container oracle-workspace (min-width:621px) and (max-width:920px){
  .tt-correction-selection-context-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 14px;align-items:center}
  .tt-oracle-settings .tt-prompt-behavior.tt-correction-selection-context label.tt-correction-selection-setting,
  .tt-oracle-settings .tt-prompt-behavior.tt-correction-selection-context label.tt-correction-selection-setting:has(input[type="checkbox"]){border-top:0;padding:1px 0}
  .tt-oracle-settings .tt-prompt-behavior.tt-correction-selection-context label.tt-correction-selection-setting:nth-child(2){padding-inline-start:12px;border-inline-start:1px solid color-mix(in srgb,var(--tt-line) 74%,transparent)}
}
.tt-correction-context-state{display:flex;flex-direction:column;gap:2px;padding:9px 11px}.tt-correction-context-state strong{font-size:11px}.tt-correction-context-state small{color:var(--tt-muted);font-size:10px;line-height:1.45}.tt-correction-context-state.dirty{border-color:color-mix(in srgb,var(--tt-correction-warning),var(--tt-line) 50%)}.tt-correction-context-metrics{display:grid;grid-template-columns:repeat(3,1fr)}.tt-correction-context-metrics div{display:flex;flex-direction:column;gap:2px;padding:10px;border-left:1px solid var(--tt-line)}.tt-correction-context-metrics div:first-child{border-left:0}.tt-correction-context-metrics strong{font-size:14px}.tt-correction-context-metrics small{color:var(--tt-muted);font-size:10px}.tt-correction-warnings{padding:8px 10px;border-top:1px solid color-mix(in srgb,var(--tt-correction-warning),var(--tt-line) 55%);background:color-mix(in srgb,var(--tt-correction-warning),var(--tt-card) 93%);font-size:10px}.tt-correction-warnings p{margin:3px 0}.tt-correction-sections{display:flex;flex-direction:column;gap:6px;padding:0 10px 10px}.tt-correction-sections details{overflow:hidden;border:1px solid var(--tt-line);border-radius:9px;background:var(--tt-bg)}.tt-correction-sections summary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:40px;padding:8px 10px;cursor:pointer;font-size:10px;font-weight:700}.tt-correction-sections summary small{font-weight:400}.tt-correction-sections pre{max-height:320px;overflow:auto;margin:0;padding:10px;border-top:1px solid var(--tt-line);font:10px/1.6 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-correction-selection-empty{padding:18px 14px;text-align:center}.tt-correction-selection-empty strong{font-size:12px}.tt-correction-selection-empty p{max-width:560px;margin:6px auto 0;color:var(--tt-muted);font-size:10px;line-height:1.6}.tt-correction-safety-note{overflow:hidden;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-card)}.tt-correction-safety-note summary{display:flex;min-height:40px;align-items:center;justify-content:space-between;gap:10px;padding:7px 11px;cursor:pointer;font-size:11px;font-weight:700}.tt-correction-safety-note summary small{color:var(--tt-muted);font-size:10px;font-weight:500}.tt-correction-safety-note ul{margin:0;padding:9px 12px 11px 29px;border-top:1px solid var(--tt-line);color:var(--tt-muted);font-size:10px;line-height:1.6}

/* Target text dialog (theme-isolated floating layer) */
.tt-correction-target-dialog-layer{--tt-correction-accent:#397a75;--tt-correction-on-accent:#fff;--tt-correction-danger:#a73530;--tt-dialog-accent:var(--tt-correction-accent);--tt-dialog-on-accent:var(--tt-correction-on-accent);padding:12px}
.tt-correction-target-dialog-layer[data-theme="dark"]{--tt-correction-accent:#79c9c0;--tt-correction-on-accent:#0d2220;--tt-correction-danger:#ff9a91}
.tt-correction-target-dialog-layer[data-theme="ink"]{--tt-correction-accent:#174f4a;--tt-correction-on-accent:#fff;--tt-correction-danger:#711f1b}
@media(prefers-color-scheme:dark){.tt-correction-target-dialog-layer[data-theme="auto"]{--tt-correction-accent:#79c9c0;--tt-correction-on-accent:#0d2220;--tt-correction-danger:#ff9a91}}
.tt-correction-target-dialog-layer .tt-correction-target-dialog{box-sizing:border-box;display:flex;width:min(490px,calc(100vw - 24px));max-height:min(var(--tt-dialog-viewport-height,82vh),82vh,540px);flex-direction:column;padding:0;overflow:hidden;border:1px solid var(--tt-dialog-line);border-radius:14px;background:var(--tt-dialog-bg);color:var(--tt-dialog-text)}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-head{flex:none;display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:11px 12px 9px 14px;border-bottom:1px solid var(--tt-dialog-line)}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-head>div{min-width:0}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-head h3{margin:0 0 4px;font-size:15px;font-weight:650;color:var(--tt-dialog-text)}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-head p{margin:0;color:var(--tt-dialog-muted);font-size:11.5px;line-height:1.45}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-close{display:inline-flex;flex:none;align-items:center;justify-content:center;width:28px;height:28px;min-height:28px;padding:0;border:0;border-radius:7px;background:transparent;color:var(--tt-dialog-muted);cursor:pointer}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-close:hover{background:var(--tt-dialog-button);color:var(--tt-dialog-text)}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-close :is(.tt-action-icon,svg){display:block;width:15px;height:15px;pointer-events:none}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-body{flex:1;min-height:0;overflow-y:auto;padding:10px 14px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-item{display:flex;flex-direction:column;gap:5px;padding-bottom:9px;border-bottom:1px solid var(--tt-dialog-line)}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-item:last-child{padding-bottom:0;border-bottom:0}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-item-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-item-head strong{font-size:12.5px;font-weight:650;color:var(--tt-dialog-text)}
.tt-correction-target-dialog-layer .tt-correction-target-reset{height:26px;min-height:26px;padding:0 8px;border:1px solid var(--tt-dialog-line);border-radius:6px;background:var(--tt-dialog-button);color:var(--tt-dialog-muted);cursor:pointer;font-size:11px;font-weight:600;line-height:1;touch-action:manipulation}
.tt-correction-target-dialog-layer .tt-correction-target-reset:hover{border-color:color-mix(in srgb,var(--tt-dialog-accent) 45%,var(--tt-dialog-line));color:var(--tt-dialog-text)}
.tt-correction-target-dialog-layer .tt-correction-target-default{border:1px dashed var(--tt-dialog-line);border-radius:8px;background:var(--tt-dialog-button)}
.tt-correction-target-dialog-layer .tt-correction-target-default>summary{display:flex;align-items:center;gap:6px;min-height:30px;padding:4px 9px;cursor:pointer;color:var(--tt-dialog-muted);font-size:11.5px;font-weight:600;list-style:none}
.tt-correction-target-dialog-layer .tt-correction-target-default>summary::-webkit-details-marker{display:none}
.tt-correction-target-dialog-layer .tt-correction-target-default>summary::before{content:'▸';font-size:11px;color:var(--tt-dialog-accent);line-height:1;flex:none}
.tt-correction-target-dialog-layer .tt-correction-target-default[open]>summary::before{content:'▾'}
.tt-correction-target-dialog-layer .tt-correction-target-default[open]>summary{color:var(--tt-dialog-text)}
.tt-correction-target-dialog-layer .tt-correction-target-default-body{padding:7px 10px 9px;border-top:1px dashed var(--tt-dialog-line);background:var(--tt-dialog-field)}
.tt-correction-target-dialog-layer .tt-correction-target-default-body pre{margin:0;color:var(--tt-dialog-text);font:11.5px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.tt-correction-target-default-t2{margin:6px 0 3px;color:var(--tt-dialog-muted);font-size:11px;font-weight:650}
.tt-correction-target-dialog-layer .tt-correction-target-override-input{box-sizing:border-box;width:100%;min-height:54px;padding:7px 9px;border:1px solid var(--tt-dialog-line);border-radius:8px;resize:vertical;background:var(--tt-dialog-field);color:var(--tt-dialog-text);font-size:13px;line-height:1.55}
.tt-correction-target-dialog-error{flex:none;margin:0 14px 6px;padding:6px 9px;border:1px solid color-mix(in srgb,var(--tt-correction-danger),var(--tt-line) 55%);border-radius:8px;background:color-mix(in srgb,var(--tt-correction-danger),var(--tt-card) 94%);color:var(--tt-correction-danger);font-size:11px;line-height:1.45}
.tt-correction-target-dialog-error[hidden]{display:none!important}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-foot{flex:none;padding:8px 14px 10px;border-top:1px solid var(--tt-dialog-line);background:var(--tt-dialog-bg)}
.tt-correction-target-dialog-foot .tt-dialog-actions{margin-top:0}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-foot .tt-dialog-actions button{height:34px;min-height:34px;padding:0 14px;border:1px solid var(--tt-dialog-line);border-radius:8px;background:var(--tt-dialog-button);color:var(--tt-dialog-text);font-size:12.5px;font-weight:600}
.tt-correction-target-dialog-layer .tt-correction-target-dialog-foot .tt-dialog-actions button.primary{border-color:var(--tt-dialog-accent);background:var(--tt-dialog-accent);color:var(--tt-dialog-on-accent)}

/* Density, Ink theme & responsive breakpoints */
#tavern-toolbox-root[data-density="large"] .tt-correction-source,#tavern-toolbox-root[data-density="large"] .tt-correction-selected p,#tavern-toolbox-root[data-density="large"] .tt-correction-sections summary{font-size:12px}
#tavern-toolbox-root[data-theme="ink"] .tt-correction-target-summary,#tavern-toolbox-root[data-theme="ink"] .tt-correction-source-card,#tavern-toolbox-root[data-theme="ink"] .tt-correction-candidate,#tavern-toolbox-root[data-theme="ink"] .tt-correction-card,#tavern-toolbox-root[data-theme="ink"] .tt-correction-preview{border-width:1.5px;box-shadow:none}
@container(min-width:600px) and (max-width:1023px){
  .tt-correction-quick-menu{left:0;right:auto;width:380px;max-height:min(var(--tt-oracle-menu-space,460px),60vh,460px)}
  .tt-correction-compose-context{flex-wrap:wrap;max-height:54px;overflow:hidden}
}
@container(min-width:720px){
  .tt-correction-source{font-size:12px}
  .tt-correction-compare,.tt-correction-review-body.compare .tt-correction-compare{grid-template-columns:repeat(2,minmax(0,1fr))}
  .tt-correction-review-body.compare .tt-correction-compare section+section{border-top:0;border-left:1px solid var(--tt-line)}
  .tt-correction .tt-correction-tap-panel.has-selection{flex-direction:row;align-items:center;gap:8px}
  .tt-correction .tt-correction-tap-panel.has-selection .tt-correction-tap-top{flex:1;min-width:0}
  .tt-correction .tt-correction-tap-panel.has-selection .tt-correction-tap-controls{display:flex;flex:none;padding-top:0;border-top:0;padding-left:8px;border-left:1px solid var(--tt-line)}
  .tt-correction .tt-correction-tap-panel.has-selection .tt-correction-tap-controls .tt-correction-boundary-group{justify-content:flex-start}
}
@container(min-width:760px){
  .tt-correction .tt-correction-candidates-pane:not(.is-empty){display:grid;grid-template-columns:minmax(204px,244px) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;gap:5px 8px;height:100%;min-height:0}
  .tt-correction .tt-correction-candidates-pane:not(.is-empty)>.tt-correction-candidate-list{grid-column:1;grid-row:1;max-height:none;height:100%}
  .tt-correction .tt-correction-candidates-pane:not(.is-empty)>.tt-correction-candidate-list.is-dimmed{max-height:none}
  .tt-correction .tt-correction-candidates-pane:not(.is-empty)>.tt-correction-candidate-cleanup{grid-column:1;grid-row:2}
  .tt-correction .tt-correction-candidates-pane:not(.is-empty)>.tt-correction-review-workspace{grid-column:2;grid-row:1/-1;height:100%}
  .tt-correction .tt-correction-candidates-pane:not(.is-empty)>.tt-correction-apply-error{grid-column:1/-1}
}
@container(min-width:1024px){
  .tt-correction-quick-menu{left:0;right:auto;width:420px;max-height:min(var(--tt-oracle-menu-space,480px),56vh,480px)}
  .tt-correction-compose-context{flex-wrap:wrap;max-height:54px;overflow:hidden}
}
@container(max-width:620px){
  .tt-correction-selection-context label.tt-correction-selection-setting{grid-template-columns:minmax(0,1fr) auto}
  .tt-correction .tt-correction-candidate-cleanup button{flex:none;min-height:40px}
  .tt-correction-review-workspace>header{flex-wrap:wrap}
  .tt-correction-review-workspace>header>div{flex:1}
}
@container(max-width:599px){
  .tt-correction-focusbar .tt-oracle-connection-menu{right:2px;left:2px}
  .tt-correction-focusbar .tt-oracle-picker-menu>input{font-size:16px}
  .tt-correction-html-hint{flex-wrap:wrap;padding:6px 8px}
  .tt-correction .tt-correction-html-hint>button{min-height:36px}
  .tt-correction-quick-menu{left:0;right:0;width:auto;max-height:min(var(--tt-oracle-menu-space,460px),68vh,460px)}
  .tt-correction-quick-hint{display:none}
  .tt-correction button.tt-correction-quick-close{margin-left:auto;width:30px;min-width:30px;height:30px;min-height:30px}
  .tt-correction button.tt-correction-preset-pill{height:30px;min-height:30px}
  .tt-correction button.tt-correction-target-chip{height:30px;min-height:30px;padding:0 11px}
  .tt-correction-compose-context{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}
  .tt-correction-compose-context::-webkit-scrollbar{display:none}
  #tavern-toolbox-root .tt-oracle.tt-correction .tt-correction-compose-row textarea{max-height:min(18vh,96px)}
  .tt-correction-notes>pre{font-size:12px}
  .tt-correction-candidate-list{max-height:86px}
  .tt-correction-candidate-list.is-dimmed{max-height:42px}
  .tt-correction-review-workspace>footer{display:grid;grid-template-columns:32px minmax(0,1fr) minmax(0,1fr);align-items:stretch;gap:5px;padding:5px 6px}
  .tt-correction .tt-correction-review-workspace>footer>button{height:30px;min-height:30px}
  .tt-correction-review-primary{grid-column:1/-1;margin-left:0;width:100%}
  .tt-correction .tt-correction-review-workspace>footer .tt-correction-review-primary>button{width:100%;height:34px;min-height:34px}
  .tt-correction .tt-correction-review-workspace>footer.tt-correction-manual-footer{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:5px 6px}
  .tt-correction .tt-correction-review-workspace>footer.tt-correction-manual-footer>button{width:100%;height:32px;min-height:32px}
  #tavern-toolbox-root .tt-oracle.tt-correction .tt-correction-manual-textarea{min-height:110px;font-size:16px;scroll-margin-bottom:120px}
}
@container(max-width:470px){
  .tt-correction-brand{min-width:auto}.tt-correction-brand small{display:none}
  .tt-correction .tt-correction-focusbar{grid-template-columns:max-content minmax(66px,1fr) 30px 30px;gap:3px;padding:0}
  .tt-correction .tt-correction-focusbar .tt-correction-target-picker,.tt-correction .tt-correction-focusbar .tt-oracle-connection-picker{height:30px}
  .tt-correction .tt-correction-focusbar>button,.tt-correction .tt-correction-focusbar .tt-correction-target-trigger{height:30px;min-height:30px;max-height:30px}
  .tt-correction .tt-correction-focusbar>button{width:30px;min-width:30px}
  .tt-correction .tt-correction-focusbar .tt-correction-target-trigger{min-width:70px;padding:0 6px;font-size:11.5px}
  .tt-correction .tt-correction-focusbar .tt-oracle-picker-current{height:30px;min-height:30px!important;max-height:30px;padding:0 6px!important;font-size:11.5px!important}
  .tt-correction-focusbar .tt-correction-target-menu{right:2px;left:2px}
  .tt-correction-source,.tt-correction-candidate-text{font-size:13px}
  .tt-correction-selection-tools{align-items:stretch;flex-direction:column}.tt-correction-selection-tools button,.tt-correction-paragraphs button{width:100%;min-height:40px}
  #tavern-toolbox-root .tt-oracle.tt-correction .tt-correction-compose-row textarea{font-size:16px;scroll-margin-bottom:64px}
  .tt-correction-compare,.tt-correction-request-boundary dl{grid-template-columns:1fr}
  .tt-correction-candidate>header{align-items:flex-start;flex-direction:column}.tt-correction-candidate>header>span{align-self:flex-start}
  .tt-correction-candidate>footer{align-items:stretch;flex-direction:column}.tt-correction-candidate>footer button{width:100%;min-height:44px}
  .tt-correction-review-summary,.tt-correction-sections summary{align-items:flex-start;flex-direction:column}
  .tt-correction-reviewbar{padding:3px 5px}.tt-correction-reviewbar label>span,.tt-correction-reviewbar select,.tt-correction-risk-summary summary{font-size:11px}
  .tt-correction-candidate-status{max-width:92px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .tt-correction-context-metrics strong{font-size:12px}.tt-correction-protocol-flow li{grid-template-columns:28px minmax(0,1fr)}
  .tt-correction-safety-note summary{align-items:flex-start;flex-direction:column;gap:2px}
}
@media(max-height:560px){
  .tt-correction-candidate-list.is-dimmed{max-height:52px}
  #tavern-toolbox-root .tt-oracle.tt-correction .tt-correction-manual-textarea{min-height:112px}
}
@media(max-width:599px){
  .tt-correction-target-dialog-layer .tt-correction-target-dialog{width:calc(100vw - 16px);max-width:100%}
}
@media(max-width:599px),(pointer:coarse){
  .tt-correction .tt-correction-focusbar{grid-template-columns:max-content minmax(66px,1fr) 32px 32px}
  .tt-correction .tt-correction-focusbar .tt-correction-target-picker,.tt-correction .tt-correction-focusbar .tt-oracle-connection-picker{height:32px}
  .tt-correction .tt-correction-focusbar>button,.tt-correction .tt-correction-focusbar .tt-correction-target-trigger{height:32px;min-height:32px;max-height:32px}
  .tt-correction .tt-correction-focusbar .tt-oracle-picker-current{height:32px;min-height:32px!important;max-height:32px}
  .tt-correction .tt-correction-focusbar>button{width:32px;min-width:32px}
  .tt-correction .tt-correction-mode label,.tt-correction .tt-correction-mode button,
  .tt-correction .tt-correction-input-toggle button,
  .tt-correction .tt-correction-granularity button,
  .tt-correction .tt-correction-tap-actions button,
  .tt-correction .tt-correction-tap-controls .tt-correction-boundary-group button,
  .tt-correction .tt-correction-selection-stack .tt-correction-drag-actions button,
  .tt-correction .tt-correction-selection-stack .tt-correction-selection-draft button,
  .tt-correction .tt-correction-review-tabs button,
  .tt-correction .tt-correction-output-card>footer button,
  .tt-correction .tt-correction-review-workspace>footer>button,
  .tt-correction .tt-correction-review-workspace>footer .tt-correction-review-primary>button{min-height:32px;height:32px}
  .tt-correction .tt-correction-tap-controls .tt-correction-boundary-group button{width:32px;min-width:32px}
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
.tt-evolution .tt-thread-menu-new{display:flex;align-items:center;justify-content:center;gap:5px;width:100%;min-height:34px!important;height:34px!important;padding:0 10px!important;border:var(--tt-evo-bw) dashed color-mix(in srgb,var(--tt-evo-accent) 55%,var(--tt-line))!important;border-radius:var(--evo-r-ctl)!important;background:color-mix(in srgb,var(--tt-evo-accent) 8%,transparent)!important;color:var(--tt-evo-accent)!important;font-size:var(--evo-fs-ctl)!important;font-weight:650!important;margin-bottom:4px}
.tt-evolution .tt-thread-menu-new:hover:not(:disabled){background:color-mix(in srgb,var(--tt-evo-accent) 16%,transparent)!important}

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
`;var Re=String.raw`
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
  gap:0;
  overflow:hidden;
  color:var(--tt-text);
}
#tavern-toolbox-root .tt-shell-main:has(.tt-oracle-settings){display:flex;flex-direction:column;overflow:hidden;padding:6px 10px}
@media(max-width:480px){#tavern-toolbox-root .tt-shell-main:has(.tt-oracle-settings){padding:4px 6px}}
.tt-diagnosis.tt-oracle-settings{gap:0}
.tt-oracle-settings *{box-sizing:border-box}
#tavern-toolbox-root .tt-oracle-settings :is(input,textarea):disabled{filter:none!important}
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
  padding:2px 2px 14px;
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
  gap:8px;
  flex:none;
  margin:0 0 4px;
  padding:2px 2px;
  border:0;
  background:transparent;
}
.tt-prompt-head>div{min-width:0;text-align:center}
.tt-oracle-settings .tt-prompt-head strong{display:block;color:var(--tt-text);font-size:14px;font-weight:700;line-height:1.3}
.tt-oracle-settings .tt-prompt-head small{display:block;margin-top:0;color:var(--prompt-secondary);font-size:11px;line-height:1.3}
.tt-oracle-settings .tt-prompt-head--icon-only>div small{display:none}
.tt-oracle-settings .tt-prompt-head>button{
  min-width:36px;
  min-height:34px;
  padding:4px 8px;
  border:0;
  border-radius:8px;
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
  gap:2px;
  flex:none;
  width:100%;
  margin:0 0 6px;
  padding:2px;
  border:1px solid color-mix(in srgb,var(--tt-line) 76%,transparent);
  border-radius:9px;
  background:var(--tt-control);
}
.tt-oracle-settings .tt-prompt-tabs button{
  flex:1;
  min-width:0;
  min-height:28px;
  height:28px;
  padding:0 8px;
  overflow:hidden;
  border:0;
  border-radius:7px;
  background:transparent;
  color:var(--prompt-secondary);
  font-family:inherit;
  font-size:12px;
  font-weight:600;
  line-height:1.2;
  text-overflow:ellipsis;
  white-space:nowrap;
  cursor:pointer;
}
.tt-oracle-settings .tt-prompt-tabs button.active{
  background:var(--prompt-accent);
  color:#fff;
  font-weight:650;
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
  gap:4px 8px;
  min-width:0;
  margin:0;
  padding:6px 8px 6px 10px;
  border:1px solid color-mix(in srgb,var(--tt-line) 78%,transparent);
  border-radius:9px;
  background:color-mix(in srgb,var(--tt-card) 78%,transparent);
}
.tt-prompt-profile-current{display:flex;min-width:0;flex-direction:column;gap:1px;padding-block:0}
.tt-prompt-profile-current>span{display:flex;min-width:0;align-items:center;gap:6px}
.tt-prompt-profile-current>span>small{flex:none;font-weight:650}
.tt-prompt-profile-current strong{display:inline-flex;align-items:center;gap:4px;min-width:0;overflow:hidden;font-size:13px;line-height:1.3;text-overflow:ellipsis;white-space:nowrap}
.tt-prompt-profile-current strong>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-prompt-profile-current small{min-width:0;color:var(--prompt-secondary);font-size:10.5px;line-height:1.3}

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
.tt-prompt-profile>button{display:inline-flex;align-items:center;gap:2px;min-height:28px;height:28px;padding:0 8px;border:1px solid color-mix(in srgb,var(--prompt-accent) 26%,transparent);border-radius:7px;background:color-mix(in srgb,var(--prompt-accent) 8%,transparent);color:var(--prompt-accent);font-size:11.5px;font-weight:650;cursor:pointer;white-space:nowrap}
.tt-prompt-profile>button:hover{background:color-mix(in srgb,var(--prompt-accent) 15%,transparent)}

/* Wide screens separate infrequent settings from the long node flow. */
.tt-prompt-config-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;align-items:start;min-width:0}
.tt-prompt-config-rail{display:flex;min-width:0;flex-direction:column;gap:7px}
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
.tt-oracle-recipe{display:flex;min-width:0;flex-direction:column;gap:6px;color:var(--tt-text)}
.tt-oracle-recipe-head{position:relative;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:5px 8px;padding:0 2px}
.tt-oracle-recipe-head>div:first-child{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-oracle-recipe-head strong{font-size:13.5px;line-height:1.35}
.tt-oracle-recipe-head small,.tt-oracle-recipe-head>span{color:var(--prompt-secondary);font-size:11.5px;line-height:1.4}
.tt-oracle-recipe-head-tools{display:flex;flex:0 1 auto;align-items:center;flex-wrap:wrap;gap:6px;margin-left:auto;color:var(--prompt-secondary);font-size:11.5px;font-variant-numeric:tabular-nums}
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
.tt-oracle-recipe-node summary header{display:grid;grid-template-columns:20px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:44px;padding:5px 9px}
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
.tt-oracle-recipe-toggle input{position:absolute!important;width:1px!important;height:1px!important;min-height:0!important;margin:0!important;border:0!important;padding:0!important;opacity:0!important;pointer-events:none}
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
.tt-prompt-warn-chip{display:inline-flex!important;align-items:center;gap:3px;height:24px!important;min-height:24px!important;padding:0 7px!important;border:1px solid color-mix(in srgb,var(--prompt-warning) 44%,var(--tt-line))!important;border-radius:999px!important;background:color-mix(in srgb,var(--prompt-warning) 10%,var(--tt-card))!important;color:var(--prompt-warning)!important;font-size:11px!important;font-weight:650!important;line-height:1;white-space:nowrap;cursor:pointer}
.tt-prompt-warn-chip[hidden]{display:none!important}
.tt-prompt-warn-chip:hover,.tt-prompt-warn-chip.is-open{background:color-mix(in srgb,var(--prompt-warning) 18%,var(--tt-card))!important}
.tt-prompt-warn-chip .tt-prompt-inline-ico{width:12px;height:12px}
.tt-prompt-warning-drawer{overflow:hidden;padding:7px 10px;border:1px solid color-mix(in srgb,var(--prompt-warning) 40%,var(--tt-line));border-radius:9px;background:color-mix(in srgb,var(--prompt-warning) 7%,var(--tt-card));color:var(--tt-text)}
.tt-prompt-warning-drawer[hidden]{display:none!important}
.tt-prompt-warning-drawer>summary[hidden]{display:none!important}
.tt-prompt-warning-drawer>div{padding:0}
.tt-prompt-warning-drawer p{margin:3px 0;color:var(--tt-text);font-size:11.5px;line-height:1.48}
.tt-oracle-recipe-warnings{overflow:hidden;border:1px solid color-mix(in srgb,var(--prompt-warning) 42%,var(--tt-line));border-radius:10px;background:color-mix(in srgb,var(--prompt-warning) 7%,var(--tt-card))}
.tt-oracle-recipe-warnings[hidden]{display:none}
.tt-oracle-recipe-warnings>summary{display:flex;align-items:center;gap:6px;min-height:40px;padding:9px 11px;color:var(--prompt-warning);font-size:12px;font-weight:700;cursor:pointer;list-style:none}
.tt-oracle-recipe-warnings>summary::-webkit-details-marker{display:none}
.tt-oracle-recipe-warnings>div{padding:0 11px 8px}
.tt-oracle-recipe-warnings.tt-prompt-warning-drawer>div{padding:0}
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
.tt-prompt-preview-compact-head{padding:2px 0!important;gap:8px!important}
.tt-prompt-preview-compact-stats{display:flex;flex-direction:column!important;gap:2px!important;min-width:0;font-variant-numeric:tabular-nums}
.tt-prompt-preview-compact-top{display:flex;flex-wrap:wrap;align-items:center;gap:5px}
.tt-prompt-preview-compact-stats strong{font-size:13px!important;font-weight:700;line-height:1.25}
.tt-prompt-preview-compact-sub{color:var(--prompt-secondary);font-size:11px;line-height:1.3}
.tt-prompt-preview-mode{font-weight:650;color:var(--prompt-accent)}
.tt-prompt-preview-refreshing{color:var(--prompt-accent)!important;font-weight:600}
.tt-prompt-preview.is-compact .tt-prompt-preview-head-acts>button{min-height:30px;height:30px;padding:0 10px;font-size:11.5px;font-weight:600;flex:none}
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
.tt-prompt-picker{--prompt-secondary:color-mix(in srgb,var(--tt-text) 84%,var(--tt-oracle-surface));--prompt-help:color-mix(in srgb,var(--tt-text) 76%,var(--tt-oracle-surface));--lore-blue:#256ec7;--lore-green:#1f8a5b;--lore-off:#b8453e;display:flex;min-width:0;overflow:hidden;flex-direction:column;gap:5px;padding:0 8px 4px;border:1px solid var(--tt-line);border-radius:11px;background:var(--tt-oracle-surface);color:var(--tt-text)}
.tt-prompt-picker-summary{display:flex;align-items:center;justify-content:space-between;gap:3px 8px;flex-wrap:wrap;margin:0 -8px;padding:5px 9px;border-bottom:1px solid var(--tt-line);background:var(--tt-oracle-raised)}
.tt-prompt-picker-summary strong{color:var(--tt-text);font-size:12px;font-weight:700;line-height:1.3;font-variant-numeric:tabular-nums}
.tt-prompt-picker-summary small{color:var(--prompt-help);font-size:11px;line-height:1.3}
.tt-prompt-picker-summary.warning{border-bottom-color:color-mix(in srgb,#d79a3f,var(--tt-line) 55%);background:color-mix(in srgb,#d79a3f,var(--tt-oracle-raised) 93%)}
.tt-prompt-picker-summary-warning{flex-basis:100%;color:color-mix(in srgb,#a96c14,var(--tt-text) 70%)}
.tt-prompt-picker-browser-tools{display:grid;min-width:0;gap:5px}
.tt-prompt-picker-book{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:7px;min-width:0;color:var(--prompt-secondary);font-size:11.5px}
.tt-prompt-picker-book>span{font-weight:600;white-space:nowrap}
.tt-prompt-picker-book select,.tt-prompt-picker-book .tt-choice{width:100%;min-width:0}
.tt-prompt-picker-book select,.tt-prompt-picker-book .tt-choice-trigger{height:34px!important;min-height:34px!important;font-size:12px!important}
.tt-prompt-picker-book-mode{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 8px;align-items:center;color:var(--prompt-secondary);font-size:11px}
.tt-prompt-picker-book-mode[hidden]{display:none!important}
.tt-prompt-picker-book-mode>span{font-weight:600;white-space:nowrap}
.tt-prompt-picker-book-mode>div{display:inline-flex;justify-self:end;padding:2px;gap:2px;border:1px solid var(--tt-line);border-radius:999px;background:color-mix(in srgb,var(--tt-text) 5%,transparent)}
.tt-prompt-picker-book-mode button{min-height:24px;height:24px;padding:0 10px;border:0;border-radius:999px;background:transparent;color:var(--prompt-secondary);font:inherit;font-size:11px;font-weight:600;cursor:pointer}
.tt-prompt-picker-book-mode button.active{background:var(--tt-oracle-raised);color:var(--prompt-accent);font-weight:700;box-shadow:0 1px 2px rgba(15,23,42,.08)}
.tt-prompt-picker-book-mode small{grid-column:1/-1;color:var(--prompt-help);font-size:10.5px;line-height:1.35}
.tt-prompt-picker-tools{min-width:0}
.tt-prompt-picker-search{display:grid;grid-template-columns:minmax(0,1fr) 34px;align-items:center;gap:5px}
.tt-prompt-picker-search:has(.tt-prompt-picker-content-toggle){grid-template-columns:minmax(0,1fr) auto 34px}
.tt-prompt-picker-tools input{width:100%;min-width:0}
#tavern-toolbox-root .tt-oracle .tt-prompt-picker-search>input{height:34px!important;min-height:34px!important;padding:0 9px!important;border-radius:8px;font-size:12.5px;line-height:1.2}
.tt-prompt-picker-search>input::placeholder{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tt-prompt-picker-search>button{display:inline-flex;align-items:center;justify-content:center;width:34px!important;min-width:34px!important;height:34px!important;min-height:34px!important;padding:0!important;border-radius:8px;line-height:1}
.tt-prompt-picker-search>button svg{display:block;width:16px;height:16px;pointer-events:none}
.tt-prompt-picker-content-toggle{position:relative;box-sizing:border-box;display:inline-flex;align-items:center;gap:5px;height:34px!important;min-height:34px!important;padding:0 8px!important;border:1px solid var(--tt-line);border-radius:8px;background:var(--tt-control);color:var(--tt-text);font-size:11.5px;font-weight:600;line-height:1;white-space:nowrap;cursor:pointer;user-select:none}
.tt-prompt-picker-content-toggle>input{position:absolute!important;width:1px!important;height:1px!important;min-height:0!important;padding:0!important;border:0!important;opacity:0!important;pointer-events:none}
.tt-picker-switch-ind{box-sizing:border-box;position:relative;display:inline-block;width:24px;height:14px;flex:none;border:1px solid var(--tt-line);border-radius:999px;background:var(--tt-oracle-raised,var(--tt-card));transition:.12s ease}
.tt-picker-switch-ind::after{content:"";position:absolute;top:50%;left:1px;width:10px;height:10px;border-radius:50%;background:var(--prompt-secondary);transform:translateY(-50%);transition:.12s ease}
.tt-prompt-picker-content-toggle:has(input:checked){border-color:var(--prompt-accent);background:color-mix(in srgb,var(--prompt-accent) 12%,var(--tt-control));color:var(--prompt-accent)}
.tt-prompt-picker-content-toggle input:checked~.tt-picker-switch-ind{border-color:var(--prompt-accent);background:var(--prompt-accent)}
.tt-prompt-picker-content-toggle input:checked~.tt-picker-switch-ind::after{left:calc(100% - 11px);background:var(--tt-oracle-on-accent,#fff)}
.tt-prompt-picker-content-toggle:has(input:focus-visible){outline:2px solid var(--prompt-accent);outline-offset:2px}
.tt-prompt-picker-filters{display:flex;min-width:0;overflow-x:auto;flex-wrap:nowrap;gap:3px;padding:0;scrollbar-width:none}
.tt-prompt-picker-filters::-webkit-scrollbar{display:none}
.tt-prompt-picker-filters button{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:max-content;min-height:28px;height:28px;padding:0 9px;border-color:transparent;border-radius:999px;background:transparent;font-size:11.5px;font-weight:600}
.tt-prompt-picker-filters button.active{border-color:var(--prompt-accent);background:color-mix(in srgb,var(--prompt-accent) 13%,var(--tt-oracle-raised));color:var(--prompt-accent);font-weight:700}
.tt-prompt-picker-filters button[data-picker-filter="blue"].active{border-color:color-mix(in srgb,var(--lore-blue) 52%,transparent);background:color-mix(in srgb,var(--lore-blue) 12%,var(--tt-oracle-raised));color:var(--lore-blue)}
.tt-prompt-picker-filters button[data-picker-filter="green"].active{border-color:color-mix(in srgb,var(--lore-green) 52%,transparent);background:color-mix(in srgb,var(--lore-green) 12%,var(--tt-oracle-raised));color:var(--lore-green)}
.tt-prompt-picker-filters button[data-picker-filter="off"].active{border-color:color-mix(in srgb,var(--lore-off) 50%,transparent);background:color-mix(in srgb,var(--lore-off) 11%,var(--tt-oracle-raised));color:var(--lore-off)}
.tt-lore-dot{width:6px;height:6px;border-radius:50%;flex:none;background:currentColor}
.tt-lore-dot.is-blue{background:var(--lore-blue)}.tt-lore-dot.is-green{background:var(--lore-green)}.tt-lore-dot.is-off{background:var(--lore-off)}
.tt-prompt-picker-results{display:contents}
.tt-prompt-entry-list{display:flex;flex-direction:column;overflow:hidden;margin-inline:-8px;border-block:1px solid var(--tt-line);background:var(--tt-oracle-raised)}
.tt-prompt-entry{display:flex;min-width:0;align-items:center;gap:2px;min-height:44px;padding:1px 4px 1px 1px;border-top:1px solid color-mix(in srgb,var(--tt-line) 92%,transparent);border-inline-start:3px solid transparent}
.tt-prompt-entry:first-child{border-top:0}
.tt-prompt-entry.selected{border-inline-start-color:var(--prompt-accent);background:color-mix(in srgb,var(--prompt-accent) 6%,var(--tt-oracle-raised))}
.tt-prompt-entry.is-disabled{opacity:.72}
.tt-prompt-entry-check{display:grid;place-items:center;flex:none;width:34px;min-height:40px;cursor:pointer}
.tt-prompt-entry-check>input{flex:none;width:16px;height:16px;min-height:0!important;margin:0;padding:0;accent-color:var(--prompt-accent)}
.tt-prompt-entry>button{display:flex;min-width:0;min-height:40px;flex:1;align-items:flex-start;justify-content:center;flex-direction:column;gap:2px;padding:4px 5px;border:0;background:transparent;color:var(--tt-text);text-align:left;cursor:pointer}
.tt-prompt-entry>button>span{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-prompt-entry strong{display:flex;flex-wrap:wrap;align-items:center;gap:2px 5px;font-size:12px;line-height:1.35;overflow-wrap:anywhere}
.tt-lore-tag{display:inline-flex;align-items:center;padding:1px 5px;border-radius:5px;font-size:10px;font-weight:700;line-height:1.3;flex:none}
.tt-lore-tag.is-blue{background:color-mix(in srgb,var(--lore-blue) 12%,var(--tt-oracle-raised));color:var(--lore-blue)}
.tt-lore-tag.is-green{background:color-mix(in srgb,var(--lore-green) 12%,var(--tt-oracle-raised));color:var(--lore-green)}
.tt-lore-tag.is-off{background:color-mix(in srgb,var(--lore-off) 12%,var(--tt-oracle-raised));color:var(--lore-off)}
.tt-lore-uid{color:var(--prompt-secondary);font-size:10.5px;font-weight:550;font-variant-numeric:tabular-nums;flex:none}
.tt-lore-name{min-width:0;overflow-wrap:anywhere}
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
.tt-diagnosis-settings:has(.tt-diagnosis-lore.is-empty){display:flex;width:100%;min-height:0}
.tt-diagnosis-lore{--prompt-secondary:color-mix(in srgb,var(--tt-text) 74%,var(--tt-oracle-surface));display:flex;width:100%;min-width:0;max-width:1040px;margin-inline:auto;flex-direction:column;gap:8px}
.tt-diagnosis-lore.is-empty{flex:1;justify-content:flex-start;padding:0 0 12px}
.tt-prompt-feature-empty{display:flex;width:100%;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px 14px;padding:12px 14px;border:1px solid var(--tt-line);border-radius:12px;background:var(--tt-oracle-surface);text-align:left}
.tt-diagnosis-lore-master-copy{display:flex;flex:1 1 220px;min-width:0;flex-direction:column;gap:3px}
.tt-diagnosis-lore-master-title{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
.tt-prompt-feature-empty strong{font-size:13.5px;font-weight:650;line-height:1.3}
.tt-prompt-feature-empty p{margin:0;color:var(--prompt-secondary);font-size:12px;line-height:1.5}
.tt-diagnosis-lore-state{display:inline-flex;align-items:center;padding:1px 7px;border-radius:999px;background:var(--tt-oracle-subtle);color:var(--tt-oracle-muted);font-size:10.5px;font-weight:600;line-height:1.45}
.tt-diagnosis-lore-state.is-on{background:color-mix(in srgb,var(--prompt-accent) 14%,var(--tt-oracle-surface));color:var(--prompt-accent)}
.tt-prompt-feature-empty button{flex:none;min-height:34px;height:34px;padding:0 14px;border:1px solid transparent;border-radius:9px;background:var(--prompt-accent);color:var(--tt-oracle-on-accent,#fff);font:inherit;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap}
.tt-prompt-feature-empty button:hover{filter:brightness(1.04)}
.tt-diagnosis-lore-default-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.tt-diagnosis-lore-default-grid>article{display:flex;flex-direction:column;gap:4px;padding:11px 13px;border:1px solid var(--tt-line);border-radius:11px;background:color-mix(in srgb,var(--tt-oracle-surface) 72%,var(--tt-oracle-subtle))}
.tt-diagnosis-lore-default-grid>article strong{font-size:12px;font-weight:600;color:var(--tt-text)}
.tt-diagnosis-lore-default-grid>article p{margin:0;font-size:11.5px;line-height:1.55;color:var(--prompt-secondary)}
.tt-diagnosis-lore-range{padding:10px 12px;background:var(--tt-oracle-surface)}
.tt-diagnosis-lore-range>header{display:flex!important;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px!important}
.tt-diagnosis-lore-range>header>button{flex:none;min-height:28px;height:28px;padding:0 10px;border:1px solid color-mix(in srgb,var(--prompt-accent) 42%,var(--tt-line));border-radius:8px;background:color-mix(in srgb,var(--prompt-accent) 8%,var(--tt-card));color:var(--prompt-accent);font:inherit;font-size:11.5px;font-weight:600;cursor:pointer;white-space:nowrap}
.tt-diagnosis-lore-settings{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 14px;overflow:hidden;padding:4px 0 0;border-top:1px solid var(--tt-line)}
.tt-prompt-setting-row{display:grid!important;grid-template-columns:minmax(0,auto) minmax(140px,1fr);align-items:center;gap:8px;min-height:38px;padding:4px 0;border-top:0}
.tt-prompt-setting-row>span:first-child{display:flex;min-width:0;flex-direction:column;gap:2px}
.tt-prompt-setting-row strong{font-size:12px;font-weight:600}
.tt-prompt-setting-row small{color:var(--prompt-secondary);font-size:11px;line-height:1.4}
.tt-prompt-setting-row select{width:100%;min-height:32px!important;padding-block:4px!important;background:var(--tt-oracle-raised)!important;font-size:12px!important}
.tt-prompt-toggle-row{grid-template-columns:minmax(0,1fr) 40px!important;padding-inline-start:12px;border-inline-start:1px solid color-mix(in srgb,var(--tt-line) 86%,transparent);cursor:pointer}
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
.tt-shared-dialog-layer.tt-prompt-dialog-layer[data-presentation="sheet"]:not([data-contained="true"]),
.tt-shared-dialog-layer.tt-prompt-dialog-layer[data-contained="true"][data-presentation="sheet"],
.tt-prompt-dialog-layer[data-presentation="sheet"]{--tt-shared-dialog-limit:80dvh;align-items:safe center!important;justify-content:center!important;padding:12px!important}
.tt-prompt-dialog-layer[data-presentation="sheet"] .tt-dialog{width:min(460px,calc(100vw - 24px));max-height:min(80dvh,540px);border-radius:15px}
.tt-prompt-dialog-layer[data-contained="true"][data-presentation="sheet"] .tt-dialog{width:min(400px,calc(100% - 20px))}
.tt-prompt-dialog-layer.tt-prompt-batch-layer{align-items:center!important;justify-content:center!important;padding:12px!important;backdrop-filter:none!important}
.tt-prompt-dialog-layer.tt-prompt-batch-layer .tt-dialog{width:min(264px,calc(100% - 24px))!important;padding:10px 12px!important;border-radius:13px!important;box-shadow:0 10px 26px rgba(16,25,42,.15)!important}
.tt-prompt-dialog-layer.tt-prompt-batch-layer .tt-dialog h3{margin:0 0 6px!important;font-size:13px!important;font-weight:650}
.tt-prompt-dialog-layer.tt-prompt-batch-layer .tt-action-group>button{min-height:34px!important;padding:5px 4px!important}
.tt-prompt-dialog-layer.tt-prompt-batch-layer .tt-action-group>button strong{font-size:12px!important;font-weight:600}
.tt-prompt-dialog-layer.tt-prompt-batch-layer .tt-dialog-actions{margin-top:6px!important;padding-top:6px!important}
.tt-prompt-dialog-layer.tt-prompt-batch-layer .tt-dialog-actions button{min-height:30px!important;padding:4px 10px!important;font-size:11.5px!important}

/* Dedicated Prompt Profile Manager Dialog (shared across all Oracle apps) */
.tt-pm-layer .tt-pm-dialog{display:flex;flex-direction:column;gap:8px;width:min(540px,calc(100vw - 24px));max-height:min(80vh,580px);max-height:min(80dvh,580px);padding:12px 14px 12px;border-radius:14px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei UI","Microsoft YaHei","Noto Sans SC",sans-serif}
.tt-pm-layer[data-presentation="sheet"] .tt-pm-dialog{width:min(440px,calc(100vw - 20px));max-height:min(82vh,560px);max-height:min(82dvh,560px);padding:11px 12px 11px;border-radius:14px}
.tt-pm-grab{display:none}
.tt-pm-layer[data-presentation="sheet"] .tt-pm-grab{display:none}
.tt-pm-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:7px;border-bottom:1px solid var(--tt-dialog-line);flex:none}
.tt-pm-head-copy{display:flex;flex-direction:column;gap:1px;min-width:0}
.tt-pm-head-copy h3{margin:0;font-size:14.5px;font-weight:700;line-height:1.25;color:var(--tt-dialog-text)}
.tt-pm-head-acts{display:flex;align-items:center;gap:4px;flex:none}
.tt-pm-tpl-use .tt-action-icon,.tt-pm-active-tag .tt-action-icon{display:inline-flex;align-items:center;justify-content:center;width:12px;height:12px;flex:none}
.tt-pm-close svg,.tt-pm-lead svg,.tt-pm-ic svg,.tt-pm-more svg,.tt-pm-tpl-use svg,.tt-pm-active-tag svg{display:block;width:100%;height:100%}
.tt-pm-layer .tt-pm-close{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0!important;border-radius:7px;background:transparent!important;color:var(--tt-dialog-muted)!important;cursor:pointer}
.tt-pm-layer .tt-pm-close:hover{background:var(--tt-dialog-button)!important;color:var(--tt-dialog-text)!important}
.tt-pm-close .tt-action-icon{display:inline-flex;width:15px;height:15px}
.tt-pm-body{display:flex;flex-direction:column;gap:7px;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding-right:2px}
.tt-pm-layer .tt-pm-section{display:flex;flex-direction:column;gap:5px;border:0}
.tt-pm-sec-head{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:22px;padding:0 2px}
.tt-pm-sec-title{display:inline-flex;align-items:baseline;gap:6px;min-width:0}
.tt-pm-sec-head h4{margin:0;font-size:11.5px;font-weight:650;color:var(--tt-dialog-muted);letter-spacing:.01em}
.tt-pm-sec-head small,.tt-pm-count{font-size:10.5px;color:var(--tt-dialog-muted);font-variant-numeric:tabular-nums}
.tt-pm-layer .tt-pm-add-btn{display:inline-flex;align-items:center;gap:3px;min-height:24px!important;height:24px;padding:0 8px!important;border:1px solid color-mix(in srgb,var(--tt-dialog-accent,#2f8f78) 38%,var(--tt-dialog-line))!important;border-radius:6px!important;background:color-mix(in srgb,var(--tt-dialog-accent,#2f8f78) 9%,var(--tt-dialog-field))!important;color:var(--tt-dialog-accent,#2f8f78)!important;font:inherit;font-size:11px;font-weight:650;cursor:pointer;white-space:nowrap;line-height:1}
.tt-pm-layer .tt-pm-add-btn:hover{background:color-mix(in srgb,var(--tt-dialog-accent,#2f8f78) 16%,var(--tt-dialog-field))!important;border-color:var(--tt-dialog-accent,#2f8f78)!important}
.tt-pm-layer .tt-pm-add-btn .tt-action-icon{display:inline-flex;width:12px;height:12px;flex:none}
.tt-pm-layer .tt-pm-add-btn svg{display:block;width:100%;height:100%}
.tt-pm-list{display:flex;flex-direction:column;gap:5px}
.tt-pm-layer .tt-pm-card{display:flex;align-items:center;gap:4px;padding:2px 5px 2px 3px;border:1px solid var(--tt-dialog-line);border-radius:9px;background:var(--tt-dialog-field);transition:border-color .14s,background .14s}
.tt-pm-layer .tt-pm-card:hover{border-color:color-mix(in srgb,var(--tt-dialog-accent,#2f8f78) 36%,var(--tt-dialog-line))}
.tt-pm-layer .tt-pm-card.is-active{border-color:color-mix(in srgb,var(--tt-dialog-accent,#2f8f78) 58%,var(--tt-dialog-line));background:color-mix(in srgb,var(--tt-dialog-accent,#2f8f78) 7%,var(--tt-dialog-field))}
.tt-pm-layer .tt-pm-card>.tt-pm-card-main{display:flex;flex:1;min-width:0;min-height:34px;align-items:center;gap:8px;padding:4px 6px;border:0!important;border-radius:7px;background:transparent!important;color:var(--tt-dialog-text)!important;font:inherit;text-align:left;cursor:pointer}
.tt-pm-lead{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:999px;border:1.5px solid color-mix(in srgb,var(--tt-dialog-muted) 42%,transparent);color:var(--tt-dialog-muted);flex:none}
.tt-pm-lead.is-checked{border-color:transparent;background:var(--tt-dialog-accent,#2f8f78);color:var(--tt-dialog-on-accent,#fff)}
.tt-pm-lead .tt-action-icon{display:inline-flex;width:11px;height:11px}
.tt-pm-card-copy{display:flex;flex:1;min-width:0;flex-direction:column;gap:1px}
.tt-pm-card-copy strong{font-size:12.5px;font-weight:600;line-height:1.3;color:var(--tt-dialog-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-pm-active-tag{display:inline-flex;align-items:center;gap:3px;flex:none;padding:1.5px 7px;border-radius:999px;background:color-mix(in srgb,var(--tt-dialog-accent,#2f8f78) 14%,var(--tt-dialog-field));color:var(--tt-dialog-accent,#2f8f78);font-size:10.5px;font-weight:650;white-space:nowrap}
.tt-pm-card-acts{display:flex;align-items:center;gap:2px;flex:none}
.tt-pm-layer .tt-pm-ic,.tt-pm-layer .tt-pm-more{display:inline-flex;align-items:center;justify-content:center;width:28px;min-height:28px;height:28px;padding:0;border:0!important;border-radius:7px;background:transparent!important;color:var(--tt-dialog-muted)!important;font-size:inherit;cursor:pointer}
.tt-pm-layer .tt-pm-ic:hover,.tt-pm-layer .tt-pm-more:hover{background:var(--tt-dialog-button)!important;color:var(--tt-dialog-text)!important}
.tt-pm-layer .tt-pm-ic.is-danger:hover{background:color-mix(in srgb,#c0473f 12%,transparent)!important;color:#c0473f!important}
.tt-pm-ic .tt-action-icon,.tt-pm-more .tt-action-icon{display:inline-flex;width:14px;height:14px}
.tt-pm-layer .tt-pm-more{display:none}
.tt-pm-layer .tt-pm-dialog p.tt-pm-empty-inline{margin:0!important;padding:6px 9px;border-radius:8px;background:color-mix(in srgb,var(--tt-dialog-button) 55%,transparent);color:var(--tt-dialog-muted);font-size:11px;line-height:1.35;text-align:left}
.tt-pm-tpl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.tt-pm-layer .tt-pm-tpl-card{display:flex;flex-direction:column;align-items:stretch;gap:2px;padding:6px 9px;border:1px solid var(--tt-dialog-line);border-radius:9px;background:var(--tt-dialog-field);color:var(--tt-dialog-text);font:inherit;text-align:left;cursor:pointer;transition:border-color .14s,background .14s}
.tt-pm-layer .tt-pm-tpl-card:hover{border-color:color-mix(in srgb,var(--tt-dialog-accent,#2f8f78) 50%,var(--tt-dialog-line));background:color-mix(in srgb,var(--tt-dialog-accent,#2f8f78) 5%,var(--tt-dialog-field))}
.tt-pm-tpl-top{display:flex;align-items:center;justify-content:space-between;gap:6px;min-width:0}
.tt-pm-tpl-top strong{flex:1;min-width:0;font-size:12px;font-weight:650;line-height:1.3;color:var(--tt-dialog-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt-pm-tpl-card small{font-size:10.5px;line-height:1.35;color:var(--tt-dialog-muted);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1;overflow:hidden}
.tt-pm-tpl-use{display:inline-flex;align-items:center;gap:2px;flex:none;height:22px;padding:0 7px;border-radius:6px;background:color-mix(in srgb,var(--tt-dialog-accent,#2f8f78) 10%,var(--tt-dialog-button));color:var(--tt-dialog-accent,#2f8f78);font-size:11px;font-weight:650;white-space:nowrap}
@media(max-width:520px){
  .tt-pm-layer .tt-pm-ic{display:none}
  .tt-pm-layer .tt-pm-more{display:inline-flex}
  .tt-pm-tpl-grid{grid-template-columns:1fr;gap:5px}
}
@media(max-width:599px),(pointer:coarse){
  .tt-pm-layer .tt-pm-add-btn{min-height:32px!important;height:32px;padding:0 10px!important}
  .tt-pm-layer .tt-pm-close,.tt-pm-layer .tt-pm-ic,.tt-pm-layer .tt-pm-more{width:34px;min-width:34px;height:34px;min-height:34px}
}
.tt-pm-layer[data-theme="ink"] .tt-pm-dialog{border:1.5px solid #3a3935;box-shadow:none}
.tt-pm-layer[data-theme="ink"] .tt-pm-card,.tt-pm-layer[data-theme="ink"] .tt-pm-tpl-card{border-color:#3a3935}
.tt-pm-layer[data-theme="ink"] .tt-pm-card.is-active{border-width:1.5px;border-color:#204e66;background:#f0f4f6}
.tt-pm-layer[data-theme="ink"] .tt-pm-add-btn{border-color:#204e66!important;color:#204e66!important;background:#ffffff!important}
.tt-pm-layer[data-theme="ink"] .tt-pm-active-tag{border:1px solid #204e66;background:#ffffff;color:#204e66}

#tavern-toolbox-root[data-theme="ink"] .tt-prompt-tabs{border-width:1.5px;background:#f0f0ec}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-tabs button.active{background:#204e66;color:#ffffff;outline:none}
#tavern-toolbox-root[data-theme="ink"] .tt-diagnosis-lore{--prompt-secondary:#454440}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-picker{--prompt-secondary:#454440;--prompt-help:#454440;--lore-blue:#204e66;--lore-green:#255432;--lore-off:#7a2720;border-width:1.5px;background:#ffffff}
#tavern-toolbox-root[data-theme="ink"] .tt-lore-tag{border:1px solid currentColor;background:#ffffff}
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
#tavern-toolbox-root[data-theme="dark"] .tt-prompt-picker{--lore-blue:#70b5ff;--lore-green:#5fd39a;--lore-off:#ff8b80}
#tavern-toolbox-root[data-theme="dark"] .tt-oracle-recipe-node-body button.danger,#tavern-toolbox-root[data-theme="dark"] .tt-oracle-recipe-detail .tt-oracle-recipe-node-actions button.danger,#tavern-toolbox-root[data-theme="dark"] .tt-prompt-detail-surface>header .tt-prompt-detail-ico-btn.danger{color:#ffaaa3!important}
@media(prefers-color-scheme:dark){
  #tavern-toolbox-root[data-theme="auto"] .tt-oracle-settings{--prompt-warning:#f2b863;--prompt-success:#6bd1a0}
  #tavern-toolbox-root[data-theme="auto"] .tt-prompt-picker{--lore-blue:#70b5ff;--lore-green:#5fd39a;--lore-off:#ff8b80}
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
  .tt-oracle-settings .tt-prompt-head--icon-only{grid-template-columns:38px minmax(0,1fr) 38px;align-content:center;gap:4px;height:38px;min-height:38px;overflow:hidden;margin:0 0 2px;padding:0 5px}
  .tt-oracle-settings .tt-prompt-head--icon-only>div strong{font-size:13px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .tt-oracle-settings .tt-prompt-head--icon-only>div small{display:none}
  .tt-oracle-settings .tt-prompt-head--icon-only>button{height:36px;min-height:36px;padding:3px 7px;font-size:11px}
  .tt-oracle-settings .tt-prompt-head--icon-only>button:last-child{justify-self:end}
}

@container oracle-workspace (min-width:621px){
  .tt-oracle-settings .tt-prompt-scroll{padding:4px 4px 12px}
  .tt-prompt-profile-current{flex-direction:row;align-items:baseline;flex-wrap:wrap;gap:2px 10px}
  .tt-prompt-behavior-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .tt-prompt-behavior-grid>label:only-child{max-width:360px}
  .tt-oracle-recipe-node summary header{grid-template-columns:24px minmax(0,1fr) auto;min-height:46px;padding:5px 11px}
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
  .tt-oracle-settings .tt-prompt-scroll{padding:6px 6px 14px}
  .tt-prompt-config-layout{grid-template-columns:minmax(250px,300px) minmax(0,1fr);gap:14px}
  .tt-prompt-config-rail{position:sticky;top:0}
  .tt-prompt-config-rail .tt-prompt-profile-current{flex-direction:column;align-items:stretch;gap:1px}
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
  .tt-oracle-settings .tt-prompt-head--icon-only{grid-template-columns:38px minmax(0,1fr) 38px;padding:0 5px}
  .tt-oracle-settings .tt-prompt-head--icon-only>div{display:flex;align-items:center;justify-content:center;min-width:0}
  .tt-oracle-settings .tt-prompt-head--icon-only>div strong{font-size:13px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .tt-oracle-settings .tt-prompt-head--icon-only>div small{display:none}
  .tt-oracle-settings .tt-prompt-head>button:last-child{justify-self:end}
  .tt-oracle-settings .tt-prompt-head>button{padding-inline:6px;font-size:11px}
  .tt-prompt-tabs{width:100%;margin:0 0 5px}
  .tt-oracle-settings .tt-prompt-tabs button{min-height:27px;height:27px;padding-inline:4px;font-size:11.5px}
  .tt-oracle-settings .tt-prompt-scroll{padding:1px 1px 8px}
  .tt-prompt-profile{grid-template-columns:minmax(0,1fr) auto;padding:6px 8px}
  .tt-oracle-recipe-node summary header{grid-template-columns:20px minmax(0,1fr) auto;gap:6px;min-height:44px;padding:5px 8px}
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
  .tt-prompt-preview-list>details>summary{grid-template-columns:18px minmax(0,1fr) auto 14px;gap:6px;min-height:44px;padding:6px 8px}
  .tt-prompt-preview-list summary em{font-size:10.5px;white-space:nowrap}
  .tt-prompt-preview-list summary .tt-prompt-chevron{grid-column:4;grid-row:auto}
  .tt-prompt-overview-leading{grid-template-columns:1fr}
  .tt-prompt-overview-leading>span{border-inline-start:0;border-top:1px solid var(--tt-line)}
  .tt-prompt-overview-leading>span:first-child{border-top:0}
  .tt-prompt-picker-search{grid-template-columns:minmax(0,1fr) 34px}
  .tt-prompt-picker-search:has(.tt-prompt-picker-content-toggle){grid-template-columns:minmax(0,1fr) auto 34px}
  .tt-prompt-entry strong{font-size:12px}
  .tt-prompt-entry small{font-size:11px}
  .tt-diagnosis-lore-default-grid{grid-template-columns:1fr}
  .tt-diagnosis-lore-settings{grid-template-columns:1fr;gap:0}
  .tt-prompt-setting-row{grid-template-columns:minmax(0,1fr);gap:5px;border-top:1px solid color-mix(in srgb,var(--tt-line) 86%,transparent)}
  .tt-diagnosis-lore-settings>.tt-prompt-setting-row:first-child{border-top:0}
  .tt-prompt-toggle-row{grid-template-columns:minmax(0,1fr) 40px!important;padding-inline-start:0;border-inline-start:0}
  .tt-prompt-feature-empty{padding:11px 12px}
  .tt-prompt-feature-empty button{width:100%}
  .tt-diagnosis-lore.is-empty{padding:0 0 12px}
  .tt-prompt-lore-reading>div{padding:16px 14px 28px;font-size:12px;line-height:1.72}
  .tt-prompt-lore-reading>section,.tt-prompt-lore-reading>details{width:calc(100% - 20px)}
  .tt-prompt-lore-core dl,.tt-prompt-lore-advanced dl{grid-template-columns:1fr}
  .tt-prompt-lore-core dl>div:nth-child(2),.tt-prompt-lore-advanced dl>div:nth-child(2){border-top:1px solid var(--tt-line)}
  .tt-prompt-lore-content>div{padding:11px;font-size:12px;line-height:1.72}
}
@media(max-width:599px),(pointer:coarse){.tt-oracle-settings .tt-prompt-tabs button{min-height:32px;height:32px}}
@media(prefers-reduced-motion:reduce){.tt-oracle-settings *{scroll-behavior:auto!important;transition:none!important}}
/* The sources workspace owns its scroll and spacing, independent of shell density. */
#tavern-toolbox-root .tt-shell-main:has(.tt-diagnosis .tt-prompt-lore-page),#tavern-toolbox-root .tt-shell-main:has(.tt-lbm .tt-prompt-lore-page){padding:8px;overflow:hidden}
.tt-diagnosis.tt-oracle-settings:has(.tt-prompt-lore-page),.tt-lbm.tt-oracle-settings:has(.tt-prompt-lore-page),.tt-evolution.tt-oracle-settings:has(.tt-prompt-lore-page){height:100%;min-height:0;overflow:hidden}
.tt-prompt-lore-detail{--prompt-secondary:color-mix(in srgb,var(--tt-text) 84%,var(--tt-oracle-surface));--prompt-help:color-mix(in srgb,var(--tt-text) 76%,var(--tt-oracle-surface))}
#tavern-toolbox-root[data-theme="ink"] .tt-prompt-lore-detail{--prompt-secondary:#353430;--prompt-help:#484742}
.tt-oracle-settings .tt-prompt-head>button.tt-prompt-head-icon{display:inline-flex;align-items:center;justify-content:center;width:38px;min-width:38px;height:36px;padding:7px;background:transparent;border-color:transparent;box-shadow:none}
.tt-oracle-settings .tt-prompt-head>button.tt-prompt-head-icon:hover{background:var(--tt-oracle-subtle)}
.tt-oracle-settings .tt-prompt-head-icon .tt-action-icon,.tt-oracle-settings .tt-prompt-head-icon svg{display:block;width:20px;height:20px;pointer-events:none}
`;var io=Object.freeze([Object.freeze(["ai-center",le]),Object.freeze(["oracle",de]),Object.freeze(["advisor-provider",Le]),Object.freeze(["oracle-lorebook-manager",Ae]),Object.freeze(["oracle-advisor",Te]),Object.freeze(["oracle-correction",Me]),Object.freeze(["oracle-evolution",Pe]),Object.freeze(["oracle-recipe",Re]),Object.freeze(["quick-commands",se])]);function dr(t){t?.styles?.ensureMany?.(io)}l(dr,"ensureOracleStyles");function Tt(t,{notice:o=!1}={}){let r=typeof t=="string"?t:t?.code||t?.message||String(t||""),e=typeof t=="string"?t:t?.message||String(t||"");return r==="REVISION_CONFLICT"||e==="REVISION_CONFLICT"?o?"\u8D26\u6237\u5DF2\u6709\u65B0\u7248\u672C\uFF0C\u5F53\u524D\u672A\u4FDD\u5B58\u5185\u5BB9\u5DF2\u4FDD\u7559\u3002\u8BF7\u5148\u590D\u5236\uFF0C\u518D\u540C\u6B65\u6838\u5BF9\u3002":"\u8D26\u6237\u5DF2\u6709\u65B0\u7248\u672C\uFF0C\u8BF7\u540C\u6B65\u8D26\u6237\uFF0C\u8BFB\u53D6\u5F53\u524D\u51B2\u7A81\u540E\u518D\u5904\u7406\uFF1B\u672C\u6B21\u6CA1\u6709\u8986\u76D6\u3002":r==="DOCUMENT_SCHEMA_INCOMPATIBLE"||r==="RECORD_SCHEMA_INCOMPATIBLE"||/DOCUMENT_SCHEMA_INCOMPATIBLE|RECORD_SCHEMA_INCOMPATIBLE/.test(e)?"\u8D26\u6237\u6570\u636E\u683C\u5F0F\u7248\u672C\u4E0E\u5F53\u524D\u7AEF\u4E0D\u5339\u914D\uFF0C\u8BF7\u540C\u6B65\u66F4\u65B0\u5DE5\u5177\u7BB1\u811A\u672C\u4E0E\u914D\u5957 Server\uFF08\u73B0\u6709\u8D26\u6237\u6570\u636E\u672A\u4FEE\u6539\uFF09\u3002":r==="DOCUMENT_DATA_INVALID"||r==="RECORD_DATA_INVALID"||/DOCUMENT_DATA_INVALID|RECORD_DATA_INVALID/.test(e)?"\u8D26\u6237\u6570\u636E\u6821\u9A8C\u672A\u901A\u8FC7\uFF0C\u672A\u8986\u76D6\u73B0\u6709\u6570\u636E\uFF1B\u8BF7\u68C0\u67E5\u524D\u540E\u7AEF\u7248\u672C\u6216\u5907\u4EFD\u72B6\u6001\u3002":null}l(Tt,"translateAccountError");function ur(t,o,r){let e=r.manager,a,i,p,s,y,f,h,n=!1,d=!1,m=null,u=!1,w=new AbortController,k=null,v=!1,E=null,j=!1,I=l(()=>{w.abort(),w=new AbortController,v=!1,E?.abort(),E=null},"closeDialogs"),T=l(z=>d&&!z.aborted,"isCurrent"),N=l(()=>{if(!d||!a)return!1;for(let z=a;z;z=z.parentElement)if(z.hidden||z.hasAttribute?.("hidden"))return!1;return!0},"isViewVisible");function O(z,S="\u6B63\u5728\u8FDE\u63A5\u8D26\u6237\u2026"){if(j=z,!!i)if(z){let B=i.offsetHeight;B>0&&(i.style.minHeight=B+"px"),i.inert=!0,i.setAttribute("aria-busy","true"),i.classList.add("tt-advisor-provider-body-pending");let W=i.querySelector(".tt-advisor-provider-overlay");W||(W=t.host.document.createElement("div"),W.className="tt-advisor-provider-overlay",W.setAttribute("role","status"),i.appendChild(W)),W.textContent=S}else i.style&&(i.style.minHeight=""),i.inert=!1,i.removeAttribute("aria-busy"),i.classList.remove("tt-advisor-provider-body-pending"),i.querySelector(".tt-advisor-provider-overlay")?.remove()}l(O,"setBodyConnecting");let c=l(z=>{let S=e.remote;return z&&z===m&&!z.interrupted&&S?.ready&&!S.error&&!S.chatError&&!S.workbenchError&&S.lifetime===z.providerLifetime&&S.generation===z.generation},"reportIsCurrent");function b(){let z=e.bind({isVisible:N}),S=Ct(t,e.remote,r.recoveryDomain);return r.boundContext({context:t,manager:e,data:z,recovery:S})}l(b,"boundContext");let q=l(()=>m?`\u5DF2\u590D\u5236 ${m.copied}\uFF0C\u76F8\u540C\u8DF3\u8FC7 ${m.skipped}\uFF0C\u51B2\u7A81 ${m.conflicts.length}\uFF0C\u5931\u8D25 ${m.failed.length}${m.pendingChatKeys.length?`\uFF1B\u53E6\u6709 ${m.pendingChatKeys.length} \u4E2A\u672C\u673A\u804A\u5929\u5C1A\u9700\u7ED1\u5B9A`:""}`:"","summary"),P=l(()=>!!(n||e.busy?.()),"isBusy");function R(z){let S=e.remote;return j?["busy","\u6B63\u5728\u8FDE\u63A5\u8D26\u6237\u2026"]:e.mode!=="server"?P()?["busy","\u5904\u7406\u4E2D\u2026"]:["local","\u4EC5\u4FDD\u5B58\u5728\u672C\u8BBE\u5907"]:P()?["busy","\u5904\u7406\u4E2D\u2026"]:z?["error","\u8D26\u6237\u64CD\u4F5C\u672A\u5B8C\u6210"]:S?.ready?!S.identity||!S.index||S.workbenchReady?.()===!1?["busy","\u6B63\u5728\u52A0\u8F7D\u804A\u5929\u2026"]:S.pending?.size||S.hasPendingSettings?.()?["busy","\u6B63\u5728\u4FDD\u5B58\u5230\u8D26\u6237\u2026"]:["ok","\u5DF2\u4FDD\u5B58\u5230\u8D26\u6237"]:["error","\u8D26\u6237\u672A\u8FDE\u63A5"]}l(R,"sourceStatus");function x(z){v=z,E?.abort(),E=null;let S=p?.querySelector("[data-provider-menu]"),B=p?.querySelector("[data-provider-more]");if(S&&(S.hidden=!z),B&&B.setAttribute("aria-expanded",String(z)),!z)return;E=new AbortController;let W=t.host.document,G=E.signal;G.addEventListener("abort",zt(S,B),{once:!0}),W.addEventListener("pointerdown",H=>{!p?.querySelector(".tt-advisor-provider-more")?.contains(H.target)&&!p?.querySelector("[data-provider-more]")?.contains(H.target)&&x(!1)},{signal:G,capture:!0}),W.addEventListener("keydown",H=>{H.key==="Escape"&&x(!1)},{signal:G})}l(x,"setMenu");function C(){if(!d)return;let z=e.remote,S=e.mode==="server",B=S&&(z?.error||z?.chatError||z?.workbenchError)||"",W=c(m)?m:null,[G,H]=R(B),it=Ct(t,z,r.recoveryDomain).list().length,tt=P(),at=l((V,K,ot,nt=!1,Q=!1)=>`<button type="button" role="menuitem" ${V} ${nt?"disabled":""} ${Q?"hidden":""}><span>${K}</span>${ot?`<small>${ot}</small>`:""}</button>`,"item"),et=r.extraMenuItems?r.extraMenuItems({server:S,remote:z,busy:tt,item:at}):"",Mt=!!(S||et||it>0),Wt=G==="ok"?"synced":G==="busy"?"syncing":G==="error"?B==="REVISION_CONFLICT"?"conflict":"offline":"local",ct={local:"\u4EC5\u672C\u8BBE\u5907",ok:"\u5DF2\u540C\u6B65",busy:"\u540C\u6B65\u4E2D",error:B==="REVISION_CONFLICT"?"\u51B2\u7A81\u5F85\u6838\u5BF9":"\u672A\u8FDE\u63A5"}[G]||H,De=`<div class="tt-advisor-provider-more"><div class="tt-advisor-provider-menu tt-pop" role="menu" data-provider-menu ${v?"":"hidden"}>
          ${S?at("data-provider-import","\u590D\u5236\u672C\u673A\u6570\u636E\u5230\u8D26\u6237",r.importHint,tt||!z?.identity||z?.workbenchReady?.()===!1):""}
          ${et}
          ${at("data-advisor-recover","\u672A\u4FDD\u5B58\u8349\u7A3F\u4E0E\u56DE\u590D",it?`${it} \u6761\u5F02\u5E38\u4E2D\u65AD\u6682\u5B58\uFF0C\u70B9\u51FB\u67E5\u770B\u590D\u5236`:"\u4EC5\u67E5\u770B\u4E0E\u590D\u5236",!1,!it)}
        </div></div>`;p.dataset.providerMode=e.mode,p.dataset.providerTone=G,p.innerHTML=`${pe({mode:S?"account":"local",sync:Wt,statusLong:H,statusShort:ct,statusClass:"tt-advisor-provider-status",disabled:tt,roleRadio:!0,localAttr:'data-oracle-provider="local" title="\u4EC5\u4FDD\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907"',accountAttr:'data-oracle-provider="server" title="\u4FDD\u5B58\u5728 NAS \u8D26\u6237\uFF0C\u53EF\u591A\u7AEF\u540C\u6B65"',showRefresh:S,refreshAttr:"data-provider-refresh",refreshTitle:"\u540C\u6B65\u8D26\u6237",hasMenu:!0,moreAttr:`data-provider-more data-has-drafts="${it>0}"${Mt?"":" hidden"}`,moreExpanded:v,moreBadge:it>0,barClass:"tt-oracle-source-bar",trailingHtml:De})}
    ${B||z?.recovery||W?`<div class="tt-advisor-provider-notices">
      ${B?`<div class="tt-advisor-provider-notice danger" role="alert"><p>${g(Tt(B,{notice:!0})||B)}</p><button type="button" data-provider-copy>\u67E5\u770B\u672A\u4FDD\u5B58\u5185\u5BB9</button></div>`:""}
      ${z?.recovery?'<div class="tt-advisor-provider-notice"><p>\u4E0A\u4E2A\u804A\u5929\u6709\u672A\u4FDD\u5B58\u5185\u5BB9\u3002</p><button type="button" data-provider-recovery>\u67E5\u770B\u5E76\u590D\u5236</button></div>':""}
      ${W?`<details class="tt-advisor-provider-report" data-import-report><summary>${g(q())}</summary>${(W.notices||[]).map(V=>`<p>${g(V)}</p>`).join("")}${W.failed.map(V=>`<p>${g(V.name)}\uFF1A${g(Tt(V.error)||V.error)}</p>`).join("")}${W.conflicts.map((V,K)=>`<p>${g(V.name)}\uFF1A\u5185\u5BB9\u4E0D\u540C <button type="button" data-import-conflict="${K}" ${tt?"disabled":""}>\u67E5\u770B\u5E76\u5904\u7406</button></p>`).join("")}${r.threadConsumer&&W.conflicts.some(V=>V.consumer===r.threadConsumer)?`<button type="button" data-import-copy-conflicts ${tt?"disabled":""}>\u51B2\u7A81\u5BF9\u8BDD\u53E6\u5B58\u526F\u672C</button>`:""}</details>`:""}
    </div>`:""}`,x(v&&!tt),p.querySelector("[data-provider-more]").onclick=()=>{x(!v),v&&C()},p.querySelector("[data-provider-menu]").addEventListener("click",V=>{V.target.closest('[role="menuitem"]')&&x(!1)}),p.querySelectorAll("[data-oracle-provider]").forEach(V=>V.onclick=()=>{let K=V.dataset.oracleProvider;K!==e.mode&&L(async ot=>{if(!await $({},ot)||!T(ot))return;let nt=u;if(u=!1,K==="server"){O(!0),C();try{await e.select("server")}catch(Q){if(d&&O(!1),T(ot)){let xt=Q?.message||String(Q),Pt=Q?.code==="DOCUMENT_NOT_REGISTERED"||Q?.code==="RECORD_CONSUMER_NOT_REGISTERED"||/NOT_REGISTERED/.test(xt),Kt=Tt(Q),Ne=Pt&&r.notRegisteredMessage?r.notRegisteredMessage:Kt?`${Kt} \u4ECD\u5728\u4F7F\u7528\u672C\u673A\uFF0C\u672A\u505A\u4EFB\u4F55\u66F4\u6539\u3002`:`\u8D26\u6237\u6570\u636E\u6E90\u8FDE\u63A5\u5931\u8D25\uFF1A${xt}\u3002\u4ECD\u5728\u4F7F\u7528\u672C\u673A\uFF0C\u672A\u505A\u4EFB\u4F55\u66F4\u6539\u3002`;t.notifications.error(Ne)}return}if(!T(ot)){d&&O(!1);return}O(!1),await M(),m=null,await A();return}await M({flush:!nt,discardDrafts:nt}),await e.select(K),m=null,await A()})}),p.querySelector("[data-provider-refresh]")?.addEventListener("click",()=>void L(async V=>{let K=e.mode==="server"?e.remote:null,ot=e.chatEpoch,nt=t.tavernApi?.getCurrentChatId?.(),Q=K?.ready&&!K.invalidated&&K.identity&&typeof e.captureScope=="function"?e.captureScope():null,xt=l(()=>T(V)&&e.chatEpoch===ot&&nt===t.tavernApi?.getCurrentChatId?.()&&(!K||e.remote===K),"scopeStillCurrent");if(!await $({refresh:!0,remote:K,assertScope:Q,scopeStillCurrent:xt},V)||!xt())return;let Pt=u;u=!1,O(!0,"\u6B63\u5728\u540C\u6B65\u8D26\u6237\u2026");try{if(await M({flush:!1,discardDrafts:Pt,keepVisual:!0}),!xt())return;await U(V)}finally{d&&(O(!1),i?.dataset.providerVisualDetached==="1"&&!s&&(delete i.dataset.providerVisualDetached,i.innerHTML=e.mode==="server"?'<div class="tt-empty">\u5F53\u524D\u4E0A\u4E0B\u6587\u5DF2\u53D8\u5316\uFF0C\u8BF7\u540C\u6B65\u8D26\u6237\u6216\u7A0D\u5019\u2026</div>':"",e.mode==="local"&&T(V)&&await A()))}})),p.querySelector("[data-provider-import]")?.addEventListener("click",()=>void L(Z)),p.querySelector("[data-import-copy-conflicts]")?.addEventListener("click",()=>{c(W)&&L(V=>Z(V,W))}),p.querySelector("[data-provider-copy]")?.addEventListener("click",()=>void kt(t.host.document,{signal:w.signal,layerClass:"tt-oracle-persona-layer",title:"\u672A\u4FDD\u5B58\u7684\u8D26\u6237\u5185\u5BB9",message:"\u8BF7\u590D\u5236\u4FDD\u7559\uFF1B\u540C\u6B65\u4E0D\u4F1A\u81EA\u52A8\u8986\u76D6\u8FDC\u7AEF\u3002",content:JSON.stringify(e.remote?.exportPending(),null,2)})),p.querySelector("[data-advisor-recover]").onclick=()=>{let V=Ct(t,e.remote,r.recoveryDomain).list();kt(t.host.document,{signal:w.signal,layerClass:"tt-oracle-persona-layer",title:"\u672A\u4FDD\u5B58\u8349\u7A3F\u4E0E\u56DE\u590D",message:"\u4EC5\u4F9B\u67E5\u770B\u548C\u590D\u5236\uFF0C\u4FDD\u7559\u539F\u5F52\u5C5E\u3002",content:V.length?JSON.stringify(V,null,2):"\u5F53\u524D\u8D26\u6237\u6CA1\u6709\u6682\u5B58\u5185\u5BB9\u3002"})},p.querySelector("[data-provider-recovery]")?.addEventListener("click",()=>void kt(t.host.document,{signal:w.signal,layerClass:"tt-oracle-persona-layer",title:"\u4E0A\u4E2A\u804A\u5929\u672A\u4FDD\u5B58\u5185\u5BB9",message:"\u53EA\u4F9B\u590D\u5236\uFF1B\u4E0D\u4F1A\u5199\u5165\u5F53\u524D\u804A\u5929\u3002",content:JSON.stringify(e.remote?.recovery,null,2)})),r.bindExtraMenu?.({header:p,run:L,leaveForAction:$,boundContext:b,detach:M,mountBody:A,isAlive:l(()=>d,"isAlive"),manager:e}),p.querySelectorAll("[data-import-conflict]").forEach(V=>V.onclick=()=>void L(async K=>{if(!c(W)||!await $({},K)||!T(K)||!c(W))return;let ot=e.remote,nt=Number(V.dataset.importConflict),Q=W.conflicts[nt];Q&&(await kt(t.host.document,{signal:K,layerClass:"tt-oracle-persona-layer",title:Q.name,message:"\u4E0A\u65B9\u4E3A\u672C\u673A\u5F85\u590D\u5236\u5185\u5BB9\uFF0C\u4E0B\u65B9\u4E3A\u8D26\u6237\u5F53\u524D\u5185\u5BB9\u3002\u5173\u95ED\u540E\u53EF\u660E\u786E\u9009\u62E9\uFF0C\u672A\u81EA\u52A8\u8986\u76D6\u3002",content:`\u672C\u673A
`+JSON.stringify(Q.payload,null,2)+`

\u8D26\u6237
`+JSON.stringify(Q.snapshot.payload,null,2)}),!(K.aborted||!d)&&await bt(t.host.document,{signal:K,layerClass:"tt-oracle-persona-layer",title:"\u91C7\u7528\u672C\u673A\u4E1A\u52A1\u5185\u5BB9\uFF1F",message:"\u4EC5\u66FF\u6362\u8FD9\u6761\u4E1A\u52A1\u8BB0\u5F55\uFF1B\u4F7F\u7528\u521A\u624D\u5C55\u793A\u7684\u8D26\u6237 Revision \u6821\u9A8C\uFF0C\u671F\u95F4\u6709\u53D8\u5316\u4ECD\u4F1A\u51B2\u7A81\u3002\u53D6\u6D88\u5219\u4FDD\u7559\u8D26\u6237\u5185\u5BB9\u3002",confirmText:"\u91C7\u7528\u672C\u673A\u5185\u5BB9",danger:!0})&&(!T(K)||!c(W)||(await r.resolveImport(ot,W,nt),T(K)&&(await M(),await U(K)))))}))}l(C,"renderHeader");async function L(z){if(P()||!d)return;let S=w.signal;n=!0,C();try{await z(S)}catch(B){T(S)&&(t.notifications.error(Tt(B)||B.message||String(B)),s||await A())}finally{n=!1,C(),F()}}l(L,"run");function F(){k!=="ready"||P()||!d||!N()||(k=null,L(()=>A()))}l(F,"mountReadyChat");async function $({refresh:z=!1,remote:S=null,assertScope:B=null,scopeStillCurrent:W=null}={},G=w.signal){u=!1;let H=S??(e.mode==="server"?e.remote:null),it=e.chatEpoch,tt=t.tavernApi?.getCurrentChatId?.(),at=B??(H?.ready&&!H.invalidated&&H.identity&&typeof e.captureScope=="function"?e.captureScope():null),et=W??(()=>T(G)&&e.chatEpoch===it&&tt===t.tavernApi?.getCurrentChatId?.()&&(!H||e.remote===H));if(e.busy?.()||s?.hasActiveBackgroundWork())return t.notifications.warning("\u8BF7\u5148\u505C\u6B62\u5E76\u7B49\u5F85\u5F53\u524D\u751F\u6210\u7ED3\u675F\uFF0C\u518D\u5207\u6362\u6216\u540C\u6B65\u6570\u636E\u6E90"),!1;if(s?.beforeLeave){if(!await s.beforeLeave({refresh:z}))return!1}else if(r.beforeLeave&&!await r.beforeLeave({signal:G,refresh:z}))return!1;if(!et())return!1;if(e.mode==="server"&&H){let Mt=await H.settleConfirmedBeforeLeave?.({signal:G,refresh:z,assertScope:at});if(!et())return!1;for(let ct of Mt?.warnings||[])t.notifications.warning(ct);if(!z&&!H.error&&(H.pending?.size||H.hasPendingSettings?.())){try{await e.flush()}catch{return t.notifications.warning("\u8D26\u6237\u8349\u7A3F\u5C1A\u672A\u4FDD\u5B58\uFF0C\u8BF7\u5148\u590D\u5236\u5E76\u540C\u6B65\u5904\u7406"),!1}if(!et())return!1}if((typeof H.hasDiscardablePending=="function"?H.hasDiscardablePending():!!(H.error||H.pending?.size||H.hasPendingSettings?.()))&&(z||H.error)){H.pauseAutoSaveTimers?.();let ct=!1;try{return ct=!!await bt(t.host.document,{signal:G,layerClass:"tt-oracle-persona-layer",title:"\u79BB\u5F00\u672A\u4FDD\u5B58\u7684\u8D26\u6237\u8349\u7A3F\uFF1F",message:"\u5C06\u653E\u5F03\u5C1A\u672A\u4FDD\u5B58\u5230\u8D26\u6237\u7684\u5185\u5B58\u8349\u7A3F\u3002\u8BF7\u5148\u4F7F\u7528\u201C\u67E5\u770B\u672A\u4FDD\u5B58\u5185\u5BB9\u201D\u590D\u5236\uFF1B\u672C\u673A Local \u539F\u6570\u636E\u4FDD\u6301\u4E0D\u53D8\u3002",confirmText:z?"\u653E\u5F03\u8349\u7A3F\u5E76\u540C\u6B65":"\u653E\u5F03\u8349\u7A3F\u5E76\u5207\u6362",danger:!0}),ct&&et()?(H.discardUnsentPending?.(),u=!0,!0):!1}finally{(!ct||!et())&&H.resumeAutoSaveTimers?.()}}}return et()}l($,"leaveForAction");async function M({flush:z=!0,discardDrafts:S=!1,keepVisual:B=!1}={}){s?.unmount({discardDrafts:S}),s=null,r.onDetach?.(),i&&(B?i.dataset.providerVisualDetached="1":(delete i.dataset.providerVisualDetached,i.innerHTML="")),z&&!e.remote?.error&&await e.flush()}l(M,"detach");async function A(){if(!d)return;if(j&&O(!1),i&&delete i.dataset.providerVisualDetached,e.mode==="server"&&(!e.remote?.ready||!e.remote?.identity||e.remote.error||e.remote.chatError||e.remote.workbenchError)){i.innerHTML='<div class="tt-error">\u8D26\u6237\u6570\u636E\u6682\u4E0D\u53EF\u7528\u3002\u8BF7\u70B9\u51FB\u4E0A\u65B9 \u27F3 \u540C\u6B65\u8D26\u6237\uFF0C\u6216\u5207\u6362\u5230\u300C\u672C\u673A\u300D\u3002</div>';return}if(e.mode==="server"&&e.remote.workbenchReady?.()===!1){i.innerHTML='<div class="tt-empty">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u804A\u5929\u2026</div>';return}if(k=null,e.mode==="server"&&e.remote.settingsDocument.snapshot.payload===null){i.innerHTML=`<div class="tt-empty"><p>${g(r.emptySettingsPrompt)}</p><button data-provider-defaults>\u4F7F\u7528\u8D26\u6237\u9ED8\u8BA4</button></div>`,i.querySelector("[data-provider-defaults]").onclick=()=>void L(async()=>{let S=e.remote;r.queueDefaultDocuments(S),await S.flush(),await A()});return}s=o(b());let z=s;await z.mount(i),s===z&&d&&await e.flush()}l(A,"mountBody");async function U(z){if(!T(z))return;m?.interrupted&&(m=null);let S=m;if(await e.open(),!!T(z)){if(S){let B=await r.refreshImport(e.remote,S);if(!T(z))return;m=B}await e.refreshRuntime(),T(z)&&await A()}}l(U,"reopenReport");async function Z(z,S=null){if(!await $({},z)||!T(z)||S&&!c(S))return;let B=e.remote,W=B.generation;B.assertChat();let G=r.localChatKeys(t.storage),H=B.identity,it=typeof r.defaultChatKey=="function"?r.defaultChatKey(G,H):G.includes(H.chat)?H.chat:"",tt=await ht(t.host.document,{signal:z,layerClass:"tt-oracle-persona-layer",title:r.migrateDialog.title,fields:[{label:`\u590D\u5236\u5230 ${H.kind==="group"?"\u7FA4\u7EC4":"\u89D2\u8272"} ${H.owner} / ${H.chat}\u3002\u8F93\u5165\u672C\u673A\u804A\u5929\u952E\uFF08${r.migrateDialog.emptyLabel}\uFF09\u3002\u53EF\u9009\uFF1A${G.join("\u3001")||"\u65E0"}`,value:it||""}]});if(!tt||!d||z.aborted)return;let at=tt[0].trim();if(at&&!await bt(t.host.document,{signal:z,layerClass:"tt-oracle-persona-layer",title:"\u786E\u8BA4\u804A\u5929\u5F52\u5C5E",message:r.migrateDialog.confirmMessage(at,H),confirmText:"\u786E\u8BA4\u5F52\u5C5E\u5E76\u590D\u5236"})||!T(z)||(await M(),!T(z)))return;if(e.remote!==B||B.generation!==W)throw Error("CONTEXT_CHANGED");e.clearRuntime();let et=await r.importLocal(B,at,{copyThreads:!!S});T(z)&&(m=et,await U(z))}l(Z,"migrate");function J({includeMissingChat:z=!1}={}){let S=e.remote;return e.mode==="server"&&(e.openFlight||e.chatFlight||e.upgradeFlight||!S?.ready||S.loading||S.workbenchReady?.()===!1||z&&(!S.identity||!S.index))}l(J,"needsServerPrepare");async function _({forceEnsure:z=!1}={}){z||J()?(i&&delete i.dataset.providerVisualDetached,i.innerHTML=e.remote?.ready?'<div class="tt-empty">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u804A\u5929\u2026</div>':'<div class="tt-empty">\u6B63\u5728\u8FDE\u63A5\u8D26\u6237\u2026</div>',await L(async()=>{try{await e.ensureOpen()}catch(S){e.remote&&!e.remote.error&&!e.remote.chatError&&!e.remote.workbenchError&&(e.remote.ready&&e.remote.storyLoaded===!0&&typeof e.remote.upgradeToFull=="function"?e.remote.workbenchError=S?.message||String(S):e.remote.chatError=S?.message||String(S))}await A()})):(await A(),C())}l(_,"ensureAndMountBody");function X(){if(!d||!N()||e.mode!=="server"||P())return;if(k==="deferred"||k==="loading"){let B=k==="deferred";k=null,_({forceEnsure:B});return}let z=e.remote,S=!!(z?.error||z?.chatError||z?.workbenchError);!s&&!S&&J({includeMissingChat:!0})&&_({forceEnsure:!0})}return l(X,"resumeVisibleWorkbench"),{hasActiveBackgroundWork:l(()=>P()||!!s?.hasActiveBackgroundWork(),"hasActiveBackgroundWork"),async mount(z){a=z,d=!0,a.classList.add("tt-advisor-provider-host"),a.innerHTML='<header class="tt-advisor-provider"></header><section class="tt-advisor-provider-body"></section>',p=a.querySelector(".tt-advisor-provider"),i=a.querySelector(".tt-advisor-provider-body"),y=e.subscribe(S=>{S==="chat-changing"&&d&&(I(),m=null,k=N()?"loading":"deferred",s?.unmount(),s=null,i&&delete i.dataset.providerVisualDetached,i.innerHTML='<div class="tt-empty">\u6B63\u5728\u8BFB\u53D6\u5F53\u524D\u804A\u5929\u2026</div>'),S==="error"&&k&&d&&N()&&(i&&delete i.dataset.providerVisualDetached,i.innerHTML='<div class="tt-error">\u5F53\u524D\u804A\u5929\u6570\u636E\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u8BD5\u540C\u6B65\u8D26\u6237\u6216\u91CD\u65B0\u6253\u5F00\u5DF2\u4FDD\u5B58\u7684\u804A\u5929\u3002</div>'),S==="ready"&&k&&k!=="deferred"&&d&&N()&&e.remote?.workbenchReady?.()!==!1&&(k="ready"),S==="invalidated"&&d&&(I(),m=null,k=null,s?.unmount(),s=null,r.onInvalidate?.(),i&&delete i.dataset.providerVisualDetached,i.innerHTML='<div class="tt-error">\u8D26\u6237 Context \u5DF2\u53D8\u5316\uFF0C\u65E7\u89C6\u56FE\u5DF2\u5173\u95ED\uFF0C\u8BF7\u540C\u6B65\u8D26\u6237\u3002</div>'),k==="ready"&&d&&N()&&F(),C()},{isVisible:N}),h=t.bus?.on?.("shell:opened",()=>void X())||null,f=Xt(t,r.recoveryDomain,()=>{d&&C()}),C(),await _()},beforeLeave:l(()=>s?.beforeLeave?s.beforeLeave():r.beforeLeave?r.beforeLeave({signal:w.signal}):!0,"beforeLeave"),unmount(){d=!1,O(!1),I(),y?.(),h?.(),h=null,f?.(),f=null,s?.unmount(),s=null,r.onUnmount?.(),a?.classList.remove("tt-advisor-provider-host"),r.flushOnUnmount&&e.mode==="server"&&(e.remote?.pending?.size||e.remote?.hasPendingSettings?.())&&!e.remote.error&&e.flush().catch(()=>{})}}}l(ur,"wrapOracleProviderApp");export{po as a,lo as b,mo as c,xo as d,go as e,vo as f,bo as g,Be as h,wo as i,xe as j,Ao as k,To as l,Mo as m,Po as n,dt as o,Ht as p,We as q,Ro as r,Ue as s,Do as t,No as u,to as v,ro as w,ue as x,Ko as y,ur as z,dr as A};
