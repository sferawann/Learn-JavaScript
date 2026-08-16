// studi kasus 5 - cek stok
let stock = 10;

if (stock > 0) {
  console.log("Produk Tersedia!");
} else {
  console.log("Produk Habis");
}

// studi kasus 6 - diskon toko
const totalBelanja = 1500000;
let totalDis = null;

if (totalBelanja >= 1000000) {
  console.log("Dapat Discount 20%");
  totalDis = totalBelanja * 0.2;
  console.log("Total = ", totalBelanja - totalDis);
} else if (totalBelanja >= 500000) {
  console.log("Dapat Discount 10%");
  totalDis = totalBelanja * 0.1;
  console.log("Total = ", totalBelanja - totalDis);
} else {
  console.log("Tidak Dapat Discount");
}
