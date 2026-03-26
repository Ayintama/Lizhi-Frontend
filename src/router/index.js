import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../store/user'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: {
      title: '登录'
    }
  },
  {
    path: '/',
    component: () => import('../views/Layout.vue'),
    redirect: '/home',
    meta: {
      requiresAuth: true
    },
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('../views/Home.vue'),
        meta: {
          title: '首页',
          requiresAuth: true
        }
      },
      {
        path: 'qa',
        name: 'QA',
        component: () => import('../views/QA.vue'),
        meta: {
          title: '智能问答',
          requiresAuth: true
        }
      },
      {
        path: 'detect',
        name: 'Detect',
        component: () => import('../views/Detect.vue'),
        meta: {
          title: '病虫识别',
          requiresAuth: true
        }
      },
      {
        path: 'gallery',
        name: 'Gallery',
        component: () => import('../views/Gallery.vue'),
        meta: {
          title: '图片展览',
          requiresAuth: true
        }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()

  if (to.meta?.requiresAuth && !userStore.isLoggedIn) {
    next('/login')
    return
  }

  if (to.path === '/login' && userStore.isLoggedIn) {
    next('/home')
    return
  }

  document.title = `${to.meta?.title || '页面'} - 荔枝树虫害识别系统`
  next()
})

export default router
