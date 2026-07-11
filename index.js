{
  const timer = document.getElementById('timer');
  const startBtn = document.getElementById('start-btn');

  startBtn.addEventListener('click', () => {
    const endTime = new Date().getTime() + 3 * 1000 //　現在時刻の取得 getTime():ミリ秒に変換するメソッド
    let intervalId;
    startBtn.disabled = true;
    startBtn.classList.add('active');

    intervalId = setInterval(() => {
      // 残り時間 = 終了時刻　- 現在時刻
      let countdown = endTime - new Date().getTime()
      if (countdown < 0) {
        clearInterval(intervalId);
        countdown = 10 * 1000;
        startBtn.disabled = false;
        startBtn.classList.remove('active');
      }

      // 時間表記を整える記述
      const totalSeconds = Math.floor(countdown / 1000);
      const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
      // padStartは文字列にしか使えないから、String()メソッドで文字列に変換
      const seconds = String(totalSeconds % 60).padStart(2, "0");

      timer.textContent = `${minutes}:${seconds}`;

    }, 100)
  })
}