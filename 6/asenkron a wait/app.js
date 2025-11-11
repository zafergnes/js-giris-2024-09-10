//! asenkron a wait

const fetchData = async() => {
    let response = await fetch("http://jsonplaceholder.typicode.com/posts/1")
    let data = await response.json();
    return data
}
 //! fonction' u async türüne çevirmez isek veya verileri çekerken veya verileri json yapısına dönüştürürken 'await' kullanmaz isek hata alırız.

fetchData()
.then((data) => console.log(data))