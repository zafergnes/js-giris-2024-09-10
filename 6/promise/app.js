

//!                       PROMİSE

console.log("1.Log");


const promiseFunc = (text) => { 
    return new Promise((resolve,reject) => { //! resolve(çözümle) , reject(reddet)
        let control = true;
        setTimeout(() => {
            if (control) {
                resolve(text);  //control true ise resolve et 
            }
            else{
                reject(new Error("Hatalı İşlem"))
                // control false ise recejt et hata oluştur
            }
        }, 1000);
    })
}

promiseFunc("2.Log") //! bu durumdayken undefined sonucuda dönmez log yazımızda dönmez

.then((pr) => console.log(pr)) //! promise'den resolve dönerse  ekrana bastır

.catch((err) => console.log(err))//! promise'den reject dönerse hatayı bastır.

console.log("3.Log");



const promiseFunc2 = (text) => { 
    return new Promise((resolve,reject) => { //! resolve(çözümle) , reject(reddet)
        let control = true;
        setTimeout(() => {
            if (control) {
                resolve(text);  //control true ise resolve et 
            }
            else{
                reject(new Error("Hatalı İşlem"))
                // control false ise recejt et hata oluştur
            }
        }, 1000);
    })
}

promiseFunc2("4.Log")
.then((pr) => console.log(pr))
.catch((err) => console.log(err))


//! Promise.all SAYFAMIZ İÇERİSİNDE BİR ÇOK SAYIDA PROMİSE VARSA HEPSİNE TEK TEK .then, .catch YAPILARINI UYGULAMAK ZORUNDA DEĞİLİZ.

Promise.all([
    promiseFunc("5.Log"),promiseFunc2("6.Log")
])
.then((pr) => console.log(pr))
.catch((err) => console.log(err))


