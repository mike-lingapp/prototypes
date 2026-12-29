// Gaia with blended mouths. Outline, Draft and mixAt come from ../gaia-lip-sync/index.html (keep in step); the mouths from ../gaia-lip-sync/draft-mouths.js.
// Added here: arm poses from Figma "Gaia poses" (39147:326556), 16 numbers = right arm curve, left arm curve, in that 320x260 frame.
// SVG viewBox "63.44 90.8 320 260" gives the same size and position as the Figma frame.
const REST=12;
const ARMS={
  idle:[97,158,54,153,48,197,71,224, 229,160,266,162,274,198,251,224],
  speak1:[97,158,54,153,48,197,71,224, 229,160,257,181,283,174,300,151],
  speak2:[97,158,59,147,40,170,42,193, 229,160,263,174,289,147,298,125],
  speak3:[97,158,58,152,41,185,55,209, 229,160,263,187,288,174,301,147],
  listen:[97,158,54,153,48,197,71,224, 229,160,275,179,283,122,247,105],
  wave1:[97,158,54,153,48,197,71,224, 229,160,281,173,309,104,291,58],
  wave2:[97,158,57,157,48,190,69,218, 229,160,284,171,313,117,303,83],
  think:[97,158,43,152,43,208,88,188, 229,160,263,207,214,217,181,162]
};
const PTS=24; // points per quarter: top centre, right corner, bottom centre, left corner
function outline(d,svg){
  const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);svg.append(p);
  const L=p.getTotalLength(),n=400,q=Array.from({length:n+1},(_,i)=>p.getPointAtLength(L*i/n));p.remove();
  const best=f=>q.reduce((m,c,i)=>f(c)>f(q[m])+1e-3?i:m,0),stops=[0,best(c=>c.x),best(c=>c.y*10-Math.abs(c.x-224)),best(c=>-c.x),n],out=[];
  for(let k=0;k<4;k++)for(let j=0;j<PTS;j++){const f=stops[k]+(stops[k+1]-stops[k])*j/PTS,i=Math.floor(f),u=f-i,a=q[i],b=q[Math.min(i+1,n)];out.push(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u)}
  return out;
}
let POSES15=null;
class Draft{
  constructor(svg,id){const d=window.DRAFT,own=t=>t.replace(/url\(#(\w+)\)/g,`url(#$1${id})`).replace(/id="(\w+)"/g,`id="$1${id}"`),eye=/<rect class="eye"[^>]*>/g;
    svg.innerHTML=own(`${d.defs}<g class="body">${d.face.replace(eye,'')}<g class="look"><g class="eyes">${d.face.match(eye).join('')}</g></g>
      <clipPath id="lip"><path class="l"/></clipPath><path class="l" fill="#3D505C"/><g clip-path="url(#lip)"><rect class="tongue" height="40" rx="6.5" fill="#F37272"/><rect class="top" y="215" rx="3.5" fill="#fff"/><rect class="bot" height="40" rx="3.5" fill="#fff"/></g><path class="l edge" fill="none" stroke="#3D505C" stroke-linejoin="round"/><ellipse class="tip" cx="224" cy="251" rx="10" fill="#F37272"/><path class="armR"/><path class="armL"/></g>`);
    this.armR=svg.querySelector('.armR');this.armL=svg.querySelector('.armL');this.arms=[...ARMS.idle];this.eyes=svg.querySelector('.look');this.look=0
    if(!POSES15){POSES15={};for(const [k,m] of Object.entries(d.mouths))POSES15[k]=[...outline(m.lips,svg),...m.top,...m.bot,...m.tongue,m.tip,m.line]}
    const $1=c=>svg.querySelector('.'+c);this.l=svg.querySelectorAll('.l');this.p=Object.fromEntries(['tongue','top','bot','tip','edge'].map(c=>[c,$1(c)]));this.key=''}
  // Glide the arms (and the eyes, when thinking) towards a pose. dt in ms.
  pose(name,dt){const to=ARMS[name],k=1-Math.exp(-dt/110),a=this.arms;for(let i=0;i<16;i++)a[i]+=(to[i]-a[i])*k;
    const d=o=>{const p=i=>(a[o+i]+63.44).toFixed(2)+' '+(a[o+i+1]+90.8).toFixed(2);return`M${p(0)}C${p(2)} ${p(4)} ${p(6)}`};
    this.armR.setAttribute('d',d(0));this.armL.setAttribute('d',d(8));
    this.look+=((name==='think')-this.look)*k;this.eyes.setAttribute('transform',`translate(${(3*this.look).toFixed(2)} ${(-3*this.look).toFixed(2)})`)}
  // mix: [[mouth, share], ...] with shares adding up to 1
  show(mix){const key=mix.map(([k,w])=>k+':'+w.toFixed(3)).join();if(key===this.key)return;this.key=key;
    const n=PTS*8,v=new Float64Array(n+8);for(const [k,w] of mix){const p=POSES15[k];for(let i=0;i<v.length;i++)v[i]+=p[i]*w}
    let d='';for(let i=0;i<n;i+=2)d+=(i?'L':'M')+v[i].toFixed(2)+' '+v[i+1].toFixed(2);d+='Z';this.l.forEach(e=>e.setAttribute('d',d));
    const [top,topW,bot,botW,ty,tyW,tip,line]=v.slice(n),set=(e,o)=>{for(const k in o)this.p[e].setAttribute(k,o[k].toFixed(2))},wide=w=>({x:224-w,width:2*w});
    set('top',{height:top-215,...wide(topW)});set('bot',{y:bot,...wide(botW)});set('tongue',{y:ty,...wide(tyW)});set('tip',{ry:tip});set('edge',{'stroke-width':line});
    this.now=v}
}
/* Smoothing: average the mouths around this moment. The window never exceeds the current mouth's own
   length, so every mouth is fully reached at its middle and M, B and P always close. */
function mixAt(track,ms,width){
  let i=-1;while(i+1<track.length&&track[i+1][0]<=ms)i++;
  const start=j=>j<0?-1e9:track[j][0],end=j=>j+1<track.length?track[j+1][0]:1e9,id=j=>j<0?REST:track[j][1];
  const w=Math.max(1,Math.min(width,end(i)-start(i))),F=t=>{const u=Math.max(0,Math.min(1,(t-ms)/w+.5));return u-Math.sin(2*Math.PI*u)/(2*Math.PI)},out=[];
  for(let j=Math.max(-1,i-3);j<=Math.min(track.length-1,i+3);j++){const share=F(end(j))-F(start(j));if(share>1e-4)out.push([id(j),share])}
  return out;
}
