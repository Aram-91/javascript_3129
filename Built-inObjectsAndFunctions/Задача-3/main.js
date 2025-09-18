const sectionEl = document.querySelector('.prom')
const promBlokEl = document.querySelector('.prom__blok')
const promContentEl = document.createElement('div')
const inputEl = document.createElement('input')
const btnEl = document.createElement('button')
const validEl = document.createElement('p')

inputEl.type = 'text'
inputEl.placeholder = 'ПРОМОКОД'
btnEl.textContent = 'Применить'
btnEl.type = 'submit'

promContentEl.classList.add('prom__content')
inputEl.classList.add('prom__text')
btnEl.classList.add('prom__btn')
validEl.classList.add('prom__text-valid')

promContentEl.append(inputEl, btnEl)
promBlokEl.append(promContentEl)

const promocodeArr = [
    {
        promocode: 'PROM10',
        gift: "Скидка 10%"
    },
    {
        promocode: 'PROM50',
        gift: "Скидка 50%"
    },
    {
        promocode: 'GIFT',
        gift: "Подарок в корзине"
    }
]

window.addEventListener('DOMContentLoaded', function () {
    //cookie
    const cookie = getCookie()
    for (const element of promocodeArr) {
        if (cookie[element.promocode]) {
            inputEl.value = element.promocode
            inputEl.style.color = 'green'
            validEl.textContent = `Промокод применен.${element.gift}`
        }
        
        if (!promBlokEl.contains(validEl)) {
            promBlokEl.append(validEl)
        }
    }

    inputEl.addEventListener('input', function () {
        this.value = this.value.toUpperCase();
    })

    btnEl.addEventListener('click', (e) => {
        e.preventDefault()

        if (promBlokEl.contains(validEl)) {
            validEl.remove();
            inputEl.style.color = 'initial'
        }

        for (const elem of promocodeArr) {

            if (inputEl.value === elem.promocode) {
                inputEl.style.color = 'green'
                validEl.textContent = `Промокод применен.${elem.gift}`
                promBlokEl.append(validEl)
                document.cookie = `${elem.promocode}=${elem.gift}`
            }
        }

    })


})

function getCookie() {
    return document.cookie.split('; ').reduce((acc, item) => {
        const [name, value] = item.split('=')
        acc[name] = value
        return acc
    }, {})
}