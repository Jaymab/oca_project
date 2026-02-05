import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../pages/Dashboard.vue'

const routes = [
  { path: '/', name: 'dashboard', component: Dashboard },
  // other pages can be added here
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router