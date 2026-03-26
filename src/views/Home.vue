<script setup>
import { ChatDotRound, CameraFilled, PictureFilled, House } from '@element-plus/icons-vue'

const modules = [
  {
    title: '系统首页',
    icon: House,
    description: '查看荔枝树虫害识别系统的整体介绍、功能入口与使用说明。'
  },
  {
    title: '智能问答',
    icon: ChatDotRound,
    description: '结合常见病虫害知识，快速获取荔枝种植相关问题的模拟解答。'
  },
  {
    title: '病虫识别',
    icon: CameraFilled,
    description: '上传荔枝叶片或果实图片，模拟判断是否存在虫害及其类型。'
  },
  {
    title: '图片展览',
    icon: PictureFilled,
    description: '浏览荔枝常见虫害图像样本，支持点击放大预览。'
  }
]
</script>

<template>
  <div class="page-stack">
    <el-card class="intro-card" shadow="never">
      <div class="intro-grid">
        <div>
          <el-tag type="success" effect="dark">智慧果园应用场景</el-tag>
          <h2>面向荔枝种植管理的病虫监测与知识辅助平台</h2>
          <p>
            本系统围绕荔枝树虫害识别场景设计，提供登录管理、知识问答、图像检测与样本展览等功能，
            可用于课程展示、毕业设计和农业信息化项目原型开发。
          </p>
        </div>
        <div class="intro-highlight">
          <span>核心能力</span>
          <strong>识别、问答、展示、管理</strong>
          <p>通过清晰的前端界面模拟实际农业病虫害识别系统的基本工作流程。</p>
        </div>
      </div>
    </el-card>

    <section class="module-section">
      <div class="section-heading">
        <h3>功能模块</h3>
        <p>系统包含四个核心模块，支持从介绍浏览到识别诊断的完整体验。</p>
      </div>

      <div class="feature-grid">
        <el-card
          v-for="item in modules"
          :key="item.title"
          class="feature-card"
          shadow="hover"
        >
          <el-icon class="feature-icon">
            <component :is="item.icon" />
          </el-icon>
          <h4>{{ item.title }}</h4>
          <p>{{ item.description }}</p>
        </el-card>
      </div>
    </section>
  </div>
</template>
