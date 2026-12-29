<template>
  <Teleport to="body">
    <Transition name="bm">
      <div v-if="modelValue" class="bm-mask" @click.self="onCancel">
        <section
          class="bm-panel"
          :style="{ width }"
          role="dialog"
          aria-modal="true"
          :aria-label="title"
        >
          <header class="bm-head">
            <h2>{{ title }}</h2>
            <button v-if="closable" class="bm-x" type="button" title="关闭" @click="onCancel">×</button>
          </header>

          <div class="bm-body">
            <slot>这里可以写默认内容，父组件不传时显示</slot>
          </div>

          <footer class="bm-foot">
            <slot name="footer">
              <button class="btn btn-ghost" type="button" @click="onCancel">取消</button>
              <button class="btn btn-primary" type="button" @click="onConfirm">确定</button>
            </slot>
          </footer>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { onBeforeUnmount, watch } from 'vue'
import { lockScroll, unlockScroll } from '../utils/scrollLock.js'

const props = defineProps({
    modelValue: { type: Boolean, default: false },
    title: { type: String, default: '提示' },
    width: { type: String, default: '340px' },
    closable: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue','confirm','cancel'])


let scrollLocked = false


function onCancel() {
  emit('update:modelValue', false)
  emit('cancel')
}

function onConfirm() {
  emit('confirm')
  emit('update:modelValue', false)
}

function onKeydown(event){
    if(event.key==='Escape'){
        onCancel()
    }
}


watch(
    //侦听当前组件的 modelValue 属性，来决定是否锁定滚动条
  () => props.modelValue,
  (open) => {//当弹窗打开或者关闭时，锁定或者解锁滚动条
    if(open && !scrollLocked){
        scrollLocked = true
        lockScroll()
        document.addEventListener('keydown',onKeydown)
    }else if(!open && scrollLocked){
        scrollLocked = false
        unlockScroll()
        document.removeEventListener('keydown',onKeydown)
    }
  },
  { immediate: true },
)

// 组件卸载时，确保滚动条解锁，避免页面滚动被锁定
onBeforeUnmount(()=>{
    document.removeEventListener('keydown',onKeydown)
    if(scrollLocked) unlockScroll()
})

</script>