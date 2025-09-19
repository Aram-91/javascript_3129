const sectionEl = document.querySelector('section')
const popupBlokEl = document.createElement('div')
const contentEl = document.createElement('div')
const titleEl = document.createElement('h1')
const iconEl = document.createElement('img')
const btnResetEl = document.createElement('button')

popupBlokEl.classList.add('popup__blok')
contentEl.classList.add('popup__content-text')
titleEl.classList.add('popup__content-title')
iconEl.classList.add('popup__content-svg')
btnResetEl.classList.add('popup__content-btn')

const giftArr = [
  {
    title: "Скидка 20% на первую покупку в нашем магазине!",
    icon: "img/discount.svg"
  },
  {
    title: "Скидка 10% на всё!",
    icon: "img/discount.svg"
  },
  {
    title: "Подарок при первой покупке в нашем магазине!",
    icon: "img/gift.svg"
  },
  {
    title: "Бесплатная доставка для вас!",
    icon: "img/delivery.svg"
  },
  {
    title: "Сегодня день больших скидок!",
    icon: "img/discount.svg"
  }
]

function createRandomPopup(arr) {
  let randomInd = Math.floor(Math.random() * arr.length)

  titleEl.textContent = `${arr[randomInd].title}`
  iconEl.src = arr[randomInd].icon
  iconEl.alt = 'svg картинка'
  btnResetEl.textContent = 'Отлично!'
  btnResetEl.type = 'button'
  contentEl.append(titleEl, btnResetEl)
  popupBlokEl.append(iconEl, contentEl)
  sectionEl.append(popupBlokEl)
  popupBlokEl.style.display = 'flex'

  btnResetEl.addEventListener('click', () => {
    popupBlokEl.style.display = 'none'
  })

  return randomInd
}


window.onload = function () {
  setTimeout(() => {
    createRandomPopup(giftArr)
  }, 3000);
}

// btnResetEl.addEventListener('click', () => {
//   popupBlokEl.style.display = 'none'
// })

