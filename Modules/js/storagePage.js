import * as components from './components.js'
import * as regComponent from './main.js'
import * as sortComponent from './sort.js'
import * as LSComponent from './localStorage.js'
import { navigate } from './navigate.js'

//создание страницы таблицы
export  default function createStoragePage(containerEl) {
    const sectionEl = components.addSectionEl()
    const titleEl = components.getTitleElement('Склад')
    const btnStorEl = components.getBtnElement('button', 'Добавить запись')
    const tableEl = components.getTableElement()
    const theadEl = components.getTheadElement()
    const tbodyEl = components.getTbodyElement()
    const trEl = components.getTrElement()
    const thNameEl = components.getThElement('Название')
    const thStandEl = components.getThElement('Полка')
    const thWeightEl = components.getThElement('Вес')
    const thDateEl = components.getThElement('Время хранения')
    sectionEl.classList.add('storage-page')

    thNameEl.dataset.sort = 'name'
    thStandEl.dataset.sort = 'stand'
    thWeightEl.dataset.sort = 'weight'
    thDateEl.dataset.sort = 'date'

    LSComponent.getLocalStorage()

    btnStorEl.addEventListener('click', (e) => {
        e.preventDefault()
        navigate('reg')
    })


    theadEl.addEventListener('click',(e) => {
        if (e.target.classList.contains('storage-title')) {
            const sortName = e.target.dataset.sort;
            sortComponent.addSort(sortName);
           regComponent.renderTable(tbodyEl)
        }
    });


    trEl.append(thNameEl, thStandEl, thWeightEl, thDateEl)
    theadEl.append(trEl)
    tableEl.append(theadEl, tbodyEl)
    sectionEl.append(titleEl, btnStorEl, tableEl)
    containerEl.append(sectionEl)

    regComponent.renderTable(tbodyEl)


} 
 navigate('storage')

