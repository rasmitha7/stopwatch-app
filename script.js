let timer = null;
let sec = 0;

function start() {
  if (timer !== null) return;   // prevent multiple starts

  timer = setInterval(() => {
    sec++;
    document.getElementById("time").innerText = sec;
  }, 1000);
}

function stop() {
  clearInterval(timer);
  timer = null;   // important fix
}

function reset() {
  clearInterval(timer);
  timer = null;
  sec = 0;
  document.getElementById("time").innerText = "00:00";
}