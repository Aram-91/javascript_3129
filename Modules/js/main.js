import * as components from './components.js'
import * as storageComponent from './storagePage.js'
import * as LSComponent from './localStorage.js'
import { navigate } from './navigate.js'

//создание страницы регистрации предметов
export default function createRegPage(containerEl) {
    const sectionEl = components.addSectionEl()
    const titleEl = components.getTitleElement('Добавить запись')
    const formEl = components.addForm()

    const inpNameEl = components.getInputEl('reg-name', 'reg-input', 'text', 'name', 'Название')
    const inpStandEl = components.getInputEl('reg-stand', 'reg-input', 'text', 'stand', 'Полка')
    const inpWeightEl = components.getInputEl('reg-weight', 'reg-input', 'number', 'weight', 'Вес')
    const inpDateEl = components.getInputEl('reg-date', 'reg-input', 'date', 'date', '')
    const btnRegEl = components.getBtnElement('submit', 'Добавить запись')

    sectionEl.classList.add('registration')

    formEl.append(
        inpNameEl,
        inpStandEl,
        inpWeightEl,
        inpDateEl,
        btnRegEl)
    sectionEl.append(titleEl, formEl)
    containerEl.append(sectionEl)

 // валидация формы
    const validate = new window.JustValidate('.reg-form');
    validate.addField('#reg-name', [{ rule: 'required', errorMessage: 'Название не заполнено', }])
    validate.addField('#reg-stand', [{ rule: 'required', errorMessage: 'Название полки не заполнено', }])
    validate.addField('#reg-weight', [{ rule: 'required', errorMessage: 'вес не заполнен', }])
    validate.addField('#reg-date', [{ rule: 'required', errorMessage: 'Дата не заполнена', }])


    //функция отправки формы
    formEl.addEventListener('submit', async (e) => {
        e.preventDefault()


        await validate.validate()
        if (!inpNameEl.value.trim() || !inpStandEl.value.trim() || !inpWeightEl.value.trim() || !inpDateEl.value.trim()) {
            return
        }

        const things =  LSComponent.getLocalStorage()

        const name = inpNameEl.value.charAt(0).toUpperCase() + inpNameEl.value.slice(1).trim()
        const stand = inpStandEl.value.charAt(0).toUpperCase() + inpNameEl.value.slice(1).trim().trim()
        const weight = inpWeightEl.value.trim()
        const date = inpDateEl.value.trim()

        const newThing = {
            name,
            stand,
            weight,
            date
        }

        things.push(newThing)
        LSComponent.addLocalStorage(things)
        renderTable(components.tbodyEl)
        formEl.reset()
        navigate('storage')
    })

}

//функция обновления таблицы
async function renderTable(tbodyEl) {
    const things = LSComponent.getLocalStorage()

    if (tbodyEl) {

        tbodyEl.innerHTML = ''
    }

    things.forEach((thing, index) => {
        const tr = components.getTrElement()
        const tdName = components.getTdElement(thing.name)
        const tdStand = components.getTdElement(thing.stand)
        const tdWeight = components.getTdElement(thing.weight)
        const tdDate = components.getTdElement(thing.date)
        const deleteBtn =components.getBtnElement('button', 'Удалить')
        deleteBtn.dataset.index = index

        tdDate.classList.add('storage-object--delete')
        deleteBtn.classList.add('btn--delete')

        deleteBtn.addEventListener('click',async () => {
            const things = LSComponent.getLocalStorage()
            things.splice(index, 1)
            LSComponent.addLocalStorage(things)
            renderTable(tbodyEl)

        })

        tdDate.append(deleteBtn)
        tr.append(tdName, tdStand, tdWeight, tdDate)
        if (tbodyEl) {
            tbodyEl.append(tr)
        }
    });

}
 renderTable(components.tbodyEl)



export {
    // navigate,
    renderTable
}