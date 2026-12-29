let lockCount = 0
let originalOverflow = ''


export function lockScroll(){
  if(lockCount === 0){
    // 记录原始的 overflow 样式
    originalOverflow = document.body.style.overflow
    // 设置 overflow 为 hidden，锁定滚动
    document.body.style.overflow = 'hidden'
  }
  lockCount += 1
}
export function unlockScroll(){
  if(lockCount === 0) return

  lockCount -= 1
  if(lockCount === 0){
    // 恢复原始的 overflow 样式
    document.body.style.overflow = originalOverflow
  }
}
