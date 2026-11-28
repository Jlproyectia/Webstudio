(() => {
 const paths={
  '←':'M19 12H5m7-7-7 7 7 7','→':'M5 12h14m-7-7 7 7-7 7','↑':'M12 19V5m-7 7 7-7 7 7','↓':'M12 5v14m-7-7 7 7 7-7',
  '↗':'M7 17 17 7M7 7h10v10','↘':'M7 7 17 17M7 17h10V7','↖':'M17 17 7 7M7 17V7h10','↙':'M17 7 7 17M7 7v10h10',
  '⌕':'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  '×':'m6 6 12 12M6 18 18 6','＋':'M12 5v14M5 12h14','+':'M12 5v14M5 12h14',
  '✓':'m5 12 4 4L19 6','⌄':'m6 9 6 6 6-6','Ⅱ':'M9 5v14M15 5v14','▷':'m8 5 11 7-11 7Z','▶':'m8 5 11 7-11 7Z',
  'ϟ':'m13 2-9 12h7l-1 8 10-13h-8Z','⚡':'m13 2-9 12h7l-1 8 10-13h-8Z',
  '✦':'m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z',
  '☆':'m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z',
  '✉':'M3 5h18v14H3ZM3 5l9 7 9-7','▦':'M4 5h16v16H4ZM4 10h16M8 3v4m8-4v4',
  '♙':'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a8 8 0 0 1 16 0v2',
  '≋':'M4 6h16M4 12h16M4 18h16','●':'M13 12a1 1 0 1 1-2 0 1 1 0 0 1 2 0'
 };
 const pattern=/[←→↑↓↗↘↖↙⌕×＋✓⌄Ⅱ▷▶ϟ⚡✦☆✉▦♙≋●]/u;
 const ignored='script,style,textarea,option,svg,[contenteditable="true"]';
 function convert(root){
  if(root.nodeType===1&&root.matches(ignored))return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){return node.parentElement&&!node.parentElement.closest(ignored)&&pattern.test(node.data)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
  const nodes=[];if(root.nodeType===3&&root.parentElement&&!root.parentElement.closest(ignored)&&pattern.test(root.data))nodes.push(root);else while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(node=>{
   const fragment=document.createDocumentFragment();let text='';
   for(const char of node.data){if(!pattern.test(char)){text+=char;continue}if(text){fragment.append(document.createTextNode(text));text=''}
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('class','ui-icon');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
    const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',paths[char]);svg.append(path);fragment.append(svg);
   }
   if(text)fragment.append(document.createTextNode(text));node.replaceWith(fragment);
  });
 }
 convert(document.body);
 new MutationObserver(records=>{for(const record of records){if(record.type==='characterData')convert(record.target);else record.addedNodes.forEach(convert)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
