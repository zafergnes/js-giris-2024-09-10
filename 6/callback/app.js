
console.log("1.Log");
console.log("2.Log"); //js kodları yukardan aşağı okur
console.log("3.Log");

console.log(" ");

/*
setTimeout(() => {
    !yapılacak işlemler
}, süre(ms biçiminden));
*/ 

console.log("1.Log");

/*setTimeout(() => {                   
    console.log("2.Log");       // ! bu durumda 2.console log 3 saniye geç yazılır
}, 3000);*/

console.log("3.Log");

console.log(" ");

//!----------------------------------------------


console.log("1.Log");

function normFunc(text) {
    setTimeout(() => {
        return text;
    }, 2000);                   //!bu şekilde sonuç undefined olarak döner çünkü değişken 2 saniyeliğine boş kalır.
}

let newVal = normFunc("2.Log")

console.log(newVal); // console yazdırma sırasında değişken boş olduğu için sonuç dönmez
console.log("3.Log");
console.log("  ");
console.log(" ");

//! bu durumu yaşamamak için callback promise kullanılır!

//!                        CALLBACK

console.log("1.log");

function normFunc2(text,callback) {
    setTimeout(() => {
       callback(text); 
    }, 2000);                   
}                      

let newVal2 = normFunc2("2.Log",(newVal2) =>{
    console.log(newVal2);
})

console.log("3.Log")
console.log("  ");
console.log("  ");


