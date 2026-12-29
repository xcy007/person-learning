<template>
  <Transition name="bm">
    <div v-if="visible" class="bm-mask" @click.self="finish(false)">
      <section
        class="bm-panel"
        style="width: 300px"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
      >
        <header class="bm-head">
          <h2>{{ title }}</h2>
        </header>
        <div class="bm-body bm-body--text">
          <p class="bm-msg">{{ message }}</p>
        </div>
        <footer class="bm-foot">
          <button 
            class="btn btn-ghost" 
            type="button" 
            @click="finish(false)"
          >
            {{ cancelText }}
          </button>
          <button
            class="btn"
            :class="danger ? 'btn-danger' : 'btn-primary'"
            type="button"
            @click="finish(true)"
          >{{ okText }}</button>
        </footer>
      </section>
    </div>
  </Transition>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

defineProps({
  message: { type: String, required: true },
  title: { type: String, default: '操作确认' },
  okText: { type: String, default: '确定' },
  cancelText: { type: String, default: '取消' },
  danger: { type: Boolean, default: true },
})

const emit = defineEmits(['finish'])
const visible = ref(false)
let finished = false

function finish(result) {
  if (finished) return
  finished = true
  visible.value = false
  emit('finish', result)
}

function onKeydown(event) {
  if (event.key === 'Escape') finish(false)
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  nextTick(() => {
    visible.value = true
  })
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
})
</script>
