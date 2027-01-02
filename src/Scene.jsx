// Night over Split: moon, Marjan, the Riva, the palace wall and the St. Domnius bell tower.
const arches=(x,y,n,gap,w,h)=>Array.from({length:n},(_,i)=>`M${x+i*gap} ${y+h}v-${h-w/2}a${w/2} ${w/2} 0 0 1 ${w} 0v${h-w/2}z`).join('');
const palm=(x,y)=><g key={x} transform={`translate(${x} ${y}) scale(.58)`}><path d="M-2 0L0-46 3 0z"/><path d="M1-44q-16-12-28 4 14-6 28-4M1-44q16-14 30 2-16-6-30-2M1-44q-6-20-22-16 14 2 22 16M1-44q8-20 24-15-16 2-24 15"/></g>;
export default function Scene(){
  return <svg className="scene" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <radialGradient id="halo"><stop offset="0" stopColor="#f6f1df" stopOpacity=".42"/><stop offset="1" stopColor="#f6f1df" stopOpacity="0"/></radialGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#25477d"/><stop offset="1" stopColor="#0b1430"/></linearGradient>
    </defs>
    <g className="stars" fill="#f6f1df">{Array.from({length:60},(_,i)=><circle key={i} cx={(i*233+61)%1440} cy={(i*89+23)%330} r={i%7===0?1.8:1}/>)}</g>
    <g className="moon">
      <circle cx="990" cy="190" r="190" fill="url(#halo)"/>
      <circle cx="990" cy="190" r="72" fill="#f6f1df"/>
      <g fill="#dcd5bd" opacity=".55"><circle cx="965" cy="168" r="15"/><circle cx="1012" cy="208" r="21"/><circle cx="1018" cy="160" r="8"/><circle cx="966" cy="222" r="7"/></g>
    </g>
    <path d="M0 500V392C70 378 130 320 232 330s150 92 248 112 110 30 170 40v18z" fill="#162a55"/>
    <path d="M1080 500c60-38 120-56 190-48s110-20 170-30v78z" fill="#162a55"/>
    <g fill="#0d1a3b">
      <path d="M560 500v-58h46v-14h52v14h28v-26h40v26h30v72z"/>
      <path d="M690 500v-66h150v66zM930 500v-74h190v48h46v-22h50v48z"/>
      {/* bell tower */}
      <path d="M842 500V392h-5v-9h66v9h-5v108zM848 383v-46h-4v-8h52v8h-4v46zM853 329v-40h-3v-7h40v7h-3v40zM857 282v-24h26v24zM855 258l15-52 15 52zM869 208v-18h2v18z"/>
    </g>
    <g fill="#ffb37d">
      <path className="lamps" d={arches(850,406,3,14,9,22)+arches(856,345,3,11,7,22)+arches(859,296,2,13,8,20)+arches(704,440,6,22,10,22)+arches(950,434,7,22,10,24)}/>
    </g>
    <g fill="#081129" stroke="#081129" strokeWidth="2">{[600,640,720,768,945,1000,1060].map(x=>palm(x,502))}</g>
    <rect y="500" width="1440" height="140" fill="url(#sea)"/>
    <rect y="498" width="1440" height="5" fill="#081129"/>
    <g className="reflection" stroke="#f6f1df" strokeLinecap="round" strokeWidth="3">
      {[[512,120],[524,62],[537,150],[552,88],[569,178],[588,104],[610,200],[632,126]].map(([y,w],i)=><path key={y} style={{animationDelay:`${-i*.6}s`}} d={`M${990-w/2} ${y}h${w}`}/>)}
    </g>
    <g stroke="#ffb37d" strokeWidth="2" strokeLinecap="round" opacity=".4">{[715,760,805,865,962,1028,1094].map((x,i)=><path key={x} d={`M${x} ${514+i%3*8}h18M${x+4} ${538+i%2*10}h10`}/>)}</g>
    <g fill="#081129"><path d="M1190 548h96l-14 16h-68zM1236 548v-62l34 56z"/></g>
  </svg>;
}

// Moon phases mark the five steps: a thin crescent at the start, full at "grow".
export function Phase({step}){
  const p=[.18,.35,.5,.75,1][step], r=22, rx=Math.abs(1-2*p)*r;
  return <svg className="phase" viewBox="-26 -26 52 52" aria-hidden="true"><circle r={r} className="phase-dark"/>
    {p===1?<circle r={r} className="phase-lit"/>:<path className="phase-lit" d={`M0-${r}A${r} ${r} 0 0 1 0 ${r}A${rx} ${r} 0 0 ${p>.5?1:0} 0-${r}z`}/>}</svg>;
}
