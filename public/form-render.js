'use strict';
// Preserve an active form in place, rather than refocusing a newly created field.
// Android/iOS keyboards can hide as soon as the original input is detached.
function renderPreservingForm(root,html,formId){
 const template=document.createElement('template');template.innerHTML=html;
 const freshRoot=template.content,oldForm=formId&&root.querySelector('#'+formId),newForm=formId&&freshRoot.querySelector('#'+formId);
 if(!oldForm||!newForm){root.innerHTML=html;return;}
 const oldPath=[],newPath=[];
 for(let a=oldForm,b=newForm;a!==root&&b!==freshRoot;a=a.parentNode,b=b.parentNode){
  if(!a||!b||a.nodeName!==b.nodeName||(a.id||'')!==(b.id||'')){root.innerHTML=html;return;}
  oldPath.push(a);newPath.push(b);
 }
 if(oldPath.at(-1)?.parentNode!==root||newPath.at(-1)?.parentNode!==freshRoot){root.innerHTML=html;return;}
 const active=document.activeElement;
 function attrs(old,next,keepValue=false){
  for(const a of Array.from(old.attributes))if(!(keepValue&&a.name==='value')&&!next.hasAttribute(a.name))old.removeAttribute(a.name);
  for(const a of next.attributes)if(!(keepValue&&a.name==='value')&&old.getAttribute(a.name)!==a.value)old.setAttribute(a.name,a.value);
 }
 function compatible(old,next){return old.nodeType===next.nodeType&&old.nodeName===next.nodeName&&(old.nodeType!==1||((old.id||'')===(next.id||'')&&old.getAttribute('name')===next.getAttribute('name')&&old.getAttribute('type')===next.getAttribute('type')));}
 function patch(old,next){
  if(!compatible(old,next)){old.replaceWith(next.cloneNode(true));return;}
  if(old.nodeType!==1){if(old.nodeValue!==next.nodeValue)old.nodeValue=next.nodeValue;return;}
  const control=old.matches('input,textarea,select'),editing=control&&old===active;
  attrs(old,next,editing);
  // Never write to the live focused field: this also preserves composition and
  // cursor position, numeric intermediate input and native selection menus.
  if(editing)return;
  if(old.matches('input,textarea')){if(old.type!=='file'&&old.value!==next.value)old.value=next.value;if(old.matches('textarea')&&old.defaultValue!==next.defaultValue)old.defaultValue=next.defaultValue;return;}
  const a=Array.from(old.childNodes),b=Array.from(next.childNodes);
  for(let i=0;i<Math.max(a.length,b.length);i++){if(!b[i])a[i].remove();else if(!a[i])old.append(b[i].cloneNode(true));else patch(a[i],b[i]);}
  if(old.matches('select')&&old.value!==next.value)old.value=next.value;
 }
 function sides(parent,oldNodes,newNodes,reverse){
  // Match outward from the fixed ancestor; never move that ancestor or a form.
  if(reverse){oldNodes.reverse();newNodes.reverse();}
  for(let i=0;i<Math.max(oldNodes.length,newNodes.length);i++){
   const a=oldNodes[i],b=newNodes[i];
   if(!b){a.remove();continue;}
   if(!a){parent.insertBefore(b.cloneNode(true),reverse?parent.firstChild:null);continue;}
   if(!a.isEqualNode(b))a.replaceWith(b.cloneNode(true));
  }
 }
 for(let i=oldPath.length-1;i>=0;i--){
  const old=oldPath[i],next=newPath[i],parent=old.parentNode,newParent=next.parentNode;
  const a=Array.from(parent.childNodes),b=Array.from(newParent.childNodes),ai=a.indexOf(old),bi=b.indexOf(next);
  // Align from the protected node, so insertion of a pending-player panel, for
  // example, doesn't remove the form or alter the active field.
  sides(parent,a.slice(0,ai),b.slice(0,bi),true);
  sides(parent,a.slice(ai+1),b.slice(bi+1),false);
  if(i)attrs(old,next);else patch(old,next);
 }
}
