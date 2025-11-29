# Binn AM Prem - Landing Page & Admin Panel

Website penjualan produk premium Alight Motion dan CapCut dengan harga terjangkau.

## Fitur Utama

### Landing Page
- Hero section dengan CTA menarik
- Showcase 2 produk utama (Alight Motion & CapCut Premium)
- Shopping cart system dengan counter
- System info section (GitHub database & admin panel)
- Section keunggulan/benefits dengan 8 fitur
- Responsive design untuk mobile & desktop
- Warna tema: Purple (#8B5CF6) dengan aksen Pink

### Shopping Cart & Checkout
- Keranjang belanja dengan local storage
- Tambah/kurangi jumlah produk
- Total harga otomatis
- Checkout via WhatsApp dengan pesan otomatis
- Format invoice: ZPAY-XXXXXX

### Pembayaran
- Semua e-wallet (Dana, OVO, GoPay, ShopeePay, LinkAja)
- Nomor pembayaran: 085330105729

### Admin Panel
- Login authentication (username: admin, password: admin123)
- Dashboard untuk mengelola produk
- Fitur tambah, edit, hapus produk
- Tampilan tabel produk dengan harga

## Struktur File

```
/
├── index.html (Landing page utama)
├── admin.html (Admin panel page)
├── app.js (Main app component)
├── admin-app.js (Admin app component)
└── components/
    ├── Header.js (Navigation header)
    ├── Hero.js (Hero section)
    ├── ProductCard.js (Product card component)
    ├── Products.js (Products showcase)
    ├── SystemInfo.js (System & GitHub info)
    ├── Features.js (Benefits section)
    ├── Footer.js (Footer)
    ├── AdminLogin.js (Login form)
    └── AdminDashboard.js (Admin dashboard)
```

## Teknologi

- React 18
- TailwindCSS
- Lucide Icons

## Database & Penyimpanan

- Database terhubung dengan GitHub
- Data produk tersimpan otomatis di repositori
- Sinkronisasi real-time dengan website
- Aman, mudah dipantau, dan mendukung update cepat

## Cara Akses

1. **Landing Page**: Buka `index.html`
2. **Admin Panel**: Buka `admin.html` atau klik menu "Admin" di header

## Kredensial Admin

- Username: `admin`
- Password: `admin123`