# Konverter Satuan

Aplikasi konverter satuan sederhana yang dibuat dengan Expo dan React Native. Antarmukanya berbahasa Indonesia dan menampilkan hasil konversi dengan dua angka di belakang koma.

## Fitur

- Mengonversi kilometer ke mil.
- Mengonversi kilogram ke pound (lb).
- Mengonversi derajat Celsius ke Fahrenheit.
- Menerima koma atau titik sebagai pemisah desimal.
- Menghapus nilai masukan melalui tombol **Hapus**.

## Teknologi

- Expo SDK 58
- React 19
- React Native 0.88

## Menjalankan aplikasi

Pastikan Node.js dan npm sudah terpasang, lalu jalankan dari direktori project:

```bash
npm install
npm start
```

Perintah tersebut menjalankan Expo development server. Pilih perangkat atau target yang tersedia dari terminal Expo. Perintah khusus yang tersedia:

```bash
npm run android
npm run ios
npm run web
```

## Rumus konversi

| Konversi | Rumus |
| --- | --- |
| Kilometer ke mil | nilai × 0.621371 |
| Kilogram ke pound (lb) | nilai × 2.20462 |
| Celsius ke Fahrenheit | (nilai × 9 / 5) + 32 |
