function EU(p){const B=window.BG_DATA||{};if(!B.plain)return E4B.url(p);return Promise.resolve(/^https?:/.test(p)?p:(B.media||'')+p)}
/* E4B · web bài giảng (flow mới). Cần window.BG_DATA. Chế độ: mặc định (học viên) · #kich-ban (kịch bản quay) · ?rec (quay màn hình) */
(function(){
const D=window.BG_DATA,$=s=>document.querySelector(s);
/* ảnh bài giảng đã mã hóa: giải mã sau khi đăng nhập */
function encImgs(root){(root||document).querySelectorAll('img[data-enc],video[data-enc]').forEach(im=>{const p=im.dataset.enc;im.removeAttribute('data-enc');EU(p).then(u=>{im.src=u}).catch(()=>{im.parentNode&&im.parentNode.classList.add('noimg');im.remove()})})}
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(nd=>{if(nd.nodeType===1){if(nd.matches&&nd.matches('img[data-enc]'))encImgs(nd.parentNode);else encImgs(nd)}}))).observe(document.documentElement,{childList:true,subtree:true});

const REC=/[?&]rec/.test(location.search);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const slug=t=>{let s=t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');return s};
const au=new Audio();au.preload='auto';
function src(t,v){const k=D.audio[t];return k?D.aud+k+'_'+v+'.mp3':null}
function play(t,v){return new Promise(r=>{if(REC)return r();const s=t==='dialog'?D.aud+'dialog.mp3':src(t,v||'f');if(!s)return r();au.pause();EU(s).then(u=>{au.src=u;au.onended=r;au.onerror=r;au.play().catch(r)}).catch(r)})}
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=(i*7+3)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
function scramble(en){const w=en.replace(/[.?!]$/,'').split(' ');let o=sh(w);if(o.join(' ')===w.join(' '))o=w.slice().reverse();return o}
const roleName=k=>(D.roles[k]||[k])[0], roleV=k=>(D.roles[k]||[0,'f'])[1];
const K=t=>String(t).split(' · ').map(p=>'<span class="nw">'+esc(p).replace(/\*([^*]+)\*/g,'<b class="key">$1</b>')+'</span>').join(' · ');
const SEN=t=>{const parts=String(t).match(/[^.?!]+[.?!]+\s*|[^.?!]+$/g)||[t];return parts.length>1?parts.map(p=>p.trim().length<=30?'<span class="nw">'+esc(p.trim())+'</span>':esc(p.trim())).join(' '):esc(t)};
const KS=t=>String(t).replace(/\*/g,'');
const IP=t=>D.ipa&&D.ipa[t]?`<span class="ip">${esc(D.ipa[t])}</span>`:'';
const PIC=(k,cap)=>`<div class="pic">${k?`<img data-enc="img/${k}.jpg" alt="" onerror="this.parentNode.classList.add('noimg');this.remove()">`:''}<div class="ph">${cap||''}</div></div>`;

/* ---------- build steps & DOM for each screen ---------- */
function build(S,si){
  const HX=x=>S.hl?x.replace(new RegExp(S.hl,'g'),m=>'<b class="key">'+m+'</b>'):x;
  const HL=t=>{let x=esc(t).replace(/^(a|the|I|I feel|feel) /,'$1\u00a0');if(S.hl)x=x.replace(new RegExp(S.hl,'g'),m=>'<b class="key">'+m+'</b>');return x};
  const steps=[];let h='';let id=0;const nid=()=>`e${si}_${id++}`;
  const els=[];const pics=[];const grid=[];
  let lastByEn={};
  if((S.lay==='sec'||S.lay==='hero')&&!S.b.some(b=>b[0]==='big'))h+=`<div class="big"><div class="e">${esc(S.t)}</div><div class="v">${esc(S.k)}</div></div>`;
  for(const b of S.b){
    const t=b[0];
    if(t==='say'){continue}
    if(t==='big'){h+=`<div class="big"><div class="e">${esc(b[1])}</div>${b[3]?`<div class="ipa">${esc(b[3])}</div>`:''}<div class="v">${esc(b[2])}</div></div>`;continue}
    if(t==='legend'){h+=`<div class="legend"><div><span class="badge b-turn">ĐẾN LƯỢT BẠN</span> nhìn tiếng Việt / hình → bạn nói tiếng Anh trước</div><div><span class="badge b-echo">BẠN NÓI LẠI</span> cô nói một câu → bạn nói lại một câu</div><div><span class="badge b-ask">ĐÓNG VAI</span> người nước ngoài hỏi → bạn trả lời</div></div>`;continue}
    const e=nid();
    if(t==='list'){h+=`<ul class="lst it" id="${e}">${b[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;steps.push({on:[e]});continue}
    if(t==='note'){h+=`<div class="note it" id="${e}">${K(b[1])}</div>`;steps.push({on:[e]});continue}
    if(t==='pat'){h+=`<div class="pat it" id="${e}">${K(b[1])}${b[3]?`<span class="ipa">${esc(b[3])}</span>`:''}<small>${K(b[2])}</small></div>`;steps.push({on:[e]});continue}
    if(t==='card'){
      const o=b[5]||{};if(!grid.length)h+='%%GRID%%';
      grid.push(`<div class="cardx it${b[3].length>18?' long xlong':b[3].length>11?' long':''}" id="${e}" data-en="${esc(b[3])}">${PIC(b[1],'')}<div class="cv">${esc(b[2])}</div><div class="en hid">${HL(b[3])}${IP(b[3])}</div><div class="echo" hidden><span class="badge b-echo">NÓI LẠI</span></div></div>`);
      steps.push({on:[e],pend:e,cd:['turn',o.t||4]});steps.push({rev:e,say:[b[3]]});lastByEn[b[3]]=e;continue}
    if(t==='chips'){h+=`<div class="chips it" id="${e}"><span class="cl">${esc(b[1])}</span>${b[2].map(c=>`<button class="chip" data-say="${esc(c[0])}"><b>${esc(c[0])}</b><small>${esc(c[1])}</small></button>`).join('')}</div>`;steps.push({on:[e]});continue}
    if(t==='turn'){
      const o=b[4]||{};const kind=o.kind||'';const secs=o.t||5;
      if(typeof o.pic==='string'){pics.push({e,k:o.pic,vi:b[2],en:b[3],secs});continue}
      const en=o.multi?o.multi.map(t=>esc(t)+IP(t)).join(''):(kind==='sent'?HX(SEN(b[3]||'')):SEN(b[3]||''))+(o.kind==='word'?'':IP(b[3]||''));
      h+=`<div class="turn it ${kind}" id="${e}" data-en="${esc(o.multi?o.multi.join('|'):(b[3]||''))}"><div class="vi">${esc(b[2])}</div>${b[3]?`<div class="en hid">${en}${o.ipa?`<span class="ipa">${esc(o.ipa)}</span>`:''}</div>`:''}<div class="echo" hidden><span class="badge b-echo">BẠN NÓI LẠI</span></div></div>`;
      steps.push({on:[e],pend:e,cd:['turn',secs]});
      if(b[3])steps.push({rev:e,say:o.multi||[b[3]]});
      if(b[3])lastByEn[b[3]]=e;continue}
    if(t==='echo'){
      const tgt=lastByEn[b[1]];
      if(tgt){steps.push({echo:tgt,say:[b[1]],cd:['echo',3]});continue}
      h+=`<div class="turn it sent" id="${e}" data-en="${esc(b[1])}"><div class="en">${SEN(b[1])}${IP(b[1])}</div><div class="echo" hidden><span class="badge b-echo">BẠN NÓI LẠI</span></div></div>`;
      steps.push({on:[e],echo:e,say:[b[1]],cd:['echo',3]});lastByEn[b[1]]=e;continue}
    if(t==='ab'){
      h+=`<div class="ab it" id="${e}" data-en="${esc(b[2][b[3]])}"><div class="q">${esc(b[1])} – câu nào đúng?</div><div class="opts">${b[2].map((x,i)=>`<div class="o ${i===b[3]?'ok':'no'}"><b>${'AB'[i]}</b>${esc(x)}</div>`).join('')}</div><div class="ex">✓ ${esc(b[4])}</div></div>`;
      steps.push({on:[e],cd:['turn',5]});steps.push({ans:e,say:[b[2][b[3]]]});lastByEn[b[2][b[3]]]=e;continue}
    if(t==='order'){
      h+=`<div class="ord it" id="${e}" data-en="${esc(b[1])}"><div class="tiles">${scramble(b[1]).map(w=>`<span class="tile">${esc(w)}</span>`).join('')}</div><div class="en" style="visibility:hidden">${esc(b[1])}${IP(b[1])}</div></div>`;
      steps.push({on:[e],pend:e,cd:['turn',7]});steps.push({ordrev:e,say:[b[1]]});lastByEn[b[1]]=e;continue}
    if(t==='ask'||t==='line'){
      const r=b[1];h+=`<div class="say it ${r}" id="${e}" data-en="${esc(b[2])}" data-v="${roleV(r)}"><div class="av ${r}">${esc(roleName(r))}</div><div class="bub"><div class="en">${SEN(b[2])}${IP(b[2])}</div><div class="vi">${esc(b[3])}</div></div><div class="echo" hidden><span class="badge b-echo">NÓI LẠI</span></div></div>`;
      steps.push({on:[e],cur:e,say:[b[2]],v:roleV(r)});lastByEn[b[2]]=e;continue}
    if(t==='dub'){
      h+=`<div class="say it A" id="${e}" data-en="${esc(b[1])}" data-v="f"><div class="av A">BẠN</div><div class="bub"><div class="en hid">${SEN(b[1])}${IP(b[1])}</div><div class="vi hid">${esc(b[2])}</div></div></div>`;
      steps.push({on:[e],cur:e,cd:['turn',(b[3]&&b[3].t)||6]});steps.push({dubrev:e});continue}
    if(t==='q3'){
      h+=`<div class="q3 it" id="${e}">${b[1].map((q,i)=>`<div><div class="qq">${i+1}. ${esc(q[0])}</div><div class="oo">${q[1].map((o,j)=>`<span class="${j===q[2]?'ok':''}">${String.fromCharCode(97+j)}. ${esc(o)}</span>`).join('')}</div></div>`).join('')}</div>`;
      steps.push({on:[e]});els.q3=e;continue}
    if(t==='listen'){h+=`<div class="listen it" id="${e}" data-say="dialog" title="Bấm để nghe"><span class="lplay">▶</span><div class="wave"><i></i><i></i><i></i><i></i></div>Bấm nghe hội thoại</div>`;steps.push({on:[e],say:['dialog']});continue}
    if(t==='reveal'){steps.push({ans:els.q3});continue}
    if(t==='frame'){h+=`<div class="frame it" id="${e}">${b[1].map(x=>`<div>${esc(x)}${D.ipa&&D.ipa[x]?`<span class="ipa">${esc(D.ipa[x])}</span>`:''}</div>`).join('')}</div>`;steps.push({on:[e],cd:['turn',b[2]||20]});continue}
    if(t==='video'){h+=`<div class="vid it" id="${e}"><video data-enc="${esc(b[1])}" controls playsinline preload="metadata"></video></div>`;steps.push({on:[e]});continue}
    if(t==='link'){h+=`<a class="linkbtn it" id="${e}" href="${esc(D.practice)}">Làm bài tập trên web thực hành →</a>`;steps.push({on:[e]});continue}
  }
  // swap grid (thay từ nhanh)
  if(pics.length){
    h+=`<div class="swap">${pics.map(p=>`<div class="sw it" id="${p.e}">${PIC(p.k,'')}<div class="cap">${esc(p.vi)}</div></div>`).join('')}</div><div class="swap-ans" id="sa${si}"></div>`;
    // insert their steps after pattern step (before the closing say): pics come after pat in data
    const extra=[];pics.forEach(p=>{extra.push({on:[p.e],pend:p.e,cd:['turn',p.secs]});extra.push({swap:p.e,txt:p.en,sa:'sa'+si,say:[p.en]});extra.push({echo:p.e,say:[p.en],cd:['echo',3],noBadge:1})});
    steps.push(...extra);
  }
  if(grid.length)h=h.replace('%%GRID%%',`<div class="grid${grid.some(g=>g.includes(' long"'))?' g-long':''}" style="--n:${grid.length}">${grid.join('')}</div>`);
  const img=S.img&&!['sec'].includes(S.lay);
  const body=`<div class="body ${img?'wimg':''}"><div class="col">${h}</div>${img?PIC(S.img,'Ảnh minh họa'):''}</div>`;
  const html=`<div class="sc"><div class="hd">${/^\d+$/.test(S.k)?'<span class="pill num">'+S.k+'</span>':'<span class="pill">'+esc(S.k)+'</span>'}<span class="ttl">${esc(S.t)}</span><img class="logo" src="${D.logo}" alt="" onerror="this.remove()"></div>${body}</div><div class="ring" hidden><span class="lb"></span><span class="n"></span></div><div class="prog"></div>`;
  return {html,steps};
}
const SC=D.screens.map(build);window.__SC=SC;
/* tải trước toàn bộ ảnh của bài để chuyển màn không bị trễ */
const PRE={};[...new Set(D.screens.map(S=>S.img).filter(Boolean))].forEach((k,i)=>{const im=new Image();im.decoding='async';if(i>3)im.loading='eager';PRE[k]=im;EU('img/'+k+'.jpg').then(u=>{im.src=u;im.decode&&im.decode().catch(()=>{})}).catch(()=>{})});

/* ---------- player ---------- */
let si=0,k=0,auto=false,timer=null,run=0;
const stage=$('#stage');
function render(){stage.className='stage lay-'+(D.screens[si].lay||'x');stage.innerHTML=SC[si].html;const cs=$('#cnt');if(cs.tagName==='SELECT'){if(!cs.options.length){cs.innerHTML=D.screens.map((S,i)=>`<option value="${i}">${i+1} / ${SC.length}</option>`).join('');cs.onchange=()=>{go(+cs.value,0);cs.blur()}}cs.value=si}else cs.textContent=`${si+1} / ${SC.length}`;
  stage.querySelector('.prog').style.width=((si+1)/SC.length*100)+'%';
  document.querySelectorAll('#nav button[data-s]').forEach(b=>b.classList.toggle('on',+b.dataset.s===si));
  if(D.static){k=SC[si].steps.length}
  for(let j=0;j<k;j++)apply(SC[si].steps[j],true);if(D.static)stage.querySelectorAll('.pend,.say.cur').forEach(x=>x.classList.remove('pend','cur'));requestAnimationFrame(fit)}
function el(id){return id?document.getElementById(id):null}
function fit(){const c=stage.querySelector('.col');if(!c)return;c.style.zoom=1;let z=1;const ov=()=>c.scrollHeight>c.clientHeight+2||c.scrollWidth>c.clientWidth+2;if(!ov()){const lay=D.screens[si].lay||'';const mx=/sec|hero/.test(lay)?1:1.5;while(z<mx){z=Math.round((z+0.05)*100)/100;c.style.zoom=z;if(ov()){z-=0.05;c.style.zoom=z;break}}return}for(let i=0;i<20&&ov()&&z>0.45;i++){z-=0.03;c.style.zoom=z}}
function ring(kind,n){const r=stage.querySelector('.ring');if(!r)return;if(!kind){r.hidden=true;return}r.hidden=false;r.className='ring'+(kind==='echo'?' echo':'');r.querySelector('.lb').textContent=kind==='echo'?'BẠN NÓI LẠI':'ĐẾN LƯỢT BẠN';r.querySelector('.n').textContent=n;}
function apply(st,silent){
  (st.on||[]).forEach(id=>{const e=el(id);if(e)e.classList.add('on')});
  stage.querySelectorAll('.pend').forEach(x=>x.classList.remove('pend'));
  stage.querySelectorAll('.say.cur').forEach(x=>x.classList.remove('cur'));
  if(st.pend){el(st.pend).classList.add('pend')}
  if(st.cur){el(st.cur).classList.add('cur')}
  if(st.rev){const e=el(st.rev);e.querySelector('.en').classList.remove('hid');e.classList.add('done')}
  if(st.ans){el(st.ans).classList.add('ans')}
  if(st.ordrev){el(st.ordrev).querySelector('.en').style.visibility='visible'}
  if(st.dubrev){el(st.dubrev).querySelectorAll('.hid').forEach(x=>x.classList.remove('hid'))}
  if(st.swap){el(st.swap).classList.add('done');const a=el(st.sa);if(a)a.textContent=st.txt}
  if(st.echo&&!st.noBadge&&!D.static){const x=el(st.echo).querySelector('.echo');if(x)x.hidden=false}
}
function stop(){run++;clearInterval(timer);au.pause();ring(null);cdi(null);const lg=stage.querySelector('.logo');if(lg)lg.style.visibility=''}
async function step(){
  const my=++run;const st=SC[si].steps[k];
  if(!st){ if(si<SC.length-1){si++;k=0;render();if(auto)setTimeout(()=>{if(my===run-0||auto)step()},700)} else {auto=false;upd()} return }
  k++;apply(st);
  if(REC)return;
  if(st.say){for(const t of st.say){await play(t,st.v||'f');if(my!==run)return}}
  if(st.cd){await countdown(st.cd[0],st.cd[1],my);if(my!==run)return}
  if(auto&&my===run)setTimeout(()=>{if(my===run&&auto)step()},450);
}
function cdi(kind,c){stage.querySelectorAll('.cdi').forEach(x=>x.remove());return;const t=stage.querySelector('.say.cur .bub, .pend');if(!t||kind!=='turn')return;const b=document.createElement('span');b.className='cdi';b.innerHTML=`<b>${c}</b> ĐẾN LƯỢT BẠN`;t.prepend(b)}
function countdown(kind,n,my){return new Promise(r=>{let c=n;ring(kind,c);cdi(kind,c);clearInterval(timer);timer=setInterval(()=>{if(my!==run){clearInterval(timer);return r()}c--;if(c<=0){clearInterval(timer);ring(null);cdi(null);const lg=stage.querySelector('.logo');if(lg)lg.style.visibility='';r()}else{ring(kind,c);cdi(kind,c)}},1000)})}
function next(){stop();if(D.static){if(si<SC.length-1){si++;k=0;render()}return}step()}
function prev(){stop();if(D.static){if(si>0){si--;k=0;render()}return}if(k>0){k=Math.max(0,k-1);render()}else if(si>0){si--;k=SC[si].steps.length;render()}}
function go(s,kk){stop();si=s;k=0;render();if(kk){kk=Math.min(kk,SC[si].steps.length);for(let j=0;j<kk;j++){k++;apply(SC[si].steps[j],true)}}}
function upd(){if(!$('#auto'))return;$('#auto').textContent=auto?'⏸ Dừng tự động':'▶ Học tự động';$('#auto').classList.toggle('or',auto)}

/* ---------- script (kịch bản quay) ---------- */
function script(){
  const L=(who,cls,t,cue)=>`<div class="ln${cue?' cue':''}"><span class="who ${cls}">${who}</span><span class="tx">${t}</span></div>`;
  const lucy=t=>L('Cô Lucy','w-lucy',esc(t));
  let h=`<div class="scr-h"><h2>Kịch bản quay · Lesson ${D.n}: ${esc(D.en)}</h2><p>Chị chỉ đọc các dòng <b>Cô Lucy</b>. Gặp nhãn cam <b>ĐẾN LƯỢT BẠN</b> hoặc xanh <b>BẠN NÓI LẠI</b>: chị <b>không cần chờ</b>, đọc tiếp luôn, em tự chèn khoảng dừng và đếm ngược khi dựng. Dòng xám là phần em tự chèn (giọng người nước ngoài, hội thoại).</p><p>Mỗi câu tiếng Anh chị chỉ đọc một lần.</p></div>`;
  let part=0;
  D.screens.forEach((S,i)=>{
    if(S.p!==part){part=S.p;h+=`<div class="ps">${['','Phần 1 · Từ vựng','Phần 2 · Nghe và nói','Phần 3 · Nghe chủ động'][part]}</div>`}
    h+=`<div class="blk" id="m${i+1}"><h3><span>Màn ${i+1}</span><b>${esc(S.k)} · ${esc(S.t)}</b></h3>`;
    let pics=[];
    for(const b of S.b){const t=b[0];
      if(t==='say')h+=lucy(b[1]);
      else if(t==='turn'){const o=b[4]||{};if(b[1])h+=lucy(b[1]);else if(o.pic)h+=L('Màn hình','w-sys','(hình: '+esc(b[2])+')',1);
        h+=L('ĐẾN LƯỢT BẠN','w-turn',o.free?'học viên tự nói':'học viên nói trước · '+(o.t||5)+' giây',1);
        if(b[3])h+=lucy(o.multi?o.multi.join(' '):b[3])}
      else if(t==='echo'){h+=lucy(b[1]);h+=L('BẠN NÓI LẠI','w-echo','học viên nói lại · 3 giây',1)}
      else if(t==='card'){const o=b[5]||{};h+=o.pic?L('Màn hình','w-sys','(hình: '+esc(b[2])+')',1):lucy(b[2][0].toUpperCase()+b[2].slice(1)+'.');h+=L('ĐẾN LƯỢT BẠN','w-turn','học viên nói trước · '+(o.t||4)+' giây',1);h+=lucy(b[3])}
      else if(t==='chips')h+=lucy(b[1]+' '+b[2].map(c=>c[0]).join(' · '));
      else if(t==='note')h+=lucy(KS(b[1]));
      else if(t==='pat')h+=lucy(KS(b[1]));
      else if(t==='ab'){h+=lucy(`${b[1]} – câu A: ${b[2][0]} – hay câu B: ${b[2][1]}?`);h+=L('ĐẾN LƯỢT BẠN','w-turn','học viên chọn · 5 giây',1);h+=lucy(`Đáp án ${'AB'[b[3]]}: ${b[2][b[3]]} ${b[4]}`)}
      else if(t==='order'){h+=L('Màn hình','w-sys','(chữ bị đảo: '+esc(scramble(b[1]).join(' / '))+')',1);h+=L('ĐẾN LƯỢT BẠN','w-turn','học viên xếp & nói · 7 giây',1);h+=lucy(b[1])}
      else if(t==='ask')h+=L(roleName(b[1]),'w-sys','(em chèn giọng): '+esc(b[2]),1);
      else if(t==='line')h+=L('Cô Lucy','w-lucy',`<em>${esc(roleName(b[1]))}:</em> ${esc(b[2])}`);
      else if(t==='dub'){h+=L('ĐẾN LƯỢT BẠN','w-turn','học viên tự lồng tiếng (chữ ẩn): '+esc(b[2])+' (chị không đọc câu này)',1)}
      else if(t==='listen')h+=L('Hội thoại','w-sys','(chị dừng 2 giây, em chèn hội thoại vào đây)',1);
      else if(t==='frame')h+=L('ĐẾN LƯỢT BẠN','w-turn','học viên dừng video và nói · '+esc(b[1].join(' · ')),1);
    }
    h+=`</div>`});
  $('#script').innerHTML=h;
}

/* ---------- init ---------- */
function nav(){if(!$('#nav'))return;let h='',p=0;D.screens.forEach((S,i)=>{if(S.p!==p){if(p)h+='<span class="sep"></span>';p=S.p;h+=`<span class="cnt" style="min-width:auto">P${p}</span>`}h+=`<button data-s="${i}" title="${esc(S.k+' · '+S.t)}">${i+1}</button>`});$('#nav').innerHTML=h;
  $('#nav').onclick=e=>{const b=e.target.closest('button[data-s]');if(b){go(+b.dataset.s,0)}}}
function mode(){const sc=location.hash==='#kich-ban';$('#script').hidden=!sc;$('#player').hidden=sc;document.querySelectorAll('.tabs a[data-m]').forEach(a=>a.classList.toggle('on',a.dataset.m==='b'));if(sc)script();
  const m=/^#s(\d+)$/.exec(location.hash);if(m)go(Math.min(SC.length-1,+m[1]-1),0)}
if(REC)document.body.classList.add('rec');
nav();render();mode();window.addEventListener('hashchange',mode);
$('#next').onclick=next;$('#prev').onclick=prev;
if($('#auto'))$('#auto').onclick=()=>{auto=!auto;upd();if(auto){stop();D.static?sauto():step()}else stop()};
const zz=ms=>new Promise(r=>setTimeout(r,ms));
async function sauto(){const my=run;const alive=()=>my===run&&auto;
  while(alive()){const els=[...stage.querySelectorAll('[data-en]')].filter(x=>x.offsetParent&&shown(x));const lst=stage.querySelector('.listen[data-say]');const hasSay=!!stage.querySelector('.say[data-en]');
    if(els.length&&(hasSay||!lst||!lst.offsetParent)){for(const x of els){if(!alive())break;x.classList.add('flash');for(const t of x.dataset.en.split('|')){if(!alive())break;await play(t,x.dataset.v||'f')}x.classList.remove('flash');await zz(500)}}
    else{const l=lst;if(l&&l.offsetParent){l.classList.add('playing');await play('dialog');l.classList.remove('playing')}else await zz(2500)}
    if(!alive())break;await zz(900);if(!alive())break;
    if(si<SC.length-1){si++;k=0;render();await zz(500)}else{auto=false;upd();break}}
  if(my!==run){auto=false;upd()}}
stage.onclick=e=>{const c=e.target.closest('[data-say]');if(c){if(c.dataset.say==='dialog'&&!au.paused&&/dialog\.mp3/.test(au.src)){stop();au.pause();c.classList.remove('playing');return}stop();document.querySelectorAll('.listen.playing').forEach(x=>x.classList.remove('playing'));c.classList.add('playing');play(c.dataset.say,'f').then(()=>c.classList.remove('playing'));return}
  const x=e.target.closest('[data-en]');if(x&&shown(x)){stop();x.classList.add('flash');setTimeout(()=>x.classList.remove('flash'),600);(async()=>{const my=run;for(const t of x.dataset.en.split('|')){if(my!==run)return;await play(t,x.dataset.v||'f')}})();return}
  if(!e.target.closest('a'))next()};
function shown(x){if(!x.classList.contains('on')||!x.dataset.en)return false;if(x.querySelector('.en.hid'))return false;if(x.classList.contains('ab')&&!x.classList.contains('ans'))return false;if(x.classList.contains('ord')&&x.querySelector('.en').style.visibility!=='visible')return false;return true}
/* toàn màn hình */
function fsToggle(){const p=$('#player');const on=!document.body.classList.contains('fs');document.body.classList.toggle('fs',on);
  try{if(on){(p.requestFullscreen||p.webkitRequestFullscreen||function(){}).call(p)}else if(document.fullscreenElement||document.webkitFullscreenElement){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}}catch(_){} $('#fs').textContent=on?'✕ Thoát toàn màn hình':'⛶ Toàn màn hình';setTimeout(fit,80)}
$('#fs').onclick=fsToggle;
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{if(!(document.fullscreenElement||document.webkitFullscreenElement)&&document.body.classList.contains('fs')){document.body.classList.remove('fs');$('#fs').textContent='⛶ Toàn màn hình'}setTimeout(fit,80)}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('fs'))fsToggle()});
window.addEventListener('resize',()=>setTimeout(fit,50));
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea'))return;if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown'){e.preventDefault();next()}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();prev()}});
window.BG={cdi,go,steps:i=>SC[i].steps.map(s=>Object.keys(s).filter(x=>x!=='say').join('+')),n:SC.length,ring,data:D};
})();
;(function(){/*__shrink: chữ dài tự thu nhỏ cho vừa khung*/
function shrink(){const st=document.getElementById('stage');if(!st)return;st.querySelectorAll('.cardx .en,.cardx .cv,.turn .en,.turn .vi,.big .e,.chip b').forEach(el=>{el.style.removeProperty('font-size');let s=parseFloat(getComputedStyle(el).fontSize),n=0;while(el.scrollWidth>el.clientWidth+1&&n<9){s*=.92;el.style.setProperty('font-size',s+'px','important');n++}})}
let T=0;const q=()=>{clearTimeout(T);T=setTimeout(()=>{dispatchEvent(new Event('resize'))},120)};document.getElementById('stage').addEventListener('load',q,true);
new MutationObserver(q).observe(document.getElementById('stage'),{childList:true});new MutationObserver(()=>{const c=document.querySelector('#stage .col');if(c&&(c.scrollHeight>c.clientHeight+2))q()}).observe(document.getElementById('stage'),{childList:true,subtree:true,attributes:true,attributeFilter:['class']});addEventListener('resize',()=>setTimeout(shrink,300));setTimeout(shrink,300)})();
