document.addEventListener('DOMContentLoaded', () => {

    // 1. Mengisi "Name" pada Ucapan Selamat Datang
    // Sesuai dengan mockup, "Hi-Name" 
    const welcomeMessageElement = document.getElementById('welcome-message');
    if (welcomeMessageElement) {
        // Nama yang diisi Harfi
        const userName = "Harfi";
        welcomeMessageElement.textContent = `Hi ${userName}, Welcome To Website`;
    }

    // 2. Validasi Formulir "Message Us" & menampilkan nilainya
    const form = document.getElementById('contact-form');
    const output = document.getElementById('form-output');

    if (form) {
        form.addEventListener('submit', function(event) {
            // Mencegah form dikirim secara default 
            event.preventDefault(); 

            // Mengambil nilai dari input form
            const nama = document.getElementById('nama').value;
            const tanggalLahir = document.getElementById('tanggal-lahir').value;
            const jenisKelamin = document.getElementById('jenis-kelamin').value;
            const pesan = document.getElementById('pesan').value;

            // Validasi sederhana: memeriksa apakah semua field terisi
            if (nama && tanggalLahir && jenisKelamin && pesan) {
                // Menampilkan nilai yang diinput di dalam elemen HTML
                output.innerHTML = `
                    <h3>Data yang Anda Kirim:</h3>
                    <p><strong>Nama:</strong> ${nama}</p>
                    <p><strong>Tanggal Lahir:</strong> ${tanggalLahir}</p>
                    <p><strong>Jenis Kelamin:</strong> ${jenisKelamin}</p>
                    <p><strong>Pesan:</strong> ${pesan}</p>
                `;
                // Mengosongkan form setelah data ditampilkan
                form.reset();
            } else {
                // Menampilkan pesan kesalahan jika ada field yang kosong
                output.innerHTML = `<p style="color: red;">Mohon lengkapi semua kolom yang wajib diisi.</p>`;
            }
        });
    }
});