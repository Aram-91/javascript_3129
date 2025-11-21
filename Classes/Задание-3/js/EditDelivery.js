import Delivery from "./delivery.js";
import { deliveryArr } from "./main.js";

export default class EditDelivery extends Delivery {

    constructor(name, address, length, delivery) {
        super(name, address, length)
        this.delivery = delivery

        this._addOption = delivery;
        this.addSave = this._addOption;

    }

    getElement() {
        const element = super.getElement()

        this.createFormEdit();

        this.addEditBtn.addEventListener('click', () => {
            this.modalWindow.style.display = 'flex';
            this.editNameEl.value = this.name
            this.editAddressEl.value = this.address
            this.editLengthEl.value = Number(this.length)
            this.editSelectEl.value = this.delivery
        })

        this.saveEditBtnEl.addEventListener('click', () => {

            this.name = this.editNameEl.value
            this.address = this.editAddressEl.value
            this.length = Number(this.editLengthEl.value)
            this.delivery = this.editSelectEl.value

            if (this.name) { this.nameEl.textContent = this.name }
            if (this.address) { this.addressEl.textContent = this.address }
            if (this.length) { this.lengthEl.textContent = `${this.length} км` }
            this.addSave = this.editSelectEl.value

            const totalDistanceStr = this.constructor.getTotalDistance(deliveryArr);
            document.querySelector('.list__distance').textContent = totalDistanceStr;

            this.modalWindow.style.display = 'none';
        })

        this.modalWindow.addEventListener('click', (e) => {
            if (e.target === this.modalWindow) {
                this.modalWindow.style.display = 'none';
            }
        })
        return element
    }

    createFormEdit() {

        this.saveEditBtnEl = super.getButtonAdd()
        this.modalWindow = document.createElement('div')
        this.modalWindow.classList.add('modal')
        this.modalWindow.style.display = 'none'

        this.editFormEl = document.createElement('form')
        this.editFormEl.classList.add('edit-form')
        this.editNameEl = this.getInputEdit('text', 'name', 'Имя')
        this.editAddressEl = this.getInputEdit('text', 'address', 'Адрес')
        this.editLengthEl = this.getInputEdit('number', 'length', 'Расстояние')
        this.editSelectEl = this.getSelectEdit()
        this.optionDeliveryEl = this.getOptionEdit('delivery', 'Доставляется')
        this.optionDeliveredEl = this.getOptionEdit('delivered', 'Доставлен')
        this.optionCanceledEl = this.getOptionEdit('canceled', 'Отменен')

        this.saveEditBtnEl = this.getButtonAdd('button', 'btn', 'Сохранить')

        this.editSelectEl.append(
            this.optionDeliveryEl,
            this.optionDeliveredEl,
            this.optionCanceledEl)

        //  this.editSelectEl.value = this.delivery
        this.addSave = this.delivery;

        this.editFormEl.append(
            this.editNameEl,
            this.editAddressEl,
            this.editLengthEl,
            this.editSelectEl,
            this.saveEditBtnEl
        )

        this.modalWindow.append(this.editFormEl)
        document.body.append(this.modalWindow)

        return this.modalWindow
    }

    updateDisplay() {
        if (this.name) this.name.textContent = this.name;
        if (this._addressEl) this._addressEl.textContent = this.address;
        if (this._lengthEl) this._lengthEl.textContent = this.length;
    }

    getInputEdit(type, name, placeholder) {
        this.inpEditEl = document.createElement('input')
        this.inpEditEl.classList.add('edit-form__content')
        this.inpEditEl.type = type
        this.inpEditEl.name = name
        this.inpEditEl.placeholder = placeholder
        return this.inpEditEl
    }

    getSelectEdit() {
        this.selectEdit = document.createElement('select')
        this.selectEdit.classList.add('edit-form__select')
        this.selectEdit.name = 'delivery'
        this.selectEdit.id = 'edit-delivery'
        return this.selectEdit
    }

    getOptionEdit(value, text) {
        this.optionEdit = document.createElement('option')
        this.optionEdit.classList.add('edit-form__option')
        this.optionEdit.value = value
        this.optionEdit.textContent = text
        return this.optionEdit
    }

    static getTotalDistance(delivArr) {

        let totalLength = 0
        delivArr.forEach(element => {
            if (typeof element.length === 'number' && element.addSave !== 'canceled') {
                totalLength += element.length
            }
        });
        return `${totalLength} км`
    }

    set addSave(value) {
        this._addOption = value

        if (this.listEl) {
            this.listEl.classList.remove('list--delivered', 'list--canceled')


            if (this._addOption === 'delivered') {
                this.listEl.classList.add('list--delivered')
            }
            else if (this._addOption === 'canceled') {
                this.listEl.classList.add('list--canceled')
            }
        }

    }

    get addSave() {
        return this._addOption
    }

}
