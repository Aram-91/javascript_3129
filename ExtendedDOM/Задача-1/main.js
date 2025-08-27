const blokImgEl = document.querySelector('.img-blok')
const imgBlokEl = document.querySelectorAll('.img-blok__cat')
const blokEl = document.querySelector('.big-blok')
blokEl.style.maxWidth = '100%';
blokEl.style.height = 'auto';

imgBlokEl.forEach((img) => {
    img.addEventListener('click', () => {
        let bigImgEl = document.createElement('img');
        if (bigImgEl) {
            blokEl.innerHTML = ''
            blokEl.append(bigImgEl);
        }
        bigImgEl.src = img.src;
    })
})


