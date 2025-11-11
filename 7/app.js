//! math işlemleri


console.log(Math.abs(-5)); //mutlak değer

console.log(Math.ceil(2.4)); // büyük olana yuvarlar

console.log(Math.floor(5.6));//küçük olana yuvarlar

console.log(Math.round(5.6));//en yakın oldugu sayıya yuvarlar

console.log(Math.max(3,6,7));//max büyük sayı hangisiyse onu verir

console.log(Math.max(2,6,8));// min küçük sayı hansisiyse onu verir

console.log(Math.pow(2,3));//birinci paremetre taban 2. üssü alır ve hesaplar verir

console.log(Math.sqrt(16));// sayının karekökünü alır

console.log(Math.random()*9);//random sayı ondalıklı verir

console.log(Math.round(Math.random()));//random tam sayı verir

console.log(Math.round(Math.random()*9)); // 8 a kadar random sayı verir

console.log(Math.round(Math.random()* 9 )+1);//1 ile 8 arası random

console.log("  ");

//! date işlemleri

const dateNew= new Date(); //güncel tarihi saati saat dilimini nesne olarak oluştur.
console.log(dateNew);

const date = new Date(2004,8,9,0,6); //istediğim tarihi saati verebiliriz
console.log(date);

console.log(date.getFullYear()); //komutu ile sadece yıl verisini alabiliriz.

console.log(date.getMonth()); // ay 

console.log(dateNew.getDay()); // gün

console.log(dateNew.getHours());//saat

console.log(dateNew.getMinutes());//dakika
console.log(" ");


//iki tarih arası hesaplama

const NewDate = new Date();
const birthday = new Date(2004, 9, 8);

console.log(NewDate - birthday);// saniye cinsinden verir

console.log(NewDate.getFullYear() - birthday.getFullYear()); // yılı verir

 // şuanki tarihten 7 gün ilerisini hesaplama

 const guncelZaman = new Date();

 console.log(new Date(guncelZaman.getTime() + 7 * 24 *60 *60*1000));