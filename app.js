const byId = id => document.getElementById(id);
const samples = [];
let running = true;
function tick() {
  if (!running) return;
  const high = byId('mode').value === 'Peak';
  const volume = Math.floor(Math.random() * 35) + (high ? 85 : 18);
  const events = Array.from({length:volume}, () => {
    const error = Math.random() < (high ? 0.14 : 0.015);
    const ms = Math.round(35 + Math.random() * (high ? 330 : 95) + (error ? 220 : 0));
    return {ms, error};
  });
  samples.push({timestamp:new Date().toISOString(), events});
  if (samples.length > 60) samples.shift();
  const all = samples.flatMap(s => s.events);
  const times = all.map(e => e.ms).sort((a,b) => a-b);
  byId('count').textContent = all.length.toLocaleString();
  byId('rate').textContent = (100 * all.filter(e => e.error).length / all.length).toFixed(1) + '%';
  byId('latency').textContent = times[Math.ceil(times.length * .95)-1] + ' ms';
  const values = samples.map(s => s.events.length);
  byId('peak').textContent = 'Latest ' + volume + ' · Peak ' + Math.max(...values) + ' · ' + samples.length + ' active seconds';
  const points = values.map((v,i) => [5 + (60-values.length+i)*10, 155-v*1.25].join(','));
  document.querySelector('polyline').setAttribute('points',points.join(' '));
}
byId('toggle').onclick = () => {
  running = !running;
  byId('toggle').textContent = running ? 'Pause' : 'Resume';
};
byId('export').onclick = () => {
  const rows = samples.flatMap(s => s.events.map(e => [s.timestamp,e.ms,Number(e.error)].join(',')));
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([['timestamp,latency_ms,error',...rows].join('\n')],{type:'text/csv'}));
  link.download = 'synthetic-requests.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href),1000);
};
tick();
setInterval(tick,1000);
