<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '../store/user'
import { loginApi, registerApi } from '../api/auth'

const router = useRouter()
const userStore = useUserStore()
const activeTab = ref('login')
const loginLoading = ref(false)
const registerLoading = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const registerForm = reactive({
  username: '',
  password: '',
  confirmPassword: ''
})

const handleLogin = async () => {
  if (!loginForm.username || !loginForm.password) {
    ElMessage.warning('请输入完整的用户名和密码')
    return
  }

  loginLoading.value = true

  try {
    const response = await loginApi({
      username: loginForm.username,
      password: loginForm.password
    })

    userStore.login({
      token: response?.data?.token || response?.token,
      userInfo: response?.data?.userInfo || response?.userInfo || { username: loginForm.username }
    })
    ElMessage.success('登录成功')
    router.push('/home')
  } catch (error) {
    userStore.login({ username: loginForm.username })
    ElMessage.warning(error.message || '后端未连接，已使用本地模拟登录')
    router.push('/home')
  } finally {
    loginLoading.value = false
  }
}

const handleRegister = async () => {
  if (!registerForm.username || !registerForm.password || !registerForm.confirmPassword) {
    ElMessage.warning('请填写完整的注册信息')
    return
  }

  if (registerForm.password !== registerForm.confirmPassword) {
    ElMessage.error('两次输入的密码不一致')
    return
  }

  registerLoading.value = true

  try {
    await registerApi({
      username: registerForm.username,
      password: registerForm.password,
      confirmPassword: registerForm.confirmPassword
    })
    ElMessage.success('注册成功，请使用新账号登录')
  } catch (error) {
    ElMessage.warning(error.message || '后端未连接，当前为本地模拟注册')
  } finally {
    loginForm.username = registerForm.username
    loginForm.password = registerForm.password
    activeTab.value = 'login'
    registerLoading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-hero">
      <div class="hero-badge">Litchi Pest AI</div>
      <h1>荔枝树虫害识别系统</h1>
      <p>
        融合病虫识别、图像展示与智能问答，帮助果园管理者更高效地进行荔枝树健康监测。
      </p>

      <div class="hero-points">
        <div class="point-item">
          <span>智能识别</span>
          <small>上传叶片或果实图像，快速获得模拟诊断结果</small>
        </div>
        <div class="point-item">
          <span>知识问答</span>
          <small>覆盖常见荔枝树虫害问题与防治建议</small>
        </div>
        <div class="point-item">
          <span>图像展览</span>
          <small>查看虫害样本图，辅助日常识别与培训</small>
        </div>
      </div>
    </div>

    <div class="login-card">
      <div class="form-title">
        <h2>欢迎使用</h2>
        <p>请输入账号信息以进入系统</p>
      </div>

      <el-tabs v-model="activeTab" stretch>
        <el-tab-pane label="登录" name="login">
          <el-form label-position="top">
            <el-form-item label="用户名">
              <el-input v-model="loginForm.username" placeholder="请输入用户名" />
            </el-form-item>
            <el-form-item label="密码">
              <el-input
                v-model="loginForm.password"
                type="password"
                show-password
                placeholder="请输入密码"
              />
            </el-form-item>
            <el-button type="primary" class="submit-btn" :loading="loginLoading" @click="handleLogin">登录</el-button>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="注册" name="register">
          <el-form label-position="top">
            <el-form-item label="用户名">
              <el-input v-model="registerForm.username" placeholder="请输入用户名" />
            </el-form-item>
            <el-form-item label="密码">
              <el-input
                v-model="registerForm.password"
                type="password"
                show-password
                placeholder="请输入密码"
              />
            </el-form-item>
            <el-form-item label="确认密码">
              <el-input
                v-model="registerForm.confirmPassword"
                type="password"
                show-password
                placeholder="请再次输入密码"
              />
            </el-form-item>
            <el-button type="success" class="submit-btn" :loading="registerLoading" @click="handleRegister">注册</el-button>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>
