const layouts = [
  {label:'FLOOR TILE SETTING-OUT',cols:7,rows:5,offset:0},
  {label:'WALL ELEVATION',cols:8,rows:4,offset:1},
  {label:'BATHROOM FLOOR PLAN',cols:6,rows:5,offset:2},
  {label:'LARGE-FORMAT MODULE',cols:4,rows:3,offset:3},
  {label:'STONE FLOOR LAYOUT',cols:6,rows:4,offset:4},
  {label:'STONE PANEL ELEVATION',cols:5,rows:4,offset:5},
  {label:'EXTERIOR CLADDING',cols:7,rows:4,offset:6},
  {label:'STAIR / LANDING DETAIL',cols:5,rows:3,offset:7},
  {label:'TYPICAL INTERFACE DETAIL',cols:4,rows:4,offset:8}
];
export default function DrawingPreview({index=0,title=''}){
  const d=layouts[index%layouts.length];
  const x0=132,y0=116,w=560,h=330,cw=w/d.cols,ch=h/d.rows;
  const vertical=Array.from({length:d.cols+1},(_,i)=>x0+i*cw);
  const horizontal=Array.from({length:d.rows+1},(_,i)=>y0+i*ch);
  return <div className="drawing-preview" aria-label={`Illustrative technical drawing: ${title}`}>
    <svg viewBox="0 0 900 600" role="img" aria-hidden="true">
      <rect width="900" height="600" fill="#e9e9df"/>
      <rect x="24" y="24" width="852" height="552" fill="none" stroke="#9ba596" strokeWidth="1.2"/>
      <path d="M24 72H876" stroke="#9ba596" strokeWidth="1"/>
      <text x="48" y="54" className="dwg-kicker">AEC TECHNICAL STUDIO</text>
      <text x="852" y="54" textAnchor="end" className="dwg-kicker">TILE &amp; STONE / TECHNICAL SERIES</text>
      <rect x={x0} y={y0} width={w} height={h} fill="#f5f3eb" stroke="#56685a" strokeWidth="2"/>
      {vertical.map((x,i)=><line key={`v${i}`} x1={x} y1={y0} x2={x} y2={y0+h} stroke="#879487" strokeWidth={i===0||i===vertical.length-1?1.8:1}/>)}
      {horizontal.map((y,i)=><line key={`h${i}`} x1={x0} y1={y} x2={x0+w} y2={y} stroke="#879487" strokeWidth={i===0||i===horizontal.length-1?1.8:1}/>)}
      {d.offset%3===1&&<path d={`M${x0+cw} ${y0}V${y0+h} M${x0+cw*3} ${y0}V${y0+h} M${x0+cw*5} ${y0}V${y0+h}`} stroke="#b48b68" strokeWidth="2" fill="none"/>}
      {d.offset%3===2&&<><rect x={x0+cw*3.2} y={y0+ch*.5} width={cw*2.2} height={ch*3.8} fill="none" stroke="#56685a" strokeWidth="2"/><circle cx={x0+cw*4.3} cy={y0+ch*2.4} r="27" fill="none" stroke="#b48b68" strokeWidth="2"/><path d={`M${x0+cw*3.2} ${y0+ch*2.4}H${x0+cw*5.4}`} stroke="#b48b68" strokeDasharray="5 5"/></>}
      {d.offset%3===0&&<path d={`M${x0+cw} ${y0}L${x0+cw*2} ${y0+h} M${x0+cw*3} ${y0}L${x0+cw*4} ${y0+h} M${x0+cw*5} ${y0}L${x0+cw*6} ${y0+h}`} stroke="#b48b68" strokeWidth="1.2" fill="none" opacity=".85"/>}
      <path d={`M${x0} ${y0-22}V${y0-8} M${x0+w} ${y0-22}V${y0-8} M${x0} ${y0-16}H${x0+w}`} stroke="#56685a" strokeWidth="1" fill="none"/>
      <path d={`M${x0-24} ${y0}H${x0-8} M${x0-24} ${y0+h}H${x0-8} M${x0-16} ${y0}V${y0+h}`} stroke="#56685a" strokeWidth="1" fill="none"/>
      <text x={x0+w/2} y={y0-25} textAnchor="middle" className="dwg-dim">{`${d.cols} MODULES / TYP.`}</text>
      <text x="48" y="510" className="dwg-note">{d.label}</text>
      <text x="48" y="532" className="dwg-small">SCHEMATIC PREVIEW · NOT FOR CONSTRUCTION</text>
      <rect x="610" y="480" width="242" height="70" fill="none" stroke="#9ba596"/>
      <path d="M610 505H852 M740 480V550" stroke="#9ba596"/>
      <text x="624" y="497" className="dwg-small">DRAWING CATEGORY</text>
      <text x="624" y="526" className="dwg-title">{`TS-${String(index+1).padStart(2,'0')}`}</text>
      <text x="754" y="497" className="dwg-small">REV.</text>
      <text x="754" y="526" className="dwg-title">00</text>
      <circle cx="735" cy="150" r="17" fill="none" stroke="#b48b68" strokeWidth="1.5"/>
      <text x="735" y="154" textAnchor="middle" className="dwg-small">A</text>
      <path d="M735 168L690 205" stroke="#b48b68" strokeWidth="1.2"/>
      <text x="720" y="230" className="dwg-small">TYP.</text>
    </svg>
  </div>
}
