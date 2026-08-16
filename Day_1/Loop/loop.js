//for
console.log("FOR");
const number = 5;
for (let i = 0; i < number; i++) {
  console.log(i);
}

//for array
console.log("FOR ARRAY");
const products = ["a", "b", "c"];
for (let i = 0; i < products.length; i++) {
  console.log(products[i]);
}

//while
console.log("WHILE");
let ii = 1;
while (ii <= 5) {
  console.log(ii);
  ii++;
}

//do...while
console.log("DO...WHILE");
let iii = 1;
do {
  console.log(iii);
  iii++;
} while (iii <= 5);

//for...of
console.log("FOR...OF");
const qq = ["a", "b", "c"];
for (const ww of qq) {
  console.log(ww);
}

//for...in
console.log("FOR...in");
const zz = {
  name: "sepatu",
  harga: 20000,
  stok: 5,
};
for (const key in zz) {
  console.log(key);
  console.log(zz[key]);
}
