function getImages(url) {
    const imgEl = document.createElement('img')
    imgEl.src = url
    imgEl.classList.add('image')
    return imgEl
}

const cat1 = getImages('img/cat1.jpg')
const cat2 = getImages('img/cat2.jpg')
const cat3 = getImages('img/cat3.jpg')
const dog1 = getImages('img/dog1.jpg')
const dog2 = getImages('img/dog2.jpg')
const dog3 = getImages('img/dog3.jpg')

const cats = [cat1,cat2,cat3]

const dogs = [dog1,dog2,dog3]
//document.body.append(...cats)

function getRandomSecond(min, max) {
    const randomTime = Math.floor(Math.random() * (max - min + 1)) + min
    return randomTime
}

function getCatsImg() {
    const loadCats = [...cats]
    return new Promise((resolve) => {
         setTimeout(() => {
    resolve(loadCats) },getRandomSecond(2, 5) * 1000);
    })
}

function getDogsImg() {
    const loadDogs = [...dogs]
    return new Promise((resolve) => {
         setTimeout(() => {
    resolve(loadDogs) },getRandomSecond(2, 5) * 1000);
    })
}

window.onload = () =>{
getCatsImg().then(catsEl => {
    document.body.prepend(...catsEl)
})

getDogsImg().then(dogsEl => {
    document.body.append(...dogsEl)
})
}