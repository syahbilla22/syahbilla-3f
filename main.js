// Ambil semua menu
const menuItems = document.querySelectorAll("#menu-list li");

// Ambil elemen welcome text
const welcomeText = document.getElementById("welcome-text");

// Event klik untuk menu
menuItems.forEach(item => {
    item.addEventListener("click", () => {

        // Hapus class active dari semua menu
        menuItems.forEach(i => i.classList.remove("active"));

        // Tambahkan class active ke menu yang diklik
        item.classList.add("active");

        // Ubah teks berdasarkan menu
        switch(item.textContent.trim()) {

            case "Home":
                welcomeText.textContent = "Selamat Datang, Nama Mahasiswa Kelas";
                break;

            case "Mahasiswa":
                welcomeText.textContent = "Selamat Datang, Syahbilla - Kelas SI-3F";
                break;

            case "Kelas":
                welcomeText.textContent = "Selamat Datang, Syahbilla - SI-3F";
                break;

            default:
                // Menu lain tidak mengubah welcome text
                break;
        }
    });
});
