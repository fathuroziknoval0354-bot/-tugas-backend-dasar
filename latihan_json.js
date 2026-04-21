
const siswa = {
nama: "Reza",
umur: 16,
hobi: ["Coding", "Game"]
};
console.log("--- BENTUK ASLI (OBJECT) ---");
console.log(siswa);

const dataKirim = JSON.stringify(siswa);
console.log("\n--- BENTUK JSON (TEKS) ---");
console.log(dataKirim);

const dataTerima = '{"nama":"Budi","umur":17,"hobi":["Futsal"]}';
const siswaBaru = JSON.parse(dataTerima);
console.log("\n--- HASIL PARSE ---");
console.log("Nama siswa baru: " + siswaBaru.nama);
