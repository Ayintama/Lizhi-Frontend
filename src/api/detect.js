import { request } from '../utils/request'

export function detectPestApi(file) {
  const formData = new FormData()
  formData.append('image', file)

  return request('/detect/pest', {
    method: 'POST',
    body: formData
  })
}
