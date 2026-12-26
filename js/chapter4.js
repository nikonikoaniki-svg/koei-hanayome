// Chapter 4 extension: chapter-local state, existing commands and save slots.
(() => {
"use strict";
const D=window.KOEI_CHAPTER4, path=n=>'images/chapter4/'+n;
const flag=n=>'c4_'+n, has=n=>!!game.flags[flag(n)], all=ns=>ns.every(has);
const P={c4Fisher:'釣り人',c4Guide:'案内係',c4Clerk:'観光案内所職員',c4Walker:'散歩中の人',c4Potter:'職人',c4Potter2:'別の職人',c4Lakeside:'散歩中の人',c4Manager:'管理人'};
Object.entries(P).forEach(([id,name])=>{
 characters[id]={name,image:path(id+'.webp')};
 FACE_TABLE[id]=path(id+'-face.webp');
});
const E={E01:'c4Letter',E02:'c4Photo',E03:'c4CastleComparison',E04:'c4NailComparison'};
Object.assign(evidenceMaster,{
 c4Letter:{name:'匿名の手紙',image:path('letter.svg'),description:'「今朝、彦根でこの女性を見かけました。」と手書きされている。日付・署名はない。'},
 c4Photo:{name:'紗月の写真',image:path('photo.webp'),description:'城を背景に紗月が立っている写真。'},
 c4CastleComparison:{name:'彦根城の新旧比較画像',image:path('castle-comparison.svg'),description:'匿名写真と現在の彦根城の比較。足場と看板の相違があり、案内係の証言と観光案内所の資料から、写真は約1年前のものと確認できた。'},
 c4NailComparison:{name:'ネイル飾りの比較画像',image:path('nail-comparison.svg'),description:'八幡公園駐車場で発見した白いネイル飾り2個と、結婚式当日の紗月の両薬指に付いていた飾りは、形状と色が一致している。'}
});
Object.values(E).forEach(id=>initialEvidence[id]=false);
function derive(){
 const rules={
 KIRYU_INTRO_DONE:['E01','E02','CONTINUE_SELF','SOJIRO_SLIP','SAYA_INITIAL','CASTLE_IDENTIFIED'],
 E03:['CASTLE_FOOT','CASTLE_SIGN','FOOT_DATE','TOURIST_DOC'],
 E04:['NAIL_LEFT','NAIL_RIGHT'],
 SHIGARAKI_DONE:['POTTER_RELATION','POTTER_PLAN','POTTER_DESIGN','POTTER_SAMPLE','POTTER_TIME1','POTTER_TIME2'],
 MOR_UNLOCK:['VILLA_ADDRESS','REHIRE','HIKONE_SCAR']
 };
 Object.entries(rules).forEach(([k,v])=>{if(all(v))game.flags[flag(k)]=true;});
 if(all(['KIRYU_INTRO_DONE','SAYA_INITIAL'])&&(has('E03')||has('E04')))game.flags.c4_SAYA_PLAN_AVAILABLE=true;
 Object.entries(E).forEach(([f,id])=>{if(has(f))game.evidence[id]=true;});
 evidenceMaster.c4Photo.description=has('E03')
 ?'彦根城を背景にした紗月の写真。工事の足場と催し物の看板が写っている。案内係の証言と観光案内所の資料から、約1年前に撮影されたものと分かった。'
 :has('CASTLE_IDENTIFIED')?'彦根城を背景にした紗月の写真。':'城を背景に紗月が立っている写真。';
}
function available(a){return all(a.requires||[])&&!(a.notFlags||[]).some(has)&&(!a.evidence||game.evidence[a.evidence]);}
function people(place){
 return D.locations[place].people.filter(p=>!(p==='sojiro'&&has('KIRYU_INTRO_DONE'))&&!(p==='c4Potter2'&&!has('POTTER_TIME1')));
}
function bg(place){const n=D.locations[place].bg;return n==='kiryu'?'images/backgrounds/bg_kiryuya_inside.webp':path(n+'.webp');}
Object.entries(D.locations).forEach(([id,l])=>{
 const sceneId='C4_'+id;
 scenes[sceneId]={type:'location',spotId:sceneId,location:l.name,background:bg(id),idleText:l.desc,commands:{}};
 movementMap.spots[sceneId]={label:l.name,sceneId,background:bg(id),links:[]};
});
scenes.OP04={type:'chapter',chapterNumber:4,background:path('castle.webp'),startScene:'C4_PORT'};
const baseSpeaker=showSpeaker,baseSound=playTextSound;
showSpeaker=function(id){
 const original=FACE_TABLE[id],a=game.flags.c4_dialog?.id;
 if(game.flags.chapter4Started){
  if(id==='soichiro'&&['show_castle','show_nail'].includes(a))FACE_TABLE[id]=path('soichiro-surprise-face.webp');
  else if(id==='soichiro'&&['stop','rehire'].includes(a))FACE_TABLE[id]=path('soichiro-worry-face.webp');
  if(id==='saya'&&['saya_plan','saya_material','saya_kiln'].includes(a))FACE_TABLE[id]=path('saya-confused-face.webp');
  else if(id==='saya'&&a==='saya_clear')FACE_TABLE[id]=path('saya-relief-face.webp');
 }
 baseSpeaker(id);FACE_TABLE[id]=original;
};
playTextSound=function(...args){if(game.flags.chapter4Started&&game.flags.c4_dialog?.id==='slip')return;baseSound(...args);};
const originalAvailability=hasAvailableActions;
hasAvailableActions=function(cmd){
 if(!game.flags.chapter4Started)return originalAvailability(cmd);
 const place=game.sceneId.slice(3);if(!D.locations[place])return false;
 if(cmd==='move')return !(place==='KIRYU'&&!has('KIRYU_INTRO_DONE'));
 if(cmd==='evidence')return Object.values(game.evidence).some(Boolean);
 return D.actions.some(a=>a.where===place&&a.command===cmd&&available(a));
};
const oldRender=renderScene,oldCommand=handleCommand,oldExecute=executeAction,oldUnlock=isSpotUnlocked,oldSync=syncChapterProgressFromFlags,oldSnapshot=makeSaveSnapshot;
syncChapterProgressFromFlags=function(){oldSync();if(game.flags.chapter4Clear)markChapterCleared(4);};
makeSaveSnapshot=function(){
 const s=oldSnapshot();if(game.flags.chapter4Started){s.chapter=4;s.currentLocation=D.locations[game.sceneId.replace('C4_','')]?.name||'第4章';s.saveVersion=SAVE_SCHEMA_VERSION;}return s;
};
const oldRecords=getSaveSlotRecords;
getSaveSlotRecords=function(){
 const records=oldRecords();
 for(let n=1;n<=4;n++){const key=AUTOSAVE_KEY+'_chapterBackup_'+n;try{const r=parseSaveRecord(localStorage.getItem(key),key,'auto','backup');if(r)records.push(r);}catch{}}
 return records;
};
function archiveAuto(){
 const raw=localStorage.getItem(AUTOSAVE_KEY);if(!raw)return;
 const r=parseSaveRecord(raw,AUTOSAVE_KEY,'auto','primary');
 if(!r){
  const recovery=AUTOSAVE_KEY+'_unreadableBackup_'+Date.now();
  localStorage.setItem(recovery,raw);
  if(localStorage.getItem(recovery)!==raw)throw Error('unreadable archive verification failed');
  return;
 }
 const n=r.data.chapter||(r.data.flags?.chapter3Started?3:r.data.flags?.chapter2Started?2:1);
 const key=AUTOSAVE_KEY+'_chapterBackup_'+n;
 if(!localStorage.getItem(key)){localStorage.setItem(key,raw);if(localStorage.getItem(key)!==raw)throw Error('archive verification failed');}
}
isSpotUnlocked=function(id){if(game.flags.chapter4Started)return id.startsWith('C4_')&&!!D.locations[id.slice(3)]&&all(D.locations[id.slice(3)].requires);return !id.startsWith('C4_')&&oldUnlock(id);};
const oldTitle=renderTitleScene;
renderTitleScene=function(scene){
 oldTitle(scene);
 const ui=el.choiceArea.querySelector('.title-ui');if(!ui)return;
 const observer=new MutationObserver(()=>{
  if(ui.querySelector('.chapter-select-heading')&&!ui.querySelector('[data-chapter-four]')){
   const b=document.createElement('button');b.type='button';b.className='title-ui-button';b.dataset.chapterFour='true';b.textContent='第4章　城影に映る嘘';
   b.onclick=e=>{e.stopPropagation();chapterFourTitle();};
   ui.insertBefore(b,ui.lastElementChild);
  }
 });observer.observe(ui,{childList:true});
};
const oldThirdEnd=showChapterThreeEnding;
showChapterThreeEnding=function(){
 oldThirdEnd();const p=el.deductionLayer.querySelector('.chapter-ending-panel');if(!p)return;
 const b=document.createElement('button');b.className='deduction-next-button';b.textContent='第4章を始める';b.onclick=e=>{e.stopPropagation();startChapterFour(false);};p.appendChild(b);
};
function chapterFourTitle(){
 oldRender('OP04');el.choiceArea.innerHTML='';
 const ui=document.createElement('div');ui.className='title-ui chapter-title-ui';
 for(const [t,fn]of [['第4章をはじめる',()=>startChapterFour(true)],['タイトルへ戻る',()=>renderScene('T00')]]){const b=document.createElement('button');b.className='title-ui-button';b.textContent=t;b.onclick=e=>{e.stopPropagation();fn();};ui.append(b);}
 el.choiceArea.append(ui);
}
window.startChapterFour=function(direct=true){
 try{archiveAuto();}catch(e){console.warn(e);showSimpleMessage('これまでの自動セーブを保護できませんでした。保存領域を確認してください。');return;}
 if(direct){
  game=createFreshGameState();game.flags.directChapterStart=4;
  // Story prerequisites of a direct chapter start are not achievements.
  game.flags.chapter1Clear=true;game.flags.chapter2Clear=true;game.flags.chapter3Clear=true;
  Object.keys(initialEvidence).filter(k=>!k.startsWith('c4')).forEach(k=>{if(evidenceMaster[k])game.evidence[k]=true;});
 }
 game.flags.chapter4Started=true;game.flags.chapter4Clear=false;
 // Preserve prior chapter evidence and supply the canonical recap material for a direct start.
 ['c3SmallKey','c3WhiteNailDecoration','c3KugaMemo','c3NewsArticle','c3SteeringInspection','c3OldPassbook','satsukiPhoto','satsukiNail'].forEach(k=>{if(evidenceMaster[k])game.evidence[k]=true;});
 game.sceneId='C4_PORT';game.currentSpotId='C4_PORT';
 game.flags.c4_mode='quiz';game.flags.c4_quizMask=0;game.flags.c4_quitStage=0;
 renderScene('C4_PORT');
};
function button(parent,text,fn){const b=document.createElement('button');b.type='button';b.className='command-subchoice-button';b.textContent=text;b.onclick=e=>{e.stopPropagation();fn();};parent.append(b);return b;}
function panel(title){
 clearTypingTimer();clearEvidenceImage();clearCommandSubchoices();hideCommandPanel();clearDeductionScreen();hideSpeaker();
 game.waitingForAdvance=false;game.isTyping=false;game.activeQuiz=null;game.lineQueue=[];setNextIndicator(false);
 el.game.classList.add('deduction-screen','chapter-two-active','chapter-four-active');
 el.deductionLayer.hidden=false;el.deductionLayer.style.display='flex';
 const p=document.createElement('section');p.className='c4-panel';p.onclick=e=>e.stopPropagation();
 const h=document.createElement('h2');h.textContent=title;p.append(h);el.deductionLayer.append(p);
 const bar=document.createElement('div');bar.className='c4-tools';
 button(bar,'しょうこ',openEvidenceList);button(bar,'MENU',openSystemMenu);p.append(bar);
 return p;
}
const quiz=[
 ['紗月が結婚式場を出たのは？',['自分の意思で','誰かに連れ去られて','体調を崩して'],0],
 ['紗月が調べていたのは？',['桐生屋の経営','18年前の船舶事故','久我の家族'],1],
 ['久我から預かった鍵は、何の鍵だった？',['金庫','自宅','コインロッカー'],2],
 ['駐車場で発見した白い玉は何個だった？',['2個','3個','4個'],0],
 ['久我の通帳の振込人の表記は？',['キリユウヤ','キリユウソウ','キリユウ'],1],
 ['彦根港で発見した人物は？',['紗月','宗次郎','久我清志'],2]
];
function renderQuiz(){
 let i=0;while(i<6&&(game.flags.c4_quizMask&(1<<i)))i++;
 if(i===6){game.flags.c4_QUIZ_DONE=true;runConversation('intro');return;}
 const p=panel('第4章　城影に映る嘘');const sub=document.createElement('p');sub.textContent=i===0?'七条「まずは、これまでに分かったことを整理しておこう」':'事件の整理　'+(i+1)+' / 6';p.append(sub);
 const h=document.createElement('h3');h.textContent=quiz[i][0];p.append(h);
 const feedback=document.createElement('p');feedback.setAttribute('aria-live','polite');
 quiz[i][1].forEach((t,j)=>button(p,t,()=>{
  if(j!==quiz[i][2]){feedback.textContent='もう一度、これまでのことを確かめてみよう。';return;}
  game.flags.c4_quizMask|=1<<i;saveGame();renderQuiz();
 }));p.append(feedback);saveGame();
}
function quit(){
 const stage=game.flags.c4_quitStage||1;game.flags.c4_mode='quit';
 const p=panel(stage===4?'GAME OVER':['','捜査をやめますか？','本当に捜査をやめますか？','それでも捜査をやめますか？'][stage]);
 if(stage===4){const t=document.createElement('p');t.textContent='紗月の行方は分からないままだった。';p.append(t);button(p,'捜査打ち切りの場面に戻る',()=>{game.flags.c4_quitStage=1;quit();});}
 else{button(p,'やめる',()=>{game.flags.c4_quitStage=stage+1;quit();});button(p,'やめない',()=>{
 game.flags.c4_CONTINUE_SELF=true;game.flags.c4_QUIT_PENDING=false;game.flags.c4_quitStage=0;runConversation('continue');
 });}
 saveGame();
}
const specials={
 intro:{lines:[{speaker:'shichijo',text:'紗月さんは今、どこにいるのだろう。そして、久我さんはなぜ……'},{narrator:'翌朝。ニュースが久我の死を伝えている。'},{narrator:'彦根港で男性の遺体発見'},{narrator:'昨夜、彦根港で男性が倒れているのが発見された。亡くなったのは、近江八幡市に住む久我清志さん。警察は事件の可能性もあるとみて、詳しい状況を調べている。'},{narrator:'昨夜、七条は港から走り去る灰色のセダンを目にしていた。'}],flags:['INTRO_DONE']},
 stop:{lines:[{speaker:'soichiro',text:'どうやら無事にしているようです'},{speaker:'shichijo',text:'しかし、差出人の名前がありませんね'},{speaker:'soichiro',text:'娘もいろいろ考えることがあるのでしょう。七条さん、もう捜していただかなくても結構です'}],flags:['QUIT_PENDING']},
 continue:{lines:[{speaker:'shichijo',text:'……分かりました'}],flags:[]},
 rehire:{lines:[{speaker:'soichiro',text:'七条さん。申し訳ありませんが、もう一度、娘を捜していただけませんか'},{speaker:'shichijo',text:'分かりました'}],flags:['REHIRE']}
};
function find(id){return D.actions.find(a=>a.id===id)||specials[id]||(id==='manager_car'?D.actions.find(a=>a.id==='manager_first'):undefined);}
function runConversation(id,resume=false){
 const a=find(id);if(!a)return;
 if(!resume)game.flags.c4_dialog={id,index:0};
 game.flags.c4_mode='dialog';
 clearDeductionScreen();el.deductionLayer.style.display='none';el.game.classList.remove('deduction-screen');
 el.choiceArea.innerHTML='';clearEvidenceImage();hideCommandPanel();
 const checkpoint=game.flags.c4_dialog;
 const offset=checkpoint.index||0;
 if(a.image)showEvidenceImage(path(a.image));
 const lines=a.lines||[];
 if(id==='intro')renderBackground(offset===4?'images/backgrounds/bg_hikone_port.webp':path('news.svg'));
 startLines(lines.slice(offset),()=>{
  clearEvidenceImage();game.flags.c4_dialog=null;
  (a.flags||[]).forEach(f=>game.flags[flag(f)]=true);derive();
  if(a.ending){game.flags.c4_mode='end';end();return;}
  if(id==='stop'){game.flags.c4_quitStage=1;quit();return;}
  if(a.afterCompare){compare(a.afterCompare);return;}
  settle();
 },{autoFinishLastLine:false});
 saveGame();
}
const oldNext=showNextLine;
showNextLine=function(){
 if(game.flags.chapter4Started&&game.flags.c4_mode==='dialog'&&game.flags.c4_dialog){
  const d=game.flags.c4_dialog;
  // Slice offset plus current queue index; persist current displayed line, not an unread one.
  if(d.base===undefined)d.base=d.index||0;
  d.index=d.base+game.lineIndex+1;
  if(d.id==='intro'&&d.index===4)renderBackground('images/backgrounds/bg_hikone_port.webp');
  saveGame();
 }
 oldNext();
};
function settle(){
 derive();
 if(has('E01')&&has('E02')&&!has('CONTINUE_SELF')&&!has('QUIT_PENDING')){runConversation('stop');return;}
 if(all(['SHOW_CASTLE','SHOW_NAIL'])&&!has('REHIRE')){runConversation('rehire');return;}
 game.flags.c4_mode='idle';renderC4(game.sceneId);
}
function end(){
 game.flags.chapter4Clear=true;game.flags.c4_mode='end';syncChapterProgressFromFlags();renderBackground('');
 const p=panel('第四章　城影に映る嘘　完');const t=document.createElement('p');t.textContent='長く使われていなかった桐生家の部屋に、最近、誰かが来ている。';p.append(t);
 const n=document.createElement('p');n.textContent='第5章へ続く';p.append(n);
 button(p,'タイトルへ戻る',()=>renderScene('T00'));saveGame();
}
function renderC4(id){
 derive();game.sceneId=id;game.currentSpotId=id;
 const place=id.slice(3),l=D.locations[place];if(!l)return;
 clearTypingTimer();clearDeductionScreen();el.deductionLayer.style.display='none';el.choiceArea.innerHTML='';clearEvidenceImage();hideSpeaker();
 el.game.classList.remove('title-screen','chapter-screen','deduction-screen');el.game.classList.add('chapter-two-active','chapter-four-active');
 // A single forward time transition. Never use visit counts to advance the clock.
 const evening=has('MOR_UNLOCK');
 const b=bg(place);renderBackground(b);el.game.classList.toggle('c4-evening',evening);
 renderLocation(l.name+(evening?'・夕方':'・昼'));
 game.isTyping=false;game.waitingForAdvance=false;game.activeQuiz=null;game.lineQueue=[];setNextIndicator(false);
 if(game.flags.chapter4Clear){end();return;}
 if(game.flags.c4_mode==='quiz'){renderQuiz();return;}
 if(game.flags.c4_mode==='quit'){quit();return;}
 if(game.flags.c4_mode==='compare'){compare(game.flags.c4_compare);return;}
 if(game.flags.c4_mode==='dialog'&&game.flags.c4_dialog){delete game.flags.c4_dialog.base;runConversation(game.flags.c4_dialog.id,true);return;}
 el.message.textContent=l.desc;showMainCommands();
 // No conversation targets outside occupied locations.
 [['talk',el.cmdTalk],['ask',el.cmdAsk],['show',el.cmdShow]].forEach(([cmd,b])=>{b.disabled=!people(place).length;b.setAttribute('aria-disabled',String(b.disabled));});
 saveGame();
}
renderScene=function(id){
 if(id==='OP04'){chapterFourTitle();return;}
 if(id.startsWith('C4_')&&game.flags.chapter4Started){if(id!==game.sceneId&&!isSpotUnlocked(id))return;renderC4(id);return;}
 el.game.classList.remove('chapter-four-active','c4-evening');el.deductionLayer.style.display='';
 [el.cmdTalk,el.cmdAsk,el.cmdShow].forEach(b=>{b.disabled=false;b.removeAttribute('aria-disabled');});
 oldRender(id);
};
function choices(cmd){
 const place=game.sceneId.slice(3);
 clearCommandSubchoices();showSubchoicePanel(cmd);setActiveCommand(cmd);
 if(cmd==='move'){
  if(place==='KIRYU'&&!has('KIRYU_INTRO_DONE')){showCommandFeedback('宗一郎、宗次郎、沙耶が店内にいる。');return;}
  for(const [id,l]of Object.entries(D.locations))if(id!==place&&all(l.requires))button(el.commandSubchoices,l.name,()=>{game.flags.c4_mode='idle';renderScene('C4_'+id);});
  return;
 }
 if(cmd==='evidence'){openEvidenceList();return;}
 const acts=D.actions.filter(a=>a.where===place&&a.command===cmd&&available(a));
 const choose=a=>{if(a.compare)compare(a.compare);else runConversation(a.id);};
 if(['ask','show'].includes(cmd)){
  const targets=[...new Set(acts.map(a=>a.target).filter(Boolean))].filter(p=>people(place).includes(p));
  if(!targets.length){showCommandFeedback('今、確認できる話題はない。');return;}
  targets.forEach(t=>button(el.commandSubchoices,characters[t].name,()=>{
   clearCommandSubchoices();showSubchoicePanel(cmd,{label:characters[t].name});
   acts.filter(a=>a.target===t).forEach(a=>button(el.commandSubchoices,a.label,()=>choose(a)));
  }));return;
 }
 acts.forEach(a=>button(el.commandSubchoices,a.label,()=>choose(a)));
 if(!acts.length)showCommandFeedback('ここで確認できるものはない。');
}
handleCommand=function(cmd){
 if(!game.flags.chapter4Started)return oldCommand(cmd);
 if(game.isTyping||game.waitingForAdvance||game.flags.c4_mode!=='idle')return;
 choices(cmd);
};
executeAction=function(cmd,a){if(game.flags.chapter4Started&&a.c4)return runConversation(a.id);oldExecute(cmd,a);};
const compareConfig={
 castle:{title:'写真の背景を比較する',hint:'匿名の写真と現在の彦根城を比較し、背景の異なる箇所を2つ見つけよう。',images:['photo.webp','castle.webp'],spots:[{flag:'CASTLE_FOOT',box:[0.23,0.33,0.18,0.49],text:'現在は工事用の足場がない。'},{flag:'CASTLE_SIGN',box:[0.78,0.66,0.14,0.29],text:'写真に写っている案内看板は、現在は見当たらない。'}]},
 nail:{title:'ネイル飾りを比較する',hint:'結婚式当日の写真を調べ、白いネイル飾りと同じ特徴のものを2つ見つけよう。',images:['hands.webp','../evidence/ev_c3_satsuki_nail.png'],spots:[{flag:'NAIL_LEFT',box:[0.27,0.70,0.14,0.22],text:'左手薬指に、白い玉状の飾りが付いている。'},{flag:'NAIL_RIGHT',box:[0.61,0.70,0.14,0.22],text:'右手薬指にも、白い玉状の飾りが付いている。'}]}
};
function compare(kind){
 game.flags.c4_mode='compare';game.flags.c4_compare=kind;
 const c=compareConfig[kind],p=panel(c.title);
 const h=document.createElement('p');h.textContent=c.hint;p.append(h);
 const grid=document.createElement('div');grid.className='c4-compare-grid';p.append(grid);
 const msg=document.createElement('p');msg.className='c4-compare-message';msg.setAttribute('aria-live','polite');p.append(msg);
 c.images.forEach((img,i)=>{
  const cell=document.createElement('div');cell.className='c4-image-cell';const pic=document.createElement('img');pic.src=path(img);pic.alt=kind==='castle'?(i===0?'匿名の写真':'現在の彦根城'):(i===0?'結婚式当日の両手の写真':'駐車場の白い飾り2個');pic.draggable=false;const surface=document.createElement('div');surface.className='c4-image-surface';surface.append(pic);cell.append(surface);grid.append(cell);
  const addMarkers=()=>{surface.querySelectorAll('.c4-marker').forEach(x=>x.remove());if(i>0)return;c.spots.filter(s=>has(s.flag)).forEach(s=>{const m=document.createElement('span');m.className='c4-marker';const [x,y,w,h]=s.box;Object.assign(m.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'});surface.append(m);});};
  let down=null;
  pic.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];});
  pic.addEventListener('pointerup',e=>{
   if(i>0||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)return;
   down=null;const r=pic.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   const hit=c.spots.find(s=>{const[a,b,w,h]=s.box;return x>=a&&x<=a+w&&y>=b&&y<=b+h;});
   if(!hit){msg.textContent='ここには、確かめられる違いは見当たらない。';return;}
   game.flags[flag(hit.flag)]=true;derive();addMarkers();msg.textContent=hit.text;saveGame();
  });
  addMarkers();button(cell,'拡大',()=>{
   const o=makeOverlay(pic.alt);o.body.classList.add('c4-zoom');const im=pic.cloneNode();im.draggable=false;o.body.append(im);
   const note=document.createElement('p');note.textContent='横にスクロールして確認できます。';o.body.prepend(note);
   if(i===0){
    let start=null;
    im.onpointerdown=e=>{start=[e.clientX,e.clientY];};
    im.onpointerup=e=>{
     if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>8){start=null;return;}
     start=null;const r=im.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
     const hit=c.spots.find(s=>{const[a,b,w,h]=s.box;return x>=a&&x<=a+w&&y>=b&&y<=b+h;});
     if(!hit){note.textContent='ここには、確かめられる違いは見当たらない。';return;}
     game.flags[flag(hit.flag)]=true;derive();addMarkers();note.textContent=hit.text;msg.textContent=hit.text;saveGame();
    };
   }
  });
 });
 button(p,'調査に戻る',()=>{game.flags.c4_mode='idle';settle();});saveGame();
}
if(location.hostname==="127.0.0.1")window.KOEI_C4_TEST={D,derive,available,has,all,compareConfig,runConversation,choices,compare,settle,renderQuiz,quit};
})();
