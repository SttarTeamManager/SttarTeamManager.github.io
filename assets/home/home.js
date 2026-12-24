{
// One set of photos carries the whole page. Scroll position p: 0 today, 1 month, 2 year, 3 your people, 4 the app.
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=document.getElementById('c'),x=cv.getContext('2d'),flow=document.getElementById('flow'),curtain=document.getElementById('curtain'),says=[...document.querySelectorAll('.say')];
// how much scrolling each change takes, in screens: the last one is a single flick
const LEN=[1,.8,.7,.42,.18],SUM=LEN.reduce((a,b)=>a+b),MOVE=[.68,.62,.66,.8];
const MN=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','december'],DAY=[7,5,21,3,17],PEOPLE=[10,21,3,20,7],CW=40,CH=54,GAP=4,MW=7*(CW+GAP)+36,MH=6*(CH+GAP)+62;
const DEC=[23,2,0,21,14,16,1,0,17,9,25,0,2,4,11,8,0,10,24,6,12,20,7];
const T={},P={};for(let i=1;i<28;i++){if(i===22)continue;T[i]=new Image;T[i].onload=()=>need();T[i].src=`/assets/home/img/t${i}.jpg`}
[...DAY,...PEOPLE].forEach(i=>{if(!P[i]){P[i]=new Image;P[i].onload=()=>need();P[i].src=`/assets/home/img/p${i}.jpg`}});
const app=new Image;app.onload=()=>need();app.src='/assets/home/img/feed-friend.jpg';
// the feed on the phone: once it's in place it scrolls by itself, one friend at a time, and loops
const FEED=[null,{who:'Maya Ellis',ago:'3 h',say:'running late again',p:7,av:1},{who:'Jack Moreno',ago:'5 h',say:'best lunch all week',p:5,av:2},{who:'Ben Carter',ago:'6 h',say:'museum day',p:1,av:3}],AV={};
FEED.forEach(f=>{if(!f)return;if(!P[f.p]){P[f.p]=new Image;P[f.p].onload=()=>need();P[f.p].src=`/assets/home/img/p${f.p}.jpg`}AV[f.av]=new Image;AV[f.av].onload=()=>need();AV[f.av].src=`/assets/home/img/av${f.av}.jpg`});
let fo=0,timer=0,ready=false;
function flick(){timer=0;if(!ready||document.hidden)return;const a=performance.now(),from=Math.round(fo),go=n=>{const v=cl((n-a)/750);fo=from+1-Math.pow(1-v,4);if(v>=1)fo=(from+1)%FEED.length;need();if(v<1)requestAnimationFrame(go);else timer=setTimeout(flick,1700)};timer=-1;requestAnimationFrame(go)}
let bump=0,cells=[],F,W=0,H=0,dpr=1,q=false,from=[];
const small=()=>W<=800,cols=()=>small()?3:4,cl=v=>Math.min(1,Math.max(0,v)),ease=t=>t*t*(3-2*t),out=t=>1-Math.pow(1-t,3),mix=(a,b,t)=>a+(b-a)*t,ramp=(p,a,b)=>ease(cl((p-a)/(b-a)));
function build(){cells=[];const C=cols();for(let m=0;m<12;m++){const f=new Date(2026,m,1).getDay(),L=new Date(2026,m+1,0).getDate(),ox=(m%C)*MW,oy=Math.floor(m/C)*MH;
  for(let d=1;d<=L;d++){const s=f+d-1;let p=m===11?DEC[d-1]||0:((d*7+m*13+d*d)%11>1?((d*5+m*11+(d%4)*7)%27)+1:0);if(p===22)p=3;cells.push({m,d,x:ox+(s%7)*(CW+GAP),y:oy+48+Math.floor(s/7)*(CH+GAP),p})}}
  F=cells.find(c=>c.m===11&&c.d===23);
  const used=new Set;from=PEOPLE.map((p,n)=>{const c=cells.find(c=>c.p===p&&!used.has(c.m)&&c.m>=n*2)||F;used.add(c.m);return c})}
function size(){dpr=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;flow.style.setProperty('--words',words()*100+'%');cv.width=W*dpr;cv.height=H*dpr;build();need()}
// where the picture lives: right side on a computer, top on a phone. Words never share that space.
const words=()=>H>700?.645:.57;
function area(){return small()?{x:W/2,y:H*(H>700?.365:.345),w:W*.9,h:H*(H>700?.49:.39)}:{x:W*.71,y:H*.52,w:W*.48,h:H*.78}}
function cams(A){const C=cols(),ox=(11%C)*MW,oy=Math.floor(11/C)*MH,mw=MW-36,mh=48+5*(CH+GAP),yw=C*MW-36,yh=Math.ceil(12/C)*MH-20,fit=(w,h)=>Math.min(A.w/w,A.h/h);
  return [[F.x+CW/2,F.y+CH/2,A.h*.62/CH],[ox+mw/2,oy+mh/2+8,fit(mw,mh)],[yw/2,yh/2,fit(yw,yh)]]}
function cam(A,i,t){const S=cams(A),a=S[i],b=S[i+1]||a,k=Math.exp(mix(Math.log(a[2]),Math.log(b[2]),t)),e=a===b?0:(1/a[2]-1/k)/(1/a[2]-1/b[2]),cx=mix(a[0],b[0],e),cy=mix(a[1],b[1],e);return{k,X:v=>(v-cx)*k+A.x,Y:v=>(v-cy)*k+A.y}}
function draw(){q=false;if(!W)return;const r=flow.getBoundingClientRect(),s=cl(-r.top/(r.height-H))*SUM;let i=0,u=s;while(i<3&&u>=LEN[i]){u-=LEN[i];i++}const t=ease(cl(u/LEN[i]/MOVE[i])),p=i+t,A=area();
  const up=p<.6?-9*bump:0;curtain.style.transform=`translateY(${up-100*cl(p/.6)}%)`;cv.style.transform=says[0].style.transform=up?`translateY(${up*H/100}px)`:'';
  x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);x.textBaseline='alphabetic';
  ready=!still&&p>=3.95&&r.bottom>0;if(ready&&!timer)timer=setTimeout(flick,1200);if(p<3.78&&timer>=0)fo=0;
  if(p<3){const c=cam(A,Math.min(1,i),i<2?t:1),gone=ramp(p,2,2.5);if(gone<1)calendar(c,p,1-gone)}
  if(p<1)today(cam(A,0,t),t);
  if(p>2)people(A,p);
  says.forEach((s,n)=>{const v=n===0?1-cl(p/.22):Math.min(ramp(p,n-.52,n-.4),n===4?1:1-ramp(p,n+.4,n+.5));s.style.opacity=v;s.style.visibility=v>.02?'visible':'hidden'});}
// photos fade before they reach the words
function clear(X0,Y0,h){return small()?cl((H*words()-Y0-h)/(H*.05)):cl((X0-(W*.4))/(W*.05))}
function calendar(c,p,al){const w=CW*c.k,h=CH*c.k,rest=ramp(p,1.05,1.5),grid=ramp(p,.4,.7);
  for(const e of cells){const dec=e.m===11;let a=al*(dec?1:rest);if(a<.01)continue;let X0=c.X(e.x),Y0=c.Y(e.y);
    a*=e===F&&p<1?1:clear(X0,Y0,h);if(a<.01)continue;if(p<1&&dec){if(!e.p||e===F){if(e===F){if(p<.55)continue}else a*=grid}
      else{x.globalAlpha=a*grid;print(0,X0,Y0,w,h,e.d);const n=(e.d*7)%22,t=out(cl((p-.42-n*.013)/.27));if(t<=0)continue;const s=1+.9*(1-t);x.save();x.globalAlpha=a*cl(t*3);x.translate(X0+w/2+(1-t)*W*.12*((n%5)-2)/2,Y0+h/2-(1-t)*H*.55);x.rotate((1-t)*((n%7)-3)*.13);print(e.p,-w*s/2,-h*s/2,w*s,h*s,e.d,t<1);x.restore();continue}}
    if(X0>W+20||Y0>H+20||X0+w<-20||Y0+h<-20)continue;x.globalAlpha=a;print(e.p,X0,Y0,w,h,e.d)}
  const C=cols();for(let m=0;m<12;m++){x.globalAlpha=al*(m===11?ramp(p,.55,.85):rest)*clear(c.X((m%C)*MW),c.Y(Math.floor(m/C)*MH),0);if(x.globalAlpha<.01)continue;x.fillStyle='#121212';x.font=`700 ${Math.max(11,20*c.k)}px Inter`;x.fillText(m===11&&p>1.5?'dec':MN[m],c.X((m%C)*MW),c.Y(Math.floor(m/C)*MH+36))}x.globalAlpha=1}
const OFF=[[0,0,-3],[-.6,-.24,-10],[.58,-.27,9],[-.5,.4,7],[.53,.37,-7]];
function today(c,t){const f=ease(cl(t/.55)),w=CW*c.k,h=CH*c.k,X0=c.X(F.x)+w/2,Y0=c.Y(F.y)+h/2,g=1-f,sq=small()?.86:1;if(t>=.55)return;
  for(let n=4;n>=0;n--){const o=OFF[n],s=mix(n?.72:.86,1,f);x.save();x.translate(X0+o[0]*w*g*1.05*sq,Y0+o[1]*h*g);x.rotate(o[2]*g*Math.PI/180);x.globalAlpha=n?cl(g*2.5):1;print(DAY[n],-w*s/2,-h*s/2,w*s,h*s,n?'':'today',true);x.restore()}x.globalAlpha=1}
function people(A,p){const c=cam(A,1,1),t=ramp(p,2.05,2.95),u=ramp(p,3.05,3.8),ph=Math.min(A.h*1.02,small()?A.h*1.12:760),pw=ph*375/812,px=A.x-pw/2,rise=1-ramp(p,3,3.6),py=A.y-ph/2+rise*(small()?-H*.02:H-A.y+ph/2+20),pa=small()?1-rise:1,in_=ramp(p,3.78,3.95);
  if(p>3&&pa>.02){x.save();x.globalAlpha=pa;x.shadowColor='rgba(67,41,12,.35)';x.shadowBlur=60;x.shadowOffsetY=26;x.fillStyle='#121212';rr(px-5,py-5,pw+10,ph+10,pw*.135);x.fill();x.restore();x.save();x.globalAlpha=pa;rr(px,py,pw,ph,pw*.125);x.clip();x.fillStyle='#F7F1EA';x.fillRect(px,py,pw,ph);if(app.naturalWidth){x.drawImage(app,px,py,pw,ph);if(fo>0)feed(px,py,pw/750)}
    // the photo's slot stays empty until the print lands in it
    if(in_<1){x.globalAlpha=(1-in_)*pa;x.fillStyle='#E9E0D5';rr(px+pw*41/375,py+ph*159/812,pw*293/375,ph*520/812,pw*16/375);x.fill()}x.restore()}
  if(in_>=1)return;const bh=Math.min(A.h*(small()?.6:.48),A.w*.66),bw=bh*CW/CH;
  [0,4,1,3,2].forEach(n=>{const d=n-2,e=from[n],w0=CW*c.k,h0=CH*c.k,lift=Math.sin(t*Math.PI)*-H*.08;
    let X=mix(c.X(e.x)+w0/2,A.x+d*bw*(small()?.36:.41),t),Y=mix(c.Y(e.y)+h0/2,A.y+Math.abs(d)*Math.abs(d)*bh*.035,t)+lift,w=mix(w0,bw,t),h=mix(h0,bh,t),R=d*7*t,al=1;
    if(u>0){const sx=px+pw*(41+146.5)/375,sy=py+ph*(159+260)/812;X=mix(X,sx,u);Y=mix(Y,sy,u);const hh=ph*(n===2?520:400)/812;w=mix(w,n===2?pw*293/375:hh*CW/CH*.8,u);h=mix(h,hh,u);R*=1-u;al=n===2?1-in_:1-ramp(p,3.45,3.7)}
    x.save();x.globalAlpha=al;x.translate(X,Y);x.rotate(R*Math.PI/180);print(PEOPLE[n],-w/2,-h/2,w,h,'',true);x.restore()});x.globalAlpha=1}
// drawn in the app screen's own 750-wide pixels, between its top bar and its tab bar
function feed(px,py,k){const T0=196,HH=1252;x.save();x.translate(px,py);x.scale(k,k);x.beginPath();x.rect(0,T0,750,HH);x.clip();x.fillStyle='#F7F1EA';x.fillRect(0,T0,750,HH);
  const a=Math.floor(fo);[a,a+1].forEach(n=>{const f=FEED[n%FEED.length],dy=(n-fo)*HH;if(Math.abs(dy)>=HH)return;x.save();x.translate(0,dy);
    if(!f)x.drawImage(app,0,T0,750,HH,0,T0,750,HH);
    else{const im=P[f.p],av=AV[f.av];x.fillStyle='#121212';x.font='600 28px Inter';x.fillText(f.who,129,251);x.font='400 25px Inter';x.fillText(f.ago,131,286);x.font='400 30px Inter';x.fillText(f.say,32,1403);[662,673,684].forEach(X=>{x.beginPath();x.arc(X,258,3.4,0,7);x.fill()});
      x.save();x.beginPath();x.arc(71,258,38,0,7);x.clip();if(av.naturalWidth)x.drawImage(av,33,220,76,76);x.restore();
      x.save();rr(82,318,586,1040,32);x.clip();x.fillStyle='#E9E0D5';x.fillRect(82,318,586,1040);if(im.naturalWidth){const h=im.naturalHeight,w=h*586/1040;x.drawImage(im,(im.naturalWidth-w)/2,0,w,h,82,318,586,1040)}x.restore();
      x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=8;for(let d=0;d<5;d++){x.fillStyle=d?'rgba(255,255,255,.5)':'#fff';x.beginPath();x.arc(330+d*22,1314,8,0,7);x.fill()}x.shadowColor='transparent';x.shadowBlur=0;
      x.fillStyle='rgba(18,18,18,.6)';rr(578,1292,74,44,22);x.fill();x.strokeStyle='#fff';x.lineWidth=2.4;x.lineCap='round';x.beginPath();x.arc(611,1308,6,0,7);x.moveTo(601,1326);x.arc(611,1326,10,Math.PI,0);x.moveTo(620,1302.5);x.arc(619,1308,6,-1.3,1.3);x.moveTo(624,1317.5);x.quadraticCurveTo(629,1320,629,1326);x.stroke()}
    x.restore()});x.restore()}
function rr(X,Y,w,h,r){x.beginPath();x.roundRect(X,Y,w,h,r)}
function print(p,X,Y,w,h,label,sh){const m=w*.055,b=h*.17,big=w>54;
  if(!p){x.strokeStyle='rgba(18,18,18,.15)';x.lineWidth=1;x.strokeRect(X+.5,Y+.5,w-1,h-1);if(big){x.fillStyle='#8F8981';x.font=`500 ${Math.min(w*.14,16)}px Inter`;x.fillText(label,X+m,Y+h-b*.34)}return}
  if(w>20){x.shadowColor=sh?'rgba(40,24,8,.38)':'rgba(67,41,12,.2)';x.shadowBlur=(sh?34:10)*dpr;x.shadowOffsetY=(sh?14:4)*dpr}x.fillStyle='#fff';x.fillRect(X,Y,w,h);x.shadowColor='transparent';x.shadowBlur=x.shadowOffsetY=0;
  const im=(w>130&&P[p]&&P[p].naturalWidth)?P[p]:T[p],iw=w-2*m,ih=h-m-b;if(im&&im.naturalWidth){const r=iw/ih,R=im.naturalWidth/im.naturalHeight;let sw=im.naturalWidth,hh=im.naturalHeight;if(R>r)sw=hh*r;else hh=sw/r;x.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-hh)/2,sw,hh,X+m,Y+m,iw,ih)}
  if(big&&label!==''){x.fillStyle='#57534F';x.font=`500 ${Math.min(w*.14,22)}px Inter`;x.fillText(w>150&&label!=='today'?'dec '+label:label,X+m,Y+h-b*.34)}}
function need(){if(!q){q=true;requestAnimationFrame(draw)}}
addEventListener('scroll',need,{passive:true});addEventListener('resize',size);document.addEventListener('visibilitychange',need);document.fonts&&document.fonts.ready.then(need);size();
// if nobody has scrolled after two seconds, the page lifts once to show there's more below, then settles
if(!still)setTimeout(()=>{if(scrollY>4)return;const a=performance.now(),go=n=>{const v=(n-a)/1300;bump=v>=1?0:v<.35?out(v/.35):1-ease((v-.35)/.65);need();if(v<1)requestAnimationFrame(go)};requestAnimationFrame(go)},2000);
}
