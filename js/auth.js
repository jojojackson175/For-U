// Konfigurasi Passcode
const CONFIG = {
    // FORMAT: Tanggal jadian (misal 1205) atau lengkap (120523)
    // Sesuaikan jumlah digit dengan jumlah titik di HTML
    PASSCODE: "1409", 
    NEXT_PAGE: "intro.html"
};

let currentInput = "";
const dots = document.querySelectorAll(".dot");
const mainContainer = document.querySelector("main");

// Fungsi Update Tampilan Titik
function updateDots() {
    dots.forEach((dot, index) => {
        if (index < currentInput.length) {
            // Jika sudah terisi: Warna Pink + Glow
            dot.classList.remove("bg-white/10");
            dot.classList.add("bg-primary", "shadow-[0_0_10px_rgba(238,43,108,0.8)]", "scale-110");
        } else {
            // Jika kosong: Kembali transparan
            dot.classList.remove("bg-primary", "shadow-[0_0_10px_rgba(238,43,108,0.8)]", "scale-110");
            dot.classList.add("bg-white/10");
        }
    });
}

// Fungsi Menangani Input Angka
function handleInput(value) {
    if (currentInput.length < CONFIG.PASSCODE.length) {
        currentInput += value;
        updateDots();

        // Cek jika panjang sudah pas
        if (currentInput.length === CONFIG.PASSCODE.length) {
            setTimeout(checkPasscode, 300); // Delay sedikit biar user lihat titik penuh
        }
    }
}

// Fungsi Hapus Karakter (Backspace)
function handleDelete() {
    if (currentInput.length > 0) {
        currentInput = currentInput.slice(0, -1);
        updateDots();
    }
}

// Fungsi Validasi Passcode
function checkPasscode() {
    if (currentInput === CONFIG.PASSCODE) {
        // SUKSES
        // Animasi transisi smooth (opsional, kita langsung redirect aja dulu)
        window.location.href = CONFIG.NEXT_PAGE;
    } else {
        // GAGAL
        // Tambahkan efek getar
        mainContainer.classList.add("animate-shake");
        
        // Hapus class animasi setelah selesai biar bisa dipake lagi
        setTimeout(() => {
            mainContainer.classList.remove("animate-shake");
            currentInput = ""; // Reset input
            updateDots(); // Reset titik
        }, 500);
    }
}

// Event Listeners untuk Tombol Angka
document.querySelectorAll(".keypad-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.getAttribute("data-value");
        handleInput(value);
    });
});

// Event Listener Keyboard (Biar bisa ngetik pake keyboard laptop juga)
document.addEventListener("keydown", (e) => {
    if (!isNaN(e.key) && e.key !== " ") {
        handleInput(e.key);
    } else if (e.key === "Backspace") {
        handleDelete();
    }
});