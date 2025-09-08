
const titleEl = document.createElement('h1')
const formEl = document.createElement('form')

const labelNameEl = document.createElement('label')
const inpNameEl = document.createElement('input')

const labelMailEl = document.createElement('label')
const inpMailEl = document.createElement('input')

const labelGenderEl = document.createElement('label')
const radioMaleEl = document.createElement('input')
const textMaleEl = document.createElement('span')
const radioFamaleEl = document.createElement('input')
const textFamaleEl = document.createElement('span')

const labelRangeEl = document.createElement('label')
const inpRangeEl = document.createElement('input')
const outRangeEl = document.createElement('output')

const labelHobbyEl = document.createElement('label')
//const checkContent = document.createElement('div')
const checkSportBlokEl = document.createElement('div')
const checkMusicBlokEl = document.createElement('div')
const checkTravelBlokEl = document.createElement('div')
const checkMuvieBlokEl = document.createElement('div')
const checkSportEl = document.createElement('input')
const checkMusicEl = document.createElement('input')
const checkTravelEl = document.createElement('input')
const checkMovieEl = document.createElement('input')
const textSportEl = document.createElement('span')
const textMusicEl = document.createElement('span')
const textTravelEl = document.createElement('span')
const textMovieEl = document.createElement('span')

const labelTextEl = document.createElement('label')
const textareaEl = document.createElement('textarea')

const buttonEl = document.createElement('button')

const resContainer = document.createElement('div');
//const resCheckedEl = document.createElement('p')

//const resChecked = document.querySelectorAll('.form__checked')

formEl.classList.add('form')
formEl.setAttribute('action', '#')
inpNameEl.classList.add('form__name')
inpMailEl.classList.add('form__mail')
radioMaleEl.classList.add('form__radio')
radioFamaleEl.classList.add('form__radio')
checkSportEl.classList.add('form__checked')
checkMusicEl.classList.add('form__checked')
checkTravelEl.classList.add('form__checked')
checkMovieEl.classList.add('form__checked')
textareaEl.classList.add('form__textarea')
buttonEl.classList.add('form__btn')


buttonEl.type = 'submit'

inpNameEl.type = 'text'
inpNameEl.id = 'userName'
inpNameEl.name = 'userName'
inpNameEl.required = true

inpMailEl.type = 'email'
inpMailEl.id = 'userMail'
inpMailEl.name = 'usermail'
inpMailEl.required = true

radioMaleEl.type = 'radio'
radioMaleEl.name = 'gender'
radioMaleEl.value = 'Мужской'
radioFamaleEl.type = 'radio'
radioFamaleEl.name = 'gender'
radioFamaleEl.value = 'Женский'

inpRangeEl.type = 'range'
inpRangeEl.name = 'range'
inpRangeEl.min = '0'
inpRangeEl.max = '10'
inpRangeEl.step = '1'


checkSportEl.type = 'checkbox'
checkSportEl.id = 'sport'
checkSportEl.name = 'sport'
checkSportEl.value = 'Спорт'
checkMusicEl.type = 'checkbox'
checkMusicEl.name = 'music'
checkMusicEl.id = 'music'
checkMusicEl.value = 'Музыка'
checkTravelEl.type = 'checkbox'
checkTravelEl.name = 'travel'
checkTravelEl.id = 'travel'
checkTravelEl.value = 'Путешествия'
checkMovieEl.type = 'checkbox'
checkMovieEl.name = 'movie'
checkMovieEl.id = 'movie'
checkMovieEl.value = 'Кино'


titleEl.textContent = 'Форма опроса'
labelNameEl.textContent = 'Имя пользователя:'
labelMailEl.textContent = 'Email:'
labelGenderEl.textContent = 'Пол:'
textMaleEl.textContent = 'Мужской'
textFamaleEl.textContent = 'Женский'
labelRangeEl.textContent = 'Оценка сервиса:'
labelHobbyEl.textContent = 'Интересы пользователя:'
textSportEl.textContent = 'Спорт'
textMusicEl.textContent = 'Музыка'
textTravelEl.textContent = 'Путешествия'
textMovieEl.textContent = 'Кино'
labelTextEl.textContent = 'Дополнительные комментарии:'
buttonEl.textContent = 'Oтправить'


labelNameEl.append(inpNameEl)

labelMailEl.append(inpMailEl)

labelGenderEl.append(
    radioMaleEl, textMaleEl,
    radioFamaleEl, textFamaleEl)

labelRangeEl.append(inpRangeEl)

checkSportBlokEl.append(checkSportEl, textSportEl)
checkMusicBlokEl.append(checkMusicEl, textMusicEl)
checkTravelBlokEl.append(checkTravelEl, textTravelEl)
checkMuvieBlokEl.append(checkMovieEl, textMovieEl)

//   checkContent.append(checkSportBlokEl, checkMusicBlokEl, checkTravelBlokEl, checkMuvieBlokEl)
labelHobbyEl.append(checkSportBlokEl, checkMusicBlokEl, checkTravelBlokEl, checkMuvieBlokEl)

//labelHobbyEl.append(checkContent)

labelTextEl.append(textareaEl)

formEl.append(
    labelNameEl,
    labelMailEl,
    labelGenderEl,
    labelRangeEl,
    labelHobbyEl,
    labelTextEl,
    buttonEl
)
document.body.append(titleEl, formEl)

function renderElem(arr) {
    let newArr = []
    arr.forEach(element => {
        if (element.checked) {
            newArr.push(element.value)
        }
    });
    return newArr
}


formEl.addEventListener('submit', function (e) {
    e.preventDefault()
    resContainer.innerHTML = ''

    const resTitleEl = document.createElement('h2')
    resTitleEl.textContent = 'Результаты опроса:'

    const nameValueEl = document.createElement('p');
    if (inpNameEl.value) {
        nameValueEl.textContent = `Имя пользователя: ${inpNameEl.value}`
    }

    const emailValueEl = document.createElement('p')
    if (inpMailEl.value) {
        emailValueEl.textContent = `Email: ${inpMailEl.value}`
    }

    const resRadio = document.querySelectorAll('.form__radio')
    const genderRes = renderElem(resRadio)
    const resRadioEl = document.createElement('p')
    resRadioEl.textContent = `Пол: ${genderRes}`


    const outputTextEl = document.createElement('p')
    outputTextEl.textContent = `Оценка сервиса: ${inpRangeEl.value}`


    const resChecked = document.querySelectorAll('.form__checked')
    const hobbies = renderElem(resChecked)
    const hobbiesEl = document.createElement('p')
    hobbiesEl.textContent = `Интересы пользователя: ${hobbies.join(',')}`

    const textCommentEl = document.createElement('p')
    textareaEl.value ? textCommentEl.textContent = `Дополнительные комментарии: ${textareaEl.value}` : textCommentEl.textContent = `Дополнительные комментарии: `

    resContainer.append(resTitleEl, nameValueEl, emailValueEl, resRadioEl, outputTextEl, hobbiesEl,textCommentEl)
    document.body.append(resContainer)
})
