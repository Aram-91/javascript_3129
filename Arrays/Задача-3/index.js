const containerEl = document.createElement('div')
const h1El = document.createElement('h1')
const btnAddEl = document.createElement('button')
const listEl = document.createElement('ul')

containerEl.classList.add('container')
h1El.classList.add('title')
btnAddEl.classList.add('btnAdd')
listEl.classList.add('list')

h1El.textContent = 'Корзина покупателя'
btnAddEl.textContent = 'Добавить товар'

containerEl.append(h1El, btnAddEl, listEl)
document.body.append(containerEl)


let product = ['Арбуз', 'Книга', 'Кофе', 'Макароны', 'Молоко', 'Сахар', 'Яблоки']

function capitalizeFirstLetter(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

function renderList(arr) {
    listEl.innerHTML = ''
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
            }
        }
        const liEL = document.createElement('li');
        liEL.textContent = `${i + 1}) ${arr[i]}`
        listEl.append(liEL)
    }
}
renderList(product)

btnAddEl.onclick = function () {
    let newProduct = prompt('Введите название товара')
    newProduct = capitalizeFirstLetter(newProduct)
    if (newProduct === null || newProduct.trim() === '') {
        alert('Название товара не введено!')

    } else {
        product.unshift(newProduct)
        renderList(product)
    }

}