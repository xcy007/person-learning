import { createRouter, createWebHistory } from 'vue-router'
import ModalConfirm from '../views/ModalConfirm.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'modal-confirm',
      component: ModalConfirm,
    }
  ],
})

export default router
