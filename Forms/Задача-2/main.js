const formEl = document.querySelector('form')
const tbodyEl = document.querySelector('tbody')
const formNameEl = document.querySelectorAll('.form__input')

function addValid (name,weight,length) {

    if (name.trim() !=='' && weight > 0 && length > 0) {
        const trBodyEl = document.createElement('tr')

        const tdNameEl = document.createElement('td')
        tdNameEl.textContent = name

        const tdWeightEl = document.createElement('td')
        tdWeightEl.textContent = weight

        const tdlengthEl = document.createElement('td')
        tdlengthEl.textContent = length

        let price = (weight * length) / 10
        const tdPriceEl = document.createElement('td')
        tdPriceEl.textContent = `${price.toFixed(2)} руб `
        
        trBodyEl.append(tdNameEl,tdWeightEl,tdlengthEl,tdPriceEl)

        tbodyEl.append(trBodyEl)

        document.getElementById('product-name').value = ''
        document.getElementById('product-weight').value = ''
        document.getElementById('product-length').value = ''
    }else {
        const errorEl = document.createElement('p')
        errorEl.textContent = 'Пожалуйста введите корректные значения для веса и расстояния'
        errorEl.style.color = 'red'
        errorEl.classList.add('form__error')
        formEl.append(errorEl)
    }
}

formEl.addEventListener('submit', (e) => {
    e.preventDefault()
    document.querySelectorAll('.form__error').forEach(element => {
        element.remove()
    })

    const trBodyEl = document.createElement('tr')
    tbodyEl.append(trBodyEl)
    const name = document.getElementById('product-name').value.trim();
    const weight = document.getElementById('product-weight').value.trim();
    const length = document.getElementById('product-length').value.trim();

    addValid(name,weight,length)

})

