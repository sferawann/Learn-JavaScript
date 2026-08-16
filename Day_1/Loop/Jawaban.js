// studi kasus 7 daftar produk

const namaProduk = ["Laptop", "Mouse", "Keyboard", "Monitor", "Hedset"];

//menggunakan for
console.log("");
console.log("FOR");
for (let i = 0; i < namaProduk.length; i++) {
  console.log(namaProduk[i]);
}

//menggunakan for of
console.log("");
console.log("FOR..OF");
for (const key of namaProduk) {
  console.log(key);
}

//studi kasus 8 nomor produk
console.log("");
console.log("versi 1");
for (let a = 1; a <= 10; a++) {
  console.log(a);
}

console.log("");
console.log("versi 2");
for (let b = 1; b <= 10; b++) {
  if (b % 2 === 0) {
    console.log(b);
  }
}
