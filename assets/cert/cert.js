/* LEC · Certificate hoàn thành chặng E4B.
   Dùng: LEC_CERT.open({code:'C1', stage:'Chặng 1 · 90 ngày Nói Được', goal:'...', pct:92})
   Vẽ bằng canvas (2000×1414), học viên nhập tên → xem → tải PNG. */
(function(){
const BASE=(document.currentScript&&document.currentScript.src||'').replace(/cert\.js.*$/,'');
const PU='#5D0390',PU2='#7B2FB5',OR='#E8782C',INK='#1E1430',MU='#6B6380';
let fontsReady=null;
function loadFonts(){
  if(fontsReady)return fontsReady;
  const l=document.createElement('link');l.rel='stylesheet';l.href=BASE+'fonts/cert-fonts.css';document.head.appendChild(l);
  fontsReady=new Promise(r=>{l.onload=r;l.onerror=r;setTimeout(r,4000)}).then(()=>Promise.all([
    '700 40px "Playfair Display"','italic 700 40px "Playfair Display"','400 40px "Be Vietnam Pro"','600 40px "Be Vietnam Pro"','700 40px "Be Vietnam Pro"','400 40px "Great Vibes"'
  ].map(f=>document.fonts.load(f,'ẤẦỆữ Lucy').catch(()=>{})))).then(()=>document.fonts.ready);
  return fontsReady;
}
const img=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
function fit(x,t,font,max,start){let s=start;do{x.font=font.replace('#',s);s-=2}while(x.measureText(t).width>max&&s>20);return s+2}
function rr(x,X,Y,W,H,R){x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+H,R);x.arcTo(X+W,Y+H,X,Y+H,R);x.arcTo(X,Y+H,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath()}
function certId(code,name,date){let h=0;for(const c of name+date)h=(h*31+c.charCodeAt(0))>>>0;return 'E4B-'+code+'-'+date.replace(/-/g,'').slice(2)+'-'+(h%100000).toString().padStart(5,'0')}

async function draw(cv,o){
  await loadFonts();
  const W=2000,H=1414,x=cv.getContext('2d');cv.width=W;cv.height=H;
  // nền trắng gradient
  let g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#FFFFFF');g.addColorStop(.55,'#F8F2FE');g.addColorStop(1,'#FFF1E6');x.fillStyle=g;x.fillRect(0,0,W,H);
  // góc trang trí
  x.fillStyle='rgba(93,3,144,.06)';x.beginPath();x.arc(0,0,420,0,Math.PI*2);x.fill();x.fillStyle='rgba(232,120,44,.08)';x.beginPath();x.arc(W,H,460,0,Math.PI*2);x.fill();
  // khung
  x.strokeStyle=PU;x.lineWidth=14;rr(x,40,40,W-80,H-80,28);x.stroke();
  x.strokeStyle=OR;x.lineWidth=3;rr(x,70,70,W-140,H-140,18);x.stroke();
  // logo
  const [e4b,lec]=await Promise.all([img(BASE+'e4b-round.png'),img(BASE+'lec-logo.png')]);
  if(e4b)x.drawImage(e4b,130,120,190,190);
  if(lec){const w=230,h=w*lec.height/lec.width;x.drawImage(lec,W-130-w,120+(190-h)/2,w,h)}
  x.textAlign='center';x.textBaseline='alphabetic';
  // tiêu đề
  x.fillStyle=PU;x.font='700 118px "Playfair Display"';x.fillText('CERTIFICATE',W/2,250);
  x.fillStyle=OR;x.font='600 38px "Be Vietnam Pro"';x.letterSpacing='14px';x.fillText('OF COMPLETION',W/2,320);x.letterSpacing='0px';
  x.fillStyle=MU;x.font='400 34px "Be Vietnam Pro"';x.fillText('Chứng nhận hoàn thành · Lucina English Class',W/2,380);
  // tên
  x.fillStyle=MU;x.font='400 34px "Be Vietnam Pro"';x.fillText('Trao cho học viên',W/2,480);
  const nm=(o.name||'Tên học viên').trim().replace(/\s+/g,' ').split(' ').map(w=>w.charAt(0).toLocaleUpperCase('vi')+w.slice(1).toLocaleLowerCase('vi')).join(' ');fit(x,nm,'italic 700 #px "Playfair Display"',1500,112);x.fillStyle=INK;x.fillText(nm,W/2,610);
  x.strokeStyle=OR;x.lineWidth=3;x.beginPath();x.moveTo(W/2-520,650);x.lineTo(W/2+520,650);x.stroke();
  // nội dung
  x.fillStyle=MU;x.font='400 34px "Be Vietnam Pro"';x.fillText('đã hoàn thành xuất sắc bài kiểm tra cuối chặng',W/2,730);
  x.fillStyle=PU;fit(x,'E4B · '+o.stage,'700 #px "Be Vietnam Pro"',1500,62);x.fillText('E4B · '+o.stage,W/2,815);
  if(o.goal){x.fillStyle=INK;fit(x,o.goal,'400 #px "Be Vietnam Pro"',1450,32);x.fillText(o.goal,W/2,875)}
  // huy hiệu điểm
  const bx=W/2,by=1040;
  g=x.createLinearGradient(bx-110,by-110,bx+110,by+110);g.addColorStop(0,'#F39A4F');g.addColorStop(1,OR);
  x.fillStyle=g;x.beginPath();x.arc(bx,by,108,0,Math.PI*2);x.fill();
  x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.arc(bx,by,92,0,Math.PI*2);x.stroke();
  x.fillStyle='#fff';x.font='700 64px "Be Vietnam Pro"';x.fillText(o.pct+'%',bx,by+14);x.font='600 22px "Be Vietnam Pro"';x.fillText('ĐIỂM TEST',bx,by+52);
  // ngày & mã
  const _t=new Date(),_p=n=>String(n).padStart(2,'0');const d=o.date||(_t.getFullYear()+'-'+_p(_t.getMonth()+1)+'-'+_p(_t.getDate()));const [yy,mm,dd]=d.split('-');
  x.textAlign='left';x.fillStyle=MU;x.font='400 26px "Be Vietnam Pro"';x.fillText('Ngày cấp',190,1080);
  x.fillStyle=INK;x.font='700 36px "Be Vietnam Pro"';x.fillText(dd+'/'+mm+'/'+yy,190,1130);
  x.fillStyle=MU;x.font='400 24px "Be Vietnam Pro"';x.fillText('Mã chứng nhận: '+(o.id||certId(o.code,nm,d)),190,1180);
  // chữ ký
  x.textAlign='center';const sx=W-430;
  x.fillStyle=PU;x.font='400 104px "Great Vibes"';x.fillText('Lucy',sx,1110);
  x.strokeStyle=INK;x.lineWidth=2;x.beginPath();x.moveTo(sx-230,1135);x.lineTo(sx+230,1135);x.stroke();
  x.fillStyle=INK;x.font='700 30px "Be Vietnam Pro"';x.fillText('Cô Lucy',sx,1180);
  x.fillStyle=MU;x.font='400 23px "Be Vietnam Pro"';x.fillText('Founder & Academic Head, Lucina English Class',sx,1218);
  // chân trang
  x.fillStyle=MU;x.font='400 24px "Be Vietnam Pro"';x.fillText('E4B · English For Busy-ers · lucinaenglishclass.com',W/2,H-110);
  return cv;
}

/* ---------- hộp thoại nhận certificate ---------- */
function css(){if(document.getElementById('lec-cert-css'))return;const s=document.createElement('style');s.id='lec-cert-css';s.textContent=`
.lc-ov{position:fixed;inset:0;z-index:9999;background:rgba(20,10,30,.6);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto}
.lc-box{background:#fff;color:#1E1430;border-radius:20px;max-width:880px;width:100%;padding:22px;box-shadow:0 20px 60px rgba(0,0,0,.3);font-family:"Be Vietnam Pro",Arial,sans-serif}
.lc-box h3{margin:0 0 6px;color:#5D0390;font-size:22px}.lc-box p{margin:0 0 14px;color:#6B6380;line-height:1.5}
.lc-row{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px}.lc-row input{flex:1;min-width:200px;font:600 17px inherit;font-family:inherit;padding:12px 14px;border:2px solid #E4D9F0;border-radius:12px;color:#1E1430}
.lc-row input:focus{outline:none;border-color:#E8782C}
.lc-b{border:0;border-radius:999px;padding:12px 20px;font:700 15px inherit;font-family:inherit;cursor:pointer;background:#5D0390;color:#fff}.lc-b.or{background:#E8782C}.lc-b.gh{background:#F3ECFA;color:#5D0390}
.lc-box canvas{width:100%;height:auto;border-radius:10px;box-shadow:0 4px 18px rgba(93,3,144,.15);display:block}
.lc-acts{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin-top:14px}`;document.head.appendChild(s)}
function open(o){
  css();loadFonts();
  let saved=o.name||'';if(!saved){try{saved=localStorage.getItem('lec-cert-name')||''}catch(e){}}
  const ov=document.createElement('div');ov.className='lc-ov';
  ov.innerHTML=`<div class="lc-box" role="dialog" aria-label="Nhận certificate"><h3>🎓 Chúc mừng bạn đạt ${o.pct}%!</h3><p>Bạn đã vượt mốc 90% của bài test cuối chặng. ${o.name?'Đây là certificate hoàn thành '+o.stage+' của bạn từ Lucina English Class.':'Nhập họ tên để nhận certificate hoàn thành '+o.stage+' từ Lucina English Class.'}</p>
   <div class="lc-row"${o.name?' style="display:none"':''}><input id="lc-n" placeholder="Họ và tên của bạn" value="${saved.replace(/"/g,'&quot;')}" maxlength="40"><button class="lc-b or" id="lc-mk">Tạo certificate</button></div>
   <canvas id="lc-cv"></canvas>
   <div class="lc-acts"><button class="lc-b gh" id="lc-x">Đóng</button><button class="lc-b" id="lc-dl">Tải certificate (ảnh)</button></div></div>`;
  document.body.appendChild(ov);
  const cv=ov.querySelector('#lc-cv'),inp=ov.querySelector('#lc-n');
  const mk=()=>{const n=inp.value.trim().replace(/\s+/g,' ');try{localStorage.setItem('lec-cert-name',n)}catch(e){};return draw(cv,{...o,name:n||'Tên học viên'})};
  mk();inp.oninput=()=>{clearTimeout(inp._t);inp._t=setTimeout(mk,250)};
  ov.querySelector('#lc-mk').onclick=mk;
  ov.querySelector('#lc-x').onclick=()=>ov.remove();
  ov.onclick=e=>{if(e.target===ov)ov.remove()};
  ov.querySelector('#lc-dl').onclick=async()=>{if(!inp.value.trim()){inp.focus();inp.placeholder='Bạn nhập tên trước nhé';return}await mk();
    cv.toBlob(b=>{const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download='Certificate-LEC-'+o.code+'-'+inp.value.trim().replace(/\s+/g,'-')+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000)},'image/png')};
  setTimeout(()=>inp.focus(),50);
}
window.LEC_CERT={open,draw,PASS:90};
})();
