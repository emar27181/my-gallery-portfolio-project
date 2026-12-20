import {createLocalReactions,reactionPrefix,kinds,type ReactionKind} from './reactions';
const repo=createLocalReactions({getItem:k=>window.localStorage.getItem(k),setItem:(k,v)=>window.localStorage.setItem(k,v),removeItem:k=>window.localStorage.removeItem(k)});
const selector='[data-reactions]';
export function hasReaction(id:string,kind:ReactionKind){return repo.get(id,kind);}
function paint(root:HTMLElement){
 const id=root.dataset.workId;root.hidden=!id;
 for(const button of root.querySelectorAll<HTMLButtonElement>('[data-reaction]')){
  const kind=button.dataset.reaction as ReactionKind;
  button.setAttribute('aria-pressed',String(!!id&&repo.get(id,kind)));button.disabled=!id;
 }
}
export function bindReactionTarget(root:HTMLElement,id:string|undefined){for(const group of root.querySelectorAll<HTMLElement>(selector)){group.dataset.workId=id??'';const status=group.querySelector('[data-reaction-status]');if(status)status.textContent='';paint(group);}}
export function initReactions(){document.querySelectorAll<HTMLElement>(selector).forEach(paint);}
function notify(){initReactions();document.dispatchEvent(new Event('gallery-reactions-change'));}
if(typeof document!=='undefined'){
 document.addEventListener('click',e=>{
  if(!(e.target instanceof Element))return;
  const button=e.target.closest<HTMLButtonElement>('[data-reaction]'),root=button?.closest<HTMLElement>(selector);
  const id=root?.dataset.workId,kind=button?.dataset.reaction as ReactionKind|undefined;
  if(!root||!id||!kind||!kinds.includes(kind))return;
  const ok=repo.set(id,kind,!repo.get(id,kind));const status=root.querySelector('[data-reaction-status]');
  if(status)status.textContent=ok?'':'端末に保存できませんでした。';
  if(ok)notify();
 });
 window.addEventListener('storage',e=>{if(e.key===null||e.key.startsWith(reactionPrefix))notify();});
}
