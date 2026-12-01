(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const state = { running: true, timer: null, history: [], latest: { pm25: 12, pm10: 18, temp: 28.5, humidity: 71 } };
  const maxPoints = 30;
  const fmtTime = () => new Date().toLocaleTimeString('id-ID', { hour12: false });

  function drawChart() {
    const canvas = $('trendChart');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    const pad = { left: 55, right: 20, top: 20, bottom: 35 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    ctx.font = '14px Arial';
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#e6edf3';
    ctx.fillStyle = '#8292a3';
    for (let i = 0; i <= 4; i++) {
      const y = pad.top + (plotH * i / 4);
      ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(width - pad.right, y); ctx.stroke();
      ctx.fillText(String(200 - i * 50), 8, y + 5);
    }
    if (!state.history.length) return;
    const points = state.history;
    const xAt = (i) => pad.left + (points.length === 1 ? plotW / 2 : i * plotW / (points.length - 1));
    const yAt = (v) => pad.top + plotH * (1 - Math.min(200, v) / 200);
    ctx.strokeStyle = '#1976d2'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(xAt(i), yAt(p.pm25)) : ctx.moveTo(xAt(i), yAt(p.pm25)));
    ctx.stroke();
    points.forEach((p, i) => { ctx.beginPath(); ctx.fillStyle = '#18a6bb'; ctx.arc(xAt(i), yAt(p.pm25), 5, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = '#8292a3'; ctx.font = '12px Arial';
    ctx.fillText('Pembacaan terbaru →', width - 150, height - 8);
  }

  function category(pm) {
    if (pm < 15) return ['Indikasi rendah', 'Nilai partikulat simulasi berada pada rentang rendah.', '#169b70'];
    if (pm < 35) return ['Indikasi meningkat', 'Nilai partikulat simulasi meningkat dibanding rentang rendah.', '#bd8a24'];
    if (pm < 75) return ['Indikasi tinggi', 'Nilai partikulat simulasi menunjukkan skenario tinggi.', '#d36b31'];
    return ['Indikasi sangat tinggi', 'Nilai partikulat simulasi menunjukkan skenario sangat tinggi.', '#bd4d4d'];
  }

  function render() {
    const v = state.latest;
    $('pm25').textContent = v.pm25;
    $('pm10').textContent = v.pm10;
    $('temp').textContent = v.temp.toFixed(1);
    $('humidity').textContent = v.humidity;
    const c = category(v.pm25);
    $('airStatus').textContent = c[0];
    $('airStatus').style.color = c[2];
    $('statusDescription').textContent = c[1];
    $('statusScore').textContent = v.pm25;
    $('statusScore').style.color = c[2];
    $('statusScore').style.background = c[2] + '18';
    $('clock').textContent = fmtTime();
    $('recordCount').textContent = `${state.history.length} data tersimpan`;
    const rows = state.history.slice().reverse().slice(0, 10);
    $('logRows').innerHTML = rows.length ? rows.map(p => `<tr><td>${p.time}</td><td>${p.pm25}</td><td>${p.pm10}</td><td>${p.temp.toFixed(1)} °C</td><td>${p.humidity} %</td><td>SIMULASI</td></tr>`).join('') : '<tr><td colspan="6" class="empty">Belum ada data.</td></tr>';
    drawChart();
  }

  function sample() {
    const base = Number($('pmSlider').value);
    const tempBase = Number($('tempSlider').value);
    const humidityBase = Number($('humiditySlider').value);
    const pm25 = Math.max(1, Math.round(base + (Math.random() - .5) * Math.max(3, base * .18)));
    const pm10 = Math.round(pm25 * (1.25 + Math.random() * .55));
    state.latest = { pm25, pm10, temp: +(tempBase + (Math.random() - .5) * .5).toFixed(1), humidity: Math.max(1, Math.min(99, Math.round(humidityBase + (Math.random() - .5) * 2))) };
    state.history.push({ ...state.latest, time: fmtTime() });
    if (state.history.length > maxPoints) state.history.shift();
    $('pmSliderValue').textContent = `${base} µg/m³`;
    $('tempSliderValue').textContent = `${tempBase.toFixed(1)} °C`;
    $('humiditySliderValue').textContent = `${humidityBase} %RH`;
    render();
  }

  function start() {
    if (state.running && state.timer) return;
    state.running = true;
    $('runState').textContent = 'SIMULASI AKTIF';
    $('controlMessage').textContent = 'Simulasi berjalan. Data baru dibuat setiap 2 detik.';
    sample();
    state.timer = window.setInterval(sample, 2000);
  }
  function pause() {
    state.running = false;
    window.clearInterval(state.timer);
    state.timer = null;
    $('runState').textContent = 'SIMULASI DIJEDA';
    $('controlMessage').textContent = 'Simulasi dijeda. Klik Mulai untuk melanjutkan pembacaan.';
  }
  function randomScenario() {
    $('pmSlider').value = String(3 + Math.floor(Math.random() * 178));
    $('tempSlider').value = (20 + Math.random() * 16).toFixed(1);
    $('humiditySlider').value = String(30 + Math.floor(Math.random() * 60));
    sample();
  }
  function exportCsv() {
    if (!state.history.length) return;
    const rows = [['waktu', 'pm25_ug_m3', 'pm10_ug_m3', 'suhu_c', 'kelembapan_rh', 'mode'], ...state.history.map(p => [p.time, p.pm25, p.pm10, p.temp, p.humidity, 'SIMULASI'])];
    const csv = rows.map(row => row.map(v => `"${String(v).replaceAll('"', '""')}"`).join(',')).join('\r\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'AIRSENSE-log-simulasi.csv'; a.click();
    URL.revokeObjectURL(url);
  }

  $('startBtn').addEventListener('click', start);
  $('pauseBtn').addEventListener('click', pause);
  $('randomBtn').addEventListener('click', randomScenario);
  $('csvBtn').addEventListener('click', exportCsv);
  ['pmSlider', 'tempSlider', 'humiditySlider'].forEach(id => $(id).addEventListener('input', () => {
    $('pmSliderValue').textContent = `${$('pmSlider').value} µg/m³`;
    $('tempSliderValue').textContent = `${Number($('tempSlider').value).toFixed(1)} °C`;
    $('humiditySliderValue').textContent = `${$('humiditySlider').value} %RH`;
    sample();
  }));
  window.addEventListener('resize', drawChart);
  sample();
  state.timer = window.setInterval(sample, 2000);
})();
