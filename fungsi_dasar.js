
function sapaSiswa(nama) {
return "Halo, " + nama + "! Selamat belajar Backend.";
}
function hitungLuasPersegi(sisi) {
let luas = sisi * sisi;
return luas;
}

let pesan1 = sapaSiswa("fathurozik");
let pesan2 = sapaSiswa("novalpratama");
console.log(pesan1);
console.log(pesan2);

console.log("Luas tanah: " + hitungLuasPersegi(10) + " meter");
console.log("Luas meja: " + hitungLuasPersegi(5) + " meter");