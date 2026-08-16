//Challange TOKO SEDERHANA

const namaProduk = "Sepatu";
const hargaProduk = 250000;
let stokProduk = 10;
const quantity = 3;
const transactions = [{ quantity: 3 }, { quantity: 2 }, { quantity: 4 }];

function calculateTotal(hargaProduk, quantity) {
  return hargaProduk * quantity;
}
for (const transaction of transactions) {
  if (transaction.quantity <= stokProduk) {
    const total = calculateTotal(hargaProduk, transaction.quantity);

    stokProduk -= transaction.quantity;

    console.log("Pesanan dapat diproses");
    console.log("Total :", total);
    console.log("Sisa stok :", stokProduk);
  } else {
    console.log("Stok tidak mencukupi");
  }
}
