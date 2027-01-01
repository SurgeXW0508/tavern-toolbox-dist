import{c as H,e as J,f as K,g as Q,j as W,k as G,l as X,p as Z,r as Y,x as M,z as O}from"./chunk-N35B6MFC.js";import{a as ee,b as te,c as $,d as se}from"./chunk-46KH4L62.js";import{g as P}from"./chunk-ZHOXOH64.js";import{h as V}from"./chunk-RN5N2CQU.js";import{b as u,d as L}from"./chunk-R27DIDL5.js";import{a as o,b as U}from"./chunk-56LVAL7P.js";import{a as l}from"./chunk-C5J664ED.js";function q(){let t=new Map;return{get:l((e,a)=>structuredClone(t.has(e)?t.get(e):a),"get"),set:l((e,a)=>(t.set(e,structuredClone(a)),!0),"set"),keys:l(e=>[...t.keys()].filter(a=>a.startsWith(e)),"keys")}}l(q,"memoryStorage");function N(t){let e=J(t),a=l(i=>i.id.trim()===i.id&&!/[\x00-\x1f\x7f/\\]/.test(i.id)&&![".","..","constructor","prototype","__proto__"].includes(i.id),"valid"),s=new Set(e.filter(a).map(i=>i.id));return e.map((i,n)=>{if(a(i))return i;let c="genesis-quick-legacy-"+n;for(;s.has(c);)c+="-copy";return{...i,id:c}})}l(N,"accountCommands");function j(t){let e=Z(t);for(let a of e.profiles)a.nodes=a.nodes.filter(s=>s.source!=="current-input");return e.profiles.some(a=>a.id===e.activeProfileId)||(e.activeProfileId=null,e.sendMode="app-only"),e}l(j,"accountProfiles");function ke(t){let e=new H(t).list(),a=new Y(t),s=new Q(t,{getAppIds:l(()=>e.map(n=>n.id),"getAppIds")}),i=new M(t).read();return{apps:e.map(n=>({app:n,quickCommands:N(s.list(n.id,{persist:!1}))})),templates:new W(t).list().map(n=>({...n,app:{...n.app,connectionId:null},...n.quickCommands?{quickCommands:N(n.quickCommands)}:{}})),favorites:new X(t).list().map(n=>G({...n,updatedAt:Math.max(n.createdAt,n.updatedAt)})),profiles:t.get(a.key,null)||t.get(a.legacyKey,null)?j(a.read({persist:!1})):null,library:i.order.length||i.categoryOrder.length?i:null}}l(ke,"localAssets");var _=l((t,e)=>{let{createdAt:a,updatedAt:s,...i}=t==="apps"?e.app:e;return $(t==="apps"?{...e,app:i}:i)},"equality");function oe(t,e,a){return t==="apps"?{...e,app:{...e.app,id:a}}:{...e,id:a}}l(oe,"withAssetId");async function le(t,e,a,{copies:s=!1,skipIdentity:i=!1}={}){let n=te(e,a),c=n,p=a;for(;;){let r=await t.read(e,c);if(r.status==="missing")return await t.write(e,c,p,r,{skipIdentity:i}),{id:c,state:"copied"};if(r.status==="active"&&_(e,r.payload)===_(e,p))return t.rows(e).some(f=>f.id===c)||await t.linkExisting(e,c,r.payload),{id:c,state:"same"};if(r.status==="active"&&!s)return{id:null,state:"conflict"};c="genesis-copy-"+(await se($([n,c,_(e,a)]))).slice(0,36),p=oe(e,a,c)}}l(le,"copyAsset");async function re(t,e,a,s){if(e.profiles?.profiles.length){let i=a.profiles,n=i.payload?structuredClone(i.payload):structuredClone(e.profiles);if(i.payload)for(let c of e.profiles.profiles){let p=n.profiles.find(r=>r.id===c.id);!p&&n.profiles.length<30?n.profiles.push(c):(!p||$(p)!==$(c))&&s.skipped.push("\u4EBA\u683C \xB7 "+c.name)}$(n)!==$(i.payload)&&(await t.commitDocument("profiles",{...n,updatedAt:Date.now()},i),s.documents+=1)}if(e.library){let i=a.library,n=new M(q());i.payload&&n.write(i.payload);let c=n.planImportLibrary(e.library);$(c.state)!==$(i.payload)&&(await t.commitDocument("library",c.state,i),s.documents+=1)}}l(re,"mergeDocuments");async function Se(t,e,a,{bindings:s,validateConnection:i,copies:n,onProgress:c}){if(await t.verify(),t.getLocal("pending"))throw Error("GENESIS_PENDING");if((await Promise.all([t.document("catalog",!0),t.document("profiles",!0),t.document("library",!0)])).some((f,v)=>f.revision!==[a.catalog,a.profiles,a.library][v].revision||f.contextId!==a.catalog.contextId)||a.pristine&&await t.hasRecordedAssets())throw Error("REVISION_CONFLICT");let r={copied:0,same:0,documents:0,skipped:[]},d=t.getLocal("app-map")||{};try{for(let f of["apps","templates","favorites"])for(let v of e[f]){let m=v,h=v.app?.name??v.title;if(f==="apps"){let k=v.app.connectionId;if(k&&!s.has(v.app.id)&&!ee(k)){r.skipped.push(h+" \xB7 \u4ECD\u7ED1\u5B9A\u672C\u673A\u8FDE\u63A5");continue}let R=s.has(v.app.id)?s.get(v.app.id):k;if(R&&!i(R)){r.skipped.push(h+" \xB7 \u5171\u4EAB\u8FDE\u63A5\u4E0D\u53EF\u7528");continue}let{genesisImportBackup:w,...B}=v.app.extensions;if(w){let b=Object.hasOwn(d,w.targetAppId)?d[w.targetAppId]:null;b&&(B.genesisImportBackup={...w,targetAppId:b})}m={...v,app:P({...v.app,connectionId:R,extensions:B})}}else if(f==="favorites"){let{appId:k}=v.source;k&&Object.hasOwn(d,k)&&(m={...v,source:{...v.source,appId:d[k]}})}t.assertReady();let D=await le(t,f,m,{copies:n,skipIdentity:!0});D.id?(r[D.state]+=1,f==="apps"&&(d[v.app.id]=D.id,t.setLocal("app-map",d))):r.skipped.push(h+" \xB7 \u540C ID \u7684\u8D26\u6237\u7248\u672C\u5DF2\u4FDD\u7559"),c(r)}return await re(t,e,a,r),r}finally{c(r)}}l(Se,"applyMigration");var pe={CONTEXT_CHANGED:"\u8D26\u6237\u6216\u670D\u52A1\u7AEF\u4F1A\u8BDD\u5DF2\u53D8\u5316\u3002\u91CD\u65B0\u540C\u6B65\u540E\u53EF\u7EE7\u7EED\u3002",REVISION_CONFLICT:"\u53E6\u4E00\u53F0\u8BBE\u5907\u5DF2\u4FDD\u5B58\u66F4\u6539\u3002\u5F53\u524D\u8349\u7A3F\u4FDD\u7559\uFF0C\u8BF7\u540C\u6B65\u5E76\u67E5\u770B\u6700\u65B0\u7248\u672C\u3002",GENESIS_PENDING:"\u6709\u4E00\u7B14\u4FDD\u5B58\u7ED3\u679C\u5F85\u786E\u8BA4\u3002\u8BF7\u5148\u91CD\u65B0\u540C\u6B65\u3002",DOCUMENT_TOO_LARGE:"\u5171\u4EAB\u6587\u6863\u8D85\u8FC7\u5BB9\u91CF\u4E0A\u9650\u3002\u5F53\u524D\u8349\u7A3F\u4FDD\u7559\u3002",RECORD_TOO_LARGE:"\u8D44\u6599\u6B63\u6587\u8D85\u8FC7\u5BB9\u91CF\u4E0A\u9650\u3002\u5F53\u524D\u8349\u7A3F\u4FDD\u7559\u3002",RECORD_COLLECTION_FULL:"\u8FD9\u7C7B\u8D26\u6237\u8D44\u6599\u5DF2\u8FBE\u5230\u5BB9\u91CF\u4E0A\u9650\u3002\u5F53\u524D\u8349\u7A3F\u4FDD\u7559\u3002",SERVER_UNAVAILABLE:"\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5\u670D\u52A1\u7AEF\u3002\u8BF7\u91CD\u65B0\u540C\u6B65\u786E\u8BA4\u72B6\u6001\u3002"},de=l(t=>pe[t.message]||t.message||String(t),"errorText"),y=l((t,e="")=>"draft:"+t+":"+encodeURIComponent(e),"draftKey"),ae=l(t=>Math.max(Date.now(),(t??0)+1),"timestamp"),qe=l(()=>({createdAt:Date.now(),updatedAt:Date.now()}),"stamp"),ge=l((t,e=ae(t.updatedAt))=>G({...t,updatedAt:e}),"favoritePayload"),ue=l((t,e,a=ae(t.updatedAt))=>({app:P({...t,updatedAt:a}),quickCommands:N(K(e))}),"appPayload");function ie(t,e,a){let s=e==="apps"?"new-app-id":e==="favorites"?"new-favorite-id":null;s&&t.getLocal(s)===a&&t.setLocal(s,null)}l(ie,"clearNewDraftId");function z(t,e,a){t.setLocal(y(e,a),null),e==="apps"&&t.setLocal(y("commands",a),null),ie(t,e,a)}l(z,"clearRecordDraft");function me(t,e,a){let{kind:s,id:i,revision:n}=e,c=t.getLocal(y(s,i));if(s==="favorites")return c?.value&&c.revision===n&&$(ge(c.value,a.updatedAt))===$(a);if(s!=="apps")return!1;let p=t.getLocal(y("commands",i));if(!c?.pendingDraft&&!p||c?.pendingDraft&&c.revision!==n||p&&p.revision!==n)return!1;try{return $(ue(c?.pendingDraft??a.app,p?.value??a.quickCommands,a.app.updatedAt))===$(a)}catch{return!1}}l(me,"matchesSavedDraft");function fe(t){let e=`tt-leave-title-${U().slice(-6)}`;return V(t,{layerClass:"tt-confirm-layer tt-genesis-leave-layer",scrollSelector:".tt-dialog-body",cancelValue:"stay",html:`<div class="tt-dialog tt-dialog-structured tt-confirm-dialog tt-genesis-leave-dialog" role="dialog" aria-modal="true" aria-labelledby="${e}">
      <div class="tt-confirm-ic is-warn" aria-hidden="true">${u("alert")}</div>
      <h3 id="${e}">\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539</h3>
      <div class="tt-dialog-body"><p>\u5F53\u524D\u4FEE\u6539\u5C1A\u672A\u540C\u6B65\u5230\u8D26\u6237\u3002\u4F60\u53EF\u4EE5\u4FDD\u7559\u672C\u673A\u8349\u7A3F\u4E0B\u6B21\u7EE7\u7EED\uFF0C\u6216\u76F4\u63A5\u653E\u5F03\u672C\u6B21\u4FEE\u6539\u3002</p></div>
      <div class="tt-dialog-actions tt-confirm-actions tt-genesis-leave-actions">
        <button type="button" data-cancel>\u7EE7\u7EED\u7F16\u8F91</button>
        <button type="button" class="tt-genesis-leave-discard" data-discard>\u653E\u5F03\u5E76\u79BB\u5F00</button>
        <button type="button" class="primary" data-confirm>\u4FDD\u7559\u8349\u7A3F\u79BB\u5F00</button>
      </div>
    </div>`,setup:l(({overlay:a,close:s})=>{a.querySelector("[data-discard]").onclick=()=>s("discard"),a.querySelector("[data-confirm]").onclick=()=>s("keep"),a.querySelector("[data-confirm]")?.focus?.({preventScroll:!0})},"setup")})}l(fe,"openLeaveDraftDialog");function je({context:t,state:e,isCurrent:a,updateProfileRecipe:s,openRecord:i,resetDetail:n}){let{document:c}=t.host,p=null,r=l(()=>!!(e.libraryRepo&&e.libraryBase&&$(e.libraryRepo.read())!==$(e.libraryBase.payload||new M(q()).read())),"libraryDirty"),d=l(()=>e.page==="profiles"&&e.profileDraft?$(e.profileDraft)!==$(e.profileBase.payload||j({updatedAt:e.profileDraft.updatedAt})):e.page==="library"&&r(),"documentDirty"),f=l(()=>!!(e.editor?.session?.dirty||e.detail?.favoriteDirty||d()||e.libraryController?.hasDirtyDraft?.()),"isDirty");function v(b,S,I){let x=y(b,S);return{get:l(()=>{let A=e.provider.getLocal(x)||{};return A.pendingDraft&&A.revision!==I()?{...A,saveStatus:"conflict",saveError:"\u8FDC\u7AEF\u7248\u672C\u5DF2\u53D8\u5316\u3002\u8349\u7A3F\u53EF\u590D\u5236\uFF0C\u91CD\u65B0\u8F7D\u5165\u5C06\u6253\u5F00\u6700\u65B0\u7248\u672C\u3002"}:A},"get"),save:l((A,C)=>{let E=e.provider.getLocal(x);e.provider.setLocal(x,{...C,revision:C.pendingDraft&&E?.pendingDraft&&E.revision!==I()?E.revision:I()})},"save")}}l(v,"uiRepository");function m({strict:b=!1}={}){if(e.provider&&(e.editor?.persistUi({strict:b}),e.detail?.commandsDirty&&e.provider.setLocal(y("commands",e.detail.id),{value:e.detail.commands,revision:e.detail.commandsBase}),e.detail?.favoriteDirty&&e.provider.setLocal(y("favorites",e.detail.id),{revision:e.detail.favoriteBase,value:e.detail.favorite}),e.page==="profiles"&&e.profileDraft&&s(),e.page==="profiles"&&e.profileDraft&&d()&&e.provider.setLocal(y("profiles"),{revision:e.profileBase.revision,value:e.profileDraft,id:e.selectedProfile}),e.libraryRepo&&e.libraryBase)){let S=e.provider.getLocal(y("library")),I=e.libraryController?.view||null,x=I?e.libraryController.hasDirtyEditDraft?.()?I.editDraft:null:S?.editDraft||null,A=I?e.libraryController.hasDirtySetDraft?.()?I.setDraft:null:S?.setDraft||null,C=r()||x||A?{revision:e.libraryBase.revision,value:e.libraryRepo.read(),editDraft:x,setDraft:A}:null;(C||S)&&e.provider.setLocal(y("library"),C)}}l(m,"persist");function h(){clearTimeout(p),p=null}l(h,"cancelPersist");function D(){clearTimeout(p),p=setTimeout(()=>{try{m()}catch(b){t.notifications.error(de(b))}},250)}l(D,"queuePersist");function k(){if(!e.provider)return;let b=e.provider.getLocal(y("library"));b&&(r()?e.provider.setLocal(y("library"),{...b,value:e.libraryRepo?e.libraryRepo.read():b.value,editDraft:null,setDraft:null}):e.provider.setLocal(y("library"),null))}l(k,"clearLibraryPendingDrafts");function R(){if(h(),e.detail?.kind==="apps"){let b=e.detail.id;e.editor&&(e.editor.session=null,e.editor.unmount({discard:!1}),e.editor=null),e.detail.commandsDirty=!1,z(e.provider,"apps",b)}else e.detail?.kind==="favorites"&&(e.detail.favoriteDirty=!1,z(e.provider,"favorites",e.detail.id));if(e.page==="profiles")e.editor&&(e.editor.session=null,e.editor.unmount({discard:!1}),e.editor=null),e.provider?.setLocal(y("profiles"),null),e.profileBase=e.profileDraft=e.selectedProfile=null,e.profileManager={open:!1,query:"",page:1};else if(e.page==="library")e.provider?.setLocal(y("library"),null),e.libraryController?.close(),e.libraryRepo=e.libraryController=e.libraryBase=null;else if(e.libraryController?.hasDirtyDraft?.())if(e.libraryController.view&&(e.libraryController.view.editDraft=null,e.libraryController.view.setDraft=null),!r())e.provider?.setLocal(y("library"),null);else{let b=e.provider?.getLocal(y("library"));b&&e.provider.setLocal(y("library"),{...b,editDraft:null,setDraft:null})}}l(R,"discardCurrentDraft");async function w(){if(e.studio?.prepareToLeave()===!1)return!1;if(!f())return!0;let b=await fe(c);return!e.root||b==="stay"?!1:b==="discard"?(R(),!0):(m({strict:!0}),!0)}l(w,"leave");async function B(b){let{status:S,intent:I,record:x}=await b.reconcile()||{};if(!a(b)||!I)return;if(S==="retry"){e.notice="\u4E0A\u6B21\u64CD\u4F5C\u5C1A\u672A\u63D0\u4EA4\u3002\u53EF\u7528\u4FDD\u7559\u7684\u8349\u7A3F\u91CD\u8BD5\u3002";return}let{kind:A,id:C}=I,E=e.detail?.kind===A&&e.detail.id===C;E&&(m(),n()),S==="saved"&&x.status==="active"&&me(b,I,x.payload)?z(b,A,C):x.status!=="missing"&&ie(b,A,C),E&&x.status==="active"&&await i(A,C,x),e.notice=S==="changed"?"\u5DF2\u5BF9\u9F50\u8D26\u6237\u6700\u65B0\u72B6\u6001\u3002\u53EF\u67E5\u770B\u4FDD\u7559\u7684\u8349\u7A3F\u3002":x.status==="deleted"?"\u5DF2\u786E\u8BA4\u8D26\u6237\u8D44\u6599\u5DF2\u5220\u9664":"\u5DF2\u786E\u8BA4\u5E76\u540C\u6B65\u4E0A\u6B21\u4FDD\u5B58",E&&f()&&(e.notice+="\u3002\u540E\u7EED\u7F16\u8F91\u4ECD\u4FDD\u7559\u5728\u672C\u673A\u3002")}return l(B,"reconcileRecord"),{libraryDirty:r,documentDirty:d,isDirty:f,uiRepository:v,persist:m,queuePersist:D,cancelPersist:h,clearLibraryPendingDrafts:k,discardCurrentDraft:R,leave:w,reconcileRecord:B}}l(je,"createDraftCoordinator");var Je={apps:"App",templates:"\u6211\u7684\u6A21\u677F",favorites:"\u56DE\u590D\u6536\u85CF",profiles:"\u5DE5\u574A\u4EBA\u683C",library:"\u8282\u70B9\u5E93"},g=l((t,e,a="")=>`<button type="button" data-genesis-account="${t}" ${a}>${e}</button>`,"button"),T=l((t,e)=>t.map(({id:a,name:s})=>`<option value="${o(a)}" ${e===a?"selected":""}>${o(s)}</option>`).join(""),"options");function ve(t){let e=String(t||"").trim().replace(/^#/,""),a=e.length===3?e.split("").map(c=>c+c).join(""):e;if(!/^[0-9a-f]{6}$/i.test(a))return"#fff";let s=parseInt(a.slice(0,2),16)/255,i=parseInt(a.slice(2,4),16)/255,n=parseInt(a.slice(4,6),16)/255;return .2126*s+.7152*i+.0722*n>.62?"#181c24":"#fff"}l(ve,"accentOnColor");var ce=Object.freeze({text:"\u7EAF\u6587\u672C",markdown:"Markdown",card:"\u5361\u7247","ai-html":"HTML"});function ne(t){let e=[];return t.nodeCount!=null&&e.push(`${t.nodeCount} \u8282\u70B9`),t.outputMode&&e.push(ce[t.outputMode]||t.outputMode),e.join(" \xB7 ")||"\u6253\u5F00\u914D\u7F6E\u6216\u5DE5\u4F5C\u5BA4"}l(ne,"formatAppMeta");function Ke(t,e,{hasDraftNewApp:a=!1}={}){let s=t.map(n=>{let c=n.accent||"#7a62c7",p=n.icon||n.presentation?.icon,r=e===n.id;return`<article class="tt-genesis-home-app tt-genesis-acc-app" data-id="${o(n.id)}" style="--genesis-app-accent:${o(c)};--genesis-accent:${o(c)};--genesis-on-accent:${ve(c)}"${r?' aria-current="page"':""}>
      <button type="button" class="tt-genesis-acc-app-main" data-genesis-account="open-studio" data-id="${o(n.id)}" title="\u8FDB\u5165\u300C${o(n.name)}\u300D\u5DE5\u4F5C\u5BA4">
        <div class="tt-genesis-acc-app-top">
          <span class="tt-genesis-home-icon-wrap">${O(p,c)}</span>
          <strong class="tt-genesis-acc-app-name">${o(n.name)}</strong>
          ${n.importBackup?'<i class="tt-genesis-acc-app-badge">\u5907\u4EFD</i>':""}
        </div>
        <small class="tt-genesis-acc-app-desc">${o(n.description||"\u70B9\u51FB\u76F4\u63A5\u8FDB\u5165\u521B\u4F5C\u5DE5\u4F5C\u5BA4")}</small>
      </button>
      <button type="button" class="tt-genesis-acc-app-edit" data-genesis-account="open" data-id="${o(n.id)}" aria-label="\u7F16\u8F91 ${o(n.name)}" title="\u914D\u7F6E\u914D\u65B9\u4E0E\u5FEB\u6377\u56DE\u590D">${u("edit","tt-g-ic")}</button>
    </article>`}).join(""),i=`<button type="button" class="tt-genesis-home-app create tt-genesis-acc-app" data-genesis-account="create-app">
    <div class="tt-genesis-acc-app-top">
      <span class="tt-genesis-home-icon-wrap"><span class="tt-genesis-app-icon">${L({type:"builtin",value:"plus"})}</span></span>
      <strong class="tt-genesis-acc-app-name">\u65B0\u5EFA App</strong>
    </div>
    <small class="tt-genesis-acc-app-desc">${a?"\u7EE7\u7EED\u672A\u4FDD\u5B58\u8349\u7A3F":"\u4ECE\u6A21\u677F\u6216\u7A7A\u767D\u5F00\u59CB"}</small>
  </button>`;return s+i}l(Ke,"renderHomeApps");function Qe(t,e,a){if(!e.length){let s=t==="templates"?{icon:"palette",title:"\u8FD8\u6CA1\u6709\u8D26\u6237\u6A21\u677F",desc:"\u6253\u5F00\u4EFB\u610F App \u540E\u53EF\u5C06\u5176\u4FDD\u5B58\u4E3A\u72EC\u7ACB\u6A21\u677F\uFF0C\u8DE8\u8BBE\u5907\u590D\u7528\u3002"}:t==="favorites"?{icon:"heart",title:"\u8FD8\u6CA1\u6709\u56DE\u590D\u6536\u85CF",desc:"\u5728\u5DE5\u4F5C\u5BA4\u56DE\u590D\u53F3\u4E0A\u89D2\u70B9\u51FB\u6536\u85CF\uFF0C\u6216\u76F4\u63A5\u65B0\u5EFA\u4E00\u6761\u6536\u85CF\u3002"}:{icon:"sparkles",title:"\u6682\u65E0\u8D44\u6599",desc:"\u8FD9\u91CC\u8FD8\u6CA1\u6709\u5DF2\u540C\u6B65\u7684\u8D26\u6237\u8D44\u4EA7\u3002"};return`<div class="tt-genesis-account-empty">
      <span class="tt-genesis-account-empty-ic">${L({type:"builtin",value:s.icon})}</span>
      <strong>${s.title}</strong>
      <small>${s.desc}</small>
    </div>`}return t==="templates"?e.map(s=>{let i=s.accent||s.presentation?.accent||"#7a62c7",n=`${ne(s)}${s.importBackup?" \xB7 \u914D\u65B9\u5907\u4EFD":""}`;return`<article class="tt-genesis-account-row is-template" style="--genesis-accent:${o(i)}">
        ${g("open",`<span class="tt-genesis-account-row-ic">${L(s.icon||s.presentation?.icon)}</span><span class="tt-genesis-account-row-head"><strong>${o(s.name??s.title)}</strong>${n?`<small>${o(n)}</small>`:""}</span><span class="tt-genesis-account-row-chev" aria-hidden="true">${u("chevron-right","tt-g-ic")}</span>`,`data-id="${o(s.id)}" ${a===s.id?'aria-current="page"':""}`)}
      </article>`}).join(""):t==="favorites"?e.map(s=>{let i=s.accent||s.presentation?.accent||"#7a62c7",n=[s.source.appName,s.source.threadTitle].filter(Boolean).join(" \xB7 "),c=String(s.preview||"").replace(/\s+/g," ").trim();return`<article class="tt-genesis-account-row is-favorite" style="--genesis-accent:${o(i)}">
        ${g("open",`<span class="tt-genesis-account-row-ic is-fav">${L({type:"builtin",value:"heart"})}</span><span class="tt-genesis-account-row-body"><span class="tt-genesis-account-row-top"><strong>${o(s.title||"\u672A\u547D\u540D\u6536\u85CF")}</strong>${s.notePreview?`<em class="tt-genesis-account-row-tag">${o(s.notePreview)}</em>`:""}</span>${c?`<span class="tt-genesis-account-row-excerpt">${o(c)}</span>`:""}${n?`<small class="tt-genesis-account-row-src">${o(n)}</small>`:""}</span><span class="tt-genesis-account-row-chev" aria-hidden="true">${u("chevron-right","tt-g-ic")}</span>`,`data-id="${o(s.id)}" ${a===s.id?'aria-current="page"':""}`)}
      </article>`}).join(""):e.map(s=>{let i=s.accent||s.presentation?.accent||"#7a62c7",n=`${ne(s)}${s.importBackup?" \xB7 \u914D\u65B9\u5907\u4EFD":""}`,c=s.description;return`<article class="tt-genesis-account-row" style="--genesis-accent:${o(i)}">
      ${g("open",`<span class="tt-genesis-account-row-ic">${L(s.icon||s.presentation?.icon)}</span><span class="tt-genesis-account-row-head"><strong>${o(s.name??s.title)}</strong>${n?`<small>${o(n)}</small>`:""}</span>`,`data-id="${o(s.id)}" ${a===s.id?'aria-current="page"':""}`)}
      ${c?`<p>${o(c)}</p>`:""}
    </article>`}).join("")}l(Qe,"renderCatalog");function We({record:t,position:e=-1,total:a=0,canChange:s=!0}){let{app:i,quickCommands:n}=t.payload,c=i.accent||"#7a62c7",p=ce[i.output?.mode]||i.output?.mode||"\u6587\u672C";return`<div class="tt-genesis-editor-overlay tt-genesis-modal-overlay" data-account-modal-overlay>
    <section class="tt-genesis-editor-sheet tt-genesis-tpl-sheet" role="dialog" aria-modal="true" aria-label="${o(i.name)}" style="--genesis-accent:${o(c)}">
      <header>
        <div class="tt-genesis-modal-head-copy">
          <span class="tt-genesis-modal-ic">${O(i.icon,c)}</span>
          <div class="tt-genesis-modal-title-wrap">
            <strong>${o(i.name)}</strong>
          </div>
        </div>
        ${g("back",u("x","tt-g-ic"),'class="tt-genesis-pm-close-btn" aria-label="\u5173\u95ED" title="\u5173\u95ED"')}
      </header>
      <div class="tt-genesis-tpl-body">
        <div class="tt-genesis-tpl-chips">
          <span>${i.recipe.length} \u4E2A\u8282\u70B9</span>
          <span>${o(p)}</span>
          <span>${n?.length??0} \u6761\u5FEB\u6377\u56DE\u590D</span>
        </div>
        <p class="tt-genesis-tpl-desc">${o(i.description||"\u8FD9\u4E2A\u6A21\u677F\u6682\u65E0\u7B80\u4ECB\u3002")}</p>
      </div>
      <footer class="tt-genesis-tpl-foot">
        <div class="tt-genesis-tpl-icon-actions">
          ${g("export",u("export","tt-g-ic"),'class="tt-genesis-modal-ic-btn" aria-label="\u5BFC\u51FA\u6A21\u677F" title="\u5BFC\u51FA\u6A21\u677F"')}
          ${g("move-up",u("up","tt-g-ic"),`class="tt-genesis-modal-ic-btn" aria-label="\u4E0A\u79FB" title="\u4E0A\u79FB"${e>0?"":" disabled"}`)}
          ${g("move-down",u("down","tt-g-ic"),`class="tt-genesis-modal-ic-btn" aria-label="\u4E0B\u79FB" title="\u4E0B\u79FB"${e>=0&&e+1<a?"":" disabled"}`)}
          <span class="tt-genesis-foot-sep" aria-hidden="true"></span>
          ${g("delete",u("trash","tt-g-ic"),`class="tt-genesis-modal-ic-btn danger" aria-label="\u5220\u9664\u6A21\u677F" title="\u5220\u9664\u6A21\u677F"${s?"":" disabled"}`)}
        </div>
        ${g("template-use","\u4ECE\u6A21\u677F\u521B\u5EFA App",'class="primary tt-genesis-tpl-create-btn"')}
      </footer>
    </section>
  </div>`}l(We,"renderTemplateModal");function Xe({current:t,canChange:e=!0}){let{record:a,favorite:s}=t,i=a.status!=="active",n=t.favoriteBase!==a.revision,c=!!(i||t.favoriteEditing||n),p=c?"":"readonly",r=[s.source?.appName,s.source?.threadTitle].filter(Boolean).map(o).join(" \xB7 "),d=i?"\u65B0\u5EFA":c?"\u7F16\u8F91\u4E2D":"\u53EA\u8BFB";return`<div class="tt-genesis-editor-overlay tt-genesis-modal-overlay" data-account-modal-overlay>
    <section class="tt-genesis-editor-sheet tt-genesis-fav-sheet${c?" is-editing":" is-reading"}" role="dialog" aria-modal="true" aria-label="${o(i?"\u65B0\u5EFA\u6536\u85CF":s.title||"\u56DE\u590D\u6536\u85CF")}">
      <header>
        <div class="tt-genesis-modal-head-copy">
          <span class="tt-genesis-account-row-ic is-fav">${L({type:"builtin",value:"heart"})}</span>
          <div class="tt-genesis-modal-title-wrap">
            <span class="tt-genesis-fav-head-line">
              <strong>${o(i?"\u65B0\u5EFA\u6536\u85CF":s.title||"\u56DE\u590D\u6536\u85CF")}</strong>
              <em class="tt-genesis-fav-mode-pill${c?" is-editing":""}">${d}</em>
            </span>
            ${r?`<small>\u6765\u6E90\uFF1A${r}</small>`:""}
          </div>
        </div>
        ${g("back",u("x","tt-g-ic"),'class="tt-genesis-pm-close-btn" aria-label="\u5173\u95ED" title="\u5173\u95ED"')}
      </header>
      <div class="tt-genesis-fav-body">
        ${n?'<p class="tt-genesis-account-notice" role="alert">\u53E6\u4E00\u53F0\u8BBE\u5907\u5DF2\u66F4\u65B0\u8FD9\u6761\u6536\u85CF\u3002\u53EF\u5148\u590D\u5236\u5F53\u524D\u8349\u7A3F\uFF0C\u518D\u70B9\u300C\u91CD\u65B0\u8F7D\u5165\u300D\u67E5\u770B\u8D26\u6237\u7248\u672C\u3002</p>':""}
        <div class="tt-genesis-account-form tt-genesis-fav-form">
          <label><span>\u6807\u9898</span><input maxlength="80" data-favorite-field="title" ${p} placeholder="\u8F93\u5165\u6536\u85CF\u6807\u9898" value="${o(s.title)}"></label>
          <label class="tt-genesis-fav-content-field"><span>\u6B63\u6587</span><textarea rows="1" data-favorite-field="content" ${p} placeholder="\u8F93\u5165\u6536\u85CF\u6B63\u6587\u2026">${o(s.content)}</textarea></label>
          <label class="tt-genesis-fav-note-field"><span>\u5907\u6CE8</span><textarea rows="1" maxlength="2000" data-favorite-field="note" ${p} placeholder="${c?"\u53EF\u9009\u5907\u6CE8\u2026":"\u6682\u65E0\u5907\u6CE8"}">${o(s.note)}</textarea></label>
        </div>
      </div>
      <footer class="tt-genesis-fav-foot">
        ${i?"":`<div class="tt-genesis-fav-foot-left">
          ${c?"":g("favorite-copy",u("copy","tt-g-ic"),'class="tt-genesis-modal-ic-btn" aria-label="\u590D\u5236\u6536\u85CF\u6B63\u6587" title="\u590D\u5236\u6536\u85CF\u6B63\u6587"')}
          ${g("reload-detail",u("refresh","tt-g-ic"),'class="tt-genesis-modal-ic-btn" aria-label="\u91CD\u65B0\u8F7D\u5165" title="\u91CD\u65B0\u8F7D\u5165"')}
          <span class="tt-genesis-foot-sep" aria-hidden="true"></span>
          ${g("delete",u("trash","tt-g-ic"),`class="tt-genesis-modal-ic-btn danger" aria-label="\u5220\u9664\u6536\u85CF" title="\u5220\u9664\u6536\u85CF"${e?"":" disabled"}`)}
        </div>`}
        <div class="tt-genesis-fav-foot-right">
          ${c?`${g(i?"back":"favorite-cancel-edit","\u53D6\u6D88",'class="tt-genesis-fav-sec-btn"')}${g("favorite-save","\u4FDD\u5B58\u6536\u85CF",`class="primary tt-genesis-fav-pri-btn"${n?" disabled":""}`)}`:`${g("back","\u5173\u95ED",'class="tt-genesis-fav-sec-btn"')}${g("favorite-edit","\u7F16\u8F91",'class="primary tt-genesis-fav-pri-btn"')}`}
        </div>
      </footer>
    </section>
  </div>`}l(Xe,"renderFavoriteModal");function Ze({owner:t,profilePayload:e,counts:a,settingsOpen:s}){let i=e?.profiles?.find(d=>d.id===e.activeProfileId)||null,n=e?e.sendMode==="app-only"?"\u4EC5 App":"\u4EBA\u683C + App":"\u8D26\u6237",c=e?e.sendMode==="app-only"?`\u8DF3\u8FC7\u9876\u5C42\u4EBA\u683C \xB7 ${t.handle}`:`\u5F53\u524D\u4EBA\u683C\uFF1A${i?.name||"\u672A\u542F\u7528"} \xB7 ${t.handle}`:`${t.handle} \xB7 ${a.apps} \u5E94\u7528 \xB7 ${a.templates} \u6A21\u677F \xB7 ${a.favorites} \u6536\u85CF`,p=[{id:"profiles",icon:"user",title:"\u5DE5\u574A\u4EBA\u683C",desc:"\u53D1\u9001\u6A21\u5F0F\u4E0E\u534F\u8BAE"},{id:"templates",icon:"palette",title:"\u6211\u7684\u6A21\u677F",desc:`${a.templates} \u4E2A\u72EC\u7ACB\u6A21\u677F`},{id:"favorites",icon:"heart",title:"\u56DE\u590D\u6536\u85CF",desc:`${a.favorites} \u6761\u5DF2\u5B58\u56DE\u590D`},{id:"library",icon:"archive",title:"\u8282\u70B9\u5E93",desc:"\u590D\u7528\u63D0\u793A\u8BCD\u4E0E\u5957\u7EC4"}],r=s?`<section class="tt-genesis-home-settings tt-genesis-acc-settings" aria-label="\u521B\u4E16\u5DE5\u574A\u8BBE\u7F6E">
    <header>
      <div><strong>\u5DE5\u574A\u7BA1\u7406</strong><small>\u4EBA\u683C\u3001\u6A21\u677F\u3001\u6536\u85CF\u4E0E\u8282\u70B9\u5E93</small></div>
      <button type="button" data-genesis-account="toggle-settings" aria-label="\u5173\u95ED\u8BBE\u7F6E">${u("x","tt-g-ic")}</button>
    </header>
    <div class="tt-genesis-acc-settings-grid">
      ${p.map(d=>`<button type="button" class="tt-genesis-account-setbtn" data-genesis-account="tab" data-id="${d.id}">
        ${L({type:"builtin",value:d.icon})}
        <span class="tt-genesis-acc-setbtn-copy"><strong>${d.title}</strong><small>${o(d.desc)}</small></span>
      </button>`).join("")}
    </div>
  </section>`:"";return`<section class="tt-genesis-home-status tt-genesis-acc-hero">
    <div class="tt-genesis-acc-hero-mark" aria-hidden="true">${L({type:"builtin",value:"palette"})}</div>
    <div class="tt-genesis-acc-hero-copy">
      <div class="tt-genesis-acc-hero-title"><span class="tt-genesis-acc-kicker">GENESIS</span><strong>\u521B\u4E16\u5DE5\u574A</strong><b class="tt-genesis-acc-mode-pill">${o(n)}</b></div>
      <small>${o(c)}</small>
    </div>
    <button type="button" class="tt-genesis-acc-gear${s?" is-open":""}" data-genesis-account="toggle-settings" aria-expanded="${s?"true":"false"}" aria-label="\u6253\u5F00\u521B\u4E16\u5DE5\u574A\u8BBE\u7F6E" title="\u5DE5\u574A\u8BBE\u7F6E\u4E0E\u7BA1\u7406">${L({type:"builtin",value:"settings"})}</button>
  </section>${r}`}l(Ze,"renderAccountHomeStatus");function Ye({local:t,owner:e,pristine:a,connections:s,isAvailable:i,choices:n,usesCloud:c,historyCount:p=0}){let r=t.apps.filter(({app:f})=>f.connectionId&&!i(f.connectionId)),d=[["App",t.apps.length],["\u6A21\u677F",t.templates.length],["\u6536\u85CF",t.favorites.length],["\u4EBA\u683C",t.profiles?.profiles.length||0],["\u8282\u70B9",t.library?.order.length||0]];return`<section class="tt-genesis-account-migration" aria-label="\u590D\u5236\u672C\u673A\u521B\u4F5C\u8D44\u4EA7">
    <header class="tt-genesis-mig-head">
      <span class="tt-genesis-mig-ic" aria-hidden="true">${u("cloud")}</span>
      <div class="tt-genesis-mig-title">
        <h3>${a?"\u521D\u59CB\u5316\u8D26\u6237\u8D44\u6599":"\u589E\u91CF\u590D\u5236\u672C\u673A\u8D44\u6599"}</h3>
        <small>\u4FDD\u7559\u672C\u673A\u539F\u4EF6${t.apps.length?" \xB7 \u542B\u5FEB\u6377\u56DE\u590D":""}</small>
      </div>
      <span class="tt-genesis-mig-owner" title="\u76EE\u6807\u8D26\u6237 ${o(e.handle)}">${o(e.handle)}</span>
    </header>
    <div class="tt-genesis-mig-stats" aria-label="\u5F85\u590D\u5236\u8D44\u4EA7\u7EDF\u8BA1">
      ${d.map(([f,v])=>`<span class="tt-genesis-mig-stat${v>0?" is-active":""}"><span>${f}</span><b>${v}</b></span>`).join("")}
    </div>
    ${r.length?`<div class="tt-genesis-mig-bindings">
      <p class="tt-genesis-mig-subhead">\u4EE5\u4E0B App \u539F\u7ED1\u5B9A\u4E3A\u672C\u673A\u8FDE\u63A5\uFF0C\u8BF7\u4E3A\u8D26\u6237\u9009\u62E9\u66FF\u4EE3\u8FDE\u63A5\u6216\u6682\u7559\u672C\u673A\uFF1A</p>
      <div class="tt-genesis-mig-binding-list">${r.map(({app:f})=>`<label class="tt-genesis-mig-binding">
          <span><strong>${o(f.name)}</strong><small>\u539F\u7ED1\u5B9A ${o(f.connectionId)}</small></span>
          <select data-migration-connection="${o(f.id)}">
            ${T([{id:"",name:"\u6682\u7559\u672C\u673A"},{id:"default",name:"\u8DDF\u968F\u5404\u7AEF\u9ED8\u8BA4\u8FDE\u63A5"},...s],n.get(f.id)||"")}
          </select>
        </label>`).join("")}</div>
    </div>`:""}
    ${p?`<p class="tt-genesis-mig-note">\u5BF9\u5E94 App \u590D\u5236\u65F6\uFF0C\u5C06\u540C\u6B65\u53EF\u786E\u8BA4\u5F52\u5C5E\u7684 <b>${p}</b> \u6761\u72EC\u7ACB\u5BF9\u8BDD\uFF1B\u89D2\u8272\u4E0E\u7FA4\u804A\u5386\u53F2\u53EF\u5728\u5DE5\u4F5C\u5BA4\u6309\u9700\u8BA4\u9886\u3002</p>`:""}
    ${c?'<p class="tt-genesis-mig-hint">\u590D\u5236\u524D\u5C06\u81EA\u52A8\u6821\u9A8C\u5171\u4EAB\u8FDE\u63A5\u72B6\u6001\u3002</p>':""}
    ${a?"":'<label class="tt-genesis-mig-check"><input type="checkbox" data-migration-copies><span>\u4E3A\u540C ID \u7684\u4E0D\u540C App\u3001\u6A21\u677F\u548C\u6536\u85CF\u5EFA\u7ACB\u526F\u672C</span></label>'}
    <footer class="tt-genesis-account-actions tt-genesis-mig-actions">
      ${g("close-migration","\u4F7F\u7528\u8D26\u6237\u8D44\u6599",'class="tt-genesis-mig-cancel"')}
      ${g("copy-migration","\u786E\u8BA4\u590D\u5236",'class="primary"')}
    </footer>
  </section>`}l(Ye,"renderMigration");var F=6;function et({profileDraft:t,selectedProfile:e,dirty:a=!1,manager:s=null}){let{profiles:i}=t,n=i.find(D=>D.id===e)||null,c=t.activeProfileId||"",p=i.find(D=>D.id===c)||null,r=!!c,d=r?t.sendMode:"app-only",f=T([{id:"",name:"\u4E0D\u542F\u7528\u4EBA\u683C"},...i],c),v=!!(n&&n.id===c),m=!n||v?"":p?`\u6FC0\u6D3B\uFF1A${o(p.name)}`:"\u672A\u6FC0\u6D3B",h=n?v?'<button type="button" class="tt-genesis-acc-inline-state is-active" data-genesis-account="profile-activate" aria-pressed="true" title="\u5F53\u524D\u6FC0\u6D3B\u4E2D\uFF0C\u70B9\u51FB\u505C\u7528"><i class="tt-genesis-acc-prof-dot" aria-hidden="true"></i>\u6FC0\u6D3B\u4E2D</button>':'<button type="button" class="tt-genesis-acc-inline-state" data-genesis-account="profile-activate" aria-pressed="false" title="\u5C06\u6B64\u65B9\u6848\u8BBE\u4E3A\u5F53\u524D\u6FC0\u6D3B">\u6FC0\u6D3B</button>':"";return`<div class="tt-genesis-account-detail-card tt-genesis-acc-doc-card tt-genesis-acc-prof-card">
    <header class="tt-genesis-acc-doc-head">
      <div class="tt-genesis-acc-doc-title-row">
        ${g("tab",u("back","tt-g-ic"),'class="tt-genesis-acc-back-btn" data-id="apps" aria-label="\u8FD4\u56DE" title="\u8FD4\u56DE"')}
        <div class="tt-genesis-acc-doc-heading">
          <div class="tt-genesis-acc-doc-name-row">
            <strong>\u5DE5\u574A\u4EBA\u683C</strong>
            <span class="tt-genesis-acc-dirty-pill${a?" is-dirty":""}" data-profile-dirty-badge>${a?"\u672A\u4FDD\u5B58":"\u5DF2\u540C\u6B65"}</span>
          </div>
          <small>\u8DE8\u8BBE\u5907\u540C\u6B65\u9876\u5C42\u4EBA\u683C\u4E0E\u53D1\u9001\u7EC4\u5408</small>
        </div>
      </div>
      <div class="tt-genesis-account-actions tt-genesis-acc-prof-head-actions">
        ${g("profile-more",u("more","tt-g-ic"),'class="tt-genesis-acc-icon-btn" aria-label="\u66F4\u591A\u64CD\u4F5C" title="\u5BFC\u51FA\u8349\u7A3F\u6216\u91CD\u65B0\u8F7D\u5165"')}
        ${g("profile-save","\u4FDD\u5B58",`class="primary tt-genesis-acc-save-btn${a?" is-dirty":""}"`)}
      </div>
    </header>

    <div class="tt-genesis-acc-prof-unified">
      <div class="tt-genesis-acc-prof-field tt-genesis-acc-prof-mode-field">
        <div class="tt-genesis-acc-prof-label-row">
          <span class="tt-genesis-acc-field-label">\u53D1\u9001\u7EC4\u5408</span>
        </div>
        <select class="tt-choice-native" tabindex="-1" aria-hidden="true" data-profile-mode ${r?"":"disabled"}>
          ${T([{id:"profile-app",name:"\u4EBA\u683C + App"},{id:"app-only",name:"\u4EC5 App"}],d)}
        </select>
        <div class="tt-genesis-acc-mode-seg${r?"":" is-disabled"}" role="radiogroup" aria-label="\u9ED8\u8BA4\u53D1\u9001\u7EC4\u5408">
          <button type="button" role="radio" class="tt-genesis-acc-mode-opt${d==="profile-app"&&r?" is-active":""}" data-genesis-account="profile-mode-pick" data-mode="profile-app" aria-checked="${d==="profile-app"&&r?"true":"false"}" title="\u9876\u5C42\u4EBA\u683C\u5728\u524D\uFF0CApp \u914D\u65B9\u5728\u540E" ${r?"":"disabled"}>\u4EBA\u683C + App</button>
          <button type="button" role="radio" class="tt-genesis-acc-mode-opt${d==="app-only"||!r?" is-active":""}" data-genesis-account="profile-mode-pick" data-mode="app-only" aria-checked="${d==="app-only"||!r?"true":"false"}" title="\u8DF3\u8FC7\u9876\u5C42\u4EBA\u683C\uFF0C\u4EC5\u53D1\u9001 App \u914D\u65B9" ${r?"":"disabled"}>\u4EC5 App</button>
        </div>
      </div>

      <div class="tt-genesis-acc-prof-field tt-genesis-acc-prof-scheme-field">
        <div class="tt-genesis-acc-prof-label-row">
          <span class="tt-genesis-acc-prof-label-left">
            <span class="tt-genesis-acc-field-label">\u5F53\u524D\u65B9\u6848</span>
            <span class="tt-genesis-acc-inline-meta" data-profile-active-meta${m?"":" hidden"}>${m}</span>
          </span>
          <span class="tt-genesis-acc-prof-status-group" data-profile-status-group>${h}</span>
        </div>
        <select class="tt-choice-native" tabindex="-1" aria-hidden="true" data-profile-active aria-label="\u5F53\u524D\u542F\u7528\u4EBA\u683C">${f}</select>
        ${n?`<div class="tt-genesis-acc-prof-picker-row">
          <div class="tt-genesis-acc-prof-select-wrap${v?" is-active":""}">
            <i class="tt-genesis-acc-prof-select-dot" aria-hidden="true"></i>
            <select data-profile-select aria-label="\u9009\u62E9\u4EBA\u683C\u65B9\u6848">${T(i,e)}</select>
          </div>
          ${g("profile-manager",u("sliders","tt-g-ic"),'class="tt-genesis-acc-prof-mgr-btn" aria-label="\u7BA1\u7406\u4EBA\u683C\u65B9\u6848" title="\u7BA1\u7406\u4EBA\u683C\u65B9\u6848\uFF08\u65B0\u5EFA\u3001\u542F\u505C\u3001\u91CD\u547D\u540D\u3001\u590D\u5236\u3001\u5220\u9664\uFF09"')}
        </div>`:`<div class="tt-genesis-acc-prof-bar is-empty">
          <span class="tt-genesis-acc-prof-bar-empty">\u6682\u65E0\u5DE5\u574A\u4EBA\u683C\u65B9\u6848</span>
          ${g("profile-new",`${u("plus","tt-g-ic")}\u65B0\u5EFA\u65B9\u6848`,'class="tt-genesis-acc-prof-bar-new-empty"')}
        </div>`}
      </div>
    </div>
  </div>${s?.open?be({profileDraft:t,selectedProfile:e,manager:s}):""}`}l(et,"renderProfilesManager");function be({profileDraft:t,selectedProfile:e,manager:a}){let{profiles:s}=t,i=t.activeProfileId||"",n=s.find(m=>m.id===i)||null,c=String(a.query||"").trim().toLocaleLowerCase("zh-CN"),p=c?s.filter(m=>m.name.toLocaleLowerCase("zh-CN").includes(c)):s,r=Math.max(1,Math.ceil(p.length/F)),d=Math.min(Math.max(1,a.page||1),r),f=(d-1)*F,v=p.slice(f,f+F);return`<div class="tt-genesis-editor-overlay tt-genesis-pm-overlay" data-profile-manager-overlay>
    <section class="tt-genesis-editor-sheet tt-genesis-pm-sheet" role="dialog" aria-modal="true" aria-label="\u7BA1\u7406\u4EBA\u683C\u65B9\u6848">
      <header>
        <div>
          <strong>\u7BA1\u7406\u4EBA\u683C\u65B9\u6848<i class="tt-genesis-editor-count">${s.length} / 30</i></strong>
          <small>${n?`\u5F53\u524D\u6FC0\u6D3B\uFF1A${o(n.name)}`:"\u5F53\u524D\u672A\u6FC0\u6D3B\u9876\u5C42\u4EBA\u683C\uFF08\u4EC5\u53D1\u9001 App\uFF09"}</small>
        </div>
        ${g("profile-manager-close",u("x","tt-g-ic"),'class="tt-genesis-pm-close-btn" aria-label="\u5173\u95ED" title="\u5173\u95ED"')}
      </header>
      <div class="tt-genesis-pm-toolbar">
        <label class="tt-genesis-pm-search">
          <span aria-hidden="true">${u("search","tt-g-ic")}</span>
          <input data-profile-manager-search value="${o(a.query||"")}" placeholder="\u641C\u7D22\u4EBA\u683C\u65B9\u6848\u540D\u79F0\u2026" aria-label="\u641C\u7D22\u4EBA\u683C\u65B9\u6848\u540D\u79F0">
        </label>
        ${g("profile-new-from-sheet",u("plus","tt-g-ic"),'class="tt-genesis-pm-add-btn" aria-label="\u65B0\u5EFA\u4EBA\u683C\u65B9\u6848" title="\u65B0\u5EFA\u4EBA\u683C\u65B9\u6848"')}
      </div>
      <div class="tt-genesis-pm-list">
        ${v.length?v.map(m=>{let h=m.id===i,D=m.id===e;return`<article class="tt-genesis-pm-row${D?" is-selected":""}${h?" is-active":""}">
            <button type="button" class="tt-genesis-pm-select" data-genesis-account="profile-pick-close" data-id="${o(m.id)}">
              <div class="tt-genesis-pm-row-title">
                ${h?'<i class="tt-genesis-acc-prof-dot" aria-hidden="true"></i>':""}
                <strong>${o(m.name)}</strong>
              </div>
              <div class="tt-genesis-pm-row-meta">
                <span>${m.nodes.length} \u4E2A\u8282\u70B9</span>
                ${h?'<em class="is-active">\u6FC0\u6D3B\u4E2D</em>':""}
                ${D?'<em class="is-editing">\u5F53\u524D</em>':""}
              </div>
            </button>
            <div class="tt-genesis-pm-row-actions">
              ${g("profile-manager-activate",u("check","tt-g-ic"),`class="tt-genesis-pm-ic-btn is-toggle${h?" is-active":""}" data-id="${o(m.id)}" aria-pressed="${h?"true":"false"}" aria-label="${h?`\u505C\u7528 ${o(m.name)}`:`\u6FC0\u6D3B ${o(m.name)}`}" title="${h?"\u5F53\u524D\u6FC0\u6D3B\u4E2D\uFF0C\u70B9\u51FB\u505C\u7528":"\u6FC0\u6D3B\u6B64\u65B9\u6848"}"`)}
              ${g("profile-manager-rename",u("edit","tt-g-ic"),`class="tt-genesis-pm-ic-btn" data-id="${o(m.id)}" aria-label="\u91CD\u547D\u540D ${o(m.name)}" title="\u91CD\u547D\u540D\u65B9\u6848"`)}
              ${g("profile-manager-duplicate",u("copy","tt-g-ic"),`class="tt-genesis-pm-ic-btn" data-id="${o(m.id)}" aria-label="\u590D\u5236 ${o(m.name)}" title="\u590D\u5236\u65B9\u6848"`)}
              ${g("profile-manager-delete",u("trash","tt-g-ic"),`class="tt-genesis-pm-ic-btn danger" data-id="${o(m.id)}" aria-label="\u5220\u9664 ${o(m.name)}" title="\u79FB\u9664\u65B9\u6848"`)}
            </div>
          </article>`}).join(""):`<div class="tt-genesis-pm-empty"><strong>${c?"\u6CA1\u6709\u5339\u914D\u7684\u4EBA\u683C\u65B9\u6848":"\u8FD8\u6CA1\u6709\u4EBA\u683C\u65B9\u6848"}</strong><small>${c?"\u6362\u4E2A\u5173\u952E\u8BCD\u8BD5\u8BD5\uFF0C\u6216\u70B9\u51FB\u53F3\u4FA7\u300C+\u300D\u65B0\u5EFA\u3002":"\u70B9\u51FB\u4E0A\u65B9\u300C+\u300D\u521B\u5EFA\u7B2C\u4E00\u5957\u5DE5\u574A\u4EBA\u683C\u3002"}</small></div>`}
      </div>
      ${r>1?`<footer>
        <div class="tt-genesis-pm-pager">
          ${g("profile-manager-page",u("chevron-left","tt-g-ic"),`class="tt-genesis-pm-page-btn" data-page="${d-1}" aria-label="\u4E0A\u4E00\u9875"${d<=1?" disabled":""}`)}
          <span>\u7B2C ${d} / ${r} \u9875 \xB7 ${p.length} \u5957</span>
          ${g("profile-manager-page",u("chevron-right","tt-g-ic"),`class="tt-genesis-pm-page-btn" data-page="${d+1}" aria-label="\u4E0B\u4E00\u9875"${d>=r?" disabled":""}`)}
        </div>
      </footer>`:""}
    </section>
  </div>`}l(be,"renderProfileManagerSheet");function tt(t,e=null,a=null){let s=!!(e&&t.some(i=>i.id===e));return`<section class="tt-genesis-account-commands">
    <header class="tt-genesis-acc-cmd-head">
      <div>
        <strong>\u5FEB\u6377\u56DE\u590D<i class="tt-genesis-editor-count">${t.length}</i></strong>
        <small>\u9ED8\u8BA4\u6298\u53E0 \xB7 \u968F App \u4E00\u5E76\u4FDD\u5B58</small>
      </div>
      ${g("command-add","\uFF0B \u65B0\u5EFA",`class="tt-genesis-acc-cmd-add-btn"${t.length>=50?" disabled":""}`)}
    </header>
    ${t.length?`<div class="tt-genesis-acc-cmd-list${s?" has-open":""}">${t.map((i,n)=>{let c=i.id===e,p=i.id===a,r=String(i.content||"").replace(/\s+/g," ").trim(),d=String(i.name||"").trim()||"\u672A\u547D\u540D\u5FEB\u6377\u56DE\u590D";return`<article class="tt-genesis-acc-cmd-card${c?" is-open":""}${p?" is-highlight":""}" data-command-index="${n}" data-command-id="${o(i.id)}">
        <details data-command-details="${o(i.id)}" ${c?"open":""}>
          <summary>
            <span class="order">${n+1}</span>
            <span class="tt-genesis-acc-cmd-summary-copy">
              <strong data-command-summary-name>${o(d)}</strong>
              <small data-command-summary-preview>${o(r||"\u70B9\u51FB\u5C55\u5F00\u586B\u5199\u5FEB\u6377\u56DE\u590D\u5185\u5BB9\u2026")}</small>
            </span>
            <em class="tt-genesis-acc-cmd-star" data-command-summary-star${i.favorite?"":" hidden"} title="\u5E38\u7528\u5FEB\u6377\u56DE\u590D">${u("star-solid","tt-g-ic")}<span>\u5E38\u7528</span></em>
            <span class="tt-genesis-editor-chevron" aria-hidden="true">${u("chevron-down")}</span>
          </summary>
          <div class="tt-genesis-acc-cmd-body">
            <div class="tt-genesis-acc-cmd-toolbar" role="toolbar" aria-label="\u5FEB\u6377\u56DE\u590D\u64CD\u4F5C">
              <span class="tt-genesis-acc-cmd-icon-actions">
                ${g("command-up",u("up","tt-g-ic"),`class="tt-genesis-acc-cmd-ic-btn" aria-label="\u4E0A\u79FB" title="\u4E0A\u79FB"${n?"":" disabled"}`)}
                ${g("command-down",u("down","tt-g-ic"),`class="tt-genesis-acc-cmd-ic-btn" aria-label="\u4E0B\u79FB" title="\u4E0B\u79FB"${n+1<t.length?"":" disabled"}`)}
                <span class="tt-genesis-cmd-sep" aria-hidden="true"></span>
                ${g("command-remove",u("trash","tt-g-ic"),'class="tt-genesis-acc-cmd-ic-btn danger" aria-label="\u5220\u9664" title="\u5220\u9664"')}
              </span>
              <label class="tt-genesis-acc-cmd-switch" title="\u8BBE\u4E3A\u5E38\u7528\u5FEB\u6377\u56DE\u590D"><input type="checkbox" data-command="favorite" ${i.favorite?"checked":""}><span aria-hidden="true"><i></i></span><b>\u5E38\u7528</b></label>
            </div>
            <div class="tt-genesis-account-form tt-genesis-acc-cmd-fields">
              <label>\u540D\u79F0<input data-command="name" maxlength="60" placeholder="\u4F8B\u5982\uFF1A\u6DA6\u8272\u8FD9\u6BB5" value="${o(i.name)}"></label>
              <label>\u6B63\u6587<textarea data-command="content" maxlength="8000" rows="1" placeholder="\u8F93\u5165\u70B9\u51FB\u540E\u586B\u5165\u7684\u63D0\u793A\u5185\u5BB9\u2026">${o(i.content)}</textarea></label>
            </div>
          </div>
        </details>
      </article>`}).join("")}</div>`:'<p class="tt-genesis-acc-cmd-empty">\u6682\u65E0\u5FEB\u6377\u56DE\u590D\uFF0C\u70B9\u53F3\u4E0A\u89D2\u300C\uFF0B \u65B0\u5EFA\u300D\u6DFB\u52A0\u3002</p>'}
  </section>`}l(tt,"renderCommands");export{q as a,N as b,j as c,ke as d,le as e,Se as f,pe as g,de as h,y as i,ae as j,qe as k,ge as l,ue as m,ie as n,z as o,je as p,Je as q,g as r,T as s,ve as t,Ke as u,Qe as v,We as w,Xe as x,Ze as y,Ye as z,et as A,tt as B};
