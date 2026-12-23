// Seeded synthetic OHLC generator + CSV parser.
function mulberry32(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function syntheticData({seed=42,bars=500,startPrice=24500,volatilityPct=0.6}={}){
  const rnd=mulberry32(seed),out=[];let price=startPrice,drift=0;
  const start=new Date(Date.UTC(2024,0,1));
  for(let i=0;i<bars;i++){
    if(i%60===0)drift=(rnd()-0.46)*0.0012; // regime shifts: trend / chop / reversal
    const shock=(rnd()+rnd()+rnd()-1.5)/1.5; // approx normal
    const open=price,close=open*(1+drift+shock*volatilityPct/100);
    const high=Math.max(open,close)*(1+rnd()*volatilityPct/200);
    const low=Math.min(open,close)*(1-rnd()*volatilityPct/200);
    const d=new Date(start);d.setUTCDate(d.getUTCDate()+i);
    out.push({date:d.toISOString().slice(0,10),open,high,low,close});
    price=close;
  }
  return out;
}
function parseCSV(text){
  const lines=text.trim().split(/\r?\n/);if(lines.length<3)throw new Error('CSV needs a header and at least 2 rows');
  const head=lines[0].toLowerCase().split(',').map(s=>s.trim());
  const idx=n=>head.indexOf(n);
  const di=idx('date'),oi=idx('open'),hi=idx('high'),li=idx('low'),ci=idx('close');
  if(ci<0)throw new Error('CSV must have a close column');
  const out=[];
  for(const line of lines.slice(1)){
    const p=line.split(',');const close=parseFloat(p[ci]);if(!isFinite(close))continue;
    out.push({date:di>=0?p[di].trim():'bar-'+out.length,open:oi>=0?parseFloat(p[oi]):close,high:hi>=0?parseFloat(p[hi]):close,low:li>=0?parseFloat(p[li]):close,close});
  }
  if(out.length<10)throw new Error('Not enough valid rows in CSV');
  return out;
}
if(typeof module!=='undefined')module.exports={syntheticData,parseCSV,mulberry32};
