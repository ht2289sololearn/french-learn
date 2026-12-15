{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load=(k,d)=>{try{const v=localStorage.getItem('fr-'+k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem('fr-'+k,JSON.stringify(v))}catch(e){}};
const J=h=>h.replace(/\{\{(.+?)\}\}/g,(m,x)=>`<span class="fr" lang="fr">${x}</span>`);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>a.filter((x,i)=>a.indexOf(x)===i);
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 9a4 4 0 0 1 0 6"/><path d="M19 6.5a8 8 0 0 1 0 11"/></svg>';
const sayBtn=(t,l)=>`<button type="button" class="say" data-say="${esc(t)}" aria-label="${esc(l||'播放發音：'+t)}">${SPK}</button>`;
/* 比對答案用：統一大小寫、撇號、空白；strip 再去掉重音符號 */
const norm=s=>String(s).normalize('NFC').toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g,' ').replace(/\s*'\s*/g,"'").trim().replace(/[.!?。！？]+$/,'').trim();
const strip=s=>norm(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/œ/g,'oe').replace(/æ/g,'ae');
/* 「allé(e)(s)」展開成所有可接受的寫法 */
function expand(s){const m=s.match(/\(([^)]*)\)/);if(!m)return [s];const a=s.slice(0,m.index),b=s.slice(m.index+m[0].length);return uniq([...expand(a+b),...expand(a+m[1]+b)])}

/* ---------- 提示訊息 ---------- */
let tt;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)}

/* ---------- 語音 ---------- */
let rate=load('rate',1), warned=false;
function voice(){try{const vs=speechSynthesis.getVoices();return vs.find(v=>/^fr[-_]FR/i.test(v.lang))||vs.find(v=>/^fr/i.test(v.lang))}catch(e){return null}}
const spoken=t=>String(t).replace(/／elles?/g,'').replace(/‿/g,'').replace(/\((e|s)\)/g,'');
function say(t,queue){
 try{
  const s=window.speechSynthesis; if(!s) throw 0;
  if(!queue) s.cancel();
  const u=new SpeechSynthesisUtterance(spoken(t)); u.lang='fr-FR'; u.rate=rate;
  const v=voice(); if(v) u.voice=v;
  else if(!warned && s.getVoices().length){warned=true;toast('這台裝置沒有法語語音，發音可能不準。可在系統設定加入「Français」語音。')}
  s.speak(u);
 }catch(e){toast('這個瀏覽器不支援語音播放')}
}
function setRate(r){rate=r;save('rate',r);$('#r-slow').setAttribute('aria-pressed',r<1);$('#r-norm').setAttribute('aria-pressed',r>=1)}
$('#r-slow').onclick=()=>{setRate(.7);say('lentement')};
$('#r-norm').onclick=()=>{setRate(1);say('normal')};
setRate(rate);
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b){e.preventDefault();say(b.dataset.say)}});

/* ---------- 練習紀錄：{key:[對,錯]} ---------- */
let ST=load('stats',{});
const lvl=k=>{const s=ST[k];if(!s)return 0;const n=s[0]+s[1];if(n<2)return 0;const a=s[0]/n;return a>=.85&&s[0]>=3?3:a<.6?1:2};

/* ---------- 字母發音 ---------- */
const AL=[];
ALPHA_GROUPS.forEach((g,gi)=>g.k.forEach(k=>AL.push({sp:k[0],ipa:k[1],zy:k[2],mem:k[3],e1:k[4].split('|'),e2:k[5].split('|'),tip:k[6],gi,note:g.note})));
const isLong=s=>s.length>7;
const ipaTxt=s=>s.startsWith('（')?s:'/'+s+'/';
let asel=load('asel',0); if(!AL[asel])asel=0;
function alphaGrid(){
 let h='', n=0;
 ALPHA_GROUPS.forEach((g,gi)=>{
  h+=`<div class="agrp"><h3>${esc(g.n)}</h3><div class="agrid">`;
  g.k.forEach(()=>{const a=AL[n], l=lvl('a|'+a.sp);
   h+=`<button type="button" class="kc" data-ai="${n}" aria-pressed="${n===asel}" aria-label="${esc(a.sp+'，'+a.zy)}">${l?`<i class="m${l}"></i>`:''}<b lang="fr"${isLong(a.sp)?' class="sm"':''}>${esc(a.sp)}</b><small>${esc(ipaTxt(a.ipa))}</small></button>`;n++});
  h+='</div></div>';
 });
 const g=$('#agrid');g.innerHTML=h;g.classList.toggle('hide-r',!$('#showR').checked);
}
function alphaDet(open){
 const a=AL[asel], d=$('#adet');
 const ex=e=>`<span lang="fr" style="font-size:19px">${esc(e[0])}</span>（${esc(e[1])}）${sayBtn(e[0])}`;
 d.innerHTML=`<button type="button" class="x" id="ax-close" aria-label="關閉">×</button>
 <div class="big"><b lang="fr"${isLong(a.sp)?' class="sm"':''}>${esc(a.sp)}</b></div>
 <div class="body">
  <div style="display:flex;align-items:center;gap:12px;justify-content:space-between;flex-wrap:wrap">
   <div><span class="ro">${esc(ipaTxt(a.ipa))}</span>　<span style="color:var(--mute)">注音近似：${esc(a.zy)}</span></div>
   <div style="display:flex;gap:6px">${sayBtn(a.e1[0],'播放例字 '+a.e1[0])}<button type="button" class="btn" id="aprev" aria-label="上一個">‹</button><button type="button" class="btn" id="anext" aria-label="下一個">›</button></div>
  </div>
  <dl>
   <dt>記憶法</dt><dd>${esc(a.mem)}</dd>
   <dt>例字</dt><dd>${ex(a.e1)}<br>${ex(a.e2)}</dd>
   <dt>發音提示</dt><dd>${esc(a.tip)}</dd>
   <dt>${esc(ALPHA_GROUPS[a.gi].n)}</dt><dd style="color:var(--mute);font-size:15px">${esc(a.note)}</dd>
  </dl>
 </div>`;
 $('#aprev').onclick=()=>pickA((asel+AL.length-1)%AL.length,true);
 $('#anext').onclick=()=>pickA((asel+1)%AL.length,true);
 $('#ax-close').onclick=()=>d.classList.remove('open');
 if(open)d.classList.add('open');
}
function pickA(i,speak){asel=i;save('asel',i);$$('#agrid .kc').forEach(c=>c.setAttribute('aria-pressed',+c.dataset.ai===i));alphaDet(true);if(speak)say(AL[i].e1[0])}
$('#agrid').addEventListener('click',e=>{const c=e.target.closest('.kc');if(c)pickA(+c.dataset.ai,true)});
$('#showR').onchange=alphaGrid;
function alphaExtras(){
 $('#letters').innerHTML=LETTERS.map(l=>{const k=lvl('L|'+l[0]);return `<button type="button" class="kc" data-say="${esc(l[1])}" aria-label="${esc(l[0]+'，唸 '+l[2])}">${k?`<i class="m${k}"></i>`:''}<b lang="fr">${l[0]}${l[0].toLowerCase()}</b><small>${esc(l[2])}</small></button>`}).join('');
 const hl=(w,sp)=>{const i=w.indexOf(sp);return i<0?esc(w):esc(w.slice(0,i))+'<b>'+esc(sp)+'</b>'+esc(w.slice(i+sp.length))};
 $('#apairs').innerHTML=ALPHA_PAIRS.map(p=>`<div class="pair"><div class="pw"><button type="button" data-say="${esc(p[1])}" lang="fr">${hl(p[1],p[0])}</button><button type="button" data-say="${esc(p[3])}" lang="fr">${hl(p[3],p[2])}</button></div><p>${esc(p[4])}</p></div>`).join('');
}

/* ---------- 單字資料 ---------- */
const WORDS=[];
Object.entries(WORD_CATS).forEach(([c,txt])=>txt.split('\n').forEach(l=>{const [t,g,m]=l.split('|');if(!t)return;
 const gd=g||(/^(le|un) /.test(t)?'m':/^(la|une) /.test(t)?'f':'');WORDS.push({t,g:gd,m,c})}));
const VLIST=VERBS.split('\n').filter(Boolean).map(l=>{const [t,,m,g]=l.split('|');const refl=/^(se |s')/.test(t);return{t,m,g:+g,refl,base:refl?t.replace(/^se |^s'/,''):t}});
VLIST.forEach(v=>WORDS.push({t:v.t,g:'',m:v.m,c:'動詞'}));
const gdTag=g=>g?`<span class="gd ${g}">${g==='m'?'陽':'陰'}</span>`:'';

/* ---------- 動詞變位引擎 ---------- */
const P=['je','tu','il／elle','nous','vous','ils／elles'];
const VOW=/^[aeiouyhàâäéèêëîïôöûùü]/i;
const RP=['me','te','se','nous','vous','se'], RPe=["m'","t'","s'",'nous ','vous ',"s'"];
const AV=['ai','as','a','avons','avez','ont'], ET=['suis','es','est','sommes','êtes','sont'], AL6=['vais','vas','va','allons','allez','vont'];
const AG=['(e)','(e)','(e)','(e)s','(e)(s)','(e)s'];
const DOUBLE=['appeler','rappeler','jeter','rejeter'];
const CONS='[^aeiouyàâäéèêëîïôöûùü]';
/* 回傳 [主詞部分, 其餘]，處理 je→j'、me→m' 的省略 */
function line(i,form,refl){
 let s=form;
 if(refl)s=(VOW.test(s)?RPe[i]:RP[i]+' ')+s;
 if(i===0&&VOW.test(s))return ["j'",s];
 return [P[i]+' ',s];
}
function conj(v){
 const b=v.base, ir=IRREG[b];
 let p, fs, pp, impStem, why=[], ch='';
 if(ir){
  p=ir.p.slice(); fs=ir.fs; pp=ir.pp;
  impStem=ir.is||p[3].slice(0,-3);
  why.push(`<b>${esc(b)}</b> 是<b>不規則動詞</b>，現在式六個形要直接背。`);
  why.push(`未來式和條件式的字根是「<b>${esc(fs)}-</b>」，過去分詞是「<b>${esc(pp)}</b>」。`);
  if(ir.is)why.push(`未完成過去式的字根很特別：「<b>${esc(ir.is)}-</b>」（不是從 nous 形來的）。`);
 }else if(v.g===2){
  const s=b.slice(0,-2);
  p=[s+'is',s+'is',s+'it',s+'issons',s+'issez',s+'issent']; fs=b; pp=s+'i'; impStem=s+'iss';
  why.push(`字尾是 -ir，屬於<b>第二組</b>（像 finir）。去掉 -ir 得到字根「${esc(s)}」，單數接 -is、-is、-it，<b>複數要多加 -iss-</b>：nous ${esc(s)}<b>issons</b>。`);
 }else if(v.g===3){
  const s=b.slice(0,-2);
  p=[s+'s',s+'s',s,s+'ons',s+'ez',s+'ent']; fs=b.slice(0,-1); pp=s+'u'; impStem=s;
  why.push(`字尾是 -re 的規則動詞（第三組）。去掉 -re 得到字根「${esc(s)}」，接 -s、-s、（什麼都不加）、-ons、-ez、-ent：il ${esc(s)}（沒有字尾）。過去分詞是字根＋u。`);
 }else{
  const s=b.slice(0,-2);
  let mute=s;
  if(DOUBLE.includes(b)){mute=s+s.slice(-1);ch='double'}
  else if(/y$/.test(s)){mute=s.slice(0,-1)+'i';ch='y'}
  else if(new RegExp('e'+CONS+'$').test(s)){mute=s.replace(new RegExp('e('+CONS+')$'),'è$1');ch='e'}
  else if(new RegExp('é'+CONS+'+$').test(s)){mute=s.replace(new RegExp('é('+CONS+'+)$'),'è$1');ch='é'}
  const soft=/c$/.test(s)?s.slice(0,-1)+'ç':/g$/.test(s)?s+'e':s;
  if(soft!==s)ch=/c$/.test(s)?'c':'g';
  p=[mute+'e',mute+'es',mute+'e',soft+'ons',s+'ez',mute+'ent'];
  fs=(ch==='é'?s:mute)+'er'; pp=s+'é'; impStem=soft;
  why.push(`字尾是 -er，屬於<b>第一組</b>，是最大、最規則的一組。去掉 -er 得到字根「${esc(s)}」，接上 -e、-es、-e、-ons、-ez、-ent。其中 -e、-es、-ent 都不發音，所以 je、tu、il、ils 四個形唸起來一樣。`);
  const CH={
   c:`拼字小變化：c 在 o、a 前面會唸成 k，所以要寫成 <b>ç</b> 保持「ㄙ」的音：nous ${esc(soft)}ons、je ${esc(soft)}ais。`,
   g:`拼字小變化：g 在 o、a 前面會唸成硬的 g，所以要多加一個 <b>e</b> 保持「ㄖ」的音：nous ${esc(soft)}ons、je ${esc(soft)}ais。`,
   e:`拼字小變化：字根的 e 後面接一個子音、再接不發音的字尾時，e 要變成 <b>è</b>：je ${esc(mute)}e。nous、vous 不變；未來式也用 è：je ${esc(mute)}erai。`,
   'é':`拼字小變化：é 遇到不發音的字尾時變成 <b>è</b>：je ${esc(mute)}e。nous、vous 和未來式保持 é：je ${esc(s)}erai。`,
   double:`拼字小變化：遇到不發音的字尾時，子音要<b>重複</b>：je ${esc(mute)}e。nous、vous 不重複；未來式也重複：j'${esc(mute)}erai。`,
   y:`拼字小變化：y 遇到不發音的 e 時變成 <b>i</b>：je ${esc(mute)}e。nous、vous 保持 y：nous ${esc(s)}ons。`};
  if(CH[ch])why.push(CH[ch]);
 }
 const etre=v.refl||(ir&&ir.e)||ETRE_VERBS.includes(b);
 const T={};
 T.pres=p.map((f,i)=>line(i,f,v.refl));
 T.fp=AL6.map((a,i)=>{const [s0,r]=line(i,a,false);return [s0,r+' '+(v.refl?(VOW.test(b)?RPe[i]:RP[i]+' '):'')+b]});
 T.pc=etre?ET.map((a,i)=>line(i,a+' '+pp+AG[i],v.refl)):AV.map((a,i)=>line(i,a+' '+pp,false));
 /* 未完成過去式：nous 的字根＋ais…；ions／iez 前面 ç→c、ge→g */
 const ist=i=>i===3||i===4?impStem.replace(/ç$/,'c').replace(/ge$/,'g'):impStem;
 T.imp=['ais','ais','ait','ions','iez','aient'].map((e,i)=>line(i,ist(i)+e,v.refl));
 T.fut=['ai','as','a','ons','ez','ont'].map((e,i)=>line(i,fs+e,v.refl));
 T.cond=['ais','ais','ait','ions','iez','aient'].map((e,i)=>line(i,fs+e,v.refl));
 let iv=ir&&'imp' in ir?ir.imp:[p[1],p[3],p[4]];
 if(iv&&!(ir&&ir.imp))iv=[iv[0].endsWith('es')?iv[0].slice(0,-1):iv[0],iv[1],iv[2]];
 T.impv=iv?(v.refl?[iv[0]+'-toi',iv[1]+'-nous',iv[2]+'-vous']:iv):null;
 const ppr=b==='être'?'étant':b==='avoir'?'ayant':b==='savoir'?'sachant':ist(0)+'ant';
 why.push(etre?(v.refl?`這是<b>反身動詞</b>：動詞前面要加一個和主詞一致的代名詞（me、te、se、nous、vous、se；母音前變 m'、t'、s'）。複合過去式一律用 <b>être</b>，過去分詞要跟主詞一致：(e) 表示主詞是女生時加 e，(s) 表示複數加 s。`
   :`複合過去式用 <b>être</b>（不是 avoir）。過去分詞要跟主詞的陰陽性、單複數一致：(e) 表示主詞是女生時加 e，(s) 表示複數加 s。`)
   :'複合過去式用 <b>avoir</b>＋過去分詞，過去分詞不用變化。');
 if(!T.impv)why.push(`${esc(b)} 沒有祈使句（不能用來命令別人）。`);
 return {T,pp,ppr,why,etre};
}
const TN=[['pres','現在式','現在正在做的事、習慣、事實。（第 7、12 課）'],['fp','近未來式','aller＋原形：馬上要…、打算…。（第 16 課）'],['pc','複合過去式','已經完成的過去動作：…了。（第 19、20 課）'],['imp','未完成過去式','過去的狀態、習慣、背景：以前常…、那時候…。（第 24 課）'],['fut','簡單未來式','將來會…。（第 25 課）'],['cond','條件式','禮貌的請求和假設：我想要…、我會…。（第 26 課）']];
const TNAME=Object.fromEntries(TN.map(t=>[t[0],t[1]]));
const lineStr=l=>l[0]+l[1];

/* ---------- 練習 ---------- */
const AQ=AL.filter(a=>a.gi<6&&!a.ipa.startsWith('（'));
const QT=['pres','pres','pres','pc','imp','fut'];
const QSETS={
 a:{n:'拼字讀音',modes:[['r','看拼字選讀音'],['c','聽讀音選拼字']]},
 L:{n:'字母唸法',modes:[['r','看字母選唸法'],['c','聽唸法選字母']]},
 w:{n:'單字',modes:[['fz','法→中'],['zf','中→法'],['d','聽寫']]},
 v:{n:'動詞變位',modes:[['t','打字輸入'],['c','選擇題']]}
};
function items(){
 if(qs==='a')return AQ.map(a=>({k:'a|'+a.sp,q:a.sp,a:a.ipa,zy:a.zy,s:a.e1[0],ex:a.e1}));
 if(qs==='L')return LETTERS.map(l=>({k:'L|'+l[0],q:l[0]+l[0].toLowerCase(),a:l[1],zy:l[2],s:l[1]}));
 if(qs==='w')return WORDS.map(w=>({k:'w|'+w.t,q:w.t,a:w.m,g:w.g,s:w.t}));
 return null;
}
let qs=load('qs','a'), qm=load('qm','r'), cur=null, last=null, sess={n:0,ok:0,str:0}, answered=false;
if(!QSETS[qs])qs='a';
const wpick=(arr,key)=>{let tot=0;const ws=arr.map(it=>{const k=key(it),s=ST[k]||[0,0];const w=k===last?0:Math.max(.25,1+s[1]*2-s[0]*.3);tot+=w;return w});let x=Math.random()*tot;for(let i=0;i<arr.length;i++){x-=ws[i];if(x<=0)return arr[i]}return arr[0]};
function pickVerbQ(){
 /* 先隨機挑 40 個候選題，再依錯誤次數加權，讓錯過的題目更常出現 */
 const wrong=Object.keys(ST).filter(k=>k.startsWith('v|')&&ST[k][1]>0);
 const cand=[];
 for(let n=0;n<40;n++){const vi=Math.floor(Math.random()*VLIST.length),t=QT[Math.floor(Math.random()*QT.length)],i=Math.floor(Math.random()*6);cand.push(`v|${VLIST[vi].t}|${t}|${i}`)}
 const k=wpick(uniq(cand.concat(wrong)),x=>x);
 const [,vt,t,i]=k.split('|'), v=VLIST.find(x=>x.t===vt), c=conj(v), ln=c.T[t][+i];
 return {k,v,t,i:+i,ln,all:c.T,ans:ln[1],full:lineStr(ln),s:lineStr(ln)};
}
const accRow=`<div class="acc" aria-label="輸入重音字母">${['é','è','ê','à','â','ç','ù','û','î','ô','ë','ï','œ',"'"].map(c=>`<button type="button" data-ins="${c}" lang="fr">${c}</button>`).join('')}</div>`;
function typer(label){
 return `<form class="typer" id="qform"><input type="text" id="qin" lang="fr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${esc(label)}"><button class="btn pri" type="submit">確定</button></form>${accRow}`;
}
function hookTyper(check){
 $('#qform').onsubmit=e=>{e.preventDefault();if(answered){qRender();return}const v=$('#qin').value;if(!v.trim()){$('#qin').focus();return}check(v)};
 $$('#qa [data-ins]').forEach(b=>b.onclick=()=>{const i=$('#qin'),p=i.selectionStart??i.value.length;i.value=i.value.slice(0,p)+b.dataset.ins+i.value.slice(i.selectionEnd??p);i.focus();i.setSelectionRange(p+1,p+1)});
 setTimeout(()=>{const i=$('#qin');if(i)i.focus({preventScroll:true})},30);
}
/* 比對打字答案：完全正確／只差重音／錯 */
function judge(input,accepted){
 const n=norm(input), s=strip(input);
 if(accepted.some(a=>norm(a)===n))return 2;
 if(accepted.some(a=>strip(a)===s))return 1;
 return 0;
}
function qRender(){
 const ms=QSETS[qs].modes.map(m=>m[0]);
 if(!ms.includes(qm))qm=ms[0];
 $('#qset').innerHTML=Object.entries(QSETS).map(([k,v])=>`<button type="button" class="chip" data-qs="${k}" aria-pressed="${k===qs}">${v.n}</button>`).join('');
 $('#qmode').innerHTML=QSETS[qs].modes.map(([k,v])=>`<button type="button" class="chip" data-qm="${k}" aria-pressed="${k===qm}">${v}</button>`).join('');
 answered=false;$('#qfb').textContent='';$('#qfb').className='fb';
 const q=$('#qq'), a=$('#qa');
 if(qs==='v'){
  cur=pickVerbQ();last=cur.k;
  const hint=`${esc(cur.v.t)}（${esc(cur.v.m)}）・${TNAME[cur.t]}`;
  q.innerHTML=`<b class="long" lang="fr">${esc(cur.ln[0].trim())} ＿＿＿</b><span class="hint">${hint}</span>`;
  if(qm==='t'){
   a.innerHTML=typer('動詞變位答案');
   const acc=expand(cur.ans).concat(expand(cur.full));
   hookTyper(v=>{const r=judge(v,acc);grade(r>0,null,r===1)});
  }else{
   const pool=uniq(Object.entries(cur.all).filter(([t])=>t!=='impv').flatMap(([t,ls])=>(t===cur.t?ls:[ls[cur.i]]).map(l=>l[1]))).filter(x=>x!==cur.ans);
   const same=uniq(cur.all[cur.t].map(l=>l[1])).filter(x=>x!==cur.ans);
   const ds=shuffle(same).slice(0,2);const rest=shuffle(pool.filter(x=>!ds.includes(x)));while(ds.length<3&&rest.length)ds.push(rest.shift());
   a.innerHTML=`<div class="opts">${shuffle([cur.ans,...ds]).map(o=>`<button type="button" data-ans="${esc(o)}" lang="fr">${esc(o)}</button>`).join('')}</div>`;
  }
  qStats();return;
 }
 const p=items();
 cur=wpick(p,it=>it.k);last=cur.k;
 const pickDs=(key)=>shuffle(uniq(p.map(key)).filter(x=>x!==key(cur))).slice(0,3);
 if(qs==='w'){
  if(qm==='d'){
   q.innerHTML=`<b class="long">聽寫</b>${sayBtn(cur.s,'再聽一次')}<span class="hint">寫出你聽到的法文（提示：${esc(cur.a)}）。名詞要連冠詞一起寫。</span>`;
   a.innerHTML=typer('聽寫答案');
   hookTyper(v=>{const r=judge(v,[cur.q]);grade(r>0,null,r===1)});
   setTimeout(()=>say(cur.s),250);
  }else if(qm==='fz'){
   const ds=shuffle(p.filter(x=>x.a!==cur.a&&x.q!==cur.q)).filter((x,i,arr)=>arr.findIndex(y=>y.a===x.a)===i).slice(0,3);
   q.innerHTML=`<b class="long" lang="fr">${esc(cur.q)}</b><span class="hint">${gdTag(cur.g)} 這是什麼意思？</span>${sayBtn(cur.s)}`;
   a.innerHTML=`<div class="opts">${shuffle([cur,...ds]).map(o=>`<button type="button" data-ans="${esc(o.q)}" style="font-size:17px">${esc(o.a)}</button>`).join('')}</div>`;
  }else{
   const ds=shuffle(p.filter(x=>x.a!==cur.a&&x.q!==cur.q)).filter((x,i,arr)=>arr.findIndex(y=>y.q===x.q)===i).slice(0,3);
   q.innerHTML=`<b class="long">${esc(cur.a)}</b><span class="hint">選出正確的法文</span>`;
   a.innerHTML=`<div class="opts">${shuffle([cur,...ds]).map(o=>`<button type="button" data-ans="${esc(o.q)}" lang="fr">${esc(o.q)}</button>`).join('')}</div>`;
  }
  qStats();return;
 }
 /* 拼字讀音、字母：用 a（音標或名稱）判斷對錯，因為不同拼字可能同音 */
 const ds=pickDs(x=>x.a);
 const optA=shuffle([cur.a,...ds]);
 if(qm==='r'){
  q.innerHTML=`<b lang="fr"${cur.q.length>7?' class="long"':''}>${esc(cur.q)}</b><span class="hint">${qs==='a'?'這個拼字怎麼唸？':'這個字母怎麼唸？'}</span>`;
  a.innerHTML=`<div class="opts">${optA.map(o=>{const it=p.find(x=>x.a===o);return `<button type="button" data-ans="${esc(o)}">${qs==='a'?esc(ipaTxt(o)):`<span lang="fr">${esc(o)}</span>`}<br><small style="font-weight:400;font-size:14px">${esc(it.zy)}</small></button>`}).join('')}</div>`;
 }else{
  q.innerHTML=`<b class="long">${qs==='a'?esc(ipaTxt(cur.a)):'聽一聽'}</b>${sayBtn(cur.s,'播放')}<span class="hint">${qs==='a'?`注音近似：${esc(cur.zy)}。例字：${esc(cur.ex[1])}`:'選出你聽到的字母'}</span>`;
  a.innerHTML=`<div class="opts">${optA.map(o=>{const it=o===cur.a?cur:p.find(x=>x.a===o);return `<button type="button" data-ans="${esc(o)}" lang="fr" style="font-size:24px">${esc(it.q)}</button>`}).join('')}</div>`;
  setTimeout(()=>say(cur.s),250);
 }
 qStats();
}
function grade(ok,btn,accentOnly){
 if(answered)return;answered=true;
 const s=ST[cur.k]||[0,0];s[ok?0:1]++;ST[cur.k]=s;save('stats',ST);
 sess.n++;if(ok){sess.ok++;sess.str++}else sess.str=0;
 const fb=$('#qfb');fb.className='fb '+(ok?'good':'wrong');
 let ans;
 if(qs==='v')ans=cur.full;
 else if(qs==='w')ans=`${cur.q} ＝ ${cur.a}`;
 else if(qs==='a')ans=`${cur.q} ＝ ${ipaTxt(cur.a)}（${cur.zy}），例如 ${cur.ex[0]}`;
 else ans=`${cur.q} 唸 ${cur.a}（${cur.zy}）`;
 const note=accentOnly?`<span class="nt">算你對，但要注意重音符號：正確拼法是 <span lang="fr">${esc(qs==='v'?cur.full:cur.q)}</span></span>`:'';
 fb.innerHTML=(ok?'答對了！':'正確答案：')+`<span lang="fr">${esc(ans)}</span>`+note+(ok?'':'　<button type="button" class="btn" id="qnext">下一題</button>');
 const key=qs==='v'?cur.ans:(qs==='w'?cur.q:cur.a);
 $$('#qa [data-ans]').forEach(b=>{b.disabled=true;if(b.dataset.ans===key)b.classList.add('good')});
 if(btn&&!ok)btn.classList.add('wrong');
 say(cur.s);
 if(ok)setTimeout(()=>{if(answered&&location.hash.slice(1)==='quiz'&&last===cur.k)qRender()},accentOnly?2600:1100);
 else{const n=$('#qnext');if(n){n.onclick=qRender;n.focus({preventScroll:true})}}
 qStats();
}
function qStats(){
 $('#s-n').textContent=sess.n;$('#s-p').textContent=sess.n?Math.round(sess.ok/sess.n*100)+'%':'–';$('#s-s').textContent=sess.str;
 const m=(keys,lab)=>{const n=keys.filter(k=>lvl(k)===3).length;return `<div style="margin-bottom:10px;font-size:15px">${lab}：${n} / ${keys.length}<div class="bar"><i style="width:${n/keys.length*100}%"></i></div></div>`};
 $('#mast').innerHTML=m(AQ.map(a=>'a|'+a.sp),'拼字讀音')+m(LETTERS.map(l=>'L|'+l[0]),'字母唸法')+m(WORDS.map(w=>'w|'+w.t),'單字');
 const disp=k=>{const x=k.split('|');if(x[0]==='v')return `${x[1]}・${TNAME[x[2]]}・${P[+x[3]]}`;return x.slice(1).join('|')};
 const w=Object.entries(ST).filter(([c,s])=>s[1]>0).sort((a,b)=>(b[1][1]-b[1][0]*.5)-(a[1][1]-a[1][0]*.5)).slice(0,12);
 $('#weak').innerHTML=w.length?w.map(([c,s])=>`<span lang="fr">${esc(disp(c))}<small>錯${s[1]}</small></span>`).join(''):'<span style="font-size:15px;border:0;padding:0;color:var(--mute);background:none">還沒有答錯的題目，繼續保持！</span>';
}
$('#qa').addEventListener('click',e=>{const b=e.target.closest('[data-ans]');if(b&&!answered){const key=qs==='v'?cur.ans:(qs==='w'?cur.q:cur.a);grade(b.dataset.ans===key,b,false)}});
$('#qset').addEventListener('click',e=>{const b=e.target.closest('[data-qs]');if(b){qs=b.dataset.qs;save('qs',qs);last=null;qRender()}});
$('#qmode').addEventListener('click',e=>{const b=e.target.closest('[data-qm]');if(b){qm=b.dataset.qm;save('qm',qm);qRender()}});
$('#qreset').onclick=()=>{const b=$('#qreset');if(b.dataset.c){ST={};save('stats',ST);sess={n:0,ok:0,str:0};b.textContent='清除練習紀錄';delete b.dataset.c;qRender();alphaGrid();alphaExtras();toast('已清除練習紀錄')}else{b.dataset.c=1;b.textContent='再按一次確認清除'}};

/* ---------- 文法 ---------- */
let li=load('li',0), done=load('done',[]);
if(!LESSONS[li])li=0;
function labelStack(root){root.querySelectorAll('table.stack').forEach(t=>{const h=[...t.rows[0].cells].map(c=>c.textContent);[...t.rows].slice(1).forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.l=h[i]||''))})}
function lList(){
 let h='',lv='';
 LESSONS.forEach((l,i)=>{if(l.lv!==lv){lv=l.lv;h+=`<div class="lvh">${esc(lv)}</div>`}
  h+=`<button type="button" data-li="${i}" aria-current="${i===li}"><span>第${i+1}課</span>${J(esc(l.t))}${done.includes(i)?'<b class="dn" aria-label="已完成">✓</b>':''}</button>`});
 $('#llist').innerHTML=h;
 $('#lsel').innerHTML=LESSONS.map((l,i)=>`<option value="${i}"${i===li?' selected':''}>第${i+1}課　${esc(l.t)}${done.includes(i)?' ✓':''}</option>`).join('');
}
function lRender(){
 const l=LESSONS[li], d=done.includes(li);
 const el=$('#lesson');
 el.innerHTML=`<span class="lv">第 ${li+1} 課・${esc(l.lv)}</span><h2>${esc(l.t)}</h2><p class="goal"><b>學完這課你會：</b>${esc(l.goal)}</p>
 ${J(l.body)}
 <h3>例句</h3><div class="exs">${l.ex.map(e=>`<div class="exl">${sayBtn(e[0])}<div><div class="frs" lang="fr">${esc(e[0])}</div><div class="zh">${esc(e[1])}</div></div></div>`).join('')}</div>
 <h3>練習題</h3><p style="color:var(--mute)">先自己想答案，再點開對照。</p>
 ${l.dr.map((x,i)=>`<details class="dr"><summary>${i+1}. ${J(x[0])}</summary><div>${J(x[1])}</div></details>`).join('')}
 <div class="lnav">
  <button type="button" class="btn" id="lprev"${li===0?' disabled':''}>‹ 上一課</button>
  <button type="button" class="btn${d?'':' pri'}" id="ldone">${d?'已完成 ✓（再按取消）':'我學會了，標記完成'}</button>
  <button type="button" class="btn" id="lnext"${li===LESSONS.length-1?' disabled':''}>下一課 ›</button>
 </div>`;
 labelStack(el);
 $('#lprev').onclick=()=>goL(li-1);$('#lnext').onclick=()=>goL(li+1);
 $('#ldone').onclick=()=>{done=d?done.filter(x=>x!==li):done.concat(li);save('done',done);lList();lRender();if(!d&&li<LESSONS.length-1)toast('很棒！下一課：'+LESSONS[li+1].t)};
}
function goL(i){if(i<0||i>=LESSONS.length)return;li=i;save('li',li);lList();lRender();history.replaceState(null,'','#lessons');$('#v-lessons').scrollIntoView({block:'start'})}
$('#llist').addEventListener('click',e=>{const b=e.target.closest('[data-li]');if(b)goL(+b.dataset.li)});
$('#lsel').onchange=e=>goL(+e.target.value);

/* ---------- 單字 ---------- */
let wc=load('wc','全部'), wmode='list', wdir='fz', deck=[], di=0, flipped=false;
const CATS=['全部',...Object.keys(WORD_CATS),'動詞'];
if(!CATS.includes(wc))wc='全部';
WORDS.forEach(w=>w.n=strip(w.t));
function wFilter(){
 const raw=$('#wq').value.trim(), q=strip(raw);
 return WORDS.filter(w=>(wc==='全部'||w.c===wc)&&(!raw||w.n.includes(q)||w.m.includes(raw)));
}
function wordHTML(w){return `<div class="w">${sayBtn(w.t)}<div><div class="t" lang="fr">${esc(w.t)}${gdTag(w.g)}</div><div class="m">${esc(w.m)}</div>${wc==='全部'?`<div class="cat">${esc(w.c)}</div>`:''}</div></div>`}
function wRender(){
 $('#wcats').innerHTML=CATS.map(c=>`<button type="button" class="chip" data-wc="${esc(c)}" aria-pressed="${c===wc}">${esc(c)}</button>`).join('');
 const list=wFilter();
 $('#wcount').textContent=`共 ${list.length} 個單字`;
 $('#wm-list').setAttribute('aria-pressed',wmode==='list');$('#wm-card').setAttribute('aria-pressed',wmode==='card');
 if(wmode==='list'){$('#wout').innerHTML=list.length?`<div class="wlist">${list.map(wordHTML).join('')}</div>`:'<p class="lead">找不到符合的單字，換個關鍵字試試。</p>';return}
 deck=shuffle(list);di=0;flipped=false;fRender();
}
function fRender(){
 if(!deck.length){$('#wout').innerHTML='<p class="lead">這個分類沒有單字。</p>';return}
 if(di>=deck.length){$('#wout').innerHTML=`<div class="flash"><div class="fcard"><div class="m">這一輪背完了！</div><p>共 ${deck.length} 張卡片</p></div><div class="fbtns"><button type="button" class="btn pri" id="fagain">重新洗牌再來一輪</button></div></div>`;$('#fagain').onclick=wRender;return}
 const w=deck[di];
 const fr=`<div class="t" lang="fr">${esc(w.t)}</div>${w.g?`<div>${gdTag(w.g)}</div>`:''}`, zh=`<div class="m">${esc(w.m)}</div>`;
 const front=wdir==='fz'?fr:zh, back=wdir==='fz'?zh:fr;
 $('#wout').innerHTML=`<div class="flash">
  <div class="fbtns" style="margin-bottom:12px"><div class="seg" role="group" aria-label="方向"><button type="button" data-wd="fz" aria-pressed="${wdir==='fz'}">看法文想中文</button><button type="button" data-wd="zf" aria-pressed="${wdir==='zf'}">看中文想法文</button></div></div>
  <div class="count">第 ${di+1} / ${deck.length} 張・${esc(w.c)}</div>
  <div class="fcard">${front}${wdir==='fz'?sayBtn(w.t):''}${flipped?back+(wdir==='zf'?sayBtn(w.t):''):'<p style="color:var(--mute)">想一想，再看答案</p>'}</div>
  <div class="fbtns">${flipped?`<button type="button" class="btn" id="fno">還不熟，等等再考</button><button type="button" class="btn pri" id="fyes">記住了</button>`:`<button type="button" class="btn pri" id="fflip">看答案</button>`}</div></div>`;
 if(flipped){$('#fyes').onclick=()=>{di++;flipped=false;fRender()};$('#fno').onclick=()=>{const c=deck.splice(di,1)[0];deck.splice(Math.min(deck.length,di+3+Math.floor(Math.random()*4)),0,c);flipped=false;fRender()};say(w.t)}
 else $('#fflip').onclick=()=>{flipped=true;fRender()};
 $$('[data-wd]').forEach(b=>b.onclick=()=>{wdir=b.dataset.wd;flipped=false;fRender()});
}
$('#wcats').addEventListener('click',e=>{const b=e.target.closest('[data-wc]');if(b){wc=b.dataset.wc;save('wc',wc);wRender()}});
$('#wq').addEventListener('input',wRender);
$('#wm-list').onclick=()=>{wmode='list';wRender()};
$('#wm-card').onclick=()=>{wmode='card';wRender()};

/* ---------- 動詞變位 ---------- */
let vg=0, vi=load('vi',0);
if(!VLIST[vi])vi=0;
const GN=['','第一組・-er','第二組・-ir','第三組・不規則／-re'];
function cjRow(l){return `<button type="button" class="cj" data-say="${esc(lineStr(l))}"><span><em>${esc(l[0])}</em>${esc(l[1])}</span>${SPK}</button>`}
function vRender(){
 $('#vgrp').innerHTML=['全部','第一組 -er','第二組 -ir','第三組'].map((n,i)=>`<button type="button" class="chip" data-vg="${i}" aria-pressed="${i===vg}">${n}</button>`).join('');
 const opts=VLIST.map((v,i)=>[v,i]).filter(([v])=>!vg||v.g===vg);
 if(!opts.some(([,i])=>i===vi))vi=opts[0][1];
 $('#vsel').innerHTML=opts.map(([v,i])=>`<option value="${i}"${i===vi?' selected':''}>${esc(v.t)}　${esc(v.m)}</option>`).join('');
 const v=VLIST[vi], c=conj(v);
 const ir=IRREG[v.base];
 $('#vout').innerHTML=`<div class="vhead"><span class="t" lang="fr">${esc(v.t)}</span>${sayBtn(v.t)}<span style="font-size:20px">${esc(v.m)}</span><span class="g">${ir?'不規則動詞':GN[v.g]}</span>${v.refl?'<span class="g" style="background:var(--ai)">反身動詞</span>':''}</div>
 <div class="why">${c.why.join('<br>')}</div>
 <div class="vforms">${TN.map(([k,n,d])=>`<div class="vf" lang="fr"><div class="n" lang="zh-Hant">${n}</div><p lang="zh-Hant">${d}</p>${c.T[k].map(cjRow).join('')}</div>`).join('')}
  <div class="vf"><div class="n">祈使句</div><p>命令、請求、建議：（你）…吧、（我們）…吧、（您／你們）…吧。（第 18 課）${c.T.impv&&!(ir&&ir.imp)&&v.g===1?'<br>-er 動詞對 tu 下命令時，要去掉字尾的 s。':''}</p>
   ${c.T.impv?['（tu）','（nous）','（vous）'].map((p,i)=>cjRow([p+' ',c.T.impv[i]])).join(''):'<p style="font-size:16px">（這個動詞沒有祈使句）</p>'}</div>
  <div class="vf"><div class="n">分詞</div><p>過去分詞用在複合過去式；現在分詞＝「…著」「一邊…」，多用在書面語。</p>
   ${cjRow(['過去分詞　',c.pp])}${cjRow(['現在分詞　',c.ppr])}</div>
 </div>`;
}
$('#vsel').onchange=e=>{vi=+e.target.value;save('vi',vi);vRender()};
$('#vrand').onclick=()=>{const o=VLIST.map((v,i)=>[v,i]).filter(([v])=>!vg||v.g===vg);vi=o[Math.floor(Math.random()*o.length)][1];save('vi',vi);vRender()};
$('#vgrp').addEventListener('click',e=>{const b=e.target.closest('[data-vg]');if(b){vg=+b.dataset.vg;vRender()}});

/* ---------- 會話 ---------- */
let ti=load('ti',0);
if(!TALKS[ti])ti=0;
function tRender(){
 $('#tcats').innerHTML=TALKS.map((t,i)=>`<button type="button" class="chip" data-ti="${i}" aria-pressed="${i===ti}">${esc(t.t)}</button>`).join('');
 const t=TALKS[ti], first=t.lines[0][0];
 $('#tout').innerHTML=`<h3>${esc(t.t)}</h3><p style="color:var(--mute);margin:0 0 6px">情境：${esc(t.s)}</p>
 <button type="button" class="btn pri" id="tplay">播放整段對話</button>
 <div class="dlg">${t.lines.map(l=>`<div class="ln${l[0]===first?'':' r'}"><div class="who">${esc(l[0])}</div><div class="bub"><div class="row">${sayBtn(l[1])}<div><div class="frs" lang="fr">${esc(l[1])}</div><div class="zh">${esc(l[2])}</div></div></div></div></div>`).join('')}</div>
 <div class="keys"><h4>重點詞句</h4><ul>${t.key.map(k=>`<li>${J(k)}</li>`).join('')}</ul></div>`;
 $('#tplay').onclick=()=>{try{speechSynthesis.cancel()}catch(e){}t.lines.forEach(l=>say(l[1],true))};
}
$('#tcats').addEventListener('click',e=>{const b=e.target.closest('[data-ti]');if(b){ti=+b.dataset.ti;save('ti',ti);tRender()}});

/* ---------- 路線 ---------- */
const TABN={alpha:'字母發音',sound:'發音規則',quiz:'練習測驗',lessons:'文法課程',words:'單字庫',verbs:'動詞變位',talk:'情境會話',path:'學習路線'};
function pRender(){
 $('#steps').innerHTML=PLAN.map(p=>`<div class="st"><div class="wk">${esc(p[0])}</div><div class="dot"><i></i></div><div class="tx"><h3>${esc(p[1])}</h3><p>${esc(p[2])}</p><a href="#${p[3]}">前往${TABN[p[3]]||''} ›</a></div></div>`).join('');
 $('#daily').innerHTML=DAILY.map(d=>`<div><b>${esc(d[0])}</b><strong>${esc(d[1])}</strong><p style="margin:4px 0 0;color:var(--mute)">${esc(d[2])}</p></div>`).join('');
 $('#ff').innerHTML=FALSE_FRIENDS.map(f=>`<div>${sayBtn(f[0])}<p><span class="t" lang="fr">${esc(f[0])}</span><br>＝<b>${esc(f[1])}</b><br><span style="color:var(--mute)">像英文 <i lang="en">${esc(f[2])}</i>，但不是 <s>${esc(f[3])}</s></span></p></div>`).join('');
}

/* ---------- 路由 ---------- */
const VIEWS=['alpha','sound','quiz','lessons','words','verbs','talk','path'];
let shown='';
function route(){
 let h=location.hash.slice(1);
 const m=h.match(/^lesson-(\d+)$/);
 if(m){const n=+m[1]-1;if(n>=0&&n<LESSONS.length){li=n;save('li',li)}h='lessons'}
 if(!VIEWS.includes(h))h='alpha';
 VIEWS.forEach(v=>$('#v-'+v).classList.toggle('on',v===h));
 $$('nav.tabs a').forEach(a=>a.getAttribute('href')==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(h==='quiz')qRender();
 if(h==='lessons'){lList();lRender()}
 if(h==='alpha'){alphaGrid();alphaExtras()}
 if(h!=='alpha')$('#adet').classList.remove('open');
 if(shown&&shown!==h)window.scrollTo(0,0);
 shown=h;
 const a=$('nav.tabs a[aria-current]');if(a)a.scrollIntoView({block:'nearest',inline:'nearest'});
}
window.addEventListener('hashchange',route);

/* ---------- 啟動 ---------- */
$$('main p, main h4').forEach(p=>{if(p.innerHTML.includes('{{'))p.innerHTML=J(p.innerHTML)});
alphaGrid();alphaDet(false);alphaExtras();
wRender();vRender();tRender();pRender();lList();lRender();
route();
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}catch(e){}
}
