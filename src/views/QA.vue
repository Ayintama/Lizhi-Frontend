<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { askQuestionApi, getFaqListApi } from '../api/qa'

const activeQuestion = ref('')
const userQuestion = ref('')
const aiAnswer = ref('请输入你的问题，系统将根据预设规则返回模拟答案。')
const askLoading = ref(false)

const defaultFaqList = [
  {
    question: '荔枝蝽有哪些明显特征？',
    answer: '荔枝蝽通常会吸食嫩梢、嫩叶和幼果汁液，导致叶片萎蔫、果实发育不良，虫体多呈褐色或黄褐色。'
  },
  {
    question: '卷叶虫危害后叶片会怎样？',
    answer: '卷叶虫常将叶片卷起藏身取食，受害叶片会出现卷曲、缺刻和生长受阻的情况。'
  },
  {
    question: '虫害高发期需要重点观察哪些部位？',
    answer: '建议重点观察新梢、嫩叶、花穗及幼果，这些部位更容易在虫害早期表现出异常。'
  }
]

const faqList = ref(defaultFaqList)

const answerRules = [
  {
    keywords: ['荔枝蝽', '臭虫'],
    answer: '根据知识库模拟判断：你提到的问题可能与荔枝蝽有关，建议重点检查嫩梢和幼果是否有刺吸痕迹。'
  },
  {
    keywords: ['卷叶虫', '卷叶'],
    answer: '根据知识库模拟判断：这类症状与卷叶虫较为接近，可查看叶片是否卷曲并伴随啃食孔洞。'
  },
  {
    keywords: ['防治', '怎么办', '处理'],
    answer: '建议结合人工清除、诱捕监测和规范用药进行综合防治，并优先在虫害早期处理。'
  }
]

const showAnswer = (item) => {
  activeQuestion.value = item.question
  aiAnswer.value = item.answer
}

const handleAsk = async () => {
  if (!userQuestion.value.trim()) {
    ElMessage.warning('请输入问题内容')
    return
  }

  const question = userQuestion.value.trim()
  askLoading.value = true

  try {
    const response = await askQuestionApi({ question })
    aiAnswer.value = response?.data?.answer || response?.answer || '后端已响应，但未返回标准答案字段。'
  } catch (error) {
    const matched = answerRules.find((rule) => rule.keywords.some((keyword) => question.includes(keyword)))
    aiAnswer.value = matched
      ? matched.answer
      : '系统模拟回答：建议补充虫体特征、受害部位和发生时间，以便更准确地判断虫害类型。'
    ElMessage.warning(error.message || '后端未连接，已使用本地模拟问答')
  } finally {
    askLoading.value = false
  }
}

const loadFaqs = async () => {
  try {
    const response = await getFaqListApi()
    faqList.value = response?.data || response || defaultFaqList
  } catch (error) {
    faqList.value = defaultFaqList
  }
}

onMounted(() => {
  loadFaqs()
})
</script>

<template>
  <div class="page-stack">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>常见问题 FAQ</span>
        </div>
      </template>

      <el-collapse v-model="activeQuestion" accordion>
        <el-collapse-item
          v-for="item in faqList"
          :key="item.question"
          :name="item.question"
          :title="item.question"
          @click="showAnswer(item)"
        >
          <p>{{ item.answer }}</p>
        </el-collapse-item>
      </el-collapse>
    </el-card>

    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>智能问答模拟</span>
        </div>
      </template>

      <div class="qa-input-row">
        <el-input
          v-model="userQuestion"
          placeholder="例如：荔枝叶片卷曲是不是卷叶虫导致？"
          clearable
        />
        <el-button type="primary" :loading="askLoading" @click="handleAsk">提问</el-button>
      </div>

      <div class="answer-box">
        <h4>回答结果</h4>
        <p>{{ aiAnswer }}</p>
      </div>
    </el-card>
  </div>
</template>
