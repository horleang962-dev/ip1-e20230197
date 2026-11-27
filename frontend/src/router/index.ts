import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import LecturesView from '../views/LecturesView.vue'
import RateView from '../views/RateView.vue'
import MyLecturesView from '../views/MyLecturesView.vue'
import ResultsView from '../views/ResultsView.vue'
import NotFoundView from '../views/NotFoundView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', component: LoginView },
    { path: '/register', component: RegisterView },
    { path: '/lectures', component: LecturesView },
    { path: '/lectures/:id/rate', component: RateView },
    { path: '/teacher/lectures', component: MyLecturesView },
    { path: '/teacher/lectures/:id/results', component: ResultsView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
})

export default router
