import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref(JSON.parse(localStorage.getItem('litchi-user-info') || 'null'))
  const token = ref(localStorage.getItem('litchi-user-token') || '')

  const isLoggedIn = computed(() => Boolean(token.value))

  const login = (payload) => {
    userInfo.value = payload?.userInfo || { username: payload?.username || '' }
    token.value = payload?.token || `token_${Date.now()}`
    localStorage.setItem('litchi-user-info', JSON.stringify(userInfo.value))
    localStorage.setItem('litchi-user-token', token.value)
  }

  const logout = () => {
    userInfo.value = null
    token.value = ''
    localStorage.removeItem('litchi-user-info')
    localStorage.removeItem('litchi-user-token')
  }

  return {
    userInfo,
    token,
    isLoggedIn,
    login,
    logout
  }
})
