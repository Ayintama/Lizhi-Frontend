<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { House, ChatLineRound, Camera, Picture } from '@element-plus/icons-vue'
import { useUserStore } from '../store/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const activeMenu = computed(() => route.path)

const menus = [
  { index: '/home', title: '首页', icon: House },
  { index: '/qa', title: '智能问答', icon: ChatLineRound },
  { index: '/detect', title: '病虫识别', icon: Camera },
  { index: '/gallery', title: '图片展览', icon: Picture }
]

const handleSelect = (path) => {
  router.push(path)
}

const handleLogout = async () => {
  await ElMessageBox.confirm('确认退出当前登录账号吗？', '退出提示', {
    type: 'warning'
  })

  userStore.logout()
  ElMessage.success('已退出登录')
  router.push('/login')
}
</script>

<template>
  <div class="layout-shell">
    <aside class="layout-sidebar">
      <div class="brand-box">
        <div class="brand-logo">荔</div>
        <div>
          <h2>荔枝树虫害识别系统</h2>
          <p>智慧果园病虫监测平台</p>
        </div>
      </div>

      <el-menu
        :default-active="activeMenu"
        class="layout-menu"
        router
        @select="handleSelect"
      >
        <el-menu-item
          v-for="menu in menus"
          :key="menu.index"
          :index="menu.index"
        >
          <el-icon><component :is="menu.icon" /></el-icon>
          <span>{{ menu.title }}</span>
        </el-menu-item>
      </el-menu>
    </aside>

    <section class="layout-main">
      <header class="layout-header">
        <div>
          <h1>{{ route.meta?.title || '系统页面' }}</h1>
          <p>面向荔枝种植场景的虫害识别、答疑与图像展示系统</p>
        </div>

        <div class="header-actions">
          <el-tag size="large" type="success">
            当前用户：{{ userStore.userInfo?.username || '游客' }}
          </el-tag>
          <el-button type="danger" plain @click="handleLogout">退出登录</el-button>
        </div>
      </header>

      <main class="page-container">
        <router-view />
      </main>
    </section>
  </div>
</template>
