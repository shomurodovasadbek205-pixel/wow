
let talabalar1 = ["Asadbek", "Zokir", "Ali", "Jasur"];
console.log("1:", talabalar1.sort());



let talabalar2 = [
  { ism: "Ali", yosh: 20 },
  { ism: "Jasur", yosh: 18 },
  { ism: "Asadbek", yosh: 22 }
];

talabalar2.sort((a, b) => a.yosh - b.yosh);
console.log("2:", talabalar2);



let talabalar3 = ["Ali", "Jasur"];
talabalar3.push("Asadbek", "Zokir", "Sardor");
console.log("3:", talabalar3.sort());



let talabalar4 = ["Ali","Jasur","Sardor","Zokir","Bekzod","Anvar","Dilshod"];
talabalar4.splice(1,5,"Asadbek","Sherzod","Aziz");
console.log("4:", talabalar4.sort());



let arr5 = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
arr5.unshift(100,200,300);
arr5.pop();
console.log("5:", arr5.sort((a,b)=>a-b));



let arr6 = [1,2,3,4,5,6,7,8,9,10];
console.log("6:", arr6.reverse());



let talabalar7 = ["Ali","Jasur","Asadbek","Zokir"];
let first = talabalar7.shift();
talabalar7.push(first);
console.log("7:", talabalar7.sort());



let talabalar8 = [
  { ism:"Ali", manzil:{ kocha:12 }},
  { ism:"Jasur", manzil:{ kocha:5 }},
  { ism:"Asadbek", manzil:{ kocha:20 }}
];

talabalar8.sort((a,b)=>a.manzil.kocha-b.manzil.kocha);
console.log("8:", talabalar8);



let ismlar9 = ["Ali","Zokir","Jasur","Asadbek"];
console.log("9:", ismlar9.sort().reverse());



let arr10 = ["Ali","Jasur","Zokir"];
let bosh = arr10[0];
arr10.unshift(bosh,bosh,bosh,bosh,bosh);
console.log("10:", arr10.sort());



