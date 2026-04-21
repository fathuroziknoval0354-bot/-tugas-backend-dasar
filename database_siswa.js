let dataSiswa = [
    { id: 1, nama: "Budi", nilai: 80 },
    { id: 2, nama: "Ani", nilai: 90 }
];

// Helper untuk generate ID unik
function generateId() {
    return dataSiswa.length > 0
        ? Math.max(...dataSiswa.map(s => s.id)) + 1
        : 1;
}

// Tambah siswa
function tambahSiswa(nama, nilai) {
    if (!nama || typeof nilai !== "number") {
        return "Input tidak valid";
    }

    const id = generateId();
    dataSiswa.push({ id, nama, nilai });

    return { message: "Siswa berhasil ditambahkan", data: { id, nama, nilai } };
}

// Lihat semua siswa
function lihatSiswa() {
    return dataSiswa;
}

// Cari siswa berdasarkan ID
function cariSiswa(id) {
    const siswa = dataSiswa.find(s => s.id === id);

    if (!siswa) {
        return "Siswa tidak ditemukan";
    }

    return siswa;
}

// Hapus siswa
function hapusSiswa(id) {
    const index = dataSiswa.findIndex(s => s.id === id);

    if (index === -1) {
        return "Siswa tidak ditemukan";
    }

    const deleted = dataSiswa.splice(index, 1);

    return { message: "Siswa berhasil dihapus", data: deleted[0] };
}

module.exports = {
    tambahSiswa,
    lihatSiswa,
    cariSiswa,
    hapusSiswa
};