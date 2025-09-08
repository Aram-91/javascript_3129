const inpEl = document.querySelector('.card-form__text') 
const selectEl = document.querySelector('.card-form__color')
const cardEl = document.querySelector('.card')

inpEl.addEventListener('input', () => {
    let cardText = inpEl.value.trim()

    if(cardText !== '') {
        cardEl.textContent = cardText
    }
    else {
        cardEl.textContent = ''
    }
})

inpEl.addEventListener('focus', () => {
    inpEl.classList.add('card-form--focus')
})

inpEl.addEventListener('blur', () => {
    inpEl.classList.remove('card-form--focus')
})

selectEl.addEventListener('change', () => {
    if (selectEl.value.trim() === 'Красный цвет') {
        cardEl.style.backgroundColor = "red"
    }
    else if(selectEl.value.trim() === 'Синий цвет') {
        cardEl.style.backgroundColor = "blue"
    }
    else if(selectEl.value.trim() === 'Зеленый цвет') {
        cardEl.style.backgroundColor = "green"
    }
    else {cardEl.style.backgroundColor = 'transparent'}
    // selectEl.value.trim() === 'Красный цвет'?
    //  cardEl.style.backgroundColor = "red" : cardEl.style.backgroundColor = 'transparent'

    //      selectEl.value.trim() === 'Синий цвет'?
    //  cardEl.style.backgroundColor = "blue" : cardEl.style.backgroundColor = 'transparent'
})