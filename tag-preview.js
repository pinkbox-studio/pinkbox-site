/* הדמיית תג שם חיה. גופן: Gan CLM, מקסים יורש, פרויקט כולמוס, רישיון GPL-2 (ראו /fonts/gan) */
window.PBTag=(()=>{
const COL={'שחור':'#2b2b2b','לבן':'#ffffff','ורוד':'#f2a9c4','תכלת':'#8fcff0','כחול ציאן':'#0086d6','טורקיז':'#35bdb8','צהוב':'#ffd84d','ירוק':'#5cb877','סגול':'#a583d6','אדום':'#e0393e','חום':'#8a5a3c','בז׳':'#e3cfae','זהב':'#d0a440','ורוד עם נצנצים':'#ee5c93','שחור עם נצנצים':'#1d1d1f'};
/* נצנצים עדינים ואקראיים, לפי תמונות החומר האמיתי */
const spk=(n,seed,G)=>{const R=()=>(seed=(seed*16807)%2147483647)/2147483647;return G.map(([c,o,sh,r0,r1])=>{let d='';for(let i=0;i<n*sh;i++){const r=r0+R()*(r1-r0),x=2+R()*256,y=2+R()*256,t=R()*1.5,a=r*Math.cos(t),b=r*Math.sin(t);d+=`M${(x+a).toFixed(1)} ${(y+b).toFixed(1)}L${(x-b).toFixed(1)} ${(y+a).toFixed(1)}L${(x-a).toFixed(1)} ${(y-b).toFixed(1)}L${(x+b).toFixed(1)} ${(y-a).toFixed(1)}Z`}return `<path fill="${c}" fill-opacity="${o}" d="${d}"/>`}).join('')};
const GL={glp:spk(1000,77,[['#ffffff',.95,.2,.7,1.35],['#ffe3f1',.7,.35,.5,1],['#d9ecff',.85,.08,.7,1.2],['#b92c63',.35,.37,.5,1.1]]),glb:spk(1100,41,[['#ffffff',.95,.12,.6,1.1],['#d5d7dd',.6,.4,.4,.8],['#8c8e96',.55,.48,.4,.8]])};
const glOf=n=>/נצנצים/.test(n)?(n.startsWith('שחור')?'glb':'glp'):'';
const dark=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
const E=(n,a,p,t)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',n);for(const k in a)e.setAttribute(k,a[k]);if(t)e.textContent=t;p.appendChild(e);return e};
const font=new FontFace('Gan CLM',"url('/fonts/gan/ganclm_bold-webfont.woff') format('woff'),url('/fonts/gan/ganclm_bold-webfont.ttf') format('truetype')",{weight:'700'});
const ready=font.load().then(f=>document.fonts.add(f)).catch(()=>{});
function make(box){box.innerHTML=`<svg viewBox="0 0 600 300" role="img" aria-label="הדמיה של תג השם" style="display:block;width:100%;height:auto"><defs><pattern id="glp" width="260" height="260" patternUnits="userSpaceOnUse">${GL.glp}</pattern><pattern id="glb" width="260" height="260" patternUnits="userSpaceOnUse">${GL.glb}</pattern><filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="3" dy="9" stdDeviation="6" flood-color="#2a1f23" flood-opacity=".28"/></filter></defs><g></g></svg>`;
const g=box.querySelector('svg>g');
const render=(raw,sel)=>{const C=COL,U=i=>`url("${location.href.split('#')[0]}#${i}")`;g.textContent='';g.removeAttribute('transform');const name=(raw||'').trim().slice(0,20).replace(/[׳’]/g,"'").replace(/[״”]/g,'"')||'השם שלך',B=C[sel[0]],T=C[sel[1]];g.textContent='';g.removeAttribute('transform');
const F={direction:"ltr","text-anchor":"start","font-family":'Gan CLM,Heebo,Arial','font-weight':700,'font-size':120,'stroke-linejoin':'round','stroke-linecap':'round'};
/* כל אות ממוקמת בנפרד: ספארי באייפון הופך טקסט עברי עם ריווח אותיות */
const rtl=/[\u0590-\u05ff]/.test(name);let ch=[...name];
if(rtl){ch=ch.reverse();for(let i=0;i<ch.length;i++){let j=i;while(j<ch.length&&/[0-9A-Za-z]/.test(ch[j]))j++;if(j>i+1)ch.splice(i,j-i,...ch.slice(i,j).reverse());i=Math.max(i,j)}}
let cx=0;const pos=ch.map(c=>{let w=2;if(c!==' '){const m=E('text',F,g,c);w=m.getComputedTextLength();m.remove()}const r=[c,cx];cx+=w+17;return r});
const W=cx-17;const X=(y,o,par)=>pos.forEach(([c,x])=>{if(c!==' ')E('text',{...F,...o,x:x-W/2,y},par||g,c)});
const R=W/2+34,rx=rtl?R:-R,q=rtl?1:-1,ry=-72;
const ring=E('g',{fill:'none',stroke:'#8d8f94'},g);
const sg=E('g',{filter:U('sh')},g);
const base=(dy,c)=>{X(dy,{fill:c,stroke:c,'stroke-width':48},sg);E('circle',{cx:rx,cy:ry+dy,r:24,fill:c},sg);E('path',{d:`M${rx-q*40} ${ry+dy+22}L${rx} ${ry+dy}`,stroke:c,'stroke-width':40,'stroke-linecap':'round'},sg)};
for(let i=9;i>0;i-=1.5)base(i,dark(B,.78));base(0,B);
const g0=glOf(sel[0]),g1=glOf(sel[1]);if(g0){X(0,{fill:U(g0),stroke:U(g0),'stroke-width':48},sg)}
E('circle',{cx:rx,cy:ry,r:10,fill:'#F6EEE2',stroke:dark(B,.7),'stroke-width':2},g);
for(let i=7;i>0;i-=1.5)X(i,{fill:dark(T,.76),stroke:dark(T,.76),'stroke-width':9},g);
X(0,{fill:T,stroke:T,'stroke-width':9},g);
if(g1)X(0,{fill:U(g1),stroke:U(g1),'stroke-width':9},g);
for(let i=0;i<3;i++)E('ellipse',{cx:rx+q*(10+i*13),cy:ry-13-i*17,rx:7,ry:12,transform:`rotate(${q*36} ${rx+q*(10+i*13)} ${ry-13-i*17})`,fill:'none',stroke:i%2?'#a9abb0':'#808287','stroke-width':4.5},g);
const kx=rx+q*72,ky=ry-84;E('circle',{cx:kx,cy:ky,r:38,fill:'none',stroke:'#7d7f84','stroke-width':7},g);E('circle',{cx:kx,cy:ky,r:38,fill:'none',stroke:'#c9cbd0','stroke-width':2.5},g);
const x0=Math.min(-W/2-30,kx-42),x1=Math.max(W/2+30,kx+42),y0=ky-44,y1=76,k=Math.min(556/(x1-x0),268/(y1-y0),1.15);
g.setAttribute('transform',`translate(${300-k*(x0+x1)/2} ${150-k*(y0+y1)/2}) scale(${k})`)};
let last=['',['ורוד','לבן']];ready.then(()=>render(...last));
return (n,b,t)=>{last=[n,[COL[b]?b:'ורוד',COL[t]?t:'לבן']];render(...last)}}
const swatch=n=>glOf(n)?`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 70 70">'+GL[glOf(n)]+'</svg>')}")`:'';
return {make,COL,swatch}})();
