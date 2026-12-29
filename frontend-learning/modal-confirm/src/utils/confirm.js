import { createApp } from 'vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import { lockScroll, unlockScroll } from './scrollLock.js'

export function confirm(message, options = {}) {
  return new Promise((resolve) => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    lockScroll()

    let finished = false
    const dialogApp = createApp(ConfirmDialog, {
      message,
      title: options.title || '操作确认',
      okText: options.okText || '确定',
      cancelText: options.cancelText || '取消',
      danger: options.danger !== false,
      onFinish(result) {
        if (finished) return
        finished = true
        unlockScroll()

        window.setTimeout(() => {
          dialogApp.unmount()
          host.remove()
          resolve(result)
        }, 240)
      },
    })

    dialogApp.mount(host)
  })
}
