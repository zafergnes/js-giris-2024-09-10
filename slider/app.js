let currentIndex = 0;

const slider = document.querySelector('.slider');

const prevBtn= document.getElementById('prevBtn');
const nextBtn= document.getElementById('nextBtn');

const images = slider.querySelectorAll('img');

const imageCount = images.length;

prevBtn.addEventListener("click",showPrevImage)
nextBtn.addEventListener("click",showNextImage)

function showPrevImage(){
    currentIndex = (currentIndex - 1 + imageCount) % imageCount;
    updateSlider();
}

function showNextImage(){
    currentIndex = (currentIndex + 1) % imageCount;
    updateSlider();
}   

function updateSlider(){
    const slideWidth = 1000;
    const offset = -currentIndex * slideWidth;
    slider.style.transform = `translateX(${offset}px)`
}
updateSlider();
let i = 0;

if(currentIndex ==0)
setTimeout(() =>{
    nextBtn.click();
},2000)
if(currentIndex ==1)
    setTimeout(() =>{
        nextBtn.click();
    },2000)
    if(currentIndex ==2)
        setTimeout(() =>{
            nextBtn.click();
        },2000)
