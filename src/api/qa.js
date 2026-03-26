import { request } from '../utils/request'

export function getFaqListApi() {
  return request('/qa/faqs')
}

export function askQuestionApi(payload) {
  return request('/qa/ask', {
    method: 'POST',
    body: payload
  })
}
