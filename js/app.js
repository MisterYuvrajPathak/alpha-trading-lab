const $=id=>document.getElementById(id);
const fmt=(n,d=2)=>Number(n).toLocaleString('en-IN',{maximumFractionDigits:d,minimumFractionDigits:d});
let bars=[],lastResult=null,lastStrategy='';
const PRESETS={
  intraday:{seed:7,bars:375,startPrice:24500,volatility:0.12,strategy:'ema',emaFast:9,emaSlow:21,capital:100000,feePct:0.03,riskAccount:100000,riskPct:1,riskEntry:24500,riskStop:24480,riskLot:25},
  forex:{seed:21,bars:500,startPrice:1.085,volatility:0.25,strategy:'breakout',breakoutLookback:20,capital:10000,feePct:0.01,riskAccount:10000,riskPct:0.5,riskEntry:1.085,riskStop:1.08,riskLot:1000},
  longterm:{seed:99,bars:750,startPrice:2850,volatility:0.9,strategy:'rsi',rsiPeriod:14,rsiBuy:35,rsiSell:65,capital:500000,feePct:0.1,riskAccount:500000,riskPct:2,riskEntry:2850,riskStop:2600,riskLot:1}
};
function setStrategyUI(){
  const s=$('strategy').value;
  $('emaParams').hidden=s!=='ema';$('rsiParams').hidden=s!=='rsi';$('breakoutParams').hidden=s!=='breakout';
}
function loadData(){
  try{
    if($('dataSource').value==='csv'){
      const file=$('csvFile').files[0];if(!file){alert('Choose a CSV file first');return}
      file.text().then(t=>{bars=parseCSV(t);showData('CSV: '+file.name)}).catch(e=>alert(e.message));
    }else{
      bars=syntheticData({seed:+$('seed').value,bars:+$('bars').value,startPrice:+$('startPrice').value,volatilityPct:+$('volatility').value});
      showData('Synthetic seed '+$('seed').value);
    }
  }catch(e){alert(e.message)}
}
function showData(src){
  $('dataInfo').textContent=`${src} · ${bars.length} bars · ${bars[0].date} → ${bars[bars.length-1].date} · last close ${fmt(bars[bars.length-1].close)}`;
  drawLineChart($('priceChart'),bars.map(b=>b.close),{color:'#2dd4bf',label:'Price'});
}
function paramsFor(s){
  if(s==='ema')return{fast:+$('emaFast').value,slow:+$('emaSlow').value};
  if(s==='rsi')return{period:+$('rsiPeriod').value,buy:+$('rsiBuy').value,sell:+$('rsiSell').value};
  return{lookback:+$('breakoutLookback').value};
}
function backtest(){
  if(!bars.length)loadData();
  if(!bars.length)return;
  lastStrategy=$('strategy').value;
  const signals=strategySignals(bars,lastStrategy,paramsFor(lastStrategy));
  lastResult=runBacktest(bars,signals,{capital:+$('capital').value,sizePct:+$('sizePct').value,feePct:+$('feePct').value});
  const m=lastResult.metrics;
  const card=(label,value,cls='')=>`<div class="metric"><b class="${cls}">${value}</b><span>${label}</span></div>`;
  $('metrics').innerHTML=
    card('Total return',fmt(m.totalReturnPct)+'%',m.totalReturnPct>=0?'pos':'neg')+
    card('Final capital',fmt(m.finalCapital,0))+
    card('Trades',m.totalTrades)+
    card('Win rate',fmt(m.winRatePct,1)+'%')+
    card('Profit factor',m.profitFactor===Infinity?'∞':fmt(m.profitFactor))+
    card('Max drawdown',fmt(m.maxDrawdownPct)+'%',m.maxDrawdownPct>20?'neg':'')+
    card('Sharpe (ann.)',fmt(m.sharpe))+
    card('Expectancy / trade',fmt(m.expectancy,0),m.expectancy>=0?'pos':'neg');
  drawLineChart($('equityChart'),lastResult.equity.map(e=>e.value),{color:'#34d399',label:'Equity curve'});
  $('tradesTable').querySelector('tbody').innerHTML=lastResult.trades.map((t,i)=>
    `<tr><td>${i+1}</td><td>${t.entryDate}</td><td>${t.exitDate}${t.forcedClose?' *':''}</td><td>${fmt(t.entryPrice)}</td><td>${fmt(t.exitPrice)}</td><td>${fmt(t.qty,2)}</td><td class="${t.pnl>=0?'pos':'neg'}">${fmt(t.pnl,0)}</td><td class="${t.returnPct>=0?'pos':'neg'}">${fmt(t.returnPct)}%</td></tr>`).join('')
    ||'<tr><td colspan="8">No trades — try different parameters.</td></tr>';
}
function download(name,text,type='text/plain'){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();URL.revokeObjectURL(a.href);
}
function calcRisk(){
  try{
    const r=positionSize({account:+$('riskAccount').value,riskPct:+$('riskPct').value,entry:+$('riskEntry').value,stop:+$('riskStop').value,lotSize:+$('riskLot').value});
    $('riskOut').innerHTML=`Risk budget <b>${fmt(r.riskAmount,0)}</b> · per-unit risk <b>${fmt(r.perUnitRisk)}</b><br>`+
      `Size: <b>${fmt(r.qty,0)} units</b> (${r.lots} lots) · actual risk <b>${fmt(r.actualRisk,0)}</b><br>`+
      `Position value ${fmt(r.positionValue,0)} · exposure ${fmt(r.exposurePct,1)}% of account`+
      (r.qty===0?'<br><span class="neg">Stop is too wide for this risk budget — skip or tighten.</span>':'');
  }catch(e){$('riskOut').textContent=e.message}
}
function renderJournal(){
  const rows=loadJournal(),s=journalStats(rows);
  $('journalStats').innerHTML=rows.length?`${s.trades} trades · win rate ${fmt(s.winRatePct,1)}% · total P&L <b class="${s.totalPnl>=0?'pos':'neg'}">${fmt(s.totalPnl,0)}</b> · expectancy ${fmt(s.expectancy,0)}`:'No journal entries yet. The journal is where edge is built.';
  $('journalTable').querySelector('tbody').innerHTML=rows.map((r,i)=>{const p=journalPnl(r);
    return`<tr><td>${r.date}</td><td>${r.symbol}</td><td>${r.side}</td><td class="${p>=0?'pos':'neg'}">${fmt(p,0)}</td><td>${r.note||''}</td><td><button data-del="${i}">✕</button></td></tr>`}).join('');
  document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const rows=loadJournal();rows.splice(+b.dataset.del,1);saveJournal(rows);renderJournal()});
}
$('strategy').onchange=setStrategyUI;
$('dataSource').onchange=()=>{const csv=$('dataSource').value==='csv';$('csvWrap').hidden=!csv;$('seedWrap').hidden=csv};
$('loadData').onclick=loadData;
$('runBacktest').onclick=backtest;
$('calcRisk').onclick=calcRisk;
$('exportTrades').onclick=()=>{if(!lastResult)return alert('Run a backtest first');
  download('alpha-trades.csv','entry_date,exit_date,entry_price,exit_price,qty,pnl,return_pct\n'+lastResult.trades.map(t=>[t.entryDate,t.exitDate,t.entryPrice,t.exitPrice,t.qty,t.pnl,t.returnPct].join(',')).join('\n'),'text/csv')};
$('exportReport').onclick=()=>{if(!lastResult)return alert('Run a backtest first');const m=lastResult.metrics;
  download('alpha-report.md',`# Alpha Trading Lab — Backtest Report\n\nStrategy: ${lastStrategy}\nBars: ${bars.length}\n\n| Metric | Value |\n|---|---|\n| Total return | ${fmt(m.totalReturnPct)}% |\n| Final capital | ${fmt(m.finalCapital,0)} |\n| Trades | ${m.totalTrades} |\n| Win rate | ${fmt(m.winRatePct,1)}% |\n| Profit factor | ${m.profitFactor===Infinity?'∞':fmt(m.profitFactor)} |\n| Max drawdown | ${fmt(m.maxDrawdownPct)}% |\n| Sharpe (ann.) | ${fmt(m.sharpe)} |\n\n> Research only, not financial advice. Past performance does not guarantee future results.\n`,'text/markdown')};
$('addJournal').onclick=()=>{
  const row={date:new Date().toISOString().slice(0,10),symbol:$('jSymbol').value.trim()||'—',side:$('jSide').value,entry:+$('jEntry').value,exit:+$('jExit').value,qty:+$('jQty').value||1,note:$('jNote').value.trim()};
  if(!row.entry||!row.exit)return alert('Entry and exit prices are required');
  const rows=loadJournal();rows.push(row);saveJournal(rows);renderJournal();
};
$('exportJournal').onclick=()=>download('alpha-journal.json',JSON.stringify(loadJournal(),null,2),'application/json');
document.querySelectorAll('[data-preset]').forEach(btn=>btn.onclick=()=>{
  const p=PRESETS[btn.dataset.preset];
  for(const[k,v]of Object.entries(p))if($(k))$(k).value=v;
  $('dataSource').value='synthetic';$('csvWrap').hidden=true;$('seedWrap').hidden=false;
  setStrategyUI();loadData();backtest();calcRisk();
});
setStrategyUI();loadData();backtest();calcRisk();renderJournal();
