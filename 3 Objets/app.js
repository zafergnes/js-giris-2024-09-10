//!                                     OBJELER

/* object 
 const obj= {  //! şeklinde kullanılır
    key:value
}

*/
const featured = {
    name:"ram",
    class:"10"
}

console.log(featured.name); //! dot notation(nokta notasyonu) şeklinde kullanımı
console.log(featured["name"]);//! bracket notation(parentez notasyonu) şeklinde kullanımı

//! nested(iç içe geçmiş) objeler
const featured1 = {
    name:"ram",
    class:"10",
    marks :{
        ad:"zafer",
        soyad:"gunes",
    }
}
console.log(featured1.marks.ad);

console.log(" ");

//! object içinde fonksiyon
const featured2 = {
    name:"ram",
    class:"10",
    func:function(){
        console.log("object içinde çalışan fonksiyon");
    }
}
featured2.func();

console.log("  ");


// ! object veri ekleme 
//! object in ismiyle eriştiğimiz noktadan sonrasında gireceğimiz veri eğer object te varsa onu çekebilir veya güncelleyebilir eğer yoksa object' imize veri ekleyebiliriz
let student = {}
student.name="JS"
console.log(student);

console.log("  ");

//! constracter function

//* kullanım 1
function Person() {
    this.name="JS",
    this.val=15
}

const person = new Person()

console.log(person);
console.log(person.name);

console.log(" ");

//* kullanım 2
//!önemli
function Person2(name,val){
    this.name=name,
    this.val=val
}                                           //!
const person2 = new Person2("C#",30)
console.log(person2);

console.log("   ");

//! object içine objectadi.key yerine aşşağıdaki yöntem sayesinde key yazılarak çekilebilir
const {name , val} = person2;

console.log(name)
// ||
console.log(val);

console.log(" ");


//! iki object' birleştirme (!spread operatör!)

var defaults= {thema: "light", fontSize:14}
var userSet ={fontSize:17} //*fontSize key i iki objedede oldugu için en son girilmiş olanı aldı

 //! ...="... sonrasına yazılacak objectin verilerini alır soldaki değişkene yükler"

 // !?! eğerki iki arraydede aynı key den varsa en sondaki key'in value'sını alır
var comObj ={...defaults,...userSet}

console.log(comObj);

//İterasyon, tekrarlanan işlemlerin belirli bir plan veya hedef doğrultusunda gerçekleştirilmesidir.

var person3 ={name:"veli",age:40}
for(var key in person3){
    console.log(key, person2[key]);
}


//! boş bir object ' e veri girmek !defineProperty()!
var person4 ={}
Object.defineProperty(person4,"age",{
    value: 30,
    writable:false,
    //! defineProperty ' nin özellikleri writable(değiştilebilirmi):false
    configurable:false
    //! bir başka özellik !configurable(silinemez ve yapılandılıramaz.)!

    //! bu özellikler objet sınıfının defineProperty methoduna aittir.

    //* sonuç olarak person4 object imize key'i age olan bir değişken girdik değerini 30 yapıp değiştirilmesini , silinmesini ve yapılandırmasını kapalı bir duruma getirdik bu sayede age key'imiz dokunulmaz bir hal aldı

})
console.log(person4);

console.log("  ");


function deneme(){
    {
         let deneme1 = "zafer"; //!alt scope tan erişilemez
        var deneme2 ="güneş"; //! function dışından erişilemez
        const deneme3 ="zafer güneş";

    }
    // console.log(deneme1);//!let e burdan erişilemez
    // console.log(deneme2);//! var başarılı bir şekilde çalışır
    // console.log(deneme3);//!const a aynı scop dışından başka bir yerden erişilemez

}
// console.log(deneme2);//! erişim belirleyicisi var oldugu için erişilemedi

deneme();

console.log(" ");














