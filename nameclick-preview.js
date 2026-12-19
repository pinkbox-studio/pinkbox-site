/* הדמיית קליקר שם חיה: כפתור לכל אות. גופן: Gan CLM, מקסים יורש, פרויקט כולמוס, רישיון GPL-2 (ראו /fonts/gan) */
window.PBNameClick=(()=>{
const COL={'שחור':'#2b2b2b','לבן':'#ffffff','ורוד':'#f07fa4','תכלת':'#7cc0f0','צהוב':'#ffd84d','ירוק':'#5cb877','סגול':'#a583d6','אדום':'#e0393e'};
const MULTI=['תכלת','צהוב','סגול','ירוק','לבן'];
/* "שחור ותכלת" = [בסיס ואותיות, כפתורים] */
const parse=v=>{const m=(v||'').match(/^(\S+)\s+ו(\S+)$/);if(!m)return null;const b=COL['ו'+m[2]]?'ו'+m[2]:m[2];return COL[m[1]]&&COL[b]?[m[1],b]:null};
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
const g=box.querySelector('svg>g');
const render=(raw,combo)=>{g.textContent='';g.removeAttribute('transform');
let ch=(raw||'').match(/[\u05D0-\u05EAa-zA-Z0-9]/g)||[...'שם'];
/* עברית מימין לשמאל; רצף אנגלית/ספרות נשאר משמאל לימין */
if(ch.some(c=>/[\u05D0-\u05EA]/.test(c))){ch=ch.reverse();for(let i=0;i<ch.length;i++){let j=i;while(j<ch.length&&/[0-9A-Za-z]/.test(ch[j]))j++;if(j>i+1)ch.splice(i,j-i,...ch.slice(i,j).reverse());i=Math.max(i,j)}}
const two=parse(combo),B=COL[two?two[0]:'ורוד'],keys=ch.map((_,i)=>COL[two?two[1]:MULTI[i%MULTI.length]]);
const n=ch.length,x=i=>i*P,H=P+6,lo=mix(B,.78),rx=-P/2-13;
const sq=(c,y,s,r,f,o,p)=>E('rect',{x:c-s/2,y:y-s/2,width:s,height:s,rx:r,fill:f,...o},p||g);
const sh=E('g',{filter:`url("${location.href.split('#')[0]}#${id}")`},g);
/* הבסיס: ריבועים מעוגלים מחוברים ולולאה בצד שמאל */
const base=(dy,f)=>{E('circle',{cx:rx,cy:dy,r:22,fill:f},sh);ch.forEach((_,i)=>sq(x(i),dy,H,30,f,{},sh))};
for(let d=20;d>0;d-=2)base(d,lo);base(0,B);
E('circle',{cx:rx-3,cy:0,r:10,fill:'#F6EEE2',stroke:mix(B,.65),'stroke-width':2},g);
ch.forEach((c,i)=>{const A=keys[i],u=x(i);
sq(u,0,K+9,23,B===COL['שחור']?'#151515':mix(B,.72));
sq(u,3,K+2,20,mix(A,.72));sq(u,-3,K,19,mix(A,.88));sq(u,-5,K-9,15,A);
const b=ink(c),w=b.r-b.l+SW,h=b.b-b.t+SW,k=Math.min(1,(K-18)/w,(K-18)/h),tx=-(b.l+b.r)/2,ty=-(b.t+b.b)/2;
const T=(dy,f)=>E('text',{transform:`translate(${u} ${-5+dy}) scale(${k.toFixed(3)})`,x:tx,y:ty,direction:'ltr','text-anchor':'start','font-family':'Gan CLM,Heebo,Arial','font-weight':700,'font-size':FS,fill:f,stroke:f,'stroke-width':SW,'stroke-linejoin':'round'},g,c);
for(let d=4;d>0;d-=1)T(d,B===COL['שחור']?'#0c0c0c':lo);T(0,B)});
/* שרשרת וטבעת */
for(let i=0;i<4;i++)E('ellipse',{cx:rx-4-i*3,cy:-16-i*19,rx:i%2?4:8,ry:13,fill:'none',stroke:i%2?'#a9abb0':'#808287','stroke-width':4.5},g);
const kx=rx-17,ky=-122;E('circle',{cx:kx,cy:ky,r:40,fill:'none',stroke:'#7d7f84','stroke-width':7},g);E('circle',{cx:kx,cy:ky,r:40,fill:'none',stroke:'#c9cbd0','stroke-width':2.5},g);
const x0=kx-44,x1=x(n-1)+H/2,y0=ky-44,y1=H/2+22,k=Math.min(552/(x1-x0),236/(y1-y0));
g.setAttribute('transform',`translate(${300-k*(x0+x1)/2} ${132-k*(y0+y1)/2}) scale(${k})`)};
let last=['',''];ready.then(()=>render(...last));
return(n,c)=>{last=[n,c];render(n,c)}}
return{make,parse,COL}})();
