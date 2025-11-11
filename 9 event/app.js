//! EVENT
//! id sinden html verisine erişme
const button = document.getElementById('btn')

console.log(button); // id sinde komple tag e erişebiliriz

//!addEventListener
//! eriştiğimiz veri üzerine event lar eklememize yarar.
//! ilk parametresinde event seçilir 
//! ikinci parametrede gerçekleşecek eleman verilir
button.addEventListener('click', function(){
    alert('Tıklama işlemini gerçekleştirdiniz.')
    console.log("Tıklama işlemi başarılı");
})

// ! mouse over 

const kutu=document.getElementById('kutu');

kutu.addEventListener("mouseover", function(){
    kutu.textContent = "Üzerindeyim"
    kutu.style.backgroundColor="blue";
    kutu.style.color="white";
})

//! mouse out

kutu.addEventListener("mouseout", function(){
    kutu.textContent = "Üzerime Gel"
    kutu.style.backgroundColor="";
    kutu.style.color="";
})

//! change

const isim=document.getElementById('isim');
const sonuc=document.getElementById('sonuc');

//! isim inputuna birşeyler girildikçe
isim.addEventListener("input",function(){
    sonuc.textContent = "Merhaba " + isim.value;
})

//! submit 

const form= document.getElementById('form');

form.addEventListener("submit",function(event){
    const ad = form.elements.ad.value;
    const email = form.elements.email.value;
    alert(ad,email)

    //alakasız ama sayfanın her click oldugunda yenilenmesini engeller
    event.preventDefault();
})
//3.30