
//!!  JSON   JavaScript Object Notation   !!
//* JavaScript nesnelerini JSON biçimine dönüştürmek için JSON.stringify()
//* Çevrilmiş ifadeyi eskiye döndürmek için JSON.parse();

var car = {make: "Volvo", model:"S90"}

var jsonStr = JSON.stringify(car); //!objeyi JSON biçimine çevirdi.
console.log(jsonStr);
console.log(" ");

var str= JSON.parse(jsonStr);

console.log(str); //! çevrilmiş ifadeyi eski haline dönderdi.
console.log(" ");
//! Computed Property 
//*data property'lerini temel alarak hesaplanan verilerdir. Bağlı oldukları data property'leri değiştiğinde otomatik olarak yeniden hesaplanır.



var model ="MODELİ";

    // * key adi ve değişken adının aynı olması birbirlerini tetiklemedi

var car2 = {make: "Reno", model:"r12"}

console.log(car2);
console.log(" ");

//! obje içindeki keyi dışarıdaki değişkenden isimlendirmek için obje içinde "[]" kullanımı

var model2 ="MODELİ";

var car2 = {make: "Reno", [model2]:"r12"}

//! obje içinde keyimi [] içerisine alınca keyim obje dışındaki dağışkenin içindeki veriden kendine isim aldı. direk keyin adı değişti.
console.log(car2);
console.log(" ");



var cars ={make:"BMW",model:"F30"}

var varmi = cars.hasOwnProperty("make");

//! bu özellik sayesinde objemizin içindeki keyi aratabilir eğer o isimde bir key varsa true  döner yoksa false döner

console.log(varmi);


var obj1={a:1,b:2}
var obj2={b:4,c:6}
 //! iki objeyi birleşirmek istiyoruz ve key leri aynı olanların en son değeri almasını istiyoruz
var merged = Object.assign(obj1,obj2);
//! assing methoduna objelerimizi parametre olarak gönderiyoruz ve bi alt satırda olan b değeri geçerli oluyor b = 4
console.log(merged);
console.log(" ");




