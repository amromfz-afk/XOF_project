document.addEventListener("DOMContentLoaded", () => {
    const sideAlert = document.getElementById("side-alert");
    const lockScreenText = document.getElementById("lock-screen-text");
    const startBtn = document.getElementById("start-btn");
    const liveGame = document.getElementById("live-game");
    const progressVal = document.getElementById("progress-val");
    const hologramTicket = document.getElementById("hologram-ticket");
    const gameCabinet = document.getElementById("game-cabinet");

    // الفحص يعتمد الآن على جلسة المتصفح الحالية فقط
    const isRegistered = sessionStorage.getItem("astro_registered") === "true";

    if (!isRegistered) {
        if (sideAlert) sideAlert.classList.remove("hidden");
        if (lockScreenText) lockScreenText.classList.remove("hidden");
        if (startBtn) {
            startBtn.classList.add("disabled");
            startBtn.disabled = true;
        }
        return;
    }

    lockScreenText.classList.add("hidden");
    startBtn.classList.remove("disabled");
    startBtn.disabled = false;

    document.getElementById("ticket-name").innerText = sessionStorage.getItem("astro_name");
    document.getElementById("ticket-band").innerText = sessionStorage.getItem("astro_wristband");
    document.getElementById("ticket-dest").innerText = sessionStorage.getItem("astro_destination");

    let progress = 0;
    let syncInterval;
    let countdownNum = 3;
    let countdownInterval;
    let isPaused = false;

    startBtn.addEventListener("click", () => {
        liveGame.classList.remove("hidden");
        startBtn.classList.add("disabled");
        startBtn.disabled = true;

        progress = 0;
        syncInterval = setInterval(() => {
            if (progress < 100) {
                progress += Math.floor(Math.random() * 12) + 6;
                if (progress > 100) progress = 100;
                progressVal.innerText = progress + "%";
            } else {
                clearInterval(syncInterval);
                liveGame.classList.add("hidden");
                hologramTicket.classList.remove("hidden");
                startCountdown();
            }
        }, 50);
    });

    function startCountdown() {
        const timerDisplay = document.getElementById("countdown-timer");
        const cancelZone = document.getElementById("cancel-zone");
        const finalLockMsg = document.getElementById("final-lock-msg");
        const pauseBtn = document.getElementById("pause-btn");
        const cancelBtn = document.getElementById("cancel-btn");

        countdownInterval = setInterval(() => {
            if (!isPaused) {
                countdownNum--;
                timerDisplay.innerText = countdownNum;

                if (countdownNum <= 0) {
                    clearInterval(countdownInterval);
                    cancelZone.classList.add("hidden");
                    finalLockMsg.classList.remove("hidden");
                    gameCabinet.classList.add("shake-effect");
                    setTimeout(() => gameCabinet.classList.remove("shake-effect"), 300);
                }
            }
        }, 1000);

        pauseBtn.addEventListener("click", () => {
            isPaused = !isPaused;
            if (isPaused) {
                pauseBtn.innerText = "▶️ استئناف";
                pauseBtn.style.background = "#10b981";
            } else {
                pauseBtn.innerText = "⏸️ إيقاف مؤقت";
                pauseBtn.style.background = "#f59e0b";
            }
        });

        cancelBtn.addEventListener("click", () => {
            clearInterval(countdownInterval);
            alert("🚨 تم إلغاء حجز الرحلة بنجاح.");
            sessionStorage.clear(); // تنظيف الجلسة فوراً عند الإلغاء
            window.location.href = "index.html";
        });
    }
});