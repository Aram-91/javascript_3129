const addBtnEl = document.createElement('button');
const deleteBtnEl = document.createElement('button');
const ulEl = document.createElement('ul')

addBtnEl.style.marginRight = '10px'

addBtnEl.textContent = 'Добавить элемент'
deleteBtnEl.textContent = 'Удалить'

document.body.append(ulEl, addBtnEl, deleteBtnEl)

addBtnEl.addEventListener('click', () => {
    const itemEl = document.createElement('li')
    itemEl.textContent = 'Новый элемент списка'
    ulEl.append(itemEl)
})

deleteBtnEl.addEventListener('click', () => {
    if (ulEl.lastElementChild) {
        ulEl.lastElementChild.remove()
    }
})
