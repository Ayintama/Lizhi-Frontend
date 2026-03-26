import { request } from '../utils/request'

export function loginApi(payload) {
  return request('/auth/login', {
    method: 'POST',
    body: payload
  })
}

export function registerApi(payload) {
  return request('/auth/register', {
    method: 'POST',
    body: payload
  })
}

export function getProfileApi() {
  return request('/auth/profile')
}
