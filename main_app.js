
const alatHitung = require('./matematika');
let angka1 = 10;
let angka2 = 5;

let hasilTambah = alatHitung.tambah(angka1, angka2);
let hasilKurang = alatHitung.kurang(angka1, angka2);
console.log("Hasil Tambah: " + hasilTambah);
console.log("Hasil Kurang: " + hasilKurang);