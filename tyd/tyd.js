// The youngest day の LP。日本語と英語の両方をこの1本で出す（<html lang> で切り替わる）
(() => {
const EN=document.documentElement.lang=='en',APP='https://app.the-youngest-day.workers.dev/',$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,ms));
// 言葉。日本語の半角スペースは改行してよい所
const t=EN?{
 menu:'Menu',h1:['What do you','want to do?'],want:'What do you want to do?',cta:'Start',here:'Write here',
 kind:'A life planner for the things you keep putting off.',free:'Free. No sign-up.',base:"Today is the youngest you'll ever be.",
 own:["What's the first step?",'When?','How much?','By when?'],q:'???',
 st:[
 {w:'Take a trip with friends',g:'May 2027',s:[['12/26','Pick a date together'],['12/27','Look up the cost'],['12/27','Save every month'],['2/1','Book time off + hotel']]},
 {w:'Lose 5 kg',g:'Jun 2027',s:[['1/8','Pick a time to walk'],['1/10','Walk to the station'],['2/1','Walk one station farther'],['4/1','Run 3 km']]},
 {w:'Earn from a side job',g:'Mar 2027',s:[['1/12','Research side jobs'],['1/14','Choose a tool to make'],['1/16','Build it with AI'],['2/8','Try selling it']]},
 {w:'Save $1,000',g:'Oct 2027',s:[['1/10','List all my monthly spending'],['1/10','Review phone + subscriptions'],['1/16','Freed up $90 a month!'],['1/25','Save it every month']]}],
 how:'How to use it',tabs:['Write','When','Choose','Start'],
 use:[['Write','Screen for adding what you want to do'],['Decide when','Choose the decade to do it in'],['Choose','Choose from Must, Want or Someday'],['Start','Set a date and time for the first step']],
 tap:[[7.7,26,13.4,8.8],[3.9,34.3,92.2,15.7],[3.9,64.4,29.2,16.3],[3.6,72,93,11]],
 trip:'Take a trip with friends',quiet:'The group chat went quiet last December.',
 b1:['Dec 26, 21:00','Pick a date together'],chat:['Last weekend of May?',"I'm in!","Let's do it!"],
 b2:['Dec 27, 9:00','Look up the cost','<small>Each</small><br>$900'],
 b3:['Dec 27, 10:00','Save every month','At this pace, I can go in May!','Quest Fund, $180 a month'],
 b4:['Feb 1, 2027, 7:30','Book time off and a hotel','It was on my lock screen before work.'],m1:['Mon, Feb 1','07:30','8:30 / Take a trip with friends','Book time off and a hotel'],
 b5:['May 2027','We all went!','Photo of the trip'],
 can:'What you can do',
 f:[['Write down as many things as you want','The question: What would you do if money were no issue?'],['Break them into smaller ones','Iceland, Los Angeles and Grand Canyon inside one Quest'],['Set priority and difficulty, then decide when','List in starting order'],['See how much you need','$900 to go, around May 2027'],['Plan your week, too','Free time on each day'],['See your whole life','Things to do, listed by decade']],
 lock:'Put the next step on your lock screen',m2:['Tue, Jan 12','20:40','21:00 / Lose 5 kg','Walk to the station'],
 dots:'Wins and failures both stay, as results of an experiment.',dot:[['2026','Spanish lessons','Quit after three months'],['Mar 2027','Built a tool with AI','My first sale!'],['May 2027','Trip with friends','Asked for directions. My Spanish failed me.'],['2028','Made a Spanish tool for giving directions','Even the lessons I quit connected here!']],
 film:[['Movie heroes only take action when death feels near.'],['We can start now.'],['For a life where we never give up on what we want to do.']],
 stat:[['Price','$0'],['Sign-up','None'],['Your data','Stays on this device'],['Works on','Phone and computer'],['Languages','Japanese, English'],['New device','Export your data and bring it over']]
}:{
 menu:'メニュー',h1:['あなたの','やりたいことは？'],want:'やりたいこと',cta:'書き出す',here:'ここに 書く',
 kind:'やりたいことを 後回しに しないための 人生設計ツール',free:'無料・登録なし',base:'今日が一番若い日',
 own:['はじめの一歩は？','いつやる？','いくらかかる？','いつできる？'],q:'？？？',
 st:[
 {w:'友達と旅行に行く',g:'2027年5月',s:[['12/26','友達と日にちを決める'],['12/27','旅費を調べる'],['12/27','旅費を毎月貯める'],['2/1','休みと宿をおさえる']]},
 {w:'5kg痩せたい',g:'2027年6月',s:[['1/8','歩く時間を決める'],['1/10','駅まで歩く'],['2/1','となり駅まで歩く'],['4/1','3km走る']]},
 {w:'副業で稼ぐ',g:'2027年3月',s:[['1/12','副業をリサーチする'],['1/14','作るツールを決める'],['1/16','AIでツールを作成する'],['2/8','売ってみる']]},
 {w:'10万円貯める',g:'2027年10月',s:[['1/10','月の支出を全部書き出す'],['1/10','スマホ代とサブスクを見直す'],['1/16','月9,000円浮いた！'],['1/25','浮いた分を毎月貯金']]}],
 how:'使い方',tabs:['書く','いつ','選ぶ','始める'],
 use:[['書く','やりたいことを書いて追加する画面'],['いつやるか決める','やる年代を選ぶ画面'],['選ぶ','絶対・やりたい・いつか から選ぶ画面'],['始める','最初の一歩の日付と時刻を決める画面']],
 tap:[[7.7,26.3,13.8,8.6],[3.9,31.2,92.2,13.8],[3.9,58.4,29.2,19.1],[4,73,92,10]],
 trip:'友達と 旅行に行く',quiet:'グループの会話は 去年の12月で 止まっている',
 b1:['12月26日 21:00','友達と 日にちを決める'],chat:['5月の最後の土日は？','いける！','決まり！'],
 b2:['12月27日 9:00','旅費を 調べる','<small>ひとり</small><br>90,000<small>円</small>'],
 b3:['12月27日 10:00','旅費を 毎月貯める','このペースなら 5月に行ける！','Quest Fund 月18,000円'],
 b4:['2027年2月1日 7:30','休みと宿を おさえる','出勤前の ロック画面に 出ていた'],m1:['2月1日 月曜日','07:30','8:30／友達と旅行に行く','休みと宿をおさえる'],
 b5:['2027年5月','みんなで行ってきた！','旅の写真'],
 can:'このツールで できること',
 f:[['やりたいことを いくつでも 書き出す','お金の心配がなければ何をする？ という問い'],['やりたいことを 細かく 分ける','見たことのない景色を見に行く の中に 北海道・ロサンゼルス・グランドキャニオン'],['優先順位と 難易度を つけて いつやるかを 決める','始める順の一覧'],['いくら 必要か わかる','あと90,000円 2027年5月ごろ'],['スケジュールも 管理','曜日ごとの空いている時間'],['人生を 見える化','年代ごとに並んだ やりたいこと']],
 lock:'ロック画面に 次の一歩を 出す',m2:['1月12日 火曜日','20:40','21:00／5kg痩せたい','駅まで歩く'],
 dots:'失敗も成功も経験、 実験結果として残る。',dot:[['2026年','英会話','3か月で やめた'],['2027年3月','AIでツールを作成','はじめて 売れた！'],['2027年5月','友達と旅行','道を聞かれて 英語が 出なかった'],['2028年','道案内の 英語ツールを 作った','やめた英会話も ここで つながった！']],
 film:[['映画の主人公は','死を間近に感じてから動き出す'],['僕らは','今から動ける'],['やりたいことを','諦めない人生を']],
 stat:[['料金','¥0'],['登録','なし'],['だいじな情報','この端末の中だけ'],['動くもの','スマホ・パソコン'],['ことば','日本語・English'],['機種変更','データを書き出して 引き継ぎ']]
};
const ST=t.st,SIZE={"use1":[1170,1458],"use2":[1074,1470],"use3":[1074,879],"use4":[1074,1263],"f-ideas":[1074,636],"f-inside":[1074,633],"f-order":[1074,1479],"s-money":[1074,396],"tyd11-time":[895,462],"f-life":[1098,1422],"s-fund":[1037,106],"tyd8-after":[899,637],"tyd8-before":[899,637],"en/use1":[1170,1440],"en/use2":[1074,1584],"en/use3":[1074,1026],"en/use4":[1074,1227],"en/f-ideas":[1074,759],"en/f-inside":[1074,622],"en/f-order":[1074,1671],"en/s-money":[1074,366],"en/tyd11-time":[1032,549],"en/f-life":[1098,1422],"en/s-fund":[1037,86],"en/tyd8-after":[1056,750],"en/tyd8-before":[1056,750]};
const nb=s=>EN?s:s.split(' ').map(x=>`<span class="nb">${x}</span>`).join(''),im=(n,a)=>{const p=(EN?'en/':'')+n,[w,h]=SIZE[p];return `<img src="tyd/img/${p}.${n=='tyd8-after'?'webp':'png'}?v=4" width="${w}" height="${h}" loading="lazy" alt="${a}">`};
const tap=([x,y,w,h])=>`<span class="tap" aria-hidden="true" style="inset:${y}% ${100-x-w}% ${100-y-h}% ${x}%;--i:${y-1.6}% ${100-x-w-1.6}% ${100-y-h-1.6}% ${x-1.6}%"></span>`;
const nav='<a href="index.html">Kota Uezu</a><a href="gallery.html">Gallery</a><a href="service.html">Service</a><a href="index.html#contact">Contact</a>';
const ask=(id,demo)=>`<form class="ask"><div class="box"><input id="${id}" maxlength="60" autocomplete="off" enterkeyhint="go" aria-label="${t.want}"${demo?'':` placeholder="${t.here}"`}>${demo?'<span class="demo" aria-hidden="true"></span>':''}</div><button class="cta">${t.cta}</button></form>`;
const mini=([d,c,s,b])=>`<div class="mini"><p>${d}</p><p class="clock">${c}</p><div class="todo"><small>${s}</small><b>${b}</b></div></div>`;
const FI=[['f-ideas','y'],['f-inside','y cut'],['f-order','y crop'],['s-money','y','w'],['tyd11-time','y','w'],['f-life','','w']];
$('#fv').innerHTML=`<div class="fv a"><header class="top"><span class="name" lang="en">The youngest day</span><div class="lang" role="group" aria-label="${EN?'Language':'表示言語'}">${[['ja','日本語','JP','product.html'],['en','English','EN','product-en.html']].map(([l,n,s,h])=>l==(EN?'en':'ja')?`<span lang="${l}" aria-current="true"><b>${n}</b><i aria-hidden="true">${s}</i></span>`:`<a href="${h}" lang="${l}" hreflang="${l}" aria-label="${n}"><b>${n}</b><i aria-hidden="true">${s}</i></a>`).join('')}</div><button type="button" aria-expanded="false" lang="en">Menu</button><nav aria-label="${t.menu}" lang="en">${nav}</nav></header>
<div class="copy"><h1><span class="nb">${t.h1[0]}</span><br><span class="nb">${t.h1[1]}</span></h1>${ask('w',1)}<p class="kind">${nb(t.kind)}<span class="free">${t.free}</span></p></div><div class="land"><canvas aria-hidden="true"></canvas><p class="step base">${t.base}</p>${'<p class="step"><i></i><time></time><b></b></p>'.repeat(4)}<p class="step top5"></p><p class="goal"><span></span><em lang="en">Clear!</em></p></div></div><a class="next" href="#how">${t.how} ▼</a>
<section class="sec how" id="how"><h2>${t.how}</h2><div class="tabs">${t.tabs.map((x,i)=>`<button type="button" aria-pressed="${!i}"><b>${i+1}</b>${x}</button>`).join('')}</div><div class="stage"><ol>${t.use.map(([h,a],i)=>`<li><h3><b>${i+1}</b>${h}</h3><div class="pic ${i?'y':''}">${im('use'+(i+1),a)}${tap(t.tap[i])}</div></li>`).join('')}</ol></div></section>
<section class="trip"><div class="open"><h2>${nb(t.trip)}</h2><p>${nb(t.quiet)}</p></div>
<div class="beat b1"><div><time>${t.b1[0]}</time><h3>${nb(t.b1[1])}</h3></div><div class="pic chat"><span class="me">${t.chat[0]}</span><span>${t.chat[1]}</span><span>${t.chat[2]}</span></div></div>
<div class="beat b2 flip"><div><time>${t.b2[0]}</time><h3>${nb(t.b2[1])}</h3></div><p class="big">${t.b2[2]}</p></div>
<div class="beat b3"><div><time>${t.b3[0]}</time><h3>${nb(t.b3[1])}</h3><p class="say">${nb(t.b3[2])}</p></div><div class="pic">${im('s-fund',t.b3[3])}</div></div>
<div class="beat b4 flip"><div><time>${t.b4[0]}</time><h3>${nb(t.b4[1])}</h3><p class="say">${nb(t.b4[2])}</p></div>${mini(t.m1)}</div>
<div class="beat b5"><div><time>${t.b5[0]}</time><h3><span lang="en">Clear!</span></h3><p class="say">${t.b5[1]}</p></div><div class="pic y card">${im('tyd8-after',t.b5[2])}${im('tyd8-before','').replace('<img','<img class="before"')}<span class="print" aria-hidden="true" style="background-image:url(tyd/img/${EN?'en/':''}tyd8-after.webp?v=4)"></span></div></div></section>
<section class="sec can"><h2>${nb(t.can)}</h2><ul>${t.f.map(([h,a],i)=>`<li class="${FI[i][2]||''}"><h3>${nb(h)}</h3><div class="pic ${FI[i][1]}">${im(FI[i][0],a)}</div></li>`).join('')}<li class="w"><h3>${nb(t.lock)}</h3>${mini(t.m2).replace('"mini"','"mini sea"')}</li></ul></section>
<section class="sec dots"><h2 lang="en">Connecting the dots</h2><p>${nb(t.dots)}</p><div class="sky"><canvas aria-hidden="true"></canvas><ol>${t.dot.map(([d,h,s])=>`<li><i aria-hidden="true"></i><div><time>${d}</time><h3>${nb(h)}</h3><p>${nb(s)}</p></div></li>`).join('')}</ol></div></section>
<section class="film"><canvas aria-hidden="true"></canvas><div class="lines">${t.film.map(l=>`<p><span class="visually">${l.join('')}</span><span aria-hidden="true">${(EN?l[0].split(' '):l).map(w=>`<span class="nb">${[...w].map(c=>`<i>${c}</i>`).join('')}</span>`).join(EN?' ':'')}</span></p>`).join('')}</div></section>
<section class="again"><h2>${nb(t.h1[0])}<br>${nb(t.h1[1])}</h2>${ask('w2')}</section>
<section class="sec stat"><h2 lang="en">Status</h2><dl>${t.stat.map(([a,b])=>`<div><dt>${a}</dt><dd>${nb(b)}</dd></div>`).join('')}</dl></section>
<footer class="foot" lang="en"><span>The youngest day</span>${nav}<button type="button" class="privacy-open" popovertarget="privacy">Privacy</button></footer>`;
const mb=$('.top button'),menu=$('.top nav');mb.onclick=()=>mb.setAttribute('aria-expanded',menu.classList.toggle('open'));document.addEventListener('pointerdown',e=>{if(!e.target.closest('.top')){menu.classList.remove('open');mb.setAttribute('aria-expanded',false)}});
// 書いた言葉をツールへ渡す
$$('form.ask').forEach(f=>f.onsubmit=e=>{e.preventDefault();const i=$('input',f),w=i.value.trim();location.href=APP+(w?(EN?'#lang=en&want=':'#want=')+encodeURIComponent(w):EN?'#lang=en':'')});
// 最初の画面の階段
{const input=$('#w'),demo=$('.demo');let mine=false,ok=false;
 const fv=$('.fv'),cv=$('canvas'),g=cv.getContext('2d'),S=$$('.step:not(.base):not(.top5)'),base=$('.base'),top5=$('.top5'),goal=$('.goal'),gw=$('.goal span'),C={p:'#F8EFDC',i:'#1E160C',b:'#5A3D08',o:'#E09A22',y:'#F2B632'};
 const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];let W,H,P,X,Y,man=[0,0],lit=0,flag=0,run=0,face=0,sky;
 const MAN=['..iiii..','.iiiiii.','.ippppi.','.pipipp.','..pppp..','.iiiiii.','.i.ii.i.','...ii...','..i..i..','.ii..ii.'],JUMP=['..iiii..','.iiiiii.','.ippppi.','.pipipp.','i.pppp.i','.iiiiii.','...ii...','..iiii..','.ii..ii.','........'];
 const sp=(rows,x,y)=>rows.forEach((r,j)=>[...r].forEach((c,k)=>{if(c!='.'){g.fillStyle=C[c];g.fillRect(x+k,y+j,1,1)}}));
 function size(){const w=fv.clientWidth,big=w>=900,fr=fv.getBoundingClientRect(),h=fv.clientHeight-(big?64:56),free=fv.clientHeight-($('.copy').getBoundingClientRect().bottom-fr.top);P=big?5:3;W=Math.ceil(w/P);H=Math.ceil(h/P);
  cv.width=W;cv.height=H;cv.style.width=W*P+'px';cv.style.height=H*P+'px';
  const b=Math.round((big?46:26)/P),s=Math.floor(Math.max(30,Math.min(big?72:54,big?(h-46)*.092:(free-26-108)/5))/P);
  X=(big?[.15,.3,.45,.62,.78]:[.11,.22,.33,.44,.68]).map(x=>Math.round(W*x));Y=[b,...X.map((_,k)=>b+s*(k+1))];
  base.style.cssText=`left:${big?w*.05:12}px;bottom:0;height:${b*P-P}px`;
  [...S,top5].forEach((e,k)=>{e.style.cssText=`left:${X[k]*P}px;bottom:${Y[k]*P}px;height:${(s-1)*P}px`});
  goal.style.right=(big?w*.05:12)+'px';goal.style.bottom=(Y[5]+17)*P+'px';
  // 空（太陽と遠くの山）は描き直さない
  sky=document.createElement('canvas');sky.width=W;sky.height=H;const q=sky.getContext('2d'),sx=Math.round(W*(big?.87:.86)),sy=H-Y[5]-(big?14:8),R=Math.round(big?Math.min(W*.3,H*.62):W*.5);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot(x-sx,y-sy)/R,m=(bayer[(y%4)*4+x%4]+.5)/16;if(d<.52)q.fillStyle=C.p;else if(d<1.5&&(1.5-d)*.95>m)q.fillStyle='#F9D98A';else continue;q.fillRect(x,y,1,1)}
  if(big)for(let x=0;x<W;x++){const f=Math.round((.2+.07*Math.sin(x/W*7+1)+.03*Math.sin(x/W*17))*H/2)*2;q.fillStyle=C.o;q.fillRect(x,H-f,1,f)}
  place();draw()}
 const at=k=>k?[Math.round((X[k-1]+(X[k]??W))/2)-(k==5?Math.round(W*.09):4),Y[k]]:[Math.round(X[0]/2)-4,Y[0]];
 const place=()=>man=at(lit);
 function draw(air){g.clearRect(0,0,W,H);g.drawImage(sky,0,0);
  g.fillStyle=C.b;g.fillRect(0,H-Y[0],W,Y[0]);g.fillStyle=C.i;g.fillRect(0,H-Y[0],W,1);
  X.forEach((x,k)=>{const on=k<lit,h=Y[k+1]-Y[k];g.fillStyle=on?(k==4?C.y:C.p):C.b;g.fillRect(x,H-Y[k+1],W-x,h);g.fillStyle=C.i;g.fillRect(x,H-Y[k+1],W-x,1);g.fillRect(x,H-Y[k+1],1,h)});
  const fx=Math.round(W-(W*(P==5?.1:.12))),fy=H-Y[5],fh=Math.round(6+10*flag);g.fillStyle=C.i;g.fillRect(fx,fy-16,1,16);for(let k=0;k<5;k++)g.fillRect(fx+1,fy-fh+k,7-Math.abs(k-2)*2,1);
  sp(air?JUMP:MAN,man[0],H-man[1]-10)}
 const mark=()=>{S.forEach((e,k)=>{e.classList.toggle('on',k<lit);$('i',e).textContent=k<lit?'✓':'□'});top5.classList.toggle('on',lit>4);goal.classList.toggle('on',lit>4)};
 const put=q=>{S.forEach((e,k)=>{$('time',e).textContent=q?q.s[k][0]:'';$('b',e).textContent=q?q.s[k][1]:t.own[k]});top5.textContent=q?q.g:t.q;};
 async function hop(id){const a=man,b=at(lit+1);for(let k=1;k<=9;k++){if(id!=run)return;const u=k/9;man=[Math.round(a[0]+(b[0]-a[0])*u),Math.round(a[1]+(b[1]-a[1])*u+Math.sin(u*Math.PI)*9)];draw(k<9);await wait(38)}if(id!=run)return;lit++;man=b;mark();draw()}
 const reset=q=>{lit=0;flag=0;put(q);mark();place();draw()};
 async function loop(){const id=++run;for(let n=0;;n=(n+1)%4){const q=ST[n];gw.textContent='';demo.textContent='';fv.classList.remove('ready');reset(q);for(const c of q.w){if(id!=run)return;demo.textContent+=c;await wait(EN?50:80)}await wait(300);if(id!=run)return;gw.textContent=q.w;fv.classList.add('ready');await wait(1100);for(let k=0;k<5;k++){if(id!=run)return;await hop(id);if(k<4)await wait(720)}for(let k=1;k<=4;k++){if(id!=run)return;flag=k/4;draw();await wait(50)}await wait(3600);if(id!=run)return}}
 const own=()=>{if(!ok)return;const s=input.value.trim();if(s){if(!mine){mine=true;run++;reset(null);fv.classList.add('ready')}gw.textContent=s}else mine=false};
 const show=()=>{demo.textContent=gw.textContent=ST[0].w;put(ST[0]);lit=5;flag=1;fv.classList.add('ready');mark();place();draw()};
 input.onfocus=()=>{demo.style.display='none'};input.oninput=own;input.onblur=()=>{if(!input.value.trim()){input.value='';demo.style.display='';if(!mine&&still)show();else if(!mine){loop()}}};
 addEventListener('resize',size);document.fonts.ready.then(()=>ok&&size());
 // 書体が遅くても 2.5秒で始める
 Promise.race([document.fonts.ready,wait(2500)]).then(()=>{ok=true;put(ST[0]);size();if(input.value.trim())own();else still?show():loop()});
}
const T=[...document.querySelectorAll('.tabs button')],L=[...document.querySelectorAll('.how li')];let n=0,seen=0,held=0;const go=i=>{n=i;T.forEach((b,k)=>b.setAttribute('aria-pressed',k==i));L.forEach((e,k)=>e.classList.toggle('on',k==i))};go(0);T.forEach((b,i)=>b.onclick=()=>{held=1;go(i)});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){new IntersectionObserver(e=>seen=e[0].isIntersecting,{threshold:.4}).observe(document.querySelector('.stage'));setInterval(()=>{if(seen&&!held)go((n+1)%4)},3200)}
// 旅行の話。見えた所から1つずつ動く（最後は写真が札にはまる）
if(!still&&'IntersectionObserver'in window){const big=$('.b2 .big'),n=[...big.childNodes].find(e=>e.nodeType==3&&/\d/.test(e.data)),full=n.data,max=+full.replace(/\D/g,''),put=v=>n.data=full.replace(/[\d,]+/,v.toLocaleString('en-US'));put(0);
 const io=new IntersectionObserver(es=>es.forEach(async e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const b=e.target.closest('.beat');b.classList.replace('wait','play');if(b.matches('.b2'))for(let k=1;k<=24;k++){put(k==24?max:Math.round(max*k/24/10)*10);await wait(45)}}),{threshold:.6});
 $$('.beat').forEach(b=>{b.classList.add('wait');io.observe(b.lastElementChild)})}
// 点が1つずつ光り、あとで線がつながる
(()=>{const sky=$('.sky'),cv=$('canvas',sky),g=cv.getContext('2d'),I=$$('li',sky),N=3;let P,W,H,pt=[],bg=[],show=0,line=0,boom=0;
const star=(x,y,r,c)=>{g.fillStyle=c;g.fillRect(x-1,y-1,3,3);if(r){g.fillRect(x-r,y,r*2+1,1);g.fillRect(x,y-r,1,r*2+1);g.fillRect(x-2,y-2,5,5)}};
const draw=()=>{g.clearRect(0,0,W,H);bg.forEach(([x,y],k)=>{g.fillStyle=k%3?'#4A3A22':'#7A6232';g.fillRect(x,y,1,1)});
 for(let k=0;k<N;k++){const u=Math.min(1,Math.max(0,line-k));if(!u)continue;const[a,b]=[pt[k],pt[k+1]],n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]));g.fillStyle='#F2B632';for(let i=0;i<=n*u;i++)if(i%4<3)g.fillRect(Math.round(a[0]+(b[0]-a[0])*i/n),Math.round(a[1]+(b[1]-a[1])*i/n),1,1)}
 pt.forEach(([x,y],k)=>{if(k>=show)return;const on=line>=k&&line>0;star(x,y,k==N?7:on?4:0,on?'#F2B632':'#CDB98F')});
 if(boom){const[x,y]=pt[N];g.fillStyle='#F8EFDC';for(let k=0;k<8;k++){const a=k*Math.PI/4;g.fillRect(Math.round(x+Math.cos(a)*boom),Math.round(y+Math.sin(a)*boom),2,2)}}};
const mark=()=>I.forEach((e,k)=>{e.classList.toggle('show',k<show);e.classList.toggle('on',line>0&&line>=k)});
const size=()=>{const b=sky.getBoundingClientRect();P=innerWidth>899?4:3;W=cv.width=Math.ceil(b.width/P);H=cv.height=Math.ceil(b.height/P);cv.style.width=W*P+'px';cv.style.height=H*P+'px';pt=I.map(e=>{const r=$('i',e).getBoundingClientRect();return[Math.round((r.left+r.width/2-b.left)/P),Math.round((r.top+r.height/2-b.top)/P)]});bg=[...Array(46)].map((_,k)=>[(k*73+19)%W,(k*k*31+k*47+7)%H]);draw()};
const play=async()=>{await wait(300);for(show=1;show<=N;show++){mark();draw();await wait(950)}show=N;await wait(500);
 for(let k=0;k<N;k++){for(let i=1;i<=12;i++){line=k+i/12;if(line==N)show=N+1;mark();draw();await wait(45)}if(k<N-1)await wait(260)}
 for(boom=4;boom<22;boom+=2){draw();await wait(45)}boom=0;draw()};
size();document.fonts.ready.then(size);new ResizeObserver(size).observe(sky);
if(still||!('IntersectionObserver'in window)){show=N+1;line=N;mark();draw()}
else new IntersectionObserver((e,o)=>{if(e.some(v=>v.isIntersecting)){o.disconnect();play()}},{threshold:.45}).observe(sky)})();
// 映画の3行。夜の家から人が出て、山を登ると空が明るくなる
(()=>{const fm=document.querySelector('.film'),cv=fm.querySelector('canvas'),g=cv.getContext('2d'),P=[...fm.querySelectorAll('p')],still=matchMedia('(prefers-reduced-motion: reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,ms));
// 壁紙（129×約280ドット）の山の高さ。上からのドット数
const G=[221,221,221,221,222,222,222,222,222,222,222,221,221,221,220,220,220,219,219,219,218,218,218,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,217,216,216,215,215,214,214,213,213,212,211,211,210,210,210,209,209,209,209,208,208,208,208,209,209,209,209,209,209,210,210,210,210,210,210,210,210,210,210,210,210,209,209,209,208,208,208,208,207,207,207,207,207,207,207,207,207,207,208,208,208,209,209,210,210,211,211,212,212,213,213,213,214,214,214,214,215,215,215,215,215,215,215];
const M=['..hhhh..','.hhhhhh.','.hpppph.','.pipipp.','..pppp..','.yyyyyy.','.y.yy.y.','...yy...'],L=[['..p..p..','.pp..pp.'],['...pp...','...pp...']],C={p:'#F8EFDC',i:'#1E160C',h:'#8A5A1C',y:'#F2B632'};let sc,oy,x=43,f=0,on=0;
const draw=()=>{g.clearRect(0,0,cv.width,cv.height);if(!on)return;const top=G[Math.min(128,Math.round(x)+4)]-10+Math.round(oy/sc);[...M,...L[f&1]].forEach((r,j)=>[...r].forEach((c,k)=>{if(C[c]){g.fillStyle=C[c];g.fillRect(Math.round(x)+k,top+j,1,1)}}))};
const size=()=>{const w=fm.clientWidth,h=fm.clientHeight;sc=Math.max(w/129,h/279.6);const ox=(w-129*sc)/2;oy=(h-279.6*sc)*(parseFloat(getComputedStyle(fm).backgroundPositionY)/100);cv.width=129;cv.height=Math.ceil(h/sc);cv.style.cssText=`left:${ox}px;width:${129*sc}px;height:${cv.height*sc}px`;draw()};
const type=async(p,ms)=>{for(const c of p.querySelectorAll('i')){c.style.visibility='visible';await wait(ms)}};
async function play(){await wait(500);await type(P[0],EN?45:75);await wait(1100);on=1;draw();type(P[1],EN?80:110);for(let k=0;k<28;k++){x+=1;f++;draw();await wait(95)}type(P[2],EN?50:110);fm.classList.add('dawn');for(let k=0;k<26;k++){x+=1;f++;draw();await wait(95)}f=0;draw()}
addEventListener('resize',size);size();
if(still||!('IntersectionObserver'in window)){on=1;x=97;fm.classList.add('dawn');P.forEach(p=>p.querySelectorAll('i').forEach(c=>c.style.visibility='visible'));draw()}
else new IntersectionObserver((e,o)=>{if(e.some(v=>v.isIntersecting)){o.disconnect();size();play()}},{threshold:.55}).observe(fm)})();
})();
