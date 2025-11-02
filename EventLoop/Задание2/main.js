function progress(time) {

    let seconds = 1
    const maxSec = 7

    let duration = time < 2 ? 2 : time;
    if (duration > maxSec) {
        duration = maxSec
    }

    const divEl = document.createElement('div')
    divEl.id = 'progress-bar'
    divEl.style.height = '20px'
    divEl.style.maxWidth = '500px'
    divEl.style.backgroundColor = 'blue'
    divEl.style.transform = `scaleX(0)`;
    divEl.style.transformOrigin = 'left';
    divEl.style.transition = `all ease ${duration}s`

    document.body.append(divEl)

    const timerEl = document.createElement('p')
    document.body.append(timerEl)

    setTimeout(() => {
        divEl.style.transform = `scaleX(1)`;
    }, 100);

    const secondCount = setInterval(() => {
        timerEl.textContent = `${seconds} c`
        seconds++

        if (seconds > maxSec || seconds > duration) {
            clearInterval(secondCount)
        }
    }, 1000);

}

window.onload = () => {
    progress(1)
}


