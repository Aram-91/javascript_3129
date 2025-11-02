//создаем рандомное время
function getRandomSecond(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min

}
const catBlok = document.getElementById('cat-blok')
const dogBlok = document.getElementById('dog-blok')

const progress = (time, progressBarId, timerId) => {

    let startSec = 1
    let maxSec = 7

    time = getRandomSecond(startSec, maxSec)
    let duration = time < 2 ? 2 : time;
    
    return new Promise((resolve) => {

        const divEl = document.createElement('div')
        divEl.id = progressBarId
        divEl.style.height = '20px'
        divEl.style.maxWidth = '500px'
        divEl.style.backgroundColor = 'blue'
        divEl.style.transform = `scaleX(0)`;
        divEl.style.transformOrigin = 'left';
        divEl.style.transition = `transform ease ${duration}s`

        if (progressBarId === 'progress__bar-cat') {
            catBlok.prepend(divEl)
            document.body.append(catBlok)
        } else if (progressBarId === 'progress__bar-dog') {
            dogBlok.prepend(divEl)
            document.body.append(dogBlok)
        }

        setTimeout(() => {
            divEl.style.transform = `scaleX(1)`;
        }, 100);
      //создаем отсчет
        const timerEl = document.createElement('p')
        timerEl.id = timerId
        document.body.append(timerEl)

        const secondCount = setInterval(() => {
            timerEl.textContent = `${startSec} с`;
            startSec++;
            if (startSec > maxSec || startSec > duration) {
                clearInterval(secondCount)
                resolve()
            }
        }, 1000);

    })
}


function getImages(url) {
    const imgEl = document.createElement('img')
    imgEl.src = url
    imgEl.classList.add('image')
    return imgEl
}

const cat1 = getImages('../Задание1/img/cat1.jpg')
const cat2 = getImages('../Задание1/img/cat2.jpg')
const cat3 = getImages('../Задание1/img/cat3.jpg')
const dog1 = getImages('../Задание1/img/dog1.jpg')
const dog2 = getImages('../Задание1/img/dog2.jpg')
const dog3 = getImages('../Задание1/img/dog3.jpg')

const cats = [cat1, cat2, cat3]
const dogs = [dog1, dog2, dog3]

//список с кошками
function getCatsImg() {
    const loadCats = [...cats]
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(loadCats)
        }, 0);
    })
}
//список с собаками
function getDogsImg() {
    const loadDogs = [...dogs]
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(loadDogs)
        }, 0);
    })
}

window.onload = async () => {

    const timeCat = getRandomSecond(1, 7)
    const timeDog = getRandomSecond(1, 7)
    // Запускаем прогресс-бар для котиков
    await progress(timeCat, 'progress__bar-cat', 'timer-cat');
    // После завершения показываем картинки котиков
    const cats = await getCatsImg()
    catBlok.prepend(...cats)

    // Запускаем прогресс-бар для собак
    await progress(timeDog, 'progress__bar-dog', 'timer-dog')

    // После завершения показываем картинки собак
    const dogs = await getDogsImg();
    dogBlok.prepend(...dogs);

}