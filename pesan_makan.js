/// File: pesan_makan.js

// Simulasi memasak (butuh waktu 2 detik)
function masakNasiGoreng() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Nasi Goreng Spesial 🍛");
    }, 2000); // 2000 milidetik = 2 detik
  });
}

async function pesanMakan() {
  console.log("1. Pesanan diterima, koki mulai memasak...");

  // AWAIT: Kita tunggu di sini, tapi program tidak macet
  const hasilMasakan = await masakNasiGoreng();

  console.log("2. Makanan sudah jadi: " + hasilMasakan);
  console.log("3. Selamat makan!");
}

console.log("--- RESTORAN JS ---");
pesanMakan();
console.log("--- Kasir melayani pelanggan lain... ---");

// Perhatikan: teks ini muncul duluan sebelum makanan jadi!
