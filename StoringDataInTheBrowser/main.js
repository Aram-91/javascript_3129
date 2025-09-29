window.addEventListener('DOMContentLoaded', () => {

    const validate = new window.JustValidate('.form');
    validate.addField('#film-name',
        [
            {
                rule: 'required',
                errorMessage: 'Название фильма не заполнено',
            },
        ])
    validate.addField('#genre-name',
        [
            {
                rule: 'required',
                errorMessage: 'Название жанра не заполнено',
            },
        ])
    validate.addField('#year',
        [
            {
                rule: 'required',
                errorMessage: 'год создания фильма не заполнено',
            },
        ])


    let activeEditIndex = null

    const form = document.querySelector('.form');
    const formBtn = document.querySelector('.form__btn')
    const nameInput = document.querySelector('.form__film-value');
    const genreInput = document.querySelector('.form__genre-value');
    const yearInput = document.querySelector('.form__year-value');
    const checkInput = document.querySelector('.form__checked');
    const tbodyEl = document.querySelector('.table__body');
    const selectSort = document.querySelector('select');
    const sortBtn = document.querySelector('.btn-sort');

    const updateBtn = document.createElement('button')
    updateBtn.textContent = 'Обновить'
    updateBtn.style.display = 'none'
    updateBtn.type = 'submit'

    const cancelEdit = document.createElement('button')
    cancelEdit.textContent = 'Отменить редактирование'
    cancelEdit.style.display = 'none'
    cancelEdit.type = 'button'
    form.append(updateBtn, cancelEdit)

    function getLocalStorageFilm() {
        return JSON.parse(localStorage.getItem('films')) || []
    }

    function setLocalStorageFilm(film) {
        localStorage.setItem('films', JSON.stringify(film))

    }

    function resetForm() {
        form.reset()
        activeEditIndex = null
        updateBtn.style.display = 'none'
        cancelEdit.style.display = 'none'
    }

    function handleEditClick(e) {
        const index = e.target.getAttribute('data-index')
        const getFilms = getLocalStorageFilm()
        const film = getFilms[index]

        if (film) {
            nameInput.value = film.name
            genreInput.value = film.genre
            yearInput.value = film.year
            checkInput.checked = film.check

            activeEditIndex = index

            updateBtn.style.display = '';
            cancelBtn.style.display = '';
        }
    }

    cancelEdit.addEventListener('click', () => {
        resetForm()
    })

    form.addEventListener('submit', (e) => {
        e.preventDefault()

        const films = getLocalStorageFilm()

        validate.validate().then((isValid) => {
            if (isValid) {
                if (!nameInput.value.trim() || !genreInput.value.trim() || !yearInput.value.trim()) {
                    return
                }

            }

            const filmValue = {
                name: nameInput.value.trim(),
                genre: genreInput.value.trim(),
                year: yearInput.value.trim(),
                check: checkInput.checked
            }

            if (activeEditIndex !== null) {
                films[activeEditIndex] = filmValue
            }
            else {
                films.push(filmValue)
                form.reset()
            }

            setLocalStorageFilm(films)
            renderTable()

            activeEditIndex = null

        })


    })

    function renderTable() {
        const films = getLocalStorageFilm()
        tbodyEl.innerHTML = ''

        films.forEach((film, index) => {
            const trEl = document.createElement('tr')
            trEl.innerHTML = `
                             <td>${film.name}</td>
                             <td>${film.genre}</td>
                             <td>${film.year}</td>
                             <td>${film.check ? "Да" : "Нет"}</td>
                             <td>
                             <button class="edit-btn" data-index="${index}">Редактировать</button>
                             <button class="delete-btn" data-index="${index}">Удалить</button>
                             </td>`
            tbodyEl.append(trEl)
        });


        tbodyEl.querySelectorAll('.edit-btn').forEach(edit => {
            edit.addEventListener('click', handleEditClick)
        })

        tbodyEl.querySelectorAll('.delete-btn').forEach(delet => {
            delet.addEventListener('click', e => {
                const index = e.target.getAttribute('data-index');
                const films = getLocalStorageFilm()
                films.splice(index, 1)
                setLocalStorageFilm(films)
                renderTable()
            })

        })

    }

    sortBtn.addEventListener('click', () => {
        const films = getLocalStorageFilm()
        const select = selectSort.value

        switch (select) {
            case 'year': films.sort((a, b) => a.year - b.year)
                break;
            case 'name': films.sort((a, b) => {
                if (a.name > b.name) return 1
                if (a.name < b.name) return -1
                return 0
            })
                break;
            case 'genre': films.sort((a, b) => {
                if (a.genre > b.genre) return 1
                if (a.genre < b.genre) return -1
                return 0
            })
                break;

            default:
                break;
        }
        setLocalStorageFilm(films)
        renderTable()
    })

    renderTable()
})

