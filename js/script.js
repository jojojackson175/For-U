// --- KONFIGURASI ---
// Format Tanggal: TAHUN-BULAN-TANGGAL (YYYY-MM-DD)
// Jam: TAHUN-BULAN-TANGGAL T Jam:Menit:Detik
const START_DATE = new Date("2024-09-14T00:00:00"); 
// -------------------

// 1. TIMER LOGIC
function updateTimer() {
    const now = new Date();
    const diff = now - START_DATE; // Selisih waktu sekarang dengan waktu jadian

    // Jika tanggal masa depan (belum terjadi), hindari minus
    if (diff < 0) {
        if (document.getElementById("days")) {
             document.getElementById("days").innerText = "0";
             document.getElementById("hours").innerText = "0";
             document.getElementById("minutes").innerText = "0";
             document.getElementById("seconds").innerText = "0";
        }
        return;
    }

    // Hitung waktu
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    // Update Tampilan HTML
    if (document.getElementById("days")) {
        document.getElementById("days").innerText = days;
        document.getElementById("hours").innerText = hours;
        document.getElementById("minutes").innerText = minutes;
        document.getElementById("seconds").innerText = seconds;
    }
}

// Jalankan timer setiap 1 detik
setInterval(updateTimer, 1000);
updateTimer(); // Jalankan langsung saat load agar tidak menunggu 1 detik


// 2. GREETING LOGIC (Selamat Pagi/Siang/Malam)
function updateGreeting() {
    const hour = new Date().getHours();
    const greetingElement = document.getElementById("greeting");
    let text = "Good Evening";

    if (hour >= 5 && hour < 12) text = "Good Morning";
    else if (hour >= 12 && hour < 15) text = "Good Afternoon";
    else if (hour >= 15 && hour < 18) text = "Good Evening";
    else text = "Good Night";

    if (greetingElement) greetingElement.innerText = text;
}
updateGreeting();


// 3. MUSIC PLAYER LOGIC
const musicBtn = document.getElementById("music-btn");
const audio = document.getElementById("bg-music");
const musicIconWrapper = document.getElementById("music-icon-wrapper");
const musicText = musicBtn ? musicBtn.querySelector("span.text-primary") : null;

let isPlaying = false;

// Cek apakah elemen ada sebelum pasang event listener
if (musicBtn && audio) {
    musicBtn.addEventListener("click", () => {
        if (isPlaying) {
            audio.pause();
            if (musicIconWrapper) musicIconWrapper.style.animationPlayState = 'paused';
            if (musicText) musicText.innerText = "Tap to play";
        } else {
            audio.play();
            if (musicIconWrapper) musicIconWrapper.style.animationPlayState = 'running';
            if (musicText) musicText.innerText = "Playing...";
        }
        isPlaying = !isPlaying;
    });
}