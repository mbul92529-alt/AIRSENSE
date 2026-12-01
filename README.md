# AIRSENSE IoT – Simulasi Monitoring Kualitas Udara

Dashboard demonstrasi untuk proyek UTS Pengantar Rekayasa dan Desain, dengan topik **Monitoring Kualitas Udara Menggunakan ESP32**.

## Isi berkas
- `index.html` – struktur halaman dashboard.
- `style.css` – desain responsif untuk desktop dan ponsel.
- `script.js` – data simulasi, grafik, kontrol skenario, log, dan ekspor CSV.

## Menjalankan secara lokal
Buka `index.html` menggunakan Chrome, Edge, atau Firefox. Tidak membutuhkan ESP32, sensor, server, library eksternal, maupun koneksi internet.

## Publikasi melalui GitHub Pages
1. Simpan ketiga file (`index.html`, `style.css`, `script.js`) pada folder yang sama di repository.
2. Buka **Settings → Pages**.
3. Pilih **Deploy from a branch**, branch `main`, folder `/ (root)` jika menerbitkan dari root repository.
4. Jika folder ini berada di `airsense/`, aktifkan Pages dari root repository; halaman proyek dapat dibuka pada `/airsense/` selama file berada pada folder tersebut.

## Batasan akademik
Seluruh data PM2.5, PM10, suhu, dan kelembapan yang tampil adalah **data sintetis**. Simulasi ini hanya mendemonstrasikan alur antarmuka dan pemrosesan tampilan. Data bukan hasil pengukuran lapangan, bukan AQI resmi, dan tidak dapat digunakan untuk menyatakan kondisi udara aktual. Implementasi nyata memerlukan ESP32, PMS5003 untuk partikulat, DHT22 untuk suhu/kelembapan, kalibrasi, serta validasi pengujian.
