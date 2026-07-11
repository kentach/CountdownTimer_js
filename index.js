{
  const timer = document.getElementById('timer');
  const startBtn = document.getElementById('start-btn');
  const DURATION = 10 * 1000;

  function toggleButton(isRunning) {
    startBtn.disabled = isRunning;
    startBtn.classList.toggle('active', isRunning);
  }

  function formatTimer(countdown) {
    const totalSeconds = Math.floor(countdown / 1000);
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0"); // padStartは文字列にしか使えないから、String()メソッドで文字列に変換
    return `${minutes}:${seconds}`;
  }

  startBtn.addEventListener('click', () => {
    const endTime = Date.now() + DURATION //　new Date().getTime()ではなくて、Date.now()を使う
    toggleButton(true)

    let intervalId;
    intervalId = setInterval(() => {
      let countdown = endTime - Date.now() // 残り時間 = 終了時刻　- 現在時刻

      if (countdown <= 0) {
        clearInterval(intervalId);
        countdown = DURATION;
        toggleButton(false)
      }

    timer.textContent = formatTimer(countdown);
  }, 100)
  })
}