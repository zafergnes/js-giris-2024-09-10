//! switch case
const sayi= 1;

switch (sayi) {
    case 2:
        console.log("iki");
        break;

    case 3 : 
    console.log("üç");
    break;

    default:
        console.log("2 veya 3 değil");
        break;
}

for(let i=0; i<=5; i++)
{
    console.log(i);
}
for(let i=4; i>=0; i--)
{
    console.log(i);
}

console.log(" ");
//! for in nesneler üzerinde gezinmemizi sağlar 

const arabalar= {marka:"Reno", model:"R12" , Yıl:1986}//!prop

for(let ozellik in arabalar)
{
    console.log(ozellik,arabalar[ozellik]);
}
//! ozellik bize key verir ancak arabalar kısmından arabalar[ozellik] dediğimiz zaman bize value leri verir

console.log(" ");
//! for off arraylar üzerinde gezinmemizi sağlar

const meyveler= ["elme","armut","muz"]

for(let meyve of meyveler)
{
    console.log(meyve);
}
console.log(" ");
// örnek for off

const sayilar=[2,3,5,6,7]

let toplam=0;

for(let sayi of sayilar)
{
    toplam +=sayi;
    // toplam = toplam+ sayi;
}
console.log(toplam);

console.log(" ");

//! set | benzersiz değerler saklanır

const renkler = new Set();

renkler.add("mavi");

renkler.add("kırmızı");

renkler.add("mavi"); //! aynı değer 2 kere eklenemez 

console.log(renkler);

// set içinde arama

console.log(renkler.has("mavi")); //eğer varsa true döner

// ekrnaa yazdırma yöntemlerinden foreach kullanarak

renkler.forEach(renk =>
{
    console.log(renk);
}
)

console.log(" ");

//! map | anahtar değer çiftlerini saklamak için kullanılır

const ulkeler= new Map();
 
//birşey eklemek için setlemek gerekir
ulkeler.set("TR","Türkiye")
ulkeler.set("EN","İngiltere")

console.log(ulkeler);
console.log(" ");

//! ülkeler arasında arama yaptık parametre olarak aramak istediğimiz şeyin key ini verdik oda bize value sunu döndü
console.log(ulkeler.get("TR"));
console.log(ulkeler.get("EN"));
console.log(" ");

//! setler de kullanıldıgı gibi has() de kullanılabilir aynı şekilde false veya true değer döner | ancak value yi arayamayız keyi arayabiliriz value ararsak false değer alırız.

console.log(ulkeler.has("Türkiye"));




 



