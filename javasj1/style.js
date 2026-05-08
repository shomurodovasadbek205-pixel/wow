
// let famelya = prompt('jasur')
// let ism = prompt('asadbek')
// console.log(famelya != ism );
// let nateja1 = (famelya < 5 && ism >=4) ? "shanbalikdan ozod etildi" : "shanbalikdan ozod etilmadi"
// alert(nateja1)


// let  g = prompt('jonibek')
// let j = prompt('asadbek1')
// console.log(g != j);
// let nateja2 = (g < 11 && f >=18) ? "uquv markazda o'qimaysizmi" : "uquv markazda o'qimaysiz"
// alert(nateja2)

// let t = prompt('nechanchi sinfsiz')
// let r = prompt('maktabda oqimaysizmi')
// console.log(t != r);
// let nateja3 = (t < 'ha' && r >='yoq') ? "siz it lider tanloviga qatnasha olasiz" : "it lider tanlovida qatnasha olmaysiz"
// alert(nateja3)

      

// Chetga chisqish uchun yosh talablari mos kelish kerak brazilyaga: talablari ota 
// onasi bilan 
// bulish kerak yoki yoshi 
// 18dan oshgan bulish kerak mablagi 1000 $ dollordan yuqori bulish kerak uzbekiston 
// fuqarosi 
// bulsa qizil pasporti bulish kerak avia chipta sotvolishi uchun foydalanuvchi kamida
//  5 ta davlatga 
// sayohat qilgan bulish Shart
// let davlat = prompt('Siz qaysi davlatga sayohat qilasz ?')


// 
// let mablagi = prompt('ushbu sayohatga chiqishiz uchun necha puliz bor ?')
// let fuqaro = prompt('siz uzbekistan fuqarosimisz ?')
// 

// let natija = (yosh >= 18 && mablagi >= '1000$' && fuqaro == 'ha' && davlat >= 5) ? "siz brazilga chiqa ola   siz" : "siz brazilga chiqa olmaysiz"
// alert(natija)


// let ball = prompt('necha yoshda')
// let balll = prompt('yeggan balingiz qancha')
// console.log(ball);
// console.log(balll);
// // let natija = (ball < 70  balll >= 56) ? "O'qishga kirdi" : "o'qishdan yiqildi";
// let nateja = (ball < 70 && balll >=100) ? "o'qishga kirdi" : "o'qishdan yiqildi"
// alert(nateja)



// haridor mahsulotingizni sotvolishi uchun visa kartasi bulish kerak uzbekistonlik bulish kerak va utkazmalar dollorda bulish kerak


// let utkazmalar = prompt('utkazmangiz qanday buladi ?')
// let nateja = (visa == 'ha' && davlat1 == 'ha' && utkazmalar == 'dollorda') ? "haredingiz uchun rahmat" : "savdo qilish mumkin emas"
// alert(nateja)


// let ism = prompt('ismingiz ?')
// let famelya = prompt('famelyangiz ?')
// let nachayoshdasiz = prompt('yoshingiz ?')
// let oqish = prompt('qaysi oqishga topshirmoqchisiz ?')
// let natija = (ism == 'asadbek' && famelya == 'shomurodov' && nachayoshdasiz == '16' && oqish == 'moliya') ? "tasdiqlandi" : "tasdiqlanmadi"
// alert(natija)


// let card = prompt('green carta olishni istaysizmi ?')
// let davlat = prompt('siz uzb fuqorosimisiz ?')
// let yosh = prompt('yoshiz nechada ?')
// let viza = prompt('visa kartangiz bormi ?')
// let davlat1 = prompt('ushbu sahoyatdan oldin nechta davlatga sayohat qilgansiz ?')
// let javob = (card == 'ha' && davlat == 'ha' && yosh == '18' && viza == 'yoq' == davlat1 == '5') ? "tasdiqlandi" : "tasdiqlanmadi"
// let javob1 = [card , davlat , yosh , viza , davlat1, javob ]
// console.log(javob1);





// let tovar = ["Смартфон", "Ноутбук", "Телевизор", "Футболка", "Наушники", "Стиральный-порошок", "Шампунь", "Кофе", "Чехол-для-телефона", "Кроссовки"]

// tovar.splice(0, 2)

// tovar.pop()
// tovar.push("книга", "клей","очки")

// tovar.splice(0, 2)
// tovar.push("Смартфон", "Ноутбук")

// tovar.push("asadbek")


// console.log(tovar.length);





let arr = ["olma", "banan", "gilos", "shaftoli", "anor", "uzum", "kivi", "nok", "limon", "mandarin"];

console.log("Boshlang‘ich massiv:", arr);


console.log("4-element:", arr[3]);
console.log("Oxirgi element:", arr[arr.length - 1]);


let last = arr.pop();
console.log("O‘chirilgan oxirgi element:", last);


arr.splice(0, 2);
console.log("2 ta bosh element ochirildi:", arr);


arr.pop();
arr.push("tarvuz", "qovun", "anjir");
console.log("3 ta so‘z qo‘shildi:", arr);


let first = arr.shift();
arr.push(first);
console.log("Boshidagi element oxiriga o‘tdi:", arr);


let firstTwo = arr.splice(0, 2);
arr.push(...firstTwo);
console.log("2 ta element oxiriga qo‘shildi:", arr);


arr = ["olma", "banan", "gilos", "shaftoli", "anor", "uzum", "kivi", "nok", "limon", "mandarin"];
console.log("Qayta tiklandi:", arr);


arr.push("asadbek"); 
console.log(" qoshildi:", arr);


console.log("Elementlar soni:", arr.length);


let arr2 = ["kompot", "sharbat"];
let birlashgan = arr.concat(arr2);
console.log("Birlashgan massiv:", birlashgan);