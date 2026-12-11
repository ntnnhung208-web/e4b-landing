/* E4B · cổng đăng nhập học viên + giải mã nội dung */
(function(){
const API='https://script.google.com/macros/s/AKfycbwu697Zq4oI-LUrBcHaTrXGqubMJmAOAzeArYt3AjV7AHgfNSFlOP2WXjDO2IHDS2KY1A/exec', GCID='__GCID__', SK='e4bGate', ZALO='https://zalo.me/0876807971';
let st={};try{st=JSON.parse(localStorage.getItem(SK)||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem(SK,JSON.stringify(st))}catch(e){}};
if(!st.device){st.device=(crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2));save()}
const call=o=>fetch(API,{method:'POST',body:JSON.stringify(o)}).then(r=>r.json());
let okRes;const ready=new Promise(r=>okRes=r);let keyP=null;
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function setKey(k){keyP=crypto.subtle.importKey('raw',b64(k),'AES-GCM',false,['decrypt'])}
const cache={};
async function bytes(p){await ready;const r=await fetch(p+'.enc');if(!r.ok)throw new Error('missing '+p);const ab=await r.arrayBuffer();
  return crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(ab,0,12)},await keyP,new Uint8Array(ab,12))}
const mime=p=>/\.mp3$/i.test(p)?'audio/mpeg':/\.png$/i.test(p)?'image/png':'image/jpeg';
function url(p){p=p.split('?')[0];return cache[p]||(cache[p]=bytes(p).then(b=>URL.createObjectURL(new Blob([b],{type:mime(p)}))))}
window.E4B={ready,url,bytes:p=>bytes(p.split('?')[0]),logout};
const css=`#e4bg{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(circle at 30% 20%,#5b2bb5,#2d1460 70%);display:flex;align-items:center;justify-content:center;padding:20px;font-family:'Be Vietnam Pro',system-ui,sans-serif;color:#2d1460}
#e4bg .bx{background:#fff;border-radius:26px;padding:26px 24px;width:min(420px,100%);box-shadow:0 18px 50px rgba(0,0,0,.35);text-align:center}
#e4bg h2{margin:4px 0 6px;font-size:26px}#e4bg p{margin:6px 0;font-size:16px;color:#5a4a86}
#e4bg input{background:#fff;color:#2d1460;color-scheme:light;width:100%;box-sizing:border-box;font:600 18px 'Be Vietnam Pro',sans-serif;padding:12px 14px;border:2px solid #d9ccf5;border-radius:14px;margin:8px 0;text-align:center;outline:none}#e4bg input:focus{border-color:#7c4dcc}
#e4bg button.go{width:100%;font:800 18px 'Be Vietnam Pro',sans-serif;color:#fff;background:linear-gradient(#ff9d3d,#ff7a00);border:0;border-radius:999px;padding:12px;cursor:pointer;box-shadow:0 5px 0 #b85400;margin-top:6px}
#e4bg button.go:disabled{opacity:.6}#e4bg .or{margin:14px 0 4px;font-size:14px;color:#9a8cc0}#e4bg .msg{min-height:22px;font-size:15px;color:#e8336d;margin-top:8px}#e4bg .msg a{color:#2e86de}
#e4bg .gbtn{display:flex;justify-content:center;margin:10px 0 2px}#e4bg .lg{font-weight:900;font-size:22px;color:#ff7a00;letter-spacing:.5px}#e4bg .lnk{background:none;border:0;color:#7c4dcc;font:600 15px 'Be Vietnam Pro';cursor:pointer;margin-top:8px}
#e4bwm{position:fixed;inset:0;pointer-events:none;z-index:2147482000;overflow:hidden;opacity:.045}#e4bwm div{position:absolute;white-space:nowrap;font:600 15px system-ui,sans-serif;color:#000;transform:rotate(-24deg)}`;
function el(h){const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild}
const KIND=(navigator.maxTouchPoints>1&&/Mobi|Android|iPhone|iPad|Macintosh/.test(navigator.userAgent))?'m':'pc';
function mark(email){let w=document.getElementById('e4bwm');if(w)w.remove();w=el('<div id="e4bwm"></div>');
  for(let y=0;y<5;y++)for(let x=-1;x<3;x++){const d=document.createElement('div');d.textContent=email;d.style.left=(x*42+(y%2)*21+6)+'%';d.style.top=(y*21+6)+'%';w.appendChild(d)}document.body.appendChild(w)}
function done(r){st.token=r.token||st.token;st.email=r.email;st.name=r.name;st.key=r.key;save();if(!keyP)setKey(r.key);mark(r.email);const g=document.getElementById('e4bg');if(g)g.remove();okRes(r)}
function gate(msg){let g=document.getElementById('e4bg');if(g)g.remove();
  g=el(`<div id="e4bg"><div class="bx"><div class="lg">Cô Lucy E4B</div><h2>Đăng nhập để vào học</h2><p>Dùng đúng Gmail đã đăng ký khóa học</p>
  ${GCID&&!/^__/.test(GCID)?'<div class="gbtn" id="gsi"></div><div class="or">hoặc nhận mã qua email</div>':''}
  <div id="s1"><input id="em" type="email" inputmode="email" autocomplete="email" placeholder="Gmail của bạn" value="${(st.email||window.E4B_EMAIL||'').replace(/"/g,'')}"><button class="go" id="sd">Gửi mã đăng nhập</button></div>
  <div id="s2" hidden><p>Mã 6 số đã gửi tới <b id="em2"></b></p><input id="cd" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="Nhập mã 6 số"><button class="go" id="vf">Vào học</button><button class="lnk" id="bk">← Đổi email / gửi lại mã</button></div>
  <div class="msg" id="ms"></div></div></div>`);
  document.body.appendChild(g);const $=i=>g.querySelector('#'+i),ms=$('ms');if(msg)ms.textContent=msg;
  const err=r=>{ms.innerHTML=r&&r.code==='not_found'?`${r.error} <a href="${ZALO}" target="_blank" rel="noopener">Nhắn Zalo Cô Lucy</a>`:((r&&r.error)||'Mạng chập chờn, thử lại nhé.')};
  $('sd').onclick=async()=>{const e=$('em').value.trim();if(!/^\S+@\S+\.\S+$/.test(e)){ms.textContent='Nhập đúng địa chỉ Gmail nhé.';return}
    $('sd').disabled=true;ms.textContent='Đang gửi mã…';try{const r=await call({action:'otp',email:e});if(r.ok){st.email=e;save();$('s1').hidden=true;$('s2').hidden=false;$('em2').textContent=e;ms.textContent='';$('cd').focus()}else err(r)}catch(x){err()}$('sd').disabled=false};
  $('em').onkeydown=e=>{if(e.key==='Enter')$('sd').click()};
  $('vf').onclick=async()=>{$('vf').disabled=true;ms.textContent='Đang kiểm tra…';try{const r=await call({action:'verify',email:st.email,code:$('cd').value,device:st.device,ua:navigator.userAgent,kind:KIND});if(r.ok)done(r);else err(r)}catch(x){err()}$('vf').disabled=false};
  $('cd').onkeydown=e=>{if(e.key==='Enter')$('vf').click()};$('bk').onclick=()=>{$('s2').hidden=true;$('s1').hidden=false;ms.textContent=''};
  if(GCID&&!/^__/.test(GCID)){const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=()=>{try{google.accounts.id.initialize({client_id:GCID,callback:async c=>{ms.textContent='Đang kiểm tra…';try{const r=await call({action:'google',credential:c.credential,device:st.device,ua:navigator.userAgent,kind:KIND});if(r.ok)done(r);else err(r)}catch(x){err()}}});google.accounts.id.renderButton($('gsi'),{theme:'filled_blue',size:'large',shape:'pill',text:'signin_with',locale:'vi'})}catch(e){}};document.head.appendChild(s)}}
function logout(){call({action:'logout',token:st.token}).catch(()=>{});delete st.token;delete st.key;save();location.reload()}
function start(){const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);const lk=(location.hash.match(/lucy=([\w-]+)/)||[])[1];if(lk){history.replaceState(null,'',location.pathname+location.search);call({action:'ownerLink',k:lk,device:st.device,ua:navigator.userAgent,kind:KIND}).then(r=>{if(r.ok){st.token=r.token;st.email=r.email;st.name=r.name;st.key=r.key;delete st.msg}else st.msg=r.error;save();location.reload()}).catch(()=>location.reload());return}
  if(st.token&&st.key){setKey(st.key);mark(st.email||'');okRes(st);
    call({action:'check',token:st.token}).then(r=>{if(r.ok){st.key=r.key;save()}else{delete st.token;delete st.key;st.msg=r.code==='kicked'?'Tài khoản vừa đăng nhập trên thiết bị khác (tối đa 2 điện thoại/iPad + 1 máy tính). Đăng nhập lại nhé.':r.code==='revoked'?'Tài khoản chưa được kích hoạt. Nhắn Zalo Cô Lucy nhé.':'Phiên đăng nhập đã hết hạn, đăng nhập lại nhé.';save();location.reload()}}).catch(()=>{})}
  else{const m=st.msg;delete st.msg;save();gate(m)}}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
