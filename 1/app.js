
console.log("İlk Konsol Gösterimi");
console.log("İkinci Konsol Gösterimi");


//  ! alert("Bu bir uyarı");
document.write("Bu yazı 'Document Write' ile yazdırıldı");


// ! Html sayfamdaki id den  yararlanarak veriyi çektim ve içeriğini değiştirdim.
document.getElementById('js').innerHTML ="değişim"; 


// ! Değişkenler

// const  , let  ,   var

// ! const= Değiştirelemeyen değişkenler 
// 
let x=5; // number
var y=10;  // number
let z="zafer"; // string
let bool=true; // boolen ifade

console.log(x+y ,"let ve var toplamı");

console.log(z , "'String ifadenin kullanımı'"); 

console.log(bool, "'Boolen ifadenin kullanımı'");  

let type="Enes";
console.log(typeof type , type ,"::'typeof' methodu değişkenin veri tipini görmemizi sağlar");
console.log("   ");

let sayi1=30;
let sayi2=20;

let toplam= sayi1 + sayi2;
let carpma= sayi1 * sayi2;
let cikarma = sayi1-sayi2;
let bolme= sayi1/sayi2;
let kalan= sayi1%sayi2;

console.log("   ");
console.log("Birinci Sayımız : " , sayi1);
console.log("İkinci Sayımız : ", sayi2);
console.log("   ");

console.log("Sayıların Toplamı  :", toplam);
console.log("Sayıların Çarpımı : " , carpma);
console.log("Sayıların Farkı : " , cikarma);
console.log("Sayıların Bölümü  :" , bolme);
console.log("Sayıların Bölümünden Kalan :" , kalan);

console.log("   ");
console.log("   ");

// ! boolen kullanım örneği

let orsayi1=10;
let orsayi2=20;
let orsayi3="10";
let orsayi4=10;
 // !  Eğer 3 "===" eşittirli bir ifade kullanılırsa değişkenlerin tiplerininde eşit olmasına dikkat eder..
 
 // ! Eğer 2 "==" eşittirli bir ifade kullanılırsa değişkenlerin tiplerine dikkat etmez!

let esitmi= orsayi1===orsayi2;
// let esitmi= orsayi1 == orsayi2;
// let esitmi= orsayi1 == orsayi2;
// let esitmi= orsayi1 <= orsayi2>;
// let esitmi= orsayi1 => orsayi2;
// let esitmi= orsayi1 < orsayi2>;
// let esitmi= orsayi1 > orsayi2;
// let esitmi= orsayi1 != orsayi2;



let esitmi2=orsayi3==orsayi4;


//orsayi1 ile orsayi2 birbirine eşit ise değer true döner
console.log(esitmi);

if(esitmi===true)
{
    console.log("Sayılar birbirine eşit");
}
else{
    console.log("Sayılar birbirine eşit değil");
}

if(esitmi2===true)
    {
        console.log("Sayılar birbirine eşit");
    }
    else{
        console.log("Sayılar birbirine eşit değil");
    }

    console.log("    ")
console.log("    ")


 // ! "|| " veya kullanımında değişkenlerden herhangi birinin true olması sonucu true yapabilir 
 // ! "&&" ve kullanımında değerin true olması için her iki değişkeninde true olması lazım
let a=true;
let b=false;

let vesonuc= a&&b;
let veyasonuc=a||b;

console.log("A'nın değeri :", a)
console.log("B'nin değeri : " , b)
console.log("  ")
console.log("Ve kullanımında sonuç  : " , vesonuc)
console.log("Veya kullanımında sonuc : " ,veyasonuc)

console.log("    ")
console.log("    ")

let number1=10;
let snumber="11";

console.log(typeof number1 , number1 ,"number1");
console.log(typeof snumber , snumber , "snumber");

console.log("string bir değer ile number bir değerin toplamı" , number1 + snumber);console.log("    ")




// ! Değişken convert etmek 

// ! Number() methodu ile string bir ifadedeki sayısal veriyi number verisine dönüştürebiliriz.
console.log("String değeri number'a dönüştürdükten sonra toplama" ,  number1+ Number(snumber)  );

console.log("    ")
console.log("    ")


//! toString() methodu ile diğer dillerde olduğu gibi string dışında olan bir değeri string türüne çevirebilirz.
let csayi1=5;
let csayi2="5";

toString(csayi1);
console.log(csayi1+csayi2);

console.log("    ")
console.log("    ")


let name= "zafer";
let surname="güneş";
let age=20;


//! Obje
let info={
    name : "zafer",
    surname:"güneş",
    age : 20
}

console.log("obje : ", info);


let array = [
    {
        name: "Merve",
        surname :"Güneş",
        age :20

    },
    {
        name: "Zafer",
        surname :"Güneş",
        age :20

    }
]

//!

console.log("Array'ı tamamen console verirsek :",array);
console.log("  ")

//!

console.log("Array'ın içinden 0'nci indexteki verilereri alırsak: ",array[0]);

//!

console.log("  ")
console.log("Array'in içinden 2. indexteki objeyi almak istersek :", array[1]);
console.log("  ")

//!

console.log("Array'in içindeki 0. indexten herhangi bir veri çekmek istersek :", array[0].name);

console.log("Array'in içindeki 0. indexten herhangi bir veri çekmek istersek :", array[0].surname);

console.log("Array'in içindeki 0. indexten herhangi bir veri çekmek istersek :", array[0].age);

console.log("  ")

console.log("Array'in içindeki 1. indexten herhangi bir veri çekmek istersek :", array[1].name);

console.log("Array'in içindeki 1. indexten herhangi bir veri çekmek istersek :", array[1].surname);

console.log("Array'in içindeki 1. indexten herhangi bir veri çekmek istersek :", array[1].age);

console.log("  ")

// ! FONKSİYONLAR 

function firstFunc(){
    console.log("zafer");
}

firstFunc();

const Func = () => {
    console.log("güneş")
}

Func();

console.log("  ")

//! PARAMETRİ ALAN FONKSİYONLAR



const sum= (num1,num2)=> {
    console.log(num1,"+",num2 ,"=" ,num1+num2)
    let result = num1+num2;
    return result
}
let sayi11=20;
let sayi12=30;
sum(sayi11, sayi12)

let res=sum(sayi1,sayi2)
console.log(res)

console.log("  ")

//call , apply, bind

//! call   this
function hello(){
    //this
    console.log(this.name + this.val)
}

let obj ={name:"zafer", val:"20"}
hello.call(obj)

console.log("  ")
 //! apply ile array gönderilir!
function sum2(a,b){
    return a+b
}

let arg = [3,5];
let ress = sum2.apply(null, arg)
console.log(ress);

//! this ' in değerini değiştirmek için kullanılan yapı 

console.log("  ")

//! METHOD ÖRNEKLERİ
//! string methodları

let names="Canım Karım";

//uzunluk
console.log(names,"kaç harfli :",names.length);

console.log(" ")


//TÜM KAREKTERLERİ BÜYÜK HARFE ÇEVİRME
console.log(names.toUpperCase())

console.log(" ")


//TÜM KAREKTERLERİ KÜÇÜK HARFE ÇEVİRME
console.log(names.toLowerCase())

console.log(" ")


//verilen veriye göre string ifadede arama yapar buna göre bir index numarası döndürür
console.log(names.indexOf("Canım"))
console.log(names.lastIndexOf("Karım"))

console.log(" ")


// kesme işlemini başlayacağı index numarası ve keseceği yerin sonu olan index numarası verilir kesme işlemi yapar
//Canım kelimesinde Can ifadesini çıkarttı
console.log(names.slice(0,3))
console.log(names.slice(2,7))

console.log(" ")


//slice' tan farkı negatif indexleri değerleri veremez.
console.log(names.substring(0,3)
)

console.log(" ")


//İlk paremetrede değiştirilecek veri girilir 
//İkinci paremetrede yeni veri girilir.
console.log(names.replace("Canım" , "Bal"))

console.log(" ")


//Paremetre olarak girilen girdiyi string ifadenin içinde arar bulursa string ifadeyi ikiye böler ve array haline getirir.
console.log(names.split(" "))

console.log(" ")

//String ifadenin başındaki ve sonundaki boşlukları atar
let trim="       canım           karım           ";
console.log(trim) 
console.log("trim() sayesinde sondaki ve baştakı boşluklar gider")
console.log(trim.trim())
console.log(" ")



// verilen paremetreye göre metinden index numarasına göre veri getirir.
console.log(names.charAt(0))

console.log(" ")

let meyveler=["elme","armut"]
//push arreyin sonuna bi eleman daha eklememizi sağlar
meyveler.push("muz")
console.log(meyveler)


//arreyin son index indeki veriyi siler
meyveler.pop()

//arreyin başına veri eklemememizi sağlar
meyveler.unshift("portakal")

//arreyin ilk indexini siler
meyveler.shift()

//iki arreyi birleştirme

let meyveler1 =["elma", "armut"]
let meyveler2=["muz","ananas"]

//concat başına ve sonuna gelen arreyleri birleştirir.
let birlestir = meyveler1.concat(meyveler2)
console.log(birlestir)

console.log(birlestir.slice(1,3))

console.log(birlestir.splice(1,3))


//filter array i filtreler ve girdiğimiz veriyi bulursa index numarası ve bilgileriyle getirir.
let filt = meyveler1.filter(meyve=>meyve=="elma")
console.log(filt)

//find arama işlemini yapar ama aramasını istediğim şeyi bulursa bunu string halinde bize verir.
let find = meyveler1.find(meyve=>meyve=="elma")
console.log(filt)




