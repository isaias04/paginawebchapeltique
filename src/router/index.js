import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Inicio.vue'
import Nosotros from '../views/Nosotros.vue'
import Mision from '../views/Mision.vue'
import Horarios from '../views/Horarios.vue'
import Servicios from '../views/Servicios.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/nosotros', component: Nosotros },
  { path: '/mision', component: Mision },
  { path: '/horarios', component: Horarios },
  { path: '/servicios', component: Servicios }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router