let a = 13.890123;
let b = 2.891564;
let n = 3;

let nomer1 = Math.round(Math.abs(a % 1) * Math.pow(10, n));
let nomer2 = Math.round(Math.abs(b % 1) * Math.pow(10, n));
console.log(nomer1, nomer2);
console.log('Исходные числа равны', a === b);
console.log('Дробные части равны', nomer1 === nomer2);
console.log('Первое число больше', nomer1 > nomer2);
console.log('Первое число меньше', nomer1 < nomer2);
console.log('Первое число больше либо равно второму', nomer1 >= nomer2);
console.log('Первое число меньше либо равно второму', nomer1 <= nomer2);
console.log('Первое число не равно второму', nomer1 !== nomer2);
