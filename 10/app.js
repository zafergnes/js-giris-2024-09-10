function addElement(){
    let ul= document.getElementById('list');
    const node= document.createElement('li');
    const text = document.createTextNode('3');
    node.appendChild(text); // tag e veri eklemek |appendChild
    ul.appendChild(node);
}


// id sinden attributes lere erişme
const nodeImage = document.getElementById('image').attributes

let text ="";

for(let i = 0; i < nodeImage.length; i++)
{
     text += nodeImage[i].name + " = " + nodeImage[i].value + "<br>";
}

document.getElementById('imagep').innerHTML = text;


//! body içerisindeki tüm child lara erişir
const list=document.body.childNodes; 
//document.body; olarakta komple kod olarak verir
//document.body.children; olarakta sadece tag leri  verir

let veri ="";

console.log(list);


// veriye id sinden erişip veri ekleme
const classimg = document.getElementById('imagep').classList.add("classimg")
// veriye id sinden erişip veri ekleme
const classimgr = document.getElementById('imagep').classList.remove("classimg")

// attirbutes arama
const body=document.body.hasAttributes();
console.log(body);
