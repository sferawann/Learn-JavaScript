//studi kasus 10 - sistem toko sederhana

const namaProduk = "Sepatu";
const hargaProduk = 250000;
let stokProduk = 10;
const quantity = 3;

const arrayP = ["Sepatu", "Baju", "Celana", "Tas"];

function calculateTotal(hargaProduk, quantity) {
  return hargaProduk * quantity;
}

if (quantity <= stokProduk) {
  console.log("Pesanan dapat diproses");

  const total = calculateTotal(hargaProduk, quantity);

  stokProduk = stokProduk - quantity;

  console.log("Total = ", total);
  console.log("Sisa stok = ", stokProduk);
} else {
  console.log("Stok tidak mencukupi");
}

for (let i = 0; i < arrayP.length; i++) {
  console.log(arrayP[i]);
}
