const jam = new Date().getHours();
let sapaan = (jam >= 5 && jam < 11) ? "Halo, Selamat Pagi!" :
    (jam >= 11 && jam < 15) ? "Halo, Selamat Siang!" :
    (jam >= 15 && jam < 18) ? "Halo, Selamat Sore!" :
    "Halo, Selamat Malam! 🌙";

let elemenTeks = document.getElementById("teks-sapaan");
if (elemenTeks) {
    elemenTeks.innerText = sapaan;
}

function konfirmasiWA(e) {
    e.preventDefault();
    if (confirm("Halo! Mau dialihkan ke WhatsApp untuk pesan Ayam Penyet?")) {
        window.location.href = "https://wa.me/6281361742880";
    }
}

window.onscroll = function () {
    let btn = document.getElementById("btnAtas");
    if (btn) {
        btn.style.display = (window.scrollY > 50) ? "block" : "none";
    }
};

// Mesin Pemicu Animasi Muncul Bolak-Balik (Looping Reveal)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // Pas masuk area layar, langsung gas munculin animasinya
            entry.target.classList.add('active');
        } else {
            // KUNCI SAKTI: Pas keluar dari layar, sembunyiin lagi biar bisa re-trigger!
            entry.target.classList.remove('active');
        }
    });
}, {
    threshold: 0.15 // Animasi bereaksi kalau 15% bagian elemen udah masuk layar
});

// Perintahkan mesin buat mengawasi semua elemen bermata 'reveal'
document.querySelectorAll('.reveal').forEach((elemen) => observer.observe(elemen));

// ==========================================
// TAMBAHAN BARU: SISTEM BUKA TUTUP MENU HP
// ==========================================
const mobileMenu = document.getElementById('mobile-menu');
const navList = document.querySelector('.nav-list');

if (mobileMenu && navList) {
    mobileMenu.addEventListener('click', () => {
        // Toggle class buat ubah garis 3 jadi silang (X)
        mobileMenu.classList.toggle('is-active');
        // Toggle class buat narik layar putih menu ke tengah
        navList.classList.toggle('active');
    });
}