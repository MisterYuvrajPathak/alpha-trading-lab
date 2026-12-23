// Position sizing: risk a fixed % of account per trade.
function positionSize({account,riskPct,entry,stop,lotSize=1}){
  if(!(account>0))throw new Error('Account size must be positive');
  if(!(riskPct>0&&riskPct<=100))throw new Error('Risk % must be between 0 and 100');
  const perUnit=Math.abs(entry-stop);
  if(!(perUnit>0))throw new Error('Entry and stop-loss cannot be equal');
  const riskAmount=account*riskPct/100;
  const rawQty=riskAmount/perUnit;
  const lots=Math.floor(rawQty/Math.max(1,lotSize));
  const qty=lots*Math.max(1,lotSize);
  return{riskAmount,perUnitRisk:perUnit,rawQty,lots,qty,actualRisk:qty*perUnit,positionValue:qty*entry,exposurePct:qty*entry/account*100};
}
if(typeof module!=='undefined')module.exports={positionSize};
