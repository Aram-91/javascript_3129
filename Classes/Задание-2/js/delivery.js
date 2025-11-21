
export default class Delivery {

    constructor(name, address, length) {
        this.name = name
        this.address = address
        this.length = length
    }

    getElement() {
        this.listEl = document.createElement('div')
        this.listEl.classList.add('list')

        this.nameContent = this.getBlokEl()
        this.addressContent = this.getBlokEl()
        this.lengthContent = this.getBlokEl()

        this.titleNameEl = this.getTitleNameEl('Имя')
        this.titleAddressEl = this.getTitleNameEl('Адрес')
        this.titleLengthEl = this.getTitleNameEl('Расстояние')

        this.nameEl = this.getValueEl(this.name)
        this.addressEl = this.getValueEl(this.address)
        this.lengthEl = this.getValueEl(`${this.length} км`)

        this.addEditBtn = this.getButtonAdd('button','list__edit-btn','Изменить')

        this.nameContent.append(this.titleNameEl, this.nameEl)
        this.addressContent.append(this.titleAddressEl, this.addressEl)
        this.lengthContent.append(this.titleLengthEl, this.lengthEl)
        this.listEl.append(this.addEditBtn,this.nameContent, this.addressContent, this.lengthContent)

        return this.listEl
    }

    getBlokEl() {
        this.blokContentEl = document.createElement('div')
        this.blokContentEl.classList.add('list__content')
        return this.blokContentEl
    }

    getTitleNameEl(text) {
        this.titleEl = document.createElement('span')
        this.titleEl.classList.add('list__title-name')
        this.titleEl.textContent = text
        return this.titleEl
    }

    getValueEl(text) {
        this.descEl = document.createElement('strong')
        this.descEl.classList.add('list__name')
        this.descEl.textContent = text
        return this.descEl
    }

    getButtonAdd(type,className,text) {
        const btnEl = document.createElement('button')
        btnEl.classList.add(className)
        btnEl.textContent = text
        btnEl.type = type
        return btnEl
    }
}
