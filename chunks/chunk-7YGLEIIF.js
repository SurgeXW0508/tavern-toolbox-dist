import{a as o}from"./chunk-C5J664ED.js";var i=Object.freeze({name:o(r=>`\u89D2\u8272\uFF1A${r}`,"name"),description:o(r=>`\u3010\u89D2\u8272\u63CF\u8FF0\u3011
${r}`,"description"),personality:o(r=>`\u3010\u6027\u683C\u3011
${r}`,"personality"),scenario:o(r=>`\u3010\u573A\u666F\u3011
${r}`,"scenario"),dialogueExamples:o(r=>`\u3010\u5BF9\u8BDD\u793A\u4F8B\u3011
${r}`,"dialogueExamples")});function u(r,t=[]){let c=r?.card;if(!c||!Array.isArray(t)||!t.length)return"";let n=[];for(let f of t){let e=i[f],l=c[f];e&&l&&n.push(e(l))}return n.join(`

`)}o(u,"formatCharacterCardBlock");function s(r,t,{selectedContent:c=""}={}){let n=r?.worldInfo||{};return t==="selected"?c||"":t==="all"?n.all||"":t==="char"?n.character||"":t==="st"?[n.scanned?.before??n.before,n.scanned?.after??n.after].filter(Boolean).join(`

`):""}o(s,"formatWorldInfoBlock");function p(r,{depth:t=-1,includeHidden:c=!1,includeName:n=!1,filter:f=null}={}){let e=(Array.isArray(r)?r:[]).filter(a=>c||!a?.hidden);typeof f=="function"&&(e=e.filter(f));let l=Number(t);return l===0?[]:(l>0&&(e=e.slice(-l)),n?e.map(a=>({role:a.role,content:a.content,name:a.name})):e.map(a=>({role:a.role,content:a.content})))}o(p,"sliceMainChatHistory");export{u as a,s as b,p as c};
