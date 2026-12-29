// Gaia with blended mouths, shared by this prototype and ../gaia-lip-sync/. Poses come from ../gaia-lip-sync/draft-mouths.js.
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
const PARTS=[['mouth',10],['tongue',10],['teeth_bottom',10],['teeth',10],['pupil-right',12],['pupil-left',12]]; // points per part, 6 numbers each
class Draft{
  constructor(svg,id){const d=window.DRAFT,own=t=>t.replace(/url\(#(\w+)\)/g,`url(#$1${id})`).replace(/id="(\w+)"/g,`id="$1${id}"`),ink='fill="#3D505C"';
    svg.innerHTML=own(`${d.defs}<g class="body">${d.face}<g class="look"><g class="eyes"><path class="pupil-right" ${ink}/><path class="pupil-left" ${ink}/></g></g>
      <clipPath id="lip"><path class="mouth"/></clipPath><path class="mouth" ${ink}/><g clip-path="url(#lip)"><path class="tongue" fill="#F37272"/><path class="teeth_bottom" fill="#fff"/><path class="teeth" fill="#fff"/></g><path class="armR"/><path class="armL"/></g>`);
    const $1=c=>svg.querySelector('.'+c);this.armR=$1('armR');this.armL=$1('armL');this.arms=[...ARMS.idle];this.eyes=$1('look');this.lids=$1('eyes');this.look=0;
    this.p=PARTS.map(([c])=>svg.querySelectorAll('.'+c));this.key=''}
  // Glide the arms (and the eyes, when thinking) towards a pose. dt in ms.
  pose(name,dt){const to=ARMS[name],k=1-Math.exp(-dt/110),a=this.arms;for(let i=0;i<16;i++)a[i]+=(to[i]-a[i])*k;
    const d=o=>{const p=i=>(a[o+i]+63.44).toFixed(2)+' '+(a[o+i+1]+90.8).toFixed(2);return`M${p(0)}C${p(2)} ${p(4)} ${p(6)}`};
    this.armR.setAttribute('d',d(0));this.armL.setAttribute('d',d(8));
    this.look+=((name==='think')-this.look)*k;this.eyes.setAttribute('transform',`translate(${(3*this.look).toFixed(2)} ${(-3*this.look).toFixed(2)})`)}
  // mix: [[pose id, share], ...] with shares adding up to 1
  show(mix){const key=mix.map(([k,w])=>k+':'+w.toFixed(3)).join();if(key===this.key)return;this.key=key;
    const M=window.DRAFT.mouths,v=new Float64Array(M[REST].pts.length);let shut=false;
    for(const [k,w] of mix){const m=M[k];for(let i=0;i<v.length;i++)v[i]+=m.pts[i]*w;if(/^[SW]/.test(k)&&w>.05)shut=true}
    let o=0;PARTS.forEach(([,n],j)=>{const p=i=>v[o+i].toFixed(2)+' '+v[o+i+1].toFixed(2);let d='M'+p(0);for(let i=0;i<n;i++)d+=`C${p(i*6+2)} ${p(i*6+4)} ${p((i+1)%n*6)}`;d+='Z';this.p[j].forEach(e=>e.setAttribute('d',d));o+=n*6});
    this.lids.style.animation=shut?'none':'';this.now=v}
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
