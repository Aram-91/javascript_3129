

function getLocalStorage() {
    return JSON.parse(localStorage.getItem('things')) || []
}

function addLocalStorage(thing) {
    localStorage.setItem('things', JSON.stringify(thing))
}

export {
    getLocalStorage,
    addLocalStorage
}