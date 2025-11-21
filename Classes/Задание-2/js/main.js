import Delivery from "./delivery.js";
import EditDelivery from "./EditDelivery.js"

const appEl = document.getElementById('app')

export const deliveryArr = [
  // new Delivery("Ольга", "ул. Вымыслов, д. 12", 8),
  // new Delivery("Дмитрий", "ул. Задачная, д. 7", 3),
  // new Delivery("Оля", "ул. Ткачей, д. 43", 11),
  new EditDelivery("Дмитрий", "ул. Задачная, д. 7", 3, "delivered"),
  new EditDelivery("Ольга", "ул. Ткачей, д. 43", 5, "delivery"),
  new EditDelivery("Оль", "ул. Ткачей, д. 43", 7, "canceled")
];

deliveryArr.forEach((element) => {
  appEl.append(element.getElement())

})

// deliveryArr[4].addSave = 'canceled'
// deliveryArr[5].addSave = 'delivered'
