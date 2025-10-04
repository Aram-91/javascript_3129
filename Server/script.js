async function serverGetFilms() {
  let response = await fetch('https://sb-film.skillbox.cc/films', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      email: "ovikdevil@gmail.com",
    },
  })
  let data = await response.json()
  return data
}

async function serverDeleteFilm(id) {
  let response = await fetch('https://sb-film.skillbox.cc/films/' + id, {
    method: 'DELETE',
    headers: { email: "ovikdevil@gmail.com" }
  })
  let data = await response.json()
  return data
}

async function serverAddFilm(obj) {
  let response = await fetch('https://sb-film.skillbox.cc/films', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      email: "ovikdevil@gmail.com",
    },
    body: JSON.stringify(obj),
  })
  let data = await response.json()
  return data
}

const validate = new window.JustValidate('#film-form');
validate.addField('#title',
  [
    {
      rule: 'required',
      errorMessage: 'Название фильма не заполнено',
    },
  ])
validate.addField('#genre',
  [
    {
      rule: 'required',
      errorMessage: 'Название жанра не заполнено',
    },
  ])
validate.addField('#releaseYear',
  [
    {
      rule: 'required',
      errorMessage: 'год создания фильма не заполнено',
    },
    {
      rule: 'number',
      errorMessage: 'введите цифры',
    },
  ])

const titleEl = document.getElementById("title");
const genreEl = document.getElementById("genre");
const releaseYearEl = document.getElementById("releaseYear");
const isWatchedEl = document.getElementById("isWatched");
let isWatchedFilter = 'all';

const selectEl = document.querySelector('#filter-film')
const formFilterEl = document.querySelector('.form-filter')
const filterNameInpEl = document.querySelector('#filter-name')
const filterGenreInpEl = document.querySelector('#filter-genre')
const filterYearInpEl = document.querySelector('#filter-year')



function handleFormSubmit(e) {
  e.preventDefault();
  const title = titleEl.value.trim()
  const genre = genreEl.value.trim()
  const releaseYear = releaseYearEl.value.trim()
  const isWatched = isWatchedEl.checked

  const film = {
    title: title,
    genre: genre,
    releaseYear: releaseYear,
    isWatched: isWatched,
  };

  validate.validate().then((isValid) => {
    if (isValid) {
      if (!title.trim() ||
        !genre.trim() ||
        !releaseYear.trim() ||
        isNaN(Number(releaseYear.trim()))) {
        return
      }
      renderTable()
      addFilm(film);
      document.getElementById("film-form").reset()
    }
  })
}

async function addFilm(film) {
  await serverAddFilm(film)
  renderTable();
}

function getFilterFilms(films, title, genre, releaseYear, isWatched) {
  return films.filter(film => {
    const filtTitle = title !== '' ? film.title.toLowerCase().includes(title.toLowerCase()) : true;
    const filtGenre = genre !== '' ? film.genre.toLowerCase().includes(genre.toLowerCase()) : true;
    const filtYear = releaseYear ? String(film.releaseYear) === releaseYear : true;
    const filtWatched = (isWatched !== 'all') ? (film.isWatched === (isWatched === 'yes')) : true;
    return filtTitle && filtGenre && filtYear && filtWatched
  })
}

formFilterEl.addEventListener('submit', (e) => {
  e.preventDefault()
  renderTable()
})
filterNameInpEl.addEventListener('input', () => {
  renderTable()
})
filterGenreInpEl.addEventListener('input', () => {
  renderTable()
})
filterYearInpEl.addEventListener('input', () => {
  renderTable()
})
selectEl.addEventListener('change', function () {
  if (this.value === 'all') {
    isWatchedFilter = 'all'
  }
  else if (this.value === 'yes') {
    isWatchedFilter = 'yes'
  }
  else if (this.value === 'no') {
    isWatchedFilter = 'no'
  }
  renderTable()
})

//удаление всех фильмов
document.querySelector('.delete').addEventListener('click', async () => {
  await fetch("https://sb-film.skillbox.cc/films", {
    method: "DELETE",
    headers: {
      email: "ovikdevil@gmail.com",
    }
  })
  renderTable()
})


async function renderTable() {
  // const films = JSON.parse(localStorage.getItem("films")) || [];
  const films = await serverGetFilms();

  // const title = titleEl.value.trim()
  // const genre = genreEl.value.trim()
  // const releaseYear = releaseYearEl.value.trim()
  const title = filterNameInpEl.value.trim()
  const genre = filterGenreInpEl.value.trim()
  const releaseYear = filterYearInpEl.value.trim()
  const isWatched = isWatchedFilter

   let filterFilms = getFilterFilms(films, title, genre, releaseYear, isWatched)

  const filmTableBody = document.getElementById("film-tbody");

  // Clear table body first
  filmTableBody.innerHTML = "";

  // Then add new rows
  filterFilms.forEach((film, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${film.title}</td>
      <td>${film.genre}</td>
      <td>${film.releaseYear}</td>
      <td>${film.isWatched ? "Да" : "Нет"}</td>
      <td><button class=" delete delete-btn" data-id="${film.id}">Удалить</button></td>
    `;
    filmTableBody.appendChild(row);
  });


  filmTableBody.querySelectorAll('.delete-btn').forEach((button) => {
    button.addEventListener('click', async (e) => {
      const filmId = e.target.getAttribute('data-id')
      await serverDeleteFilm(filmId)
      renderTable()

    })
  })

}

document
  .getElementById("film-form")
  .addEventListener("submit", handleFormSubmit);

// Display films on load
renderTable();
