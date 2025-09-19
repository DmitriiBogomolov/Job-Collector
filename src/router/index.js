import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import VacanciesView from '../views/VacanciesView.vue'
import SchedulerView from '../views/SchedulerView.vue'
import StatisticsView from '../views/StatisticsView.vue'
import AboutView from '../views/AboutView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/vacancies', name: 'vacancies', component: VacanciesView },
  { path: '/scheduler', name: 'scheduler', component: SchedulerView },
  { path: '/statistics', name: 'statistics', component: StatisticsView },
  { path: '/about', name: 'about', component: AboutView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router



