import { request } from '../utils/request'

export function getGalleryListApi() {
  return request('/gallery/list')
}
