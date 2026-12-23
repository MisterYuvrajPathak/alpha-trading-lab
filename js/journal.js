// Trade journal persisted in localStorage.
const JOURNAL_KEY='alpha-trading-lab-journal';
function loadJournal(){try{return JSON.parse(localStorage.getItem(JOURNAL_KEY))||[]}catch{return[]}}
function saveJournal(rows){localStorage.setItem(JOURNAL_KEY,JSON.stringify(rows))}
function journalPnl(row){const dir=row.side==='Short'?-1:1;return dir*(row.exit-row.entry)*row.qty}
function journalStats(rows){
  if(!rows.length)return{trades:0,winRatePct:0,totalPnl:0,expectancy:0};
  const pnls=rows.map(journalPnl),wins=pnls.filter(p=>p>0).length,total=pnls.reduce((s,p)=>s+p,0);
  return{trades:rows.length,winRatePct:wins/rows.length*100,totalPnl:total,expectancy:total/rows.length};
}
if(typeof module!=='undefined')module.exports={journalPnl,journalStats};
