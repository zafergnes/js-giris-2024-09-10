var user ={ name: "JS"};

user.name ="JS1";

console.log(user);

console.log(" ");



var user1 ={ name: "JS"};

Object.freeze(user1) //! bu eleman objectin içindeki verinin veya verilen değiştirilmesini engeller

user1.name ="JS1";

console.log(user1);

console.log(" ");

var user2={name:"zafer"}

Object.seal(user2); //! obje içinde olan verilerin değiştirilmesine izin verir ancak yeni bir değer girilmesini engeller

 user2.name = "güneş";

 console.log(user2);

var car = { make:"Volvo" , model: "S60"}

var keys = Object.keys(car); //! objelerin KEY'lerini çekmemize olan sağlar

console.log(keys);

console.log("  ");

var values = Object.values(car); //! objelerin VALUE'lerini almamızı sağlar

console.log(values);

console.log(" ");

//! Entries

var entries = Object.entries(car);
 //! objenin her bir key ini  ve valuesini array olarak çekmemizi sağlar
 // * GÖRÜNÜM 0.Array['make','Volvo'] * 1.Array['model','S60'] * length: 2

console.log(entries);

console.log(" ");

 var fromEntries = Object.fromEntries(entries)
 //! entries kullanarak array şeklinde aldığımız veriyi geri eski haline yani objeye çevirir.
console.log(fromEntries);

console.log( " ");

//!-------------------------------------------------------------






