// //membuat toko sederhana

// [1] Menampilkan daftar produk
// [2] Memilih produk
// [3] Memilih quantity
// [4] Validasi pilihan produk
// [5] Validasi quantity
// [6] Cek ketersediaan stok
// [7] Menampilkan harga produk
// [8] Menghitung total belanja
// [9] Mengurangi stok setelah pembelian
// [10] Menampilkan hasil transaksi

const readline = require("readline-sync");

// ===============================
// DATA PRODUK
// ===============================

const listProduk = [
  {
    id: 1,
    namaProduk: "Baju",
    hargaProduk: 100000,
    stokProduk: 10,
  },
  {
    id: 2,
    namaProduk: "Celana",
    hargaProduk: 50000,
    stokProduk: 10,
  },
  {
    id: 3,
    namaProduk: "Jaket",
    hargaProduk: 250000,
    stokProduk: 10,
  },
  {
    id: 4,
    namaProduk: "Topi",
    hargaProduk: 20000,
    stokProduk: 10,
  },
  {
    id: 5,
    namaProduk: "Tas",
    hargaProduk: 200000,
    stokProduk: 10,
  },
];

// ===============================
// FUNCTION
// ===============================

function calculatedTotal(harga, qty) {
  return harga * qty;
}

// ===============================
// TAMPILKAN PRODUK
// ===============================

console.log("============================================");
console.log("===== SELAMAT DATANG DI TOKO SEDERHANA =====");
console.log("============================================");

console.log("===== LIST PRODUK =====");

for (const item of listProduk) {
  console.log(
    `ID: ${item.id} | ${item.namaProduk} | Rp${item.hargaProduk} | Stok: ${item.stokProduk}`,
  );
}

console.log("============================================");

// ===============================
// PILIH PRODUK
// ===============================

const pilihanId = parseInt(
  readline.question("Masukkan ID produk yang ingin dibeli: "),
);

// ===============================
// VALIDASI PRODUK
// ===============================

let produkDitemukan = false;

for (const item of listProduk) {
  if (item.id === pilihanId) {
    produkDitemukan = true;

    console.log("Produk ditemukan:", item.namaProduk);

    // ===============================
    // INPUT QUANTITY
    // ===============================

    const pilihanQty = parseInt(
      readline.question("Masukkan jumlah (qty) yang ingin dibeli: "),
    );

    // ===============================
    // VALIDASI QUANTITY
    // ===============================

    if (pilihanQty <= 0) {
      console.log("Error: Quantity harus lebih dari 0.");
    } else if (pilihanQty > item.stokProduk) {
      console.log(
        `Stok tidak mencukupi. Stok ${item.namaProduk} hanya ${item.stokProduk}.`,
      );
    } else {
      // ===============================
      // PROSES PEMBELIAN
      // ===============================

      console.log("Stok tersedia!");
      console.log("============================================");

      console.log("ID Produk :", item.id);
      console.log("Nama      :", item.namaProduk);
      console.log("Harga     :", item.hargaProduk);
      console.log("Jumlah    :", pilihanQty);

      // Hitung total
      const totalHarga = calculatedTotal(item.hargaProduk, pilihanQty);

      // Kurangi stok
      item.stokProduk = item.stokProduk - pilihanQty;

      console.log("Total     :", totalHarga);
      console.log("Sisa Stok :", item.stokProduk);

      console.log("============================================");
    }

    // Produk sudah ditemukan,
    // jadi tidak perlu mencari lagi.
    break;
  }
}

// ===============================
// PRODUK TIDAK DITEMUKAN
// ===============================

if (produkDitemukan === false) {
  console.log("Error: Produk dengan ID tersebut tidak ditemukan.");
}
