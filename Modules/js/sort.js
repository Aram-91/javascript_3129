import * as regComponent from './main.js'
import * as tableComponent from './components.js'
import * as LSComponent from './localStorage.js'

 function addSort(headName) {

    const things = LSComponent.getLocalStorage()

    switch (headName) {
        case 'name': things.sort((a, b) => {
            if (a.name > b.name) return 1
            if (a.name < b.name) return -1
            return 0
        })
            break;
        case 'stand': things.sort((a, b) => {
            if (a.stand > b.stand) return 1
            if (a.stand < b.stand) return -1
            return 0
        })
            break;
        case 'weight': things.sort((a, b) => a.weight - b.weight)
            break;
        case 'date': things.sort((a, b) => {
            const dateA = new Date(a.date)
            const dateB = new Date(b.date)
            return dateA - dateB
        })
            break;

        default:
            break;
    }

    LSComponent.addLocalStorage(things)
    regComponent.renderTable(tableComponent.tbodyEl)

}

export {
    addSort
}