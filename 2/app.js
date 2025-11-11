let meyveler1 = ["elma","armut","karpuz"]

let filtsonuc1 =meyveler1.find(meyve => meyve == "elma")

console.log(filtsonuc1)


let meyveler = ["elma","armut","karpuz"]

let filtsonuc =meyveler.filter(meyve => meyve == "elma")

console.log(filtsonuc)

console.log("find  ve filter ın farkı find değeri string olarak döner filter arrey olarak")

console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!")

let sayilar =[1,2,3,4,5,6]

let filtsayi = sayilar.filter(sayi => sayi % 2 === 0)

console.log(filtsayi)


// !  "map"  methodu arreyin tüm elemanlarını elden geçirerek istediğim iişlemi yaptırmamızı sağlar 
// örnek olarak sayilar arreyin tüm indexlerini 2 ile çarptık
let map = sayilar.map(sayi => sayi * 2)

console.log(map)

//! "reduce" bir arreydeki indexlerin toplamını almaya yarar reduce methodumuza iki paremetre ekleyerek bunların toplanmasını sağlarız sondaki 0 ise değişkenin 0 dan başlayarak toplama işlemi yapmasını sağlar
let reduce = sayilar.reduce((acc,sayi) => acc+sayi , 0 )

console.log(reduce)


// ! bir arraydeki tüm verilere bakar istediğin şartı sağlayan tek bir veri bile varsa "true" olarak dönüş yapar örnek olarak sayilar arreyindeki verilerden ikiye bölümünden 0 kalan olan varmı dediğimizde bize true sonucunu dönüyor  !true değer dönmesi için bir değerin olumlu dönüş yapması yeterli !
let some = sayilar.some(sayi=> sayi % 2 === 0 )
console.log(some)

console.log("  ");


let ciftsayilar =[ 2, 4 ,6  , 8, 12]
//! every methodu some methodunun yaptıgına istinadan tüm indexlerin olumlu dönüş yapması sonucunda "true " değeri döner
let every = ciftsayilar.every(sayi=> sayi % 2 === 0 )
console.log(every)

console.log(" ");
 

//! forEach() bir arreyin tüm elemanlarını sırasıyla çekmemize yarar örnek olarak çektiğimiz elemanları console ' a verdik map() methodu ile farkı map methodu çektiğimiz elemanlarda işlem yapmamıza olanak sağlar.
ciftsayilar.forEach(sayi=> console.log(sayi))

console.log("  ");


//! sort() methodu arrey elemanlarını sırayla çekmemize yarar.
//! iki paremetre gireriz. ilk paremetreden ikinci paremetre çıkarılsa küçükten büyüğe sıralar ikinci paremetreden ilk paremtreyi çıkarırsan büyükten küçüğe sonuç verir
console.log(ciftsayilar.sort((a,b) => a-b));
console.log(ciftsayilar.sort((a,b) => b-a));

console.log("  ");

let isimler = ["enes" , "mert" , "erdem"]
//! reverse()  methodu arreydeki elemanları tam tersi çekmemize yarar
//! yani son indexten başlayarak ilk index e doğru verileri çeker!
console.log(isimler.reverse());

console.log("  ");










