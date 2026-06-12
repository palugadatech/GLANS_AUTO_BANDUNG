WEBSITE PROFIL & BOOKING GLANS AUTO BANDUNG
1. PENDAHULUAN & TUJUAN PRODUK
1.1 Latar Belakang

GLANS AUTO BANDUNG adalah penyedia layanan perawatan kendaraan (motor & mobil) yang berlokasi di Bandung, dengan spesialisasi steam wash, detailing, hingga nano ceramic coating. Meskipun tempatnya sederhana, bisnis ini memiliki reputasi yang sangat tinggi (rating 4.9 dari 115 ulasan) karena pengerjaannya yang sangat detail, jujur, dan menggunakan produk berkualitas tinggi buatan sendiri. Website ini dibuat sebagai representasi digital yang profesional, memvalidasi kualitas layanan lewat testimoni riil, dan mempermudah konversi pelanggan via WhatsApp.
1.2 Tujuan Utama Website

    Meningkatkan Kepercayaan (Trust): Menampilkan rating tinggi dan ulasan asli dari Google Maps untuk meyakinkan calon pelanggan baru.

    Katalog Layanan Digital: Menampilkan detail spesialisasi perawatan (mobil & motor) secara jelas dan transparan.

    Kemudahan Akses & Navigasi: Memudahkan pelanggan menemukan lokasi bengkel di Sukajadi dan menghubungi admin via WhatsApp dalam satu klik.

2. INFORMASI & DATA BISNIS (BLOK A & B)
Komponen	Informasi Bisnis
Nama Bisnis	GLANS AUTO BANDUNG
Bidang Usaha	Steam Wash Bike & Car - Detailing - Nano Ceramic Coating
Alamat Fisik	Jl. Cibogo No.38B, Sukawarna, Kec. Sukajadi, Kota Bandung, Jawa Barat 40164
Jam Operasional	08:00 WIB – 20:00 WIB
Nomor Kontak	WhatsApp: 085285822003
Tagline	TBD (Akan disesuaikan saat finalisasi konten)
3. STRUKTUR KONTEN & HALAMAN (BLOK C)

Website dirancang menggunakan struktur Single Page Application (SPA) dengan sistem smooth scrolling demi pengalaman pengguna yang ringkas dan high-converting.
3.1 Hero Section (Halaman Utama Atas)

    Headline: Perawatan Kendaraan Detail & Maksimal se-Bandung Raya.

    Sub-headline: Spesialis Steam Wash, Detailing, dan Nano Ceramic Coating dengan pengerjaan teliti hingga ke sela-sela terkecil.

    Call to Action (CTA): Tombol "Hubungi via WhatsApp" & "Lihat Lokasi Maps".

    Visual: Gambar latar belakang berkualitas tinggi (menggunakan dummy bertema car/bike detailing).

3.2 About Section (Tentang Kami)

    Deskripsi Bisnis: [Status: TBD] – Narasi tentang dedikasi GLANS AUTO dalam memberikan kualitas cuci premium, penggunaan produk mandiri (seperti semir ban premium buatan sendiri yang awet & tahan lama), serta komitmen pelayanan ramah dan edukatif dari owner langsung.

3.3 Services Section (Layanan Kami)

Menampilkan kartu layanan (service cards) menggunakan komponen Shadcn UI untuk list berikut:

    Moto Wash: Cuci steam motor detail, bersih hingga ke lubang baut dan kolong.

    Car Wash: Cuci mobil bersih maksimal, pengeringan sempurna tanpa flek air.

    Auto Detailing & Polishing: Menghilangkan jamur body/kaca, poles lampu kusam menjadi bening kembali.

    Nano Ceramic Coating: Perlindungan cat maksimal, efek daun talas (hydrophobic), kilau tahan lama.

    Interior Detailing & Fogging: Pembersihan kabin secara mendalam, membuat interior fresh, wangi, dan bebas bakteri.

    Specialist Treatment: Waterspot remover dan pembersihan ruang mesin secara aman tanpa asal semprot.

3.4 Testimonial Section (Ulasan Pelanggan Riil)

Menampilkan kompilasi ulasan bintang 5 asli dari data Google Maps:

    “Kalau mau bersih maximal GLANS juara banget, crew-nya ga keburu-buru tapi cekatan, detail sekali sampai lubang baut roda velg dibersihkan...”

    “Kemarin suami saya poles mobil Innova, hasilnya mantap di luar ekspektasi, kilaunya maksimal. Ownernya ramah, karyawan sopan.”

    “Kualitas semir bannya basah awet premium tahan lama dan ternyata produksian sendiri semuanya.. mantap!”

    “Kaca mobil sempet burem dan berjamur, after dibersihin disini jadi bening, nyetir malem juga enak.”

3.5 Contact & Footers

    Integrasi Google Maps embed untuk rute langsung ke Sukajadi.

    Detail jam operasional (08:00 - 20:00 WIB).

    Footer berisi hak cipta dan tombol cepat mengarah ke WhatsApp.

4. SPESIFIKASI TEKNIS & ARSITEKTUR (BLOK D)
4.1 Tech Stack

    Framework: React.js (TypeScript) – Untuk menjamin type safety dan komponen yang modular.

    Styling: Tailwind CSS – Untuk kustomisasi UI yang responsif dan cepat.

    UI Library: Shadcn UI – Menggunakan komponen seperti Card, Button, Carousel (untuk testimoni), dan Dialog/Modal jika diperlukan.

    Icons: Lucide React (bawaan Shadcn jika diperlukan).

4.2 Arsitektur Komponen (Saran Struktur Folder)
Plaintext

src/
├── components/
│   ├── ui/               # Komponen dari Shadcn UI (Button, Card, dll.)
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Services.tsx
│   ├── Testimonials.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── App.tsx
└── main.tsx

4.3 Alur Konversi WhatsApp (Logika Link)

Ketika tombol CTA WhatsApp diklik, sistem akan mengarahkan pengguna ke tautan berikut dengan pesan otomatis:

    URL: https://wa.me/6285285822003?text=Halo%20Glans%20Auto%20Bandung%2C%20saya%20ingin%20tanya%20mengenai%20layanan%20perawatan%20kendaraan...

5. PERSYARATAN NON-FUNGSIONAL (NFR)

    Mobile-First Design: Mengingat pelanggan mayoritas membuka tautan dari smartphone saat berkendara, layout wajib responsif 100% pada layar ponsel.

    Performance: Meminimalkan ukuran gambar dummy agar loading speed halaman di bawah 2 detik pada jaringan 4G.

    Penyimpanan Gambar: Menggunakan aset gambar dummy lokal atau placeholder link gratisan (seperti Unsplash) yang andal untuk fase pengembangan awal.