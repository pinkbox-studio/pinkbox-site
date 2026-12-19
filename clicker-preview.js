/* הדמיית קליקר פידג׳ט חיה. האותיות והעיצובים מצוירים כאן בקוד (בלי גופן חיצוני) */
window.PBClick=(()=>{
const COL={'שחור':'#2b2b2b','לבן':'#ffffff','ורוד':'#f2a9c4','תכלת':'#8fcff0','כחול ציאן':'#0086d6','טורקיז':'#35bdb8','צהוב':'#ffd84d','ירוק':'#5cb877','סגול':'#a583d6','אדום':'#e0393e','חום':'#8a5a3c','בז׳':'#e3cfae'};
/* [קו, רוחב] - גובה אות 10 יחידות */
const L={'א':['M.3 0L7 10M6.7 0C6.9 3 6.3 4.8 4.6 6M2.1 3C.6 4.6 .2 6.5 .4 10',7.2],'ב':['M.5 0H4C5.8 0 6.3 1 6.3 2.6V10M0 10H7.6',7.6],'ג':['M.8 0H2C3.6 0 4 1 4 2.6V6.5L4.9 10M4 6.8C3.4 8.8 2 9.9 0 10',4.9],'ד':['M0 0H7.2M5.6 0V10',7.2],'ה':['M0 0H4C6 0 6.6 1 6.6 3V10M.7 4.6V10',6.6],'ו':['M0 0H.8C2 0 2.4 .7 2.4 2V10',2.4],'ז':['M0 0H4.4M2.6 0C1.8 2 2.2 3.5 2.2 5V10',4.4],'ח':['M.4 10V0H4C6 0 6.6 1 6.6 3V10',6.6],'ט':['M.2 0V6C.2 9 1.6 10 3.5 10S6.8 9 6.8 6V3C6.8 1 5.8 0 4.2 0H3.7',7],'י':['M0 0H.6C1.8 0 2.2 .7 2.2 1.8V4.6',2.2],'כ':['M0 0H2.4C5 0 6.2 1.8 6.2 5S5 10 2.4 10H0',6.2],'ך':['M0 0H3.6C5.4 0 6 1 6 2.8V13',6],'ל':['M0 -3.2V0H3.6C5.6 0 6 1.2 5.6 2.8C5 5.4 4 7.6 2.4 10',5.8],'מ':['M0 0L1.7 3.2M.7 10L1.7 3.2C2.1 1 3.2 0 4.8 0C6.6 0 7.4 1.1 7.4 3V10H4.5',7.4],'ם':['M0 0H4.4C6.4 0 7 1 7 3V10H.7V0',7],'נ':['M.8 0H1.8C3.4 0 3.8 .8 3.8 2.2V10H0',3.8],'ן':['M0 0H.6C1.8 0 2.2 .7 2.2 2V13.4',2.2],'ס':['M0 0H3.6C6.2 0 7.2 1.8 7.2 4.6S6 10 3.8 10S.6 8 .6 4.6V0',7.2],'ע':['M.6 0L2.9 8.6M6.6 0V3.6C6.6 7.6 4 10 0 10.6',6.6],'פ':['M3 4.6H.6V2.4C.6 .7 1.7 0 3.4 0C5.8 0 6.8 1.7 6.8 5S5.7 10 3.2 10H0',6.8],'ף':['M3 4.6H.6V2.4C.6 .7 1.7 0 3.4 0C5.6 0 6.4 1.2 6.4 3.4V13',6.4],'צ':['M.4 0L6.4 10H0M6.6 0C6.6 3 5.8 4.6 3.8 5.5',6.6],'ץ':['M.2 0L3 5.4V13M6.2 0C6.2 3 5 4.8 3 5.4',6.2],'ק':['M0 0H4C6.2 0 6.6 1.2 6.4 2.8C6 5.2 5.2 7.4 4 9.4M.7 4.4V13',6.4],'ר':['M0 0H3.6C5.4 0 6 1 6 2.8V10',6],'ש':['M.2 0L1.2 10H3.6C7 10 8.6 7.6 8.6 3.4V0M4.5 0V3C4.5 4.8 3.2 5.8 .9 6',8.6],'ת':['M.4 0H4.6C6.6 0 7.2 1 7.2 3V10M1.8 0V7.6C1.8 9.4 1.2 10 0 10',7.2],
'0':['M3.2 0C1 0 0 2 0 5S1 10 3.2 10S6.4 8 6.4 5S5.4 0 3.2 0Z',6.4],'1':['M0 2L2.6 0V10',2.6],'2':['M.2 2.4C.4 .8 1.6 0 3.1 0C5 0 6 1.1 6 2.8C6 5 3.4 6.8 0 10H6.2',6.2],'3':['M.2 1.6C.8 .6 1.8 0 3 0C4.8 0 5.8 1 5.8 2.5S4.6 4.8 2.6 4.8C4.9 4.8 6.2 5.7 6.2 7.3S4.9 10 3 10C1.6 10 .5 9.4 0 8.3',6.2],'4':['M4.6 10V0L0 7H6.4',6.4],'5':['M5.6 0H1L.6 4.6C1.4 4 2.2 3.8 3 3.8C5 3.8 6.2 5 6.2 6.8S4.9 10 3 10C1.6 10 .6 9.5 0 8.5',6.2],'6':['M5.4 0C2.6 .4 0 3 0 6.6C0 8.8 1.2 10 3.1 10S6.2 8.8 6.2 6.9S5 3.9 3.2 3.9S.2 5 0 6.6',6.2],'7':['M0 0H6L2.2 10',6],'8':['M3.1 4.7C1.4 4.7 .5 3.8 .5 2.4S1.4 0 3.1 0S5.7 1 5.7 2.4S4.8 4.7 3.1 4.7C1.2 4.7 0 5.7 0 7.3S1.2 10 3.1 10S6.2 8.9 6.2 7.3S5 4.7 3.1 4.7Z',6.2],'9':['M.8 10C3.6 9.6 6.2 7 6.2 3.4C6.2 1.2 5 0 3.1 0S0 1.2 0 3.1S1.2 6.1 3 6.1S6 5 6.2 3.4',6.2],
'!':['M0 0V6.4M0 10V10.01',0],'.':['M0 10V10.01',0],',':['M.6 9.8L0 11.6',.6],'-':['M0 5H3',3],"'":['M.7 0L0 2.6',.7],'"':['M.7 0L0 2.6M3 0L2.3 2.6',3],'?':['M0 2C.3 .7 1.4 0 2.8 0C4.6 0 5.6 1 5.6 2.5C5.6 4.5 2.9 4.6 2.9 6.6M2.9 10V10.01',5.6],':':['M0 3V3.01M0 9V9.01',0]};
const E=(n,a,p,t)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',n);for(const k in a)e.setAttribute(k,a[k]);if(t)e.textContent=t;p.appendChild(e);return e};
const mix=(h,k,w)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*k+(w||0)*(1-k)).toString(16).padStart(2,'0')).join('');
const STAR=(()=>{let d='';for(let i=0;i<10;i++){const r=i%2?27:54,a=-Math.PI/2+i*Math.PI/5;d+=(i?'L':'M')+(r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)).toFixed(1)}return d+'Z'})();
/* f=מילוי בצבע העיצוב, s=קו בצבע העיצוב, h/hs=חורים שמגלים את צבע הקליקר */
const D={
'סמיילי':()=>({y:0,c:[[-30,-50,14],[30,-50,14]],s:[['M-53 -12C-46 22 -24 36 0 36S46 22 53 -12',15]]}),
'לב':()=>({y:-24,f:[['M0 48C-18 34 -52 12 -52 -16C-52 -36 -38 -47 -24 -47C-12 -47 -4 -40 0 -31C4 -40 12 -47 24 -47C38 -47 52 -36 52 -16C52 12 18 34 0 48Z',3]],hs:[['M-40 -20C-39 -29 -33 -35 -25 -36',6.5]]}),
'כוכב':()=>({y:-19,f:[[STAR,8]],h:[[-12,-8,4.6,7.5],[12,-8,4.6,7.5]],hs:[['M-15 9C-9 20 9 20 15 9',5]]}),
'כתר':()=>({y:-24,f:[['M-40 30L-47 -22L-22 2L0 -38L22 2L47 -22L40 30Z',4]],c:[[-48,-28,9.5],[0,-46,9.5],[48,-28,9.5]],h:[[0,8,7,11],[-25,15,5.5,5.5],[25,15,5.5,5.5]],s:[['M-40 45H40',9]]}),
'גיל':n=>({y:-22,num:n})};
let uid=0;
function make(box){const id='cs'+(++uid);
box.innerHTML=`<svg viewBox="0 0 600 330" role="img" aria-label="הדמיה של הקליקר" style="display:block;width:100%;height:auto"><defs><filter id="${id}" filterUnits="userSpaceOnUse" x="-190" y="-130" width="340" height="290"><feDropShadow dx="2" dy="10" stdDeviation="8" flood-color="#2a1f23" flood-opacity=".28"/></filter></defs><g transform="translate(325 158) scale(1.36)"></g></svg>`;
const g=box.querySelector('svg>g');
return(design,num,text,cap,base)=>{g.textContent='';const A=COL[cap]||COL['צהוב'],B=COL[base]||COL['ורוד'],dk=base==='שחור',pk=base==='ורוד'||!COL[base],ba=dk?'#1b1b1b':pk?'#ee9ab2':mix(B,.88),lo=dk?'#101010':pk?'#dc859f':mix(B,.76);
/* גוף: הבסיס נמשך שמאלה-למטה, כמו בצילום */
const sh=E('g',{filter:`url("${location.href.split('#')[0]}#${id}")`},g);
E('path',{d:'M-40 7L-7 1.5',stroke:ba,'stroke-width':206,'stroke-linecap':'round',fill:'none'},sh);
E('circle',{cx:-7,cy:1.5,r:103,fill:B},g);
E('circle',{cx:-3.5,cy:.8,r:100.5,fill:cap==='שחור'?'#161616':mix(A,.7)},g);
E('circle',{r:100,fill:cap==='שחור'?'#3a3a3a':mix(A,.9)},g);E('circle',{r:97,fill:A},g);
const dz=D[design]?D[design](num):D['סמיילי'](),lay=(dx,dy,c,hole)=>{const q=E('g',{transform:`translate(${dx} ${dz.y+dy})`,'stroke-linecap':'round','stroke-linejoin':'round',fill:'none'},g);
if(hole){(dz.h||[]).forEach(([x,y,a,b])=>E('ellipse',{cx:x,cy:y,rx:a,ry:b,fill:c},q));(dz.hs||[]).forEach(([d,w])=>E('path',{d,stroke:c,'stroke-width':w},q));return}
(dz.f||[]).forEach(([d,w])=>E('path',{d,fill:c,stroke:c,'stroke-width':w},q));(dz.s||[]).forEach(([d,w])=>E('path',{d,stroke:c,'stroke-width':w},q));(dz.c||[]).forEach(([x,y,r])=>E('circle',{cx:x,cy:y,r,fill:c},q));
if(dz.num!==undefined){const n=[...String(dz.num).replace(/\D/g,'').slice(0,2)||'5'],k=n.length>1?7:8.2,gap=3.6;let W=n.reduce((a,x)=>a+L[x][1]+gap,-gap),x=-W/2;n.forEach(ch=>{E('path',{d:L[ch][0],transform:`scale(${k}) translate(${x} -5)`,stroke:c,'stroke-width':n.length>1?2.5:2.7},q);x+=L[ch][1]+gap})}};
/* משפט בקשת: כל אות ממוקמת בנפרד (ספארי באייפון הופך עברית עם ריווח) */
let ch=[...((text||'').trim().replace(/\s+/g,' ').slice(0,13).replace(/[׳’]/g,"'").replace(/[״”]/g,'"')||'המשפט שלך')];
if(/[\u0590-\u05ff]/.test(ch.join(''))){ch=ch.reverse();for(let i=0;i<ch.length;i++){let j=i;while(j<ch.length&&/[0-9A-Za-z]/.test(ch[j]))j++;if(j>i+1)ch.splice(i,j-i,...ch.slice(i,j).reverse());i=Math.max(i,j)}}
const w=c=>c===' '?3.4:L[c]?L[c][1]:6.4,G=4,T=ch.reduce((a,c)=>a+w(c)+G,-G),R=75,k=Math.min(1.78,(R*2.62)/T);
const word=(dx,dy,c)=>{const q=E('g',{transform:`translate(${dx} ${dy})`,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},g);let x=-T/2;ch.forEach(z=>{const m=x+w(z)/2;x+=w(z)+G;if(z===' ')return;const t=`rotate(${(-m*k/R*180/Math.PI).toFixed(2)}) translate(0 ${R}) scale(${k.toFixed(3)})`;if(L[z])E('path',{d:L[z][0],transform:t+` translate(${-w(z)/2} -5)`,stroke:c,'stroke-width':2.5},q);else E('text',{transform:t,x:0,y:5,'text-anchor':'middle','font-family':'Heebo,Arial','font-weight':700,'font-size':13,fill:c,stroke:'none'},q,z)})};
for(const i of [3,2,1]){const c=i===3?(cap==='שחור'?'#151515':mix(A,.8)):lo;lay(i*.9,i*1.1,c);word(i*.8,i,c)}
lay(0,0,B);word(0,0,B);lay(0,0,cap==='שחור'?'#111111':mix(A,.82),1);lay(.9,1.2,A,1);
}}
return{make,COL}})();
