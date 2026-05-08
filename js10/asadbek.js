// let n = 5; 
// if (n > 0) {
//     n++;
// }
// console.log(n);

// let n = -3;
// if (n > 0) {
//     n++;
// } else {
//     n -= 2;
// }
// console.log(n);

// let n = 0;
// if (n > 0) {
//     n++;
// } else if (n < 0) {
//     n -= 2;
// } else {
//     n + 10;
// }
// console.log(n);

// let a = 5, b = -2, c = 8;
// let count = 0;
// if (a > 0) count++;
// if (b > 0) count++;
// if (c > 0) count++;
// console.log("Musbatlar soni:", count);

// let a = 10, b = -5, c = 0;
// let musbat = 0, manfiy = 0;

// if (a > 0) musbat++; else if (a < 0) manfiy++;
// if (b > 0) musbat++; else if (b < 0) manfiy++;
// if (c > 0) musbat++; else if (c < 0) manfiy++;

// console.log(`Musbat: ${musbat}, Manfiy: ${manfiy}`);

// let a = 15, b = 25;
// if (a > b) {
//     console.log(a);
// } else {
//     console.log(b);
// }

// let a = 40, b = 30;
// if (a < b) {
//     console.log(1); // Birinchi son kichik
// } else {
//     console.log(2); // Ikkinchi son kichik
// }

// let a = 12, b = 18;
// if (a > b) {
//     console.log(a, b);
// } else {
//     console.log(b, a);
// }

// let a = 45.5, b = 12.3;
// if (a > b) {
//     let temp = a;
//     a = b;
//     b = temp;
// }
// console.log("A:", a, "B:", b);

// let a = 5, b = 7;
// if (a !== b) {
//     let sum = a + b;
//     a = sum;
//     b = sum;
// } else {
//     a = 0;
//     b = 0;
// }
// console.log("A:", a, "B:", b);

// function bahoniAniqlash(bal) {
//     if (bal >= 86 && bal <= 100) {
//         return "5 baxo";
//     } else if (bal >= 71 && bal <= 85) {
//         return "4 baxo";
//     } else if (bal >= 55 && bal <= 70) {
//         return "3 baxo";
//     } else if (bal >= 0 && bal < 55) {
//         return "2 baxo (Yiqildi)";
//     } else {
//         return "Noto'g'ri bal kiritildi";
//     }
// }

// console.log(bahoniAniqlash(75)); // Natija: 4 baxo



// function davlatniAniqlash(yosh, ielts) {
//     if (yosh >= 23 && ielts >= 8) {
//         return "Amerikaga";
//     } else if (yosh > 20 && ielts > 7) {
//         return "Norvegiyaga";
//     } else if (yosh > 18 && ielts > 6) {
//         return "Germaniyaga";
//     } else {
//         return "Uzbekistonda";
//     }
// }

// console.log(davlatniAniqlash(24, 8.5)); // Natija: Amerikaga


// function tartiblash2(a, b) {
//     if (a > b) {
//         console.log(b, a);
//     } else {
//         console.log(a, b);
//     }
// }

// tartiblash2(15, 3); // Natija: 3, 15

// function tartiblash3(a, b, c) {
//     let sonlar = [a, b, c];
//     sonlar.sort((x, y) => x - y); // Sonlarni o'sish tartibida saralash
//     console.log(sonlar.join(", "));
// }

// tartiblash3(14, 8, 10); // Natija: 8, 10, 14

// function musbatlarSoni(a, b, c, d, e) {
//     let sonlar = [a, b, c, d, e];
//     let sanogich = 0;

//     for (let i = 0; i < sonlar.length; i++) {
//         if (sonlar[i] > 0) {
//             sanogich++;
//         }
//     }
//     return sanogich;
// }

// console.log(musbatlarSoni(-5, 10, 3, 0, -1)); // Natija: 2 (10 va 3 musbat)



// // --- if1 ---
// let n1 = parseInt(prompt("if1: Butun son kiriting:"));
// if (n1 > 0) n1++;
// console.log("if1 natija:", n1);

// // --- if2 ---
// let n2 = parseInt(prompt("if2: Butun son kiriting:"));
// if (n2 > 0) n2++;
// else n2 -= 2;
// console.log("if2 natija:", n2);

// // --- if3 ---
// let n3 = parseInt(prompt("if3: Butun son kiriting:"));
// if (n3 > 0) n3++;
// else if (n3 < 0) n3 -= 2;
// else n3 = 10;
// console.log("if3 natija:", n3);

// // --- if4 ---
// let a4 = parseInt(prompt("if4: 1-son:"));
// let b4 = parseInt(prompt("if4: 2-son:"));
// let c4 = parseInt(prompt("if4: 3-son:"));
// let count4 = 0;
// if (a4 > 0) count4++;
// if (b4 > 0) count4++;
// if (c4 > 0) count4++;
// console.log("if4: Musbatlar soni:", count4);

// // --- if5 ---
// let a5 = parseInt(prompt("if5: 1-son:"));
// let b5 = parseInt(prompt("if5: 2-son:"));
// let c5 = parseInt(prompt("if5: 3-son:"));
// let m5 = 0, f5 = 0;
// [a5, b5, c5].forEach(num => {
//     if (num > 0) m5++;
//     else if (num < 0) f5++;
// });
// console.log(`if5: Musbat: ${m5}, Manfiy: ${f5}`);

// // --- if6 ---
// let a6 = parseInt(prompt("if6: 1-son:"));
// let b6 = parseInt(prompt("if6: 2-son:"));
// console.log("if6: Kattasi:", a6 > b6 ? a6 : b6);

// // --- if7 ---
// let a7 = parseInt(prompt("if7: 1-son:"));
// let b7 = parseInt(prompt("if7: 2-son:"));
// console.log("if7: Kichigining tartib raqami:", a7 < b7 ? 1 : 2);

// // --- if8 ---
// let a8 = parseInt(prompt("if8: 1-son:"));
// let b8 = parseInt(prompt("if8: 2-son:"));
// if (a8 > b8) console.log("if8:", a8, b8);
// else console.log("if8:", b8, a8);

// // --- if9 ---
// let a9 = parseFloat(prompt("if9: A (haqiqiy son):"));
// let b9 = parseFloat(prompt("if9: B (haqiqiy son):"));
// if (a9 >= b9) {
//     let temp = a9;
//     a9 = b9;
//     b9 = temp;
// }
// console.log(`if9: A: ${a9}, B: ${b9}`);

// // --- if10 ---
// let a10 = parseInt(prompt("if10: A:"));
// let b10 = parseInt(prompt("if10: B:"));
// if (a10 !== b10) {
//     let sum = a10 + b10;
//     a10 = b10 = sum;
// } else {
//     a10 = b10 = 0;
// }
// console.log(`if10: A: ${a10}, B: ${b10}`);

// alert("Barcha natijalar brauzer konsoliga (F12) chiqarildi!");




// // --- 1-masala: Talaba bahosini aniqlash ---
// function aniqlashBaxo() {
//     let ball = parseInt(prompt("Talaba balini kiriting (0-100):"));
//     let baxo;
//     if (ball >= 86 && ball <= 100) baxo = "5 baxo";
//     else if (ball >= 71 && ball <= 85) baxo = "4 baxo";
//     else if (ball >= 55 && ball <= 70) baxo = "3 baxo";
//     else baxo = "O'ta olmadi (2 baxo)";
    
//     console.log("1-masala natijasi:", baxo);
// }

// // --- 2-masala: Chet elga ketish imkoniyati ---
// function ketishImkoniyati(yosh, ielts) {
//     let manzillar = [];
    
//     // Shartlar bo'yicha tekshirish
//     if (yosh >= 23 && ielts >= 8) {
//         manzillar.push("Amerikaga");
//     } else if (yosh > 20 && ielts > 7) {
//         manzillar.push("Norvegiyaga");
//     } else if (yosh > 18 && ielts > 6) {
//         manzillar.push("Germaniyaga");
//     } else {
//         manzillar.push("Uzbekistonda");
//     }
    
//     console.log("2-masala natijasi:", manzillar[0]);
// }

// // --- 3-masala: 2 ta sonni kichikdan kattaga ---
// function tartiblash2(a, b) {
//     let natija = (a < b) ? [a, b] : [b, a];
//     console.log(`3-masala: (${a}, ${b}) => (${natija[0]}, ${natija[1]})`);
// }

// // --- 4-masala: 3 ta sonni o'sish tartibida ---
// function tartiblash3(a, b, c) {
//     let sonlar = [a, b, c];
//     sonlar.sort((x, y) => x - y); // O'sish tartibida saralash
//     console.log(`4-masala: (${a}, ${b}, ${c}) => (${sonlar.join(", ")})`);
// }

// // --- 5-masala: 5 ta son ichidan musbatlarini sonini topish ---
// function musbatlarSoni(a, b, c, d, e) {
//     let sonlar = [a, b, c, d, e];
//     let count = 0;
//     sonlar.forEach(n => {
//         if (n > 0) count++;
//     });
//     console.log("5-masala: Musbat sonlar soni:", count);
// }

// // --- ISHLATISH (Sinash uchun) ---
// aniqlashBaxo(); // Ballni o'zingiz kiritasiz
// ketishImkoniyati(24, 8.5); // Masalan: 24 yosh, 8.5 IELTS
// tartiblash2(15, 3);
// tartiblash3(14, 8, 10);
// musbatlarSoni(-5, 10, 3, 0, -1);