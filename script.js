const daftarKegiatan = [
    // data kegiatan
    {
        judul: "Praktikum Laboratorium & Diskusi Kelompok",
        kategori: "pembelajaran",
        tanggal: "Senin & Rabu",
        deskripsi: "Kegiatan belajar mengajar di kelas dan laboratorium dengan praktik langsung serta tanya jawab.",
        gambar: "images/pratikum dan diskusi.jpg"
    },
    {
        judul: "Praktikum Tugas & Proyek Mata Pelajaran",
        kategori: "pembelajaran",
        tanggal: "Kamis",
        deskripsi: "Siswa memaparkan hasil belajar dan diskusi bersama guru serta teman sekelas.",
        gambar:"images/pratikum tugas1.jpg"
    },
    {
        judul: "Latihan Soal & Pembahasan Materi Ujian",
        kategori: "pembelajaran",
        tanggal: "Jumat",
        deskripsi: "Mengulas kembali materi pelajaran yang sudah dipelajari selama sepekan.",
        gambar:"images/latihan soal1.jpg"
    },
    {
        judul: "Sesi Tanya Jawab & Bimbingan Belajar",
        kategori: "pembelajaran",
        tanggal: "Selasa Sore",
        deskripsi: "Pendalaman materi pelajaran yang dirasa masih sulit bersama guru mata pelajaran.",
        gambar:"images/sesi tanya.jpg"
    },
    // eskul
    {
        judul: "Ekstrakurikuler Olahraga",
        kategori: "eskul",
        tanggal: "Sabtu & Minggu",
        deskripsi: "Latihan rutin teknik dasar, ketangkasan, dan kekompakan tim di lingkungan sekolah.",
        gambar:"images/olahraga.jpg"
    },
    {
        judul: "Ekstrakurikuler Rohis & Kepemimpinan",
        kategori: "eskul",
        tanggal: "Jumat Sore",
        deskripsi: "Kegiatan pembinaan karakter, kajian rutin, dan latihan organisasi siswa.",
        gambar:"images/rohis.jpg"
    },
    {
        judul: "Ekstrakurikuler Seni",
        kategori: "eskul",
        tanggal: "Rabu Sore",
        deskripsi: "Belajar menulis berita sekolah, mendesain karya, dan melatih kreativitas siswa.",
        gambar:"images/seni.jpg"
    },
    {
        judul: "Ekstrakurikuler Pramuka & Kepramukaan",
        kategori: "eskul",
        tanggal: "Sabtu Siang",
        deskripsi: "Melatih kemandirian, kerja sama regu, dan keterampilan lapangan siswa.",
        gambar:"images/pramuka.jpg"
    },
    // pembiasaan harian
    {
        judul: "Berdoa Pagi & Literasi Sebelum Belajar",
        kategori: "pembiasaan",
        tanggal: "Setiap Hari (07.15 WITA)",
        deskripsi: "Kebiasaan pagi sebelum jam pelajaran dimulai untuk menumbuhkan disiplin dan semangat belajar.",
        gambar:"images/doa.jpg"
    },
    {
        judul: "Kebersihan Kelas & Ketertiban Lingkungan",
        kategori: "pembiasaan",
        tanggal: "Setiap Hari",
        deskripsi: "Piket kelas dan menjaga kerapian meja, papan tulis, serta lingkungan sekitar.",
        gambar:"images/bersih.jpg"
    },
    {
        judul: "Apel Pagi & Pemeriksaan Kerapian",
        kategori: "pembiasaan",
        tanggal: "Setiap Senin Pagi",
        deskripsi: "Pembiasaan kedisiplinan sikap, seragam, dan penyampaian informasi sekolah.",
        gambar:"images/apel.jpg"
    },
    {
        judul: "Budaya Salam, Senyum, Sapa & Buang Sampah",
        kategori: "pembiasaan",
        tanggal: "Setiap Hari",
        deskripsi: "Membiasakan sikap ramah di lingkungan sekolah serta membuang sampah pada tempatnya.",
        gambar:"images/5s.jpg"
    },
    // prestasi sekolah
    {
        judul: "Juara 1 Lomba Karya Tulis & Presentasi Pelajar",
        kategori: "prestasi",
        tanggal: "10 Maret 2026",
        deskripsi: "Capaian siswa yang berhasil meraih peringkat pertama pada ajang lomba antarpelajar.",
        gambar:"images/karya tulis.jpg"
    },
    {
        judul: "Juara Kejuaraan Olahraga & Seni Tingkat Daerah",
        kategori: "prestasi",
        tanggal: "Mei 2026",
        deskripsi: "Perwakilan sekolah meraih juara dan mengharumkan nama sekolah di kompetisi daerah.",
        gambar:"images/olahraga1.jpg"
    },
    {
        judul: "Finalis Olimpiade & Kompetisi Sains Siswa",
        kategori: "prestasi",
        tanggal: "05 Oktober 2026",
        deskripsi: "Siswa berhasil melaju ke babak final setelah melewati seleksi akademik.",
        gambar:"images/olimpiade.jpg"
    },
    {
        judul: "Juara Harapan Lomba Kreativitas & Inovasi Siswa",
        kategori: "prestasi",
        tanggal: "18 November 2026",
        deskripsi: "Apresiasi atas ide dan karya siswa dalam ajang kompetisi kreativitas pelajar.",
        gambar:"images/kreativitas.jpg"
    },
    // event sekolah
    {
        id: 1,
        judul: "Pameran Karya & Pantas Seni Siswa",
        kategori: "event",
        tanggal: "12 April 2026",
        lokasi: "Aula Utama & Lapangan Sekolah.",
        Tiket: "Pelajar = Rp 10.000 / Umum = Rp 15.000",
        gambar: "images/pameran.jpg",
        jumlah: 0
    },
    {
        id: 2,
        judul: "Bazar",
        kategori: "event",
        tanggal: "13 juni 2026",
        lokasi: "Lapangan Sekolah & gedung sekolah.",
        Tiket: "Gratis untuk siswa yang punya kartu belajar / Umum = Rp 5.000",
        gambar: "images/bazar.jpg",
        jumlah: 0
    },
    {
        id: 3,
        judul: "Porseni",
        kategori: "event",
        tanggal: "15-19 Desember 2026",
        lokasi: "Lapangan Sekolah.",
        Tiket: "Gratis",
        gambar: "images/porseni a.jpg",
        jumlah: 0
    }
];

const eventContainer = document.getElementById("eventContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");


function tampilkanData(dataArray, wadah = eventContainer) {
    wadah.innerHTML = "";

    if (dataArray.length === 0) {
        wadah.innerHTML = "<p>Kegiatan tidak ditemukan</p>";
        return;
    }

    // tampilan kartu disetiap item
    dataArray.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";

        // tampilan untuk gambar
        const gambarHTML = item.gambar
        ? `<img src="${item.gambar}" alt="${item.judul}" style="width: 208px; height: 200px; object-fit: cover; border-radius: 6px; margin-bottom: 10px;">`
        : "";

        // tombol - dan + untuk event
        const kontrolEventHTML = item.kategori === "event"
        ?`
        <div class="counter-box">
        <button type="button" class="btn-counter" onclick="updateHitung(${item.id}, -1)">-</button>
        <span id="jumlah-${item.id}">jumlah: ${item.jumlah ?? 0}</span>
        <button type="button" class="btn-counter" onclick="updateHitung(${item.id}, 1)">+</button>
        </div>
        `
        :"";

        const infoEventHTML = item.kategori === "event"
        
        ? `<p>lokasi: ${item.lokasi}</p><p>tiket: ${item.Tiket}</p>`
        : `<p>${item.deskripsi}</p>`;

        // isi kartu
        card.innerHTML = `
        <div>
        ${gambarHTML}
        <span class="badge">${item.kategori.toUpperCase()}</span>
        <h3>${item.judul}</h3>
        <p class="date">📅 ${item.tanggal}</p>
        ${infoEventHTML}
        </div>
        ${kontrolEventHTML}
        `;

        wadah.appendChild(card);
    });
}

function updateHitung(idEvent, perubahan) {
    const item = daftarKegiatan.find(k => k.id === idEvent);
    if (item) {
        if (item.jumlah + perubahan < 0) {
            alert("jumlah tidak boleh kurang dari 0!");
            return;
        }
        item.jumlah = item.jumlah + perubahan;
        const el = document.getElementById("jumlah-" + item.id);
        if (el) {
            el.textContent = "jumlah: " + item.jumlah;
        }
    }
}

//fungsi pencarian dan kategori
function filterData() {
    const keyword = searchInput.value.toLowerCase();
    const kategoriPilihan = categoryFilter.value;

    const hasilFilter = daftarKegiatan.filter(item => {
        const cocokJudul = item.judul.toLowerCase().includes(keyword) || item.kategori.toLowerCase().includes(keyword);

        const cocokKategori = kategoriPilihan === "all" || item.kategori === kategoriPilihan;

        return cocokJudul && cocokKategori;
    });

    tampilkanData(hasilFilter, eventContainer);
}

//event listener 
searchInput.addEventListener("input", filterData);
categoryFilter.addEventListener("change", filterData);

tampilkanData(daftarKegiatan.filter(item => item.kategori === "pembelajaran"), document.getElementById("gridPembelajaran"));
tampilkanData(daftarKegiatan.filter(item => item.kategori === "eskul"), document.getElementById("gridEskul"));
tampilkanData(daftarKegiatan.filter(item => item.kategori === "pembiasaan"), document.getElementById("gridPembiasaan"));
tampilkanData(daftarKegiatan.filter(item => item.kategori === "prestasi"), document.getElementById("gridPrestasi"));
tampilkanData(daftarKegiatan.filter(item => item.kategori === "event"), document.getElementById("gridEvent"));

tampilkanData(daftarKegiatan, eventContainer);