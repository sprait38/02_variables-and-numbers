let n = 100;
let m = -5;
let range = Math.abs(m - n);
let numberinrange = Math.floor(Math.random() * (range + 1));
let min = Math.min(n, m);
console.log(min + numberinrange);
