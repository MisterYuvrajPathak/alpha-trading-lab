function drawLineChart(canvas,values,{color='#34d399',fill=true,label=''}={}){
  const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height,pad=34;
  ctx.clearRect(0,0,W,H);
  if(!values.length){ctx.fillStyle='#8b96b0';ctx.fillText('No data',pad,H/2);return}
  const min=Math.min(...values),max=Math.max(...values),range=(max-min)||1;
  const x=i=>pad+i*(W-pad*1.4)/Math.max(1,values.length-1);
  const y=v=>H-pad-(v-min)/range*(H-pad*1.8);
  ctx.strokeStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.moveTo(pad,pad/2);ctx.lineTo(pad,H-pad);ctx.lineTo(W-pad/2,H-pad);ctx.stroke();
  ctx.fillStyle='#8b96b0';ctx.font='600 12px Inter,system-ui,sans-serif';
  ctx.fillText(max.toLocaleString(undefined,{maximumFractionDigits:0}),4,y(max)+4);
  ctx.fillText(min.toLocaleString(undefined,{maximumFractionDigits:0}),4,y(min)+4);
  if(label)ctx.fillText(label,pad,18);
  if(fill){ctx.beginPath();values.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.lineTo(x(values.length-1),H-pad);ctx.lineTo(x(0),H-pad);ctx.closePath();ctx.fillStyle=color+'33';ctx.fill()}
  ctx.beginPath();values.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.strokeStyle=color;ctx.lineWidth=2.4;ctx.lineJoin='round';ctx.lineCap='round';ctx.shadowColor=color;ctx.shadowBlur=9;ctx.stroke();
}
