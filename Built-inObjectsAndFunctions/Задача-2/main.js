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

const promocodeObj = {
    promocode: "PROM50",
    gift: "Скидка 50%"
}

window.addEventListener('DOMContentLoaded', function () {
         //cookie
     const cookie = getCookie()
    if (cookie[promocodeObj.promocode]) {
        inputEl.value = promocodeObj.promocode
        inputEl.style.color = 'green'
        validEl.textContent = `Промокод применен.${promocodeObj.gift}`
    }
    if (!promBlokEl.contains(validEl)) {
        promBlokEl.append(validEl)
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

        if (inputEl.value === promocodeObj.promocode) {
            inputEl.style.color = 'green'
            validEl.textContent = `Промокод применен.${promocodeObj.gift}`
            promBlokEl.append(validEl)
            document.cookie = `${promocodeObj.promocode}=${promocodeObj.gift}`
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

// promocodeArr.forEach((elem,index) => {
//     console.log( elem.promocode,elem.gift);
// })

