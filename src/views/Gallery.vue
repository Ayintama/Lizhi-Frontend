<script setup>
import { onMounted, ref } from 'vue'
import { getGalleryListApi } from '../api/gallery'

const previewVisible = ref(false)
const previewImage = ref('')

const defaultGalleryList = [
  {
    title: '荔枝蝽样本图',
    url: '/images/gallery-1.svg'
  },
  {
    title: '荔枝叶片受害图',
    url: '/images/gallery-2.svg'
  },
  {
    title: '果园监测场景',
    url: '/images/gallery-3.svg'
  },
  {
    title: '卷叶虫危害表现',
    url: '/images/gallery-4.svg'
  },
  {
    title: '枝叶近景样本',
    url: '/images/gallery-5.svg'
  },
  {
    title: '荔枝园图像采集',
    url: '/images/gallery-6.svg'
  }
]

const galleryList = ref(defaultGalleryList)

const handlePreview = (url) => {
  previewImage.value = url
  previewVisible.value = true
}

const loadGallery = async () => {
  try {
    const response = await getGalleryListApi()
    galleryList.value = response?.data || response || defaultGalleryList
  } catch (error) {
    galleryList.value = defaultGalleryList
  }
}

onMounted(() => {
  loadGallery()
})
</script>

<template>
  <div class="page-stack">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>图片展览</span>
        </div>
      </template>

      <div class="gallery-grid">
        <div
          v-for="item in galleryList"
          :key="item.title"
          class="gallery-item"
          @click="handlePreview(item.url)"
        >
          <img :src="item.url" :alt="item.title" />
          <div class="gallery-mask">
            <h4>{{ item.title }}</h4>
            <span>点击放大预览</span>
          </div>
        </div>
      </div>
    </el-card>

    <el-dialog v-model="previewVisible" title="图片预览" width="720px">
      <img :src="previewImage" alt="预览大图" class="dialog-preview-image" />
    </el-dialog>
  </div>
</template>
