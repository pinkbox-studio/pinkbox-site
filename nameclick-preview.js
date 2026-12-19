/* הדמיית קליקר שם חיה: כפתור לכל אות. גופן: Gan CLM, מקסים יורש, פרויקט כולמוס, רישיון GPL-2 (ראו /fonts/gan) */
window.PBNameClick=(()=>{
const COL={'שחור':'#2b2b2b','לבן':'#ffffff','ורוד':'#f2a9c4','תכלת':'#8fcff0','כחול ציאן':'#0086d6','טורקיז':'#35bdb8','צהוב':'#ffd84d','ירוק':'#5cb877','סגול':'#a583d6','אדום':'#e0393e','חום':'#8a5a3c','בז׳':'#e3cfae'};
const MULTI=['תכלת','צהוב','סגול','ירוק','לבן','ורוד'];
const mix=(h,k,w)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*k+(w||0)*(1-k)).toString(16).padStart(2,'0')).join('');
const E=(n,a,p,t)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',n);for(const k in a)e.setAttribute(k,a[k]);if(t)e.textContent=t;p.appendChild(e);return e};
const font=new FontFace('Gan CLM',"url('/fonts/gan/ganclm_bold-webfont.woff') format('woff'),url('/fonts/gan/ganclm_bold-webfont.ttf') format('truetype')",{weight:'700'});
const ready=font.load().then(f=>document.fonts.add(f)).catch(()=>{});
const cx=document.createElement('canvas').getContext('2d');
const FF='"Gan CLM",Heebo,Arial',FS=84,SW=.8,P=116,K=94;
/* תיבת הדיו של האות, כדי למרכז כל אות על הכפתור שלה */
const ink=c=>{cx.font=`700 ${FS}px ${FF}`;cx.textAlign='left';const m=cx.measureText(c);return{l:-m.actualBoundingBoxLeft,r:m.actualBoundingBoxRight,t:-m.actualBoundingBoxAscent,b:m.actualBoundingBoxDescent}};
let uid=0;
function make(box){const id='nc'+(++uid);
box.innerHTML=`<svg viewBox="0 0 600 270" role="img" aria-label="הדמיה של קליקר השם" style="display:block;width:100%;height:auto"><defs><filter id="${id}" x="-20%" y="-30%" width="140%" height="180%"><feDropShadow dx="3" dy="10" stdDeviation="7" flood-color="#2a1f23" flood-opacity=".28"/></filter></defs><g></g></svg>`;
const svg=box.firstChild,g=svg.querySelector(':scope>g');
const render=(raw,bs,key,up)=>{const VH=up?560:270;svg.setAttribute('viewBox','0 0 600 '+VH);g.textContent='';g.removeAttribute('transform');
let ch=(raw||'').match(/[\u05D0-\u05EAa-zA-Z0-9]/g)||[...'שם'];
/* לאורך: האותיות ישרות, מלמעלה למטה, והטבעת למעלה. לרוחב: עברית מימין לשמאל; רצף אנגלית/ספרות נשאר משמאל לימין */
if(!up&&ch.some(c=>/[\u05D0-\u05EA]/.test(c))){ch=ch.reverse();for(let i=0;i<ch.length;i++){let j=i;while(j<ch.length&&/[0-9A-Za-z]/.test(ch[j]))j++;if(j>i+1)ch.splice(i,j-i,...ch.slice(i,j).reverse());i=Math.max(i,j)}}
const B=COL[bs]||COL['ורוד'],ml=MULTI.filter(c=>c!==bs),keys=ch.map((_,i)=>/צבעוני/.test(key)?COL[ml[i%ml.length]]:COL[key]||COL['לבן']);
const n=ch.length,x=i=>up?0:i*P,yy=i=>up?i*P:0,H=P+6,lo=mix(B,.78),rx=up?0:-P/2-13,ry=up?-P/2-13:0,hx=up?0:-3,hy=up?-3:0;
const sq=(c,y,s,r,f,o,p)=>E('rect',{x:c-s/2,y:y-s/2,width:s,height:s,rx:r,fill:f,...o},p||g);
const sh=E('g',{filter:`url("${location.href.split('#')[0]}#${id}")`},g);
/* הבסיס: ריבועים מעוגלים מחוברים ולולאה בצד שמאל */
const base=(dy,f)=>{E('circle',{cx:rx,cy:ry+dy,r:22,fill:f},sh);ch.forEach((_,i)=>sq(x(i),yy(i)+dy,H,30,f,{},sh))};
for(let d=20;d>0;d-=2)base(d,lo);base(0,B);
E('circle',{cx:rx+hx,cy:ry+hy,r:10,fill:'#F6EEE2',stroke:mix(B,.65),'stroke-width':2},g);
ch.forEach((c,i)=>{const A=keys[i],u=x(i),z=yy(i);
sq(u,z,K+9,23,B===COL['שחור']?'#151515':mix(B,.72));
sq(u,z+3,K+2,20,mix(A,.72));sq(u,z-3,K,19,mix(A,.88));sq(u,z-5,K-9,15,A);
const b=ink(c),w=b.r-b.l+SW,h=b.b-b.t+SW,k=Math.min(1,(K-18)/w,(K-18)/h),tx=-(b.l+b.r)/2,ty=-(b.t+b.b)/2;
const T=(dy,f)=>E('text',{transform:`translate(${u} ${z-5+dy}) scale(${k.toFixed(3)})`,x:tx,y:ty,direction:'ltr','text-anchor':'start','font-family':'Gan CLM,Heebo,Arial','font-weight':700,'font-size':FS,fill:f,stroke:f,'stroke-width':SW,'stroke-linejoin':'round'},g,c);
for(let d=4;d>0;d-=1)T(d,B===COL['שחור']?'#0c0c0c':lo);T(0,B)});
/* שרשרת וטבעת */
for(let i=0;i<4;i++)E('ellipse',{cx:up?rx:rx-4-i*3,cy:ry-16-i*19,rx:i%2?4:8,ry:13,fill:'none',stroke:i%2?'#a9abb0':'#808287','stroke-width':4.5},g);
const kx=up?rx:rx-17,ky=ry-122;E('circle',{cx:kx,cy:ky,r:40,fill:'none',stroke:'#7d7f84','stroke-width':7},g);E('circle',{cx:kx,cy:ky,r:40,fill:'none',stroke:'#c9cbd0','stroke-width':2.5},g);
const x0=up?-H/2:kx-44,x1=x(n-1)+H/2,y0=ky-44,y1=yy(n-1)+H/2+22,k=Math.min(552/(x1-x0),(VH-34)/(y1-y0),up?1.1:9);
g.setAttribute('transform',`translate(${300-k*(x0+x1)/2} ${VH/2-3-k*(y0+y1)/2}) scale(${k})`)};
let last=['','','',false];ready.then(()=>render(...last));
return(n,b,k,u)=>{last=[n,b,k,u];render(n,b,k,u)}}
return{make,COL}})();
