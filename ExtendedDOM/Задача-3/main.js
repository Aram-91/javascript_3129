const listEl = document.querySelector('.sort')
const btnUpEl = document.querySelector('.sort__btn-up')
const btnDownEl = document.querySelector('.sort__btn-down')

btnUpEl.style.marginRight = '5px';

document.body.append(listEl, btnUpEl, btnDownEl)

let price = [100, 500, 250, 750, 300];

function renderPrice(arr) {
    listEl.innerHTML = ''
    arr.forEach((li) => {
        let itemEl = document.createElement('li')
        itemEl.textContent = li
        listEl.append(itemEl)
    });
}
renderPrice(price)

function createSortUp(arr) {
    arr.sort((a, b) => {
        return a - b
    })
}

function createSortDown(arr) {
    arr.sort((a, b) => {
        return b - a
    })
}

btnUpEl.addEventListener('click', () => {
    createSortUp(price)
    renderPrice(price)
})

btnDownEl.addEventListener('click', () => {
    createSortDown(price)
    renderPrice(price)
})