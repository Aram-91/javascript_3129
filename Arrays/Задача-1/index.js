const containerEl = document.createElement('div')
const h1El = document.createElement('h1')
const btnBlokEl = document.createElement('div')
const listEl = document.createElement('ul')
const bookAddBtnEl = document.createElement('button')
const searchBtnEl = document.createElement('button')

containerEl.classList.add('container')
h1El.classList.add('title')
listEl.classList.add('bookList')
btnBlokEl.classList.add('btnBlok')
bookAddBtnEl.classList.add('addBtn', 'btn')
searchBtnEl.classList.add('searchBtn', 'btn')

h1El.textContent = "Домашняя библиотека"
bookAddBtnEl.textContent = 'Добавить книгу'
searchBtnEl.textContent = 'Найти'

btnBlokEl.append(bookAddBtnEl, searchBtnEl)
containerEl.append(h1El, btnBlokEl, listEl)
document.body.append(containerEl)

const books = ['Мастер и Маргарита', 'Гарри Потер', 'За пропастью во лжи', 'Властелин колец', 'Дюна', 'Отцы и дети']

function renderList(arr) {
    listEl.innerHTML = ''
    for (let i = 0; i < arr.length; i++) {
        let itemEl = document.createElement('li')
        itemEl.textContent = `${[i + 1]}) ${arr[i]}`
        listEl.append(itemEl)
    }

}

renderList(books)

function createFilter(arr, search) {
    let res = -1
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === search) {
            res = i
            break
        }
    }
    return res
}

bookAddBtnEl.onclick = function () {
    let bookName = prompt('Введите название книги')
    bookName = capitalizeFirstLetter(bookName)
    if (bookName !== null && bookName.trim() !== '') {
        
        books.push(bookName)
        renderList(books)
    }
    else {
        alert('Название книги не введено!')
    }
}

searchBtnEl.onclick = function () {

    let booksearch = prompt('Введите название книги для поиска')
    let nameSearch = createFilter(books, booksearch)
    if (nameSearch > -1) {
        let allItem = document.querySelectorAll('li')
        for (let i = 0; i < allItem.length; i++) {
            allItem[i].style.backgroundColor = ''
            allItem[i].style.width = ''
        }
        allItem[nameSearch].style.cssText = 'background-color: yellow; width: fit-content'
    }
    else {
        alert('Книга не найдена')
    }
}

function capitalizeFirstLetter(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}




