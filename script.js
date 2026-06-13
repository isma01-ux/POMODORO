let running = false;
let isWork = true;
let interval = null;
let sessions = 0;
let minutes, seconds;

const statusText = document.getElementById('status');
const timeText   = document.getElementById('timer');
const btnStart   = document.getElementById('start');
const btnPause   = document.getElementById('pause');
const btnReset   = document.getElementById('reset');


const inputWork  = document.getElementById('travail-input');
const inputBreak = document.getElementById('Pause-input');
const sessionsEl = document.getElementById('sessions');


function workTime()  { return inputWork ? (parseInt(inputWork.value) || 25) : 25; }
function breakTime() { return inputBreak ? (parseInt(inputBreak.value) || 5) : 5; }

function updateDisplay() {
    let s = seconds < 10 ? '0' + seconds : seconds;
    let m = minutes < 10 ? '0' + minutes : minutes;
    timeText.textContent = m + ':' + s;
}

function setMode(work) {
 isWork = work;
 minutes = work ? workTime() : breakTime();
 seconds = 0;
    
    if (work) {
    statusText.textContent = 'TRAVAIL';
    document.body.classList.remove('pause-theme'); 
    } else {
    statusText.textContent = 'PAUSE';
    document.body.classList.add('pause-theme');    
    }
    
    updateDisplay();
}

function tick() {
    if (seconds === 0) {
    if (minutes === 0) {
    if (isWork) {
    sessions++;
    if (sessionsEl) sessionsEl.textContent = sessions + ' session(s)';
        }
    setMode(!isWork); 
    return;
        }
    minutes--;
    seconds = 59;
    } else {
    seconds--;
   }
    updateDisplay();
}

function startTimer() {
    if (!running) {
        running = true;
        interval = setInterval(tick, 1000);
    }
}

function pauseTimer() {
    if (running) {
    running = false;
    clearInterval(interval);
    }
}

function resetTimer() {
   running = false;
   clearInterval(interval);
   setMode(true); 
}

if (btnStart) btnStart.addEventListener('click', startTimer);
if (btnPause) btnPause.addEventListener('click', pauseTimer);
if (btnReset) btnReset.addEventListener('click', resetTimer);

if (inputWork)  inputWork.addEventListener('input', () => { if (!running && isWork) setMode(true); });
if (inputBreak) inputBreak.addEventListener('input', () => { if (!running && !isWork) setMode(false); });


setMode(true);