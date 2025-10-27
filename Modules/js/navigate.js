
import { addLoaderEl } from './components.js'
//навигация по сраницам
async function navigate(pageName) {
    const appEl = document.getElementById('app')
    appEl.innerHTML = ''

    const loader = addLoaderEl()
    appEl.append(loader)

    if (pageName === 'storage') {
      const storage =  await import ('./storage-page.js')
      storage.default(appEl)
        loader.remove()
        return
    }
    else if (pageName === 'reg') {
      const reg =  await import('./main.js')
      reg.default(appEl)
        loader.remove()
        return
    }
}

export {
    navigate
}