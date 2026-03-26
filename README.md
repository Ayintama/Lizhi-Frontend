# 荔枝树虫害识别系统

基于 `Vue 3 + Vite + Vue Router + Pinia + Element Plus` 的前端项目，主题为“荔枝树虫害识别系统”。

## 功能简介

- 登录 / 注册
- 首页模块展示
- 智能问答
- 病虫识别
- 成熟度识别
- 图片展览
- 预留后端接口对接能力

## 技术栈

- Vue 3 Composition API
- Vite
- Vue Router
- Pinia
- Element Plus

## 目录结构

```text
front
├── public
│   └── images
├── src
│   ├── api
│   │   ├── auth.js
│   │   ├── detect.js
│   │   ├── gallery.js
│   │   └── qa.js
│   ├── router
│   │   └── index.js
│   ├── store
│   │   └── user.js
│   ├── styles
│   │   └── global.css
│   ├── utils
│   │   └── request.js
│   ├── views
│   │   ├── Detect.vue
│   │   ├── Gallery.vue
│   │   ├── Home.vue
│   │   ├── Layout.vue
│   │   ├── Login.vue
│   │   └── QA.vue
│   ├── App.vue
│   └── main.js
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## 安装依赖

```bash
npm install
```

如果当前终端里拿不到 `npm`，可以这样运行：

```bash
PATH=/Users/ayintama/.nvm/versions/node/v20.15.1/bin:$PATH npm install
```

## 启动项目

```bash
npm run dev
```

## 构建项目

```bash
npm run build
```

## 后端接口配置

复制环境变量文件：

```bash
cp .env.example .env
```

默认接口地址：

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

## 已预留的接口

- `POST /auth/login`
- `POST /auth/register`
- `GET /auth/profile`
- `GET /qa/faqs`
- `POST /qa/ask`
- `POST /detect/pest`
- `GET /gallery/list`

## 病虫识别接口返回建议

建议后端返回如下结构：

```json
{
  "code": 200,
  "message": "识别完成",
  "data": {
    "hasPest": "是",
    "pestType": "霜疫霉病",
    "pestWarning": "检测到霜疫霉病",
    "pestConfidence": 0.89,
    "maturityList": [
      { "status": "成熟", "confidence": 0.95 },
      { "status": "成熟", "confidence": 0.93 }
    ],
    "suggestion": [
      "霜疫霉病：建议选用针对性药剂并注意果园排水。",
      "成熟果：果实已成熟，请及时采收。"
    ]
  }
}
```

## 说明

当前项目即使后端未启动，也保留了本地模拟兜底逻辑，便于你先做页面演示；后端接通后会优先使用真实接口数据。
