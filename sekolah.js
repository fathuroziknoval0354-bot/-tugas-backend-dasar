data.forEach(siswa => {
    console.log(`Nama: ${siswa.nama}, Nilai: ${siswa.nilai}`);

    if (siswa.nilai > 75) {
        console.log("Lulus");
    } else {
        console.log("Remedial");
    }
});

const siswa = data[0]; // ambil data pertama

if (siswa.nilai > 75) {
    console.log("Lulus");
} else {
    console.log("Remedial");
}


console.log(typeof data);
console.log(data);
