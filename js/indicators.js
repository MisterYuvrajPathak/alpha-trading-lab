function ema(values,period){
  const k=2/(period+1),out=new Array(values.length).fill(null);let prev=null;
  for(let i=0;i<values.length;i++){prev=prev===null?values[i]:values[i]*k+prev*(1-k);if(i>=period-1)out[i]=prev}
  return out;
}
function rsi(values,period=14){
  const out=new Array(values.length).fill(null);let gain=0,loss=0;
  for(let i=1;i<values.length;i++){
    const d=values[i]-values[i-1],g=Math.max(d,0),l=Math.max(-d,0);
    if(i<=period){gain+=g/period;loss+=l/period;if(i===period)out[i]=loss===0?100:100-100/(1+gain/loss)}
    else{gain=(gain*(period-1)+g)/period;loss=(loss*(period-1)+l)/period;out[i]=loss===0?100:100-100/(1+gain/loss)}
  }
  return out;
}
function rollingHigh(values,period){
  const out=new Array(values.length).fill(null);
  for(let i=period;i<values.length;i++)out[i]=Math.max(...values.slice(i-period,i));
  return out;
}
function rollingLow(values,period){
  const out=new Array(values.length).fill(null);
  for(let i=period;i<values.length;i++)out[i]=Math.min(...values.slice(i-period,i));
  return out;
}
if(typeof module!=='undefined')module.exports={ema,rsi,rollingHigh,rollingLow};
