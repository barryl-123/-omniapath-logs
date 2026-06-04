# OMNIAPATH Logs — 产品总纲 v3

> 工作名 OMNIAPATH Logs · 定位 学生 build 过程中的**过程式 ePortfolio 平台**。
> 三部分:Part A 北极星(含阿里云) | Part B Phase 1 交付 | Part C Phase 2 cohort PRD。
>
> ⚠️ 命名提醒:本文件(main 上的 `docs/SPEC-v3.md`)是**新的产品总纲**。
> `v3-archive` 分支上另有一个同名 `docs/SPEC-v3.md`,是**旧的 AI-native cohort 方案**(已弃),两者不是一回事。

## 当前实现状态(2026-06-04)

- **`main` = v3 前端预览(无登录)**:Barry 选择先跳过 Supabase / 注册,把产品面快速做出来看。单学生 **Yeyang**,本地 seed + React state,`npm run dev` 零配置。重点交付:**7-section 作品集**。内容为占位(项目「翻篇」),之后替换 Yeyang 真实内容。
- **完整多学生 + Supabase 登录(Part B)= 已完成,停在 `v2` 分支**(commit `deddbd2`,见 `docs/SPEC-v2.md`):登录、Postgres、按学生 RLS 隔离、2 个 demo 学生、SQL + 设置步骤。要真账号时从 `v2` 继续。

## 产品主张

OMNIAPATH 帮助学生在 build 的过程中,把每一次用户访谈、产品迭代、反馈循环和反思,自动沉淀成一个可展示、可复盘、可持续更新的个人 ePortfolio。AI 从「AI coach」收敛为「**AI Portfolio Assistant**」:把真实 evidence 整理成可展示的成长叙事,**不是聊天教练**。tagline「From First Idea to First Customer」不变。

## 已定方向

1. **年龄范围 12–22**(超出品牌手册现行 10–18,后续品牌材料需同步)。
2. **Stanford 锚点轻量化**:只作其一参考,不当唯一合法性来源。
3. **首轮 cohort 最薄可用**:砍到核心闭环;gallery / cohort dashboard 不在首轮。

---

## Part A · 北极星:青少年成长数据基础设施(OMNIAPATH × 阿里云)— 不是本次任务

把学生在真实项目中的行动 / 思考 / 协作 / 表达,沉淀为可存储、可分析、可展示、可持续积累的长期资产。定位是"基础设施",不是又一个教育 SaaS。

**分工:** OMNIAPATH 出场景与数据(教育方法论、课程、学生、真实项目);阿里云出基础设施(OSS / CDN / 内容安全)与 AI(通义千问 / 百炼)。

**三层结构:** ① Build in Public 数据层(多媒体证据,阿里云 OSS) → ② AI 成长分析层(从过程数据提取能力信号;**证据可追溯、不打分、导师复核后才呈现**) → ③ 动态 Portfolio 展示层(给学生 / 家长 / 学校)。

**原则:先验证闭环,再谈平台。** 闭环:Build → Capture Evidence → Reflect → AI Organize → Portfolio Update → Share / Feedback → Build Again。

**为什么验证期用 Supabase、目标在阿里云:** 验证闭环不需要重基础设施。工程上现在就留缝(`lib/insights.ts` AI 接口 / `v2` 的 `lib/repo.ts` 数据层 / schema 的 media 字段),迁移是加法不是重写。

> 对阿里云任何正式材料,需逐条核实其官方文档并附链接后再用。

---

## Part B · Phase 1 交付:多学生账号 + 持久化

> 完整实现停在 `v2` 分支。`main` 当前是其前端预览(无登录,见上「当前实现状态」)。

**做:** ① `/login` 邮箱密码(无注册/找回) ② 登录后进自己的 dashboard,四个 tab,数据来自 Supabase ③ Composer 写入 Supabase ④ RLS 隔离 ⑤ 未登录跳 `/login` ⑥ 2 个 demo 学生证明隔离 ⑦ 登出。
**不做:** public / 跨学生浏览 · 家长访问 · 自助注册 · AI · Whisper · Resend · 多媒体上传(只留字段) · 结构化模块表单(见 Part C)。

**数据库(相对 v2 新增):** `projects.target_user / goal / motivation`、`log_entries.week`(支持 7-section 作品集与 8 周周报)。三表 `profiles / projects / log_entries` 全开 RLS:任何人只能读写 `auth.uid() = student_id`(profiles 为 `= id`)的行;新用户由触发器自动建档。SQL 见 `supabase/schema.sql` + `seed.sql`(均在 `v2` 分支)。

**四个视图:** ① 成长时间线(Composer + 时间轨道 + 类型标签 + 关键数据 chips) ② **作品集 7-section**(About the Builder / Project Overview / User Discovery / Build & Iteration / Feedback / Decisions & Pivots / Reflection & Growth;本版静态填充) ③ 成长报告(静态、证据导向、无打分) ④ 家长周报(静态邮件样式)。各视图有空状态。

**为 Phase 2 留缝(不实现):** `lib/repo.ts`(数据访问唯一入口) · `lib/insights.ts`(空 AI 接口) · schema `media` 字段 · 不引入阿里云 SDK / AI 调用 / 结构化表 / 家长 / 学校 / public。

**设计系统:** 品牌色板 `blue #0046E0 / blueLight #4A9EFF / ink #0A0A0A / gray #666 / line #E5E5E5 / tint #F2F6FF`;Inter + PingFang SC;背景白;圆角 0 或 4–8px;留白 ≥ 60%;lucide outline;**不用 emoji / 渐变 / 其它颜色**;气质参考 Vercel / Linear / Stripe。登录页也遵守。

---

## Part C · Phase 2:过程式 ePortfolio cohort PRD(验证期,不在本次)

**目标:** 20 名学生 / 8 周项目,验证闭环 学生过程数据 → AI 分析 → 成长报告 → Portfolio。首轮 = 最薄核心(Weekly Build Log + Interview Log + Iteration Timeline + Feedback Loop + AI 初稿 + 私密分享 + 轻量导师评论);**Gallery / Cohort Dashboard 不做**。

**结构化捕捉模块(最大升级,把自由文本变结构化记录):**
- **Interview Log:** Interviewee Type · Relationship(是否认识,防样本偏差) · Goal · Questions · Key Quotes · Pain Points · Surprises · Evidence · Portfolio Visibility。
- **Iteration Timeline:** Version · What Changed · Why(来自哪条反馈) · Evidence · Result · Next Question。
- **Feedback Loop Tracker:** Source(用户/导师/AI/自我) · Content · Response · 是否迭代。展示"听到 → 理解 → 回应 → 继续迭代"。

**Evidence 多媒体:** 阿里云 OSS + 内容安全 + CDN;未成年人数据 → 监护人同意 + 访问控制。

**AI Portfolio Assistant 护栏(最值得守):**
- 能:总结访谈洞察、整理 portfolio 草稿、建议展示哪些 evidence、帮写具体反思、按受众生成摘要、**Missing Evidence Warning**(如"说用户喜欢新版但没有截图支持")。
- 不能:编造反馈、夸大成果、未经确认自动公开、代替学生表达、生成误导材料。每条信号挂回记录、导师复核后才进 portfolio。

**Mentor Review:** 新增 `role`(student/mentor/admin);导师↔名下学生的跨账号只读权限要**单独设计 RLS**(不能照搬"只看自己");导师评论默认不公开。

**私密分享:** 学生生成受控私密链接,控制公开内容;访谈对象可匿名。第一轮仍不做开放 public。

**新增表(在三表之上,均带 student_id / RLS own-or-mentor / visibility):** `cohorts` · `interview_logs` · `iteration_events` · `feedback_items` · `evidence_cards` · `reflections` · `portfolio_pages` · `mentor_comments`(weekly build log 可用 `log_entries.week` 分组,避免与 log_entries 重复)。

**成功指标:** 访谈完成率 60%(≥3) · 迭代率 60%(≥2) · feedback loop 完成率 60%(≥1) · 学生满意度 70% · 导师认可度 70%。

**明确排除:** 完整建站器 · 公开社区点赞评论 · **自动评分排名**(守住:不让 portfolio 变评价工具) · 多项目管理 · 招生/招聘 marketplace · Portfolio Gallery(Phase 3+)。

**合规:** 默认私密;发布前学生确认公开内容;访谈对象默认匿名;AI 必须基于 evidence 并提示缺失;导师评论默认不进公开 portfolio;未成年人数据合规在 cohort 上线前确认。
