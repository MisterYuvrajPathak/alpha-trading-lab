// Long-only backtest engine. Signals computed on bar i execute at bar i+1 close (no lookahead).
function strategySignals(bars,strategy,params={}){
  const closes=bars.map(b=>b.close),signals=new Array(bars.length).fill(0);
  if(strategy==='ema'){
    const fast=ema(closes,params.fast||9),slow=ema(closes,params.slow||21);
    for(let i=1;i<bars.length;i++){
      if(fast[i]===null||slow[i]===null||fast[i-1]===null||slow[i-1]===null)continue;
      if(fast[i-1]<=slow[i-1]&&fast[i]>slow[i])signals[i]=1;
      if(fast[i-1]>=slow[i-1]&&fast[i]<slow[i])signals[i]=-1;
    }
  }else if(strategy==='rsi'){
    const r=rsi(closes,params.period||14),buy=params.buy??30,sell=params.sell??70;
    for(let i=1;i<bars.length;i++){
      if(r[i]===null||r[i-1]===null)continue;
      if(r[i-1]>=buy&&r[i]<buy)signals[i]=1;
      if(r[i-1]<=sell&&r[i]>sell)signals[i]=-1;
    }
  }else if(strategy==='breakout'){
    const look=params.lookback||20,hi=rollingHigh(bars.map(b=>b.high),look),lo=rollingLow(bars.map(b=>b.low),look);
    for(let i=0;i<bars.length;i++){
      if(hi[i]!==null&&closes[i]>hi[i])signals[i]=1;
      else if(lo[i]!==null&&closes[i]<lo[i])signals[i]=-1;
    }
  }else throw new Error('Unknown strategy: '+strategy);
  return signals;
}
function runBacktest(bars,signals,{capital=100000,sizePct=95,feePct=0.03}={}){
  let cash=capital,qty=0,entry=null;const trades=[],equity=[];
  const fee=feePct/100;
  for(let i=0;i<bars.length;i++){
    const price=bars[i].close;
    if(i>0){
      const sig=signals[i-1];
      if(sig===1&&qty===0){
        const spend=cash*sizePct/100;qty=spend/(price*(1+fee));cash-=qty*price*(1+fee);
        entry={date:bars[i].date,price,qty};
      }else if(sig===-1&&qty>0){
        const proceeds=qty*price*(1-fee);cash+=proceeds;
        trades.push({entryDate:entry.date,exitDate:bars[i].date,entryPrice:entry.price,exitPrice:price,qty:entry.qty,pnl:proceeds-entry.qty*entry.price*(1+fee),returnPct:(price/entry.price-1)*100});
        qty=0;entry=null;
      }
    }
    equity.push({date:bars[i].date,value:cash+qty*price});
  }
  if(qty>0){ // close open position at last bar for honest accounting
    const last=bars[bars.length-1],proceeds=qty*last.close*(1-fee);cash+=proceeds;
    trades.push({entryDate:entry.date,exitDate:last.date,entryPrice:entry.price,exitPrice:last.close,qty:entry.qty,pnl:proceeds-entry.qty*entry.price*(1+fee),returnPct:(last.close/entry.price-1)*100,forcedClose:true});
    equity[equity.length-1].value=cash;
  }
  return{trades,equity,finalCapital:cash,metrics:computeMetrics(trades,equity,capital)};
}
function computeMetrics(trades,equity,capital){
  const wins=trades.filter(t=>t.pnl>0),losses=trades.filter(t=>t.pnl<=0);
  const grossWin=wins.reduce((s,t)=>s+t.pnl,0),grossLoss=Math.abs(losses.reduce((s,t)=>s+t.pnl,0));
  let peak=-Infinity,maxDD=0;
  for(const e of equity){peak=Math.max(peak,e.value);if(peak>0)maxDD=Math.max(maxDD,(peak-e.value)/peak*100)}
  const rets=[];for(let i=1;i<equity.length;i++)if(equity[i-1].value>0)rets.push(equity[i].value/equity[i-1].value-1);
  const mean=rets.reduce((s,r)=>s+r,0)/(rets.length||1);
  const sd=Math.sqrt(rets.reduce((s,r)=>s+(r-mean)**2,0)/(rets.length||1));
  const final=equity.length?equity[equity.length-1].value:capital;
  return{
    totalReturnPct:(final/capital-1)*100,finalCapital:final,totalTrades:trades.length,
    winRatePct:trades.length?wins.length/trades.length*100:0,
    profitFactor:grossLoss>0?grossWin/grossLoss:(grossWin>0?Infinity:0),
    maxDrawdownPct:maxDD,sharpe:sd>0?mean/sd*Math.sqrt(252):0,
    avgWin:wins.length?grossWin/wins.length:0,avgLoss:losses.length?-grossLoss/losses.length:0,
    expectancy:trades.length?trades.reduce((s,t)=>s+t.pnl,0)/trades.length:0
  };
}
if(typeof module!=='undefined')module.exports={strategySignals,runBacktest,computeMetrics};
