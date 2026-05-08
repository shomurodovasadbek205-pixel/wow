let salom = [5,6,7,8,9,-10,-11,-12,-13,-14,-15];

let b = salom.slice(5,)
console.log(salom);
console.log(b)

let a = [1,2,3,4,5,-6,-7,-8,-9,-10,]

let c = a.slice(0,5)
console.log(a);
console.log(c);

let son = prompt("Son kiriting");


let g = [1,2,3,4,5,6,7,8,9,12,15,18];

let bolinadi = g.filter(n =>
    n % 3 == 0 || n % 4 == 0 || n % 6 == 0
);

console.log(bolinadi);


let arr = [1, -2, 3, 4, -5, 6, 7, 8];



let juft = arr.filter(n => n % 2 == 0);
console.log("Juft sonlar soni:", juft.length);



let musbat = arr.filter(n => n > 0).reverse();
console.log(musbat);



let maxJuft = Math.max(...arr.filter(n => n % 2 == 0));
console.log("Eng katta juft:", maxJuft);



let oralik = arr.filter(n => n >= 10 && n <= 20);
console.log(oralik);
console.log("Soni:", oralik.length);

    
let nums = Array.from({length:30}, (_,i)=>i+1);
nums.splice(4,3);
console.log(nums);



let manfiy = arr
    .filter(n => n < 0)
    .sort((a,b)=>a-b)
    .slice(-4);

console.log(manfiy);



let sozlar = [1,2,3,7,8];
sozlar.splice(3,0,"to'rt","besh","olti");
console.log(sozlar);

let sozlar1 = [-3,-4,-5,-6];
sozlar1.splice(2,0,"salom")
console.log(sozlar1);




















// 2-rasm mssivlari


let arrr = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];


let res1 = arrr.filter((_, e) => e >= 5);

let res2 = arrr.filter((_, e) => !(e >= 2 && e <= 6));


let res3 = [
  ...arr.filter((_, i) => i < 4),
  "salom",
  "dunyo",
  ...arr.filter((_, i) => i > 9)
];


let res4 = arr.filter(() => false);


let res5 = arr.filter((_, i) => i < arr.length - 4);


let res6 = arr.filter((_, i) => i >= 3 && i < arr.length - 3);


let res7 = [
  ...arr.filter((_, i) => i < 4),
  "Hello",
  "World",
  ...arr.filter((_, i) => i > 6)
];

let res8 = [...arr, ...arr.filter((_, i) => i >= arr.length - 6)];

let res9 = arr.filter((_, i) => ![2,4,7].includes(i));


let res10 = [
  ...arr.filter((_, i) => i < 2),
  "FRONTEND",
  "BACKEND",
  ...arr.filter((_, i) => i >= 2)
];

console.log(res1);
console.log(res2);
console.log(res3);
console.log(res4);
console.log(res5);
console.log(res6);
console.log(res7);
console.log(res8);
console.log(res9);
console.log(res10);






