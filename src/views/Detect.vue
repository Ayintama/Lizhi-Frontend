<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { UploadFilled } from '@element-plus/icons-vue'
import { detectPestApi } from '../api/detect'

const uploadRef = ref()
const imageUrl = ref('')
const detectResult = ref(null)
const currentFile = ref(null)
const detectLoading = ref(false)

const fileList = computed(() => {
  return imageUrl.value
    ? [{ name: 'pest-image.png', url: imageUrl.value }]
    : []
})

const handleChange = (uploadFile) => {
  const rawFile = uploadFile.raw
  if (!rawFile) return

  currentFile.value = rawFile

  if (imageUrl.value) {
    URL.revokeObjectURL(imageUrl.value)
  }

  imageUrl.value = URL.createObjectURL(rawFile)
  detectResult.value = null

  nextTick(() => {
    uploadRef.value?.clearFiles()
  })
}

const createMockResults = () => [
  {
    maturityList: [
      { status: '成熟', confidence: 0.95 },
      { status: '成熟', confidence: 0.93 },
      { status: '成熟', confidence: 0.93 },
      { status: '成熟', confidence: 0.91 },
      { status: '成熟', confidence: 0.91 }
    ],
    hasPest: '是',
    pestType: '霜疫霉病',
    pestWarning: '检测到霜疫霉病',
    pestConfidence: 0.89,
    suggestion: [
      '霜疫霉病：建议选用针对性药剂并注意果园排水，降低高湿环境带来的扩散风险。',
      '成熟果：果实已成熟，请及时采收，以保持最佳口感并减少病害进一步扩散。'
    ]
  },
  {
    maturityList: [
      { status: '转色中', confidence: 0.88 },
      { status: '成熟', confidence: 0.90 },
      { status: '成熟', confidence: 0.92 },
      { status: '转色中', confidence: 0.87 }
    ],
    hasPest: '是',
    pestType: '卷叶虫',
    pestWarning: '检测到卷叶虫',
    pestConfidence: 0.86,
    suggestion: [
      '卷叶虫：建议检查卷叶内部幼虫数量，并结合田间监测开展早期处理。',
      '成熟度不均：建议分批采收，优先处理已成熟果实。'
    ]
  },
  {
    maturityList: [
      { status: '成熟', confidence: 0.94 },
      { status: '成熟', confidence: 0.92 },
      { status: '成熟', confidence: 0.90 }
    ],
    hasPest: '否',
    pestType: '未发现明显虫害',
    pestWarning: '未发现明显病虫害',
    pestConfidence: 0.93,
    suggestion: [
      '当前图像中未见明显虫害特征，建议继续保持日常观察与定期巡检。',
      '果实成熟度较高，可根据销售或采摘计划及时安排采收。'
    ]
  }
]

const handleDetect = async () => {
  if (!imageUrl.value || !currentFile.value) {
    ElMessage.warning('请先上传图片')
    return
  }

  detectLoading.value = true

  try {
    const response = await detectPestApi(currentFile.value)
    detectResult.value = response?.data || response
    ElMessage.success('识别完成')
  } catch (error) {
    const mockResults = createMockResults()
    const randomIndex = Math.floor(Math.random() * mockResults.length)
    detectResult.value = mockResults[randomIndex]
    ElMessage.warning(error.message || '后端未连接，已使用本地模拟识别')
  } finally {
    detectLoading.value = false
  }
}

onBeforeUnmount(() => {
  if (imageUrl.value) {
    URL.revokeObjectURL(imageUrl.value)
  }
})
</script>

<template>
  <div class="page-stack">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>病虫图片上传</span>
        </div>
      </template>

      <div class="detect-panel">
        <el-upload
          ref="uploadRef"
          class="upload-box"
          drag
          action="#"
          :auto-upload="false"
          :show-file-list="false"
          :multiple="false"
          accept="image/*"
          @change="handleChange"
        >
          <el-icon class="el-icon--upload">
            <UploadFilled />
          </el-icon>
          <div class="el-upload__text">将图片拖到此处，或 <em>点击上传</em></div>
          <template #tip>
            <div class="el-upload__tip">支持 jpg/png/jpeg 格式，上传后可进行模拟识别</div>
          </template>
        </el-upload>

        <div class="preview-area">
          <div v-if="imageUrl" class="preview-card">
            <img :src="imageUrl" alt="预览图片" />
          </div>
          <div v-else class="preview-placeholder">
            上传后的图片会显示在这里
          </div>
        </div>
      </div>

      <el-button type="primary" class="detect-btn" :loading="detectLoading" @click="handleDetect">开始识别</el-button>
    </el-card>

    <el-card v-if="detectResult" shadow="hover" class="result-card">
      <template #header>
        <div class="card-header">
          <span>综合识别结果</span>
        </div>
      </template>

      <div class="result-grid result-grid-3">
        <div class="result-item">
          <span>是否存在虫害</span>
          <strong>{{ detectResult.hasPest }}</strong>
        </div>
        <div class="result-item">
          <span>虫害类型</span>
          <strong>{{ detectResult.pestType }}</strong>
        </div>
        <div class="result-item">
          <span>病虫害置信度</span>
          <strong>{{ detectResult.pestConfidence }}</strong>
        </div>
      </div>
    </el-card>

    <el-card v-if="detectResult" shadow="never">
      <template #header>
        <div class="card-header">
          <span>成熟度检测结果</span>
        </div>
      </template>

      <div class="maturity-list">
        <div
          v-for="(item, index) in detectResult.maturityList"
          :key="`${item.status}-${index}`"
          class="maturity-row"
        >
          <span>状态：{{ item.status }}</span>
          <span>置信度：{{ item.confidence }}</span>
        </div>
      </div>
    </el-card>

    <el-card v-if="detectResult" shadow="never">
      <template #header>
        <div class="card-header">
          <span>病虫害检测结果</span>
        </div>
      </template>

      <div class="warning-panel">
        <el-tag :type="detectResult.hasPest === '是' ? 'danger' : 'success'" size="large">
          {{ detectResult.pestWarning }}
        </el-tag>
        <p>置信度：{{ detectResult.pestConfidence }}</p>
      </div>
    </el-card>

    <el-card v-if="detectResult" shadow="never">
      <template #header>
        <div class="card-header">
          <span>农事建议</span>
        </div>
      </template>

      <div class="advice-list">
        <div
          v-for="(item, index) in detectResult.suggestion"
          :key="index"
          class="result-item full-width"
        >
          <span>建议 {{ index + 1 }}</span>
          <p>{{ item }}</p>
        </div>
      </div>
    </el-card>

    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>当前上传记录</span>
        </div>
      </template>
      <el-upload :file-list="fileList" list-type="text" disabled />
    </el-card>
  </div>
</template>
