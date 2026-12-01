PAKET AIRSENSE IoT – ANDRE IRAWAN (NIM 2622011)

ISI:
01_Laporan_AIRSENSE_IoT_Andre_Irawan.docx  : Laporan A-F yang dapat diedit
01_Laporan_AIRSENSE_IoT_Andre_Irawan.pdf   : Laporan PDF
02_Presentasi_AIRSENSE_IoT_UTS.pptx        : Presentasi 15 slide
03_Matriks_Keputusan_Sensitivitas_BOM.xlsx : Matriks, sensitivitas, BOM, rencana uji
04_AIRSENSE_Simulasi_Tanpa_Hardware.html  : Simulasi web offline tanpa perangkat
05_Poster_AIRSENSE_A3.jpg                 : Poster A3 JPG 300 dpi
05_Poster_AIRSENSE_A3.pdf                 : Poster A3 PDF
diagram_arsitektur.png / flowchart.png / konsep_alternatif.png
gambar_referensi_proyek.jpg

CARA MENJALANKAN SIMULASI:
1. Ekstrak ZIP.
2. Klik dua kali 04_AIRSENSE_Simulasi_Tanpa_Hardware.html.
3. Buka dengan Chrome/Edge. Tidak perlu ESP32, sensor, server, atau internet.
4. Klik Mulai simulasi, ubah slider, dan unduh CSV.

PUBLISH AGAR MENJADI LINK PUBLIK:
1. Buat repository GitHub bernama AIRSENSE-IoT (Public).
2. Upload file HTML dan ubah namanya menjadi index.html.
3. Buka Settings > Pages > Deploy from a branch > main / root > Save.
4. Setelah GitHub Pages aktif, URL akan berbentuk https://USERNAME.github.io/AIRSENSE-IoT/
   (URL baru aktif setelah konfigurasi dan deployment selesai).

CATATAN TEKNIS:
- Rancangan utama memakai ESP32 + PMS5003 + DHT22 karena PMS5003 mengukur partikulat PM1.0/PM2.5/PM10.
- MQ-135 bukan sensor PM2.5/PM10; dapat menjadi sensor tambahan indikatif gas setelah kalibrasi.
- Simulasi hanya data sintetis, bukan pengukuran nyata dan bukan AQI resmi.
- Harga BOM adalah estimasi; cek harga aktual.
- Data lapangan dan hasil uji fisik harus diisi setelah observasi/pengujian aktual.
