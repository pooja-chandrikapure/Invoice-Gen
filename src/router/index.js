import { createRouter, createWebHistory } from 'vue-router'
import Landing from '../pages/Landing.vue'
import CreateInvoice from '../pages/CreateInvoice.vue'
import EditInvoice from '../pages/EditInvoice.vue'
import History from '../pages/History.vue'

const routes = [
  { path: '/', name: 'Landing', component: Landing },
  { path: '/create', name: 'CreateInvoice', component: CreateInvoice },
  { path: '/edit/:id', name: 'EditInvoice', component: EditInvoice, props: true },
  { path: '/history', name: 'History', component: History },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
