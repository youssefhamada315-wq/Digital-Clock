let is24h = false;
let alarmTime = null;
let alarmRinging = false;

const days   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function pad(n) {
  return String(n).padStart(2, '0');
}

function toggleFormat() {
  is24h = !is24h;
}

function updateClock() {
  const now = new Date();
  let h     = now.getHours();
  const m   = now.getMinutes();
  const s   = now.getSeconds();
  let suffix = '';

  if (!is24h) {
    suffix = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
  }

  const hStr = pad(h);
  const mStr = pad(m);
  const sStr = pad(s);

  const hEl = document.getElementById('hours');
  const mEl = document.getElementById('minutes');
  const sEl = document.getElementById('seconds');

  hEl.textContent = hStr; hEl.dataset.val = hStr;
  mEl.textContent = mStr; mEl.dataset.val = mStr;
  sEl.textContent = sStr; sEl.dataset.val = sStr;

  document.getElementById('ampm').textContent = suffix;

  const pct = (s / 60) * 100;
  document.getElementById('secBar').style.width = pct + '%';
  document.getElementById('secLabel').textContent = s + ' / 60 SEC';

  document.getElementById('dateStrip').textContent =
    `${days[now.getDay()]}  ·  ${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;

  // Alarm check
  if (alarmTime && !alarmRinging) {
    const [ah, am] = alarmTime.split(':').map(Number);
    if (now.getHours() === ah && now.getMinutes() === am && s === 0) {
      triggerAlarm();
    }
  }
}

function setAlarm() {
  const val = document.getElementById('alarmInput').value;
  if (!val) return;
  alarmTime = val;
  alarmRinging = false;
  document.getElementById('alarmStatus').textContent = `Alarm set for ${val}`;
  document.getElementById('alarmStatus').className = 'alarm-status active';
}

function clearAlarm() {
  alarmTime = null;
  alarmRinging = false;
  document.getElementById('clockCard').classList.remove('ringing');
  document.getElementById('alarmStatus').textContent = 'No alarm set';
  document.getElementById('alarmStatus').className = 'alarm-status';
}

function triggerAlarm() {
  alarmRinging = true;
  document.getElementById('clockCard').classList.add('ringing');
  document.getElementById('alarmStatus').textContent = '⚠ ALARM RINGING — Click CLEAR to stop';

  setTimeout(() => {
    if (alarmRinging) clearAlarm();
  }, 30000);
}

// Start the clock
updateClock();
setInterval(updateClock, 1000);
