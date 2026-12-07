import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Daftar konversi. Mirip list of dict di Python.
// Untuk menambah konversi baru, cukup tambah satu baris di sini.
const KONVERSI = [
  { id: 'km-mil', label: 'Km ke Mil', satuanAsal: 'km', satuanHasil: 'mil', hitung: (x) => x * 0.621371 },
  { id: 'kg-lb', label: 'Kg ke Pon', satuanAsal: 'kg', satuanHasil: 'lb', hitung: (x) => x * 2.20462 },
  { id: 'c-f', label: '°C ke °F', satuanAsal: '°C', satuanHasil: '°F', hitung: (x) => (x * 9) / 5 + 32 },
];

// Komponen = fungsi yang mengembalikan tampilan (JSX).
export default function App() {
  // useState: variabel yang kalau berubah, layar otomatis digambar ulang.
  // [nilai, fungsiUbahNilai] = useState(nilaiAwal)
  const [angka, setAngka] = useState('');
  const [pilihan, setPilihan] = useState(KONVERSI[0]);

  // Ubah teks input menjadi angka. Koma (format Indonesia) diganti titik.
  const nilai = parseFloat(angka.replace(',', '.'));
  const hasil = isNaN(nilai) ? '' : pilihan.hitung(nilai).toFixed(2);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.judul}>Konverter Satuan</Text>

      {/* Tombol pilihan konversi */}
      <View style={styles.baris}>
        {KONVERSI.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.tombol, pilihan.id === item.id && styles.tombolAktif]}
            onPress={() => setPilihan(item)}
          >
            <Text style={[styles.teksTombol, pilihan.id === item.id && styles.teksTombolAktif]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Input angka */}
      <Text style={styles.label}>Masukkan angka ({pilihan.satuanAsal})</Text>
      <TextInput
        style={styles.input}
        value={angka}
        onChangeText={setAngka}
        keyboardType="numeric"
        placeholder="Contoh: 10"
      />

      {/* Hasil */}
      <View style={styles.kotakHasil}>
        <Text style={styles.label}>Hasil</Text>
        <Text style={styles.hasil}>
          {hasil === '' ? '-' : `${hasil} ${pilihan.satuanHasil}`}
        </Text>
      </View>

      <TouchableOpacity style={styles.tombolReset} onPress={() => setAngka('')}>
        <Text style={styles.teksReset}>Hapus</Text>
      </TouchableOpacity>
    </View>
  );
}

// StyleSheet = pengganti CSS. Penataan memakai flexbox.
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F7F5', padding: 24, paddingTop: 72 },
  judul: { fontSize: 28, fontWeight: '700', marginBottom: 24, color: '#1B2A41' },
  baris: { flexDirection: 'row', gap: 8, marginBottom: 24 },
  tombol: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8, backgroundColor: '#E4E7EB' },
  tombolAktif: { backgroundColor: '#1B2A41' },
  teksTombol: { color: '#1B2A41', fontWeight: '600' },
  teksTombolAktif: { color: '#FFFFFF' },
  label: { fontSize: 14, color: '#52606D', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#CBD2D9',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    padding: 14,
    fontSize: 20,
    marginBottom: 24,
  },
  kotakHasil: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 18, marginBottom: 24 },
  hasil: { fontSize: 32, fontWeight: '700', color: '#1B2A41' },
  tombolReset: { alignSelf: 'flex-start', padding: 10 },
  teksReset: { color: '#B42318', fontWeight: '600' },
});
