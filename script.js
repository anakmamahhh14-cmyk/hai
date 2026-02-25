const audio = document.getElementById("lagu");
let laguSudahMain = false;

function pindah(keHalaman) {
    // Sembunyikan semua halaman
    const pages = document.querySelectorAll('.glass-container');
    pages.forEach(p => p.classList.add('hidden'));

    // Tampilkan halaman tujuan
    const target = document.getElementById('page' + keHalaman);
    if (target) {
        target.classList.remove('hidden');
    }

    // Musik mulai saat klik "Buka" (ke Page 2)
    if (keHalaman === 2 && !laguSudahMain) {
        audio.currentTime = 5; 
        audio.play().then(() => {
            audio.loop = true;
            laguSudahMain = true; 
        }).catch(e => {
            console.log("Menunggu interaksi user...");
        });
    }
}