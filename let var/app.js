function deneme(){
    {
         let deneme1 = "zafer"; //!alt scope tan erişilemez
        var deneme2 ="güneş"; //! function dışından erişilemez
        const deneme3 ="zafer güneş";

    }
    //  console.log(deneme1);//!let e burdan erişilemez
    // console.log(deneme2);//! var başarılı bir şekilde çalışır
     // console.log(deneme3);//!const a aynı scop dışından başka bir yerden erişilemez

}
 console.log(deneme2);//! erişim belirleyicisi var oldugu için erişilemedi

deneme();
