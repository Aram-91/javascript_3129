function addSectionEl() {
    const sectionEl = document.createElement('section')
    return sectionEl
}

function getTableElement() {
    const tableEl = document.createElement('table')
    tableEl.classList.add('storage')
    return tableEl
}

function getTheadElement() {
    const theadEl = document.createElement('thead')
    theadEl.classList.add('storage-head')
    return theadEl
}

function getTbodyElement() {
    const tbodyEl = document.createElement('tbody')
    tbodyEl.classList.add('storage-body')
    return tbodyEl
}

function getTrElement() {
    const trEl = document.createElement('tr')
    trEl.classList.add('storage-row')
    return trEl
}

function getThElement(text) {
    const thEl = document.createElement('th')
    thEl.textContent = text
    thEl.classList.add('storage-title')
    return thEl
}

function getTdElement(text) {
    const tdEl = document.createElement('td')
    tdEl.textContent = text
    tdEl.classList.add('storage-object')
    return tdEl
}

function getTitleElement(text) {
    const titleEl = document.createElement('h1')
    titleEl.textContent = text
    titleEl.classList.add('page-title')
    return titleEl
}

function getBtnElement(type, text) {
    const btnEl = document.createElement('button')
    btnEl.type = type
    btnEl.textContent = text
    // btnEl.dataset = dataset
    btnEl.classList.add('btn')
    return btnEl
}

function addForm() {
    const formEl = document.createElement('form')
    formEl.classList.add('reg-form')
    return formEl
}

function getInputEl(id = '', classList = '', type, name, placeholder = '') {
    const inputEl = document.createElement('input')
    inputEl.type = type
    inputEl.name = name
    inputEl.id = id
    inputEl.placeholder = placeholder
    inputEl.classList.add(classList)
    return inputEl
}

function addLoaderEl () {
    const loaderEl = document.createElement('div')
    loaderEl.classList.add('loader')

    for(let i = 1; i <= 3; i++) {
        const divEl = document.createElement('div')
        loaderEl.append(divEl)
    }
    return loaderEl
}

export {
    getTitleElement,
    getTableElement,
    getTheadElement,
    getTbodyElement,
    getTrElement,
    getThElement,
    getTdElement,
    addSectionEl,
    getBtnElement,
    addForm,
    getInputEl,
    addLoaderEl
}