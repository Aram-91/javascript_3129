const containerEl = document.createElement('div')
const h1El = document.createElement('h1')
const btnBlokEl = document.createElement('div')
const btnAddEl = document.createElement('button')
const btnFilterEl = document.createElement('button')
const listEl = document.createElement('ul')

containerEl.classList.add('container')
h1El.classList.add('title')
btnBlokEl.classList.add('btnBlok')
btnAddEl.classList.add('btnAdd')
btnFilterEl.classList.add('btnFilter')
listEl.classList.add('list')

h1El.textContent = 'Рост учеников'
btnAddEl.textContent = 'Добавить рост'
btnFilterEl.textContent = 'Фильтровать'

btnBlokEl.append(btnAddEl,btnFilterEl)
containerEl.append(h1El,btnBlokEl,listEl)
document.body.append(containerEl)

let userHeight = [164,157,160,143,170]

function renderList(arr) {
    listEl.innerHTML = ''
    for (let i = 0; i < arr.length; i++) {
        const liEL = document.createElement('li')
        liEL.textContent = `${i + 1}) ${arr[i]}`
        listEl.append(liEL)
    }
}

renderList(userHeight)

function createFilter(arr,minHeight) {
    newArr = [];
    for (const item of arr) {
        if (item >= minHeight) {
            newArr.push(item)
        }
    }
    return newArr
}

console.log(createFilter(userHeight,160))

btnAddEl.onclick = function() {
    let adding = prompt('Введите рост ученика')
    if (adding !== null && adding.trim() !== '') {
        userHeight.push(adding)
        renderList(userHeight)
    }else {alert('Рост не введен')}
}
btnFilterEl.onclick = function() {
    const minHeightNum = prompt('Введите минимильный рост')
    if (minHeightNum !== null) {
       let result = createFilter(userHeight,minHeightNum)
        renderList(result)
    } else {
        renderList(userHeight)
    }

}