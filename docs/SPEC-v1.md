# OMNIAPATH Logs — 基础原型构建说明书 (v1)

> 仅前端原型,无 AI、无后端、无账号。
> 当前 `main` 分支即按本说明书构建(2026-06-04 起)。v3(AI native)已归档至 `v3-archive` 分支。

## 一句话目标

构建 OMNIAPATH Logs 的基础前端原型:一个面向青少年的 build-in-public 成长记录平台。学生记录项目进展,这些记录沉淀成一条成长时间线和一份作品集。

本阶段只做前端,数据从本地 seed 文件读取,用 React state 管理。一键 `npm run dev` 即可在浏览器里完整点击体验。

## 本次范围

### 做(核心,必做)
- **成长时间线** — 时间线形式展示学生的项目记录,最新在上。
- **记录(Composer)** — 学生写一条进展、选类型、可填关键数据,提交后即时出现在时间线顶部(写入本地 state)。
- **作品集** — 结构化展示该学生项目的问题 / 验证 / 方案 / 成果等。

### 静态展示页
- **成长报告** — 证据导向的能力小结。每条能力挂在具体记录上,不打分、不评级。纯静态展示。
- **家长周报** — 一封自动周报的预览(邮件样式卡片)。纯静态展示。

### 明确不做(留到 Phase 2)
- AI 教练 / AI 反馈
- AI 成长报告 / 潜力评分 / 任何对学生的 AI 分析
- Supabase / 数据库 / 数据持久化
- 账号登录 / 鉴权
- Whisper 语音转写(Composer 只做文字输入)
- Resend 家长邮件发送

## 技术栈

- 框架:Next.js (App Router) + TypeScript
- 样式:Tailwind CSS v4(CSS `@theme`,无 `tailwind.config.js`)
- 数据:本地 `data/seed.ts` + React state
- 图标:lucide-react
- 语音 / 邮件 / AI:无

必须能 `npm install && npm run dev` 直接跑起来,无需任何环境变量或外部服务。数据模型为 Phase 2 接入 Supabase 预留好结构。

## 页面与导航

单页应用,顶部四个 tab 切换:**成长时间线(默认) · 作品集 · 成长报告 · 家长周报**。

- Header:左上 OMNIAPATH 字标(深蓝、加粗) + `Logs · 成长记录`。下一行展示当前学生:林子睿 · 15 岁 · Flagship Camp · 项目「翻篇」。
- Footer:小字灰色一行 `原型 · 数据为示例 · 生产环境:Next.js + Supabase + Vercel`。

## 数据模型

```ts
type EntryType = 'idea' | 'progress' | 'iterate' | 'milestone' | 'review';

interface Student { id: string; name: string; age: number; program: string; }

interface LogEntry {
  id: string; studentId: string; day: string; createdAt: string;
  type: EntryType; text: string; metrics?: string[];
}

interface Project {
  id: string; studentId: string; name: string; tagline: string;
  problem: string; validation: string; solution: string; mvp: string;
  businessModel: string; outcomes: string[]; learnings: string;
}
```

新提交的记录:`type` 默认 `progress`,`day` 设为 `"今天"`,`createdAt` 用 `new Date().toISOString()`,`id` 用 `crypto.randomUUID()`。只更新本地 state,不持久化。

## 组件清单

Header · TabNav · Composer · Timeline · EntryCard · MetricChip · Portfolio · GrowthReport · ParentDigest(外加客户端 App 壳)。

类型标签文案:idea→想法 progress→进展 iterate→迭代 milestone→里程碑 review→复盘。类型标签整体用灰色;仅里程碑的轨道圆点用深蓝,其余用灰。

## 设计系统(OMNIAPATH 品牌 v1.0,严格执行)

整体气质参考 Vercel / Linear / Stripe — 干净、克制、留白充足。

颜色(`app/globals.css` 的 `@theme`):
- `brand-blue` `#0046E0` 主色:字标、active、关键 CTA、里程碑
- `brand-blue-light` `#4A9EFF` 辅助:hover
- `brand-ink` `#0A0A0A` 正文
- `brand-gray` `#666666` 次要文字、说明
- `brand-line` `#E5E5E5` 边框、分隔线
- `brand-tint` `#F2F6FF` 极浅蓝,仅用于卡片 / chip 底色

字体:`Inter, "PingFang SC", "Microsoft YaHei", system-ui, sans-serif`。标题靠字重拉层级。

硬规则:不用 emoji;不用渐变;不引入红/绿/黄等其它颜色(强调用黑/灰 + 加粗);圆角 ≤ 8px;留白 ≥ 60%;一个视图里只有一个深蓝重点。

## 验收清单

- `npm install && npm run dev` 无报错,无需环境变量
- 四个视图都能切换,默认进成长时间线
- Composer 能新增记录,选类型、填数据,提交后即时出现在时间线顶部
- 时间线最新在上,有时间轨道、类型标签、关键数据 chips
- 作品集按 Project 字段完整展示
- 成长报告 / 家长周报静态展示正确
- 全程无 emoji;颜色只用品牌色板;圆角 ≤ 8px;留白充足
- 没有任何 AI 反馈、AI 评分、登录、数据库相关代码

## 备注

Phase 1 原型,目的是能点、能演示、能给团队和合作方看。数据模型已为 Supabase 预留(studentId / projectId / createdAt 等),Phase 2 直接接。UI 文案中文;技术标识(组件名、字段名、路由)英文。
