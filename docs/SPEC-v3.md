# OMNIAPATH Logs — v3 完整构建指南(AI Native)

> 此文件**取代** v1(`OMNIAPATH_LOGS_BRIEF.md`)和 v2(`OMNIAPATH_LOGS_COHORT_MODE.md`)。
> v3 整合:Cohort 混合模式 + 真实 9 天课表 + AI Native 全部 4 个核心层。

---

## 顶部声明:Barry 已经替你做好的所有决定

Claude Code,以下是已经定了的事。**别反复问 Barry**,按这些走。

| 决定项 | 值 |
|---|---|
| Cohort 模型 | **混合**:异步 pre-camp + 同步营期 + 永久 post-camp |
| Auth | Supabase Auth + Magic Link(无密码邮箱登录) |
| 学员账号来源 | Barry 后台手动激活(第一版,不接 Stripe) |
| 数据库 | Supabase(Postgres + Storage + Auth) |
| LLM | **Anthropic Claude API**(`claude-sonnet-4`) |
| 语音转写 | OpenAI Whisper API |
| Embeddings(以后用) | OpenAI text-embedding-3-small |
| 邮件服务 | **Resend** |
| 前端 / 部署 | Next.js + Vercel(继承 v1) |
| AI Native 范围 | **全部 4 项都做**:语音输入 + AI 教练 + 即时反馈 + 家长 digest |
| 真实 cohort 日期 | 2026 年 7 月 15-23 日(Day 0 入住 7/15,Day 1 开营 7/16) |
| Daily Challenges 玩法 | **占位**——Barry 后续填具体规则,数据结构先建好 |

---

## 给 Claude Code 的关键指令

工作方式继承 v1/v2:**中文交流、每步先解释、不替 Barry 决定、不省略步骤。**

**v3 特别提醒:**

1. **AI 调用要花钱** —— 每个新 LLM 功能上线前,告诉 Barry 大概 token 数和单次成本,让他建立成本直觉
2. **Streaming 必须** —— 所有 AI 文本回复必须流式输出(像 ChatGPT 一字一字打出来),绝不是干等几秒返回一大段
3. **API key 安全** —— Claude API key、OpenAI key、Resend key **全部是 server-side only**,绝不能加 `NEXT_PUBLIC_` 前缀
4. **错误处理** —— 每个 AI 功能都要有降级路径(AI 失败时学员仍能手动操作,不能因为 AI 挂了产品就废)
5. **不做 #1-4 之外的 AI** —— 不要主动加学员排名、AI 自动评分、AI 同侪推荐这些。容易让产品滑向 meta 平台,违反 OMNIAPATH 红线。

---

## 产品全景图

OMNIAPATH Logs 是 OMNIAPATH 学员的**AI native 创业训练系统**,核心场景:

> "学员付款后立刻拿到登录;在家做 onboarding 准备;7 月 15 日入住德威营地(Day 0);7 月 16-24 日(Day 1-9)跟着每日课程走;每天用**语音**记录进展,AI 帮他结构化;遇到问题随时找 **AI 教练** 聊;每次提交 BP / MVP / Pitch Deck 都立刻拿到 **AI 反馈**;家长每周自动收到 **AI 生成的进度 digest**。"

**5 条产品红线(始终遵守):**

1. 只服务现有 OMNIAPATH 学员,无开放注册
2. 域名永远在 `omniapath.com` 下
3. 没有跨学员的发现 / 排行榜 / 推荐
4. 学员只能编辑自己的内容(Row-Level Security)
5. AI 不替学员做决定,只帮学员**思考更深、记录更快**

---

## 时间线模型(混合 Cohort)

```
付款日 ─────────── Day 0(7/15 入住)─ Day 1(7/16 开营)... Day 9(7/24 demo)─ ∞ (post-camp)
   │                  │                                                            │
   └──────────────────┘                                                            └→ 永久只读
   异步:每个学员各自走                          9 天同步营期(全员同一日历日)
   时长由付款日决定                              Day N = 7/15 + N
```

### 学员状态(由 `current_phase` 函数计算)

```
function getStudentPhase(student, today):
  if today < cohort.camp_start_date:
    return "onboarding"           # pre-camp,异步阶段
  if today == cohort.camp_start_date:
    return "day_0"                # 入住日
  if today >= cohort.camp_day_one_date AND today <= cohort.camp_day_one_date + 8:
    day_number = today - cohort.camp_day_one_date + 1
    return f"day_{day_number}"    # Day 1 - Day 9
  else:
    return "post_camp"            # 营后只读
```

### 各阶段学员看到什么

| 阶段 | Dashboard 内容 |
|---|---|
| **Onboarding** | 欢迎、行前准备、阅读材料、自我介绍提交、目标设定、AI 教练介绍 |
| **Day 0(入住)** | 入住信息(地址、check-in 时间、紧急联系)、室友信息、当晚活动、欢迎晚餐 |
| **Day 1-9** | 当天课程内容 + 要交什么 + 上传区 + 当日 challenges + AI 教练 |
| **Post-camp** | 只读模式,看自己整段旅程,公开 logs 页面继续生效 |

---

## 真实的 9 天课程内容(从 Barry 课表整理)

> 以下是数据库 `curriculum_days` 的种子数据。Claude Code:把它转成 SQL。
> 加粗的"AI 任务"是 v3 新增的 AI native 元素,需要相应 UI 支持。

### Day 1 — 7/16 周三 — IDEATION & PROBLEM DISCOVERY 痛点挖掘

*(注:课表上 7/15 是 Day 0 入住日,7/16 才是正式 Day 1)*

**主题:** 想法路演 + 团队组建 + 用户挑战

**主要活动:**
- 9:00-10:00 个人想法路演 + Feedback
- 11:00-12:00 团队组建
- 13:30-14:15 What is MVP
- 14:30-16:30 Team Time:MVP Brainstorm + BMC + 用户画像 + 竞品分析
- 16:30-17:00 Secret Challenge:**找用户 challenge**
- 17:00 Group Reflection + **Life Odyssey 练习**(参考 Stanford Designing Your Life)

**贯穿主题:** AI Native 引入 —— 从今天起,每日 reflection 用语音 + AI 结构化

**要交的(submissions):**
- `reflection`(每日反思,语音输入优先)
- `image`(BMC + 用户画像 + 竞品分析手稿)

**Daily Challenges 当天激活:**
- 找用户 Challenge(占位,具体玩法待 Barry 填)

**AI 教练当日 prompt 提醒:**
- "你的 idea pitch 听完了 mentor feedback,你打算怎么调整?"
- "你的目标用户是 A,但你现在还不认识 A —— 你今天可以怎么找到第一个 A?"

---

### Day 2 — 7/17 周四 — MARKET RESEARCH & IDEA VALIDATION 市场调研

**主题:** 真实用户访谈 + 客户发现成果

**主要活动:**
- 9:00-9:45 Talk to Customers(怎样采访客户)
- 10:00-12:00 Team Time:Interview Your Customers(用 worksheet 框架)
- 13:30-14:15 Venture Capital 101
- 14:45+ Mentor 给 feedback + **Wrap up insights**
- 17:00-18:00 Dinner Break
- **晚饭后:Present Customer Discovery**(每组讲今天找到了什么)

**关键 pedagogy:** 不能只靠问卷,**必须有 real ppl insights**。

**要交的:**
- `interview_notes`(5 段访谈记录,文本或语音)
- `reflection`
- `presentation_video`(客户发现展示视频,可选)

**AI 教练当日:**
- "你今天访谈的 5 个人里,有几个真的有这个问题?有几个只是出于礼貌点头?"
- "把你听到的最意外的一句话告诉我 —— 那一句往往是你方向对不对的关键信号"

---

### Day 3 — 7/18 周六 — BUSINESS MODEL DESIGN 商业模式设计

**主题:** BMC + BP 撰写 + ⭐ **BP DUE**

**主要活动:**
- 9:00-9:45 Founder's Talk(一线创业者反馈)
- 10:00-10:45 Business Model + **MVP 5 个核心 feature 定义**
- 11:00-12:00 Team Time:BMC + **教 prompt 写 product description doc**
- 13:30-16:30 Team Time:BMC feedback + Business Plan Writing(mentor 巡回)
- 17:00 Group Reflection
- ⏰ **EOD:BP DUE(必须提交)**

**关键 pedagogy:** **不是每个人都要做网站**——什么类型的产品适合什么样的 MVP,要因项目而异。

**要交的:**
- `business_plan` ⭐ 必交,Day 3 EOD 截止
- `bmc` (BMC 图片或链接)
- `product_description_doc`(用 prompt 写的 doc,这是 AI native 实战)
- `reflection`

**AI 即时反馈(#3 第一次出场):**
学员上传 BP → 2 分钟内 AI 给出结构化 critique:
- 问题陈述是否清晰?
- 用户画像是否具体?
- 收入模式是否成立?
- 5 个最可能被投资人质疑的点
- 一份"今晚就能改的 3 件事"清单

---

### Day 4 — 7/19 周日 — MINIMAL VIABLE PRODUCT (MVP) 最小可行产品

**主题:** Vibe Coding + AI native 编程实战

**主要活动:**
- 9:00-9:45 DGX Spark Experience 体验
- 10:00-10:45 **Vibe Coding(AI 编程)** + intentional prompt feature 教学
- 11:00-12:00 Team Time:MVP 共创产品原型
- 13:30-14:30 1st Mock Pitch
- 14:30-16:30 Team Time:Work on MVP, BMC
- 17:00 Group Reflection
- ⚡ **EOD:Challenge announce — MKT WAR 启动**

**关键 pedagogy:** **除了网站还可以做什么?** —— 反复强调 MVP 形式多样:Notion 页 + 表单、微信小程序、Telegram bot、视频脚本 + 分销链接、纸质 prototype + 真人扮演...

**要交的:**
- `mvp_link` 或 `mvp_demo_video`
- `first_pitch_video`(45 秒)
- `reflection`

**Daily Challenges 当天激活:**
- MKT WAR(Day 4-9 持续,占位)

**AI 教练当日:**
- "你的 MVP 是网站吗?如果是 —— 真的需要吗?有没有更省事的形式?"
- "想象你 MVP 的第一个用户:他怎么找到你的?他怎么知道这值得花 5 分钟试一下?"

---

### Day 5 — 7/20 周一 — DEEP LEARNING FUNDAMENTALS 深度学习基础

**主题:** NVIDIA 认证全天课

**主要活动:**
- 9:00-12:00 NVIDIA Certified Course(深度学习基础)
- 13:30-16:30 NVIDIA Certified Course 续
- 17:00 Group Reflection

**要交的:**
- `nvidia_cert_progress`(认证课程进度截图)
- `reflection`(主要思考:深度学习对你的项目有没有应用空间)

**AI 教练当日:**
- "你今天学的深度学习,能不能用在你的 MVP 上?如果不能,你的项目里有没有哪一块**理论上**可以用 AI / ML?"

---

### Day 6 — 7/21 周二 — PITCH WORKSHOP 路演工作坊

**主题:** 路演结构 + 国际视角 + 人文关怀

**主要活动:**
- 9:00-9:45 Pitch structure(**外籍导师** 主讲,国际视角)
- 10:00-12:00 Team Time:Pitch Deck 路演 PPT 制作(**自己做 PPT,不全靠 AI**)
- 13:30-16:30 Company Visit
- 17:00 Group Reflection

**关键 pedagogy:** PPT 自己做!AI 是工具不是替身。**Pitch 中要带人文关怀视角**(创业不只是商业,有价值观)。

**要交的:**
- `pitch_deck`(PDF,自己设计)
- `company_visit_notes`
- `reflection`

**MKT WAR 评分日(Day 6 EOD)**——Barry 后续给 rubric

**AI 教练当日:**
- "你的 pitch deck 第一页讲的是什么?如果只能留一页,你会留哪一页?为什么?"

---

### Day 7 — 7/22 周三 — MOCK PITCH 路演彩排

**主题:** 路演反馈 + 创业人文关怀

**主要活动:**
- 9:00-9:45 Business, Social Value & Care(创业与人文关怀)
- 10:00-12:00 Pitch Feedback from Entrepreneurs(一线创业者给反馈)
- 13:30-16:30 Team Time:2nd Mock Pitch
- 17:00 Group Reflection

**要交的:**
- `pitch_v2`(根据 mentor 反馈迭代后的 deck)
- `mock_pitch_video`
- `reflection`

**AI 即时反馈:**
学员上传 pitch_v2 → AI 模拟投资人,问 5 个尖锐问题(模拟 Day 8 demo day 现场)

---

### Day 8 — 7/23 周四 — 留作 Buffer / Final Prep

*(注:Barry 课表 Day 8 没有具体安排,我推测是 Day 7 后的最终准备日,实际如果 Barry 有内容,他后续填)*

**主题:** Final Prep(占位)

**要交的:** `final_pitch_draft`、`reflection`

---

### Day 9 — 7/24(?)— DEMO DAY 最终路演

**主题:** Demo Day + 闭营

**主要活动:**
- 9:00-10:45 Final Pitch & Judge(最终路演)
- 11:00-12:00 Closing Ceremony(闭营)
- 18:00+ **Closing Party**

**要交的:**
- `final_pitch_video`(3 分钟)⭐ 关键产出
- `final_reflection`(整段旅程的 final reflection)

**AI 当日:**
- 帮学员把整段 9 天的语音 reflection 自动汇编成一份"我的 OMNIAPATH 故事",作为公开 logs 页面的最终内容

---

## 数据库 Schema

在 Supabase SQL Editor 创建。**所有表都开 RLS。**

### Cohort 与课程相关

#### `cohorts`
| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | 主键 |
| name | text | "OMNIAPATH 2026 Summer" |
| camp_start_date | date | Day 0 入住日(7/15) |
| camp_day_one_date | date | Day 1 开营日(7/16) |
| total_days | int | 9 |
| created_at | timestamptz | |

#### `curriculum_days`
| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | |
| cohort_id | uuid | FK |
| day_number | int | 1-9(Day 0 用 0)|
| theme | text | 主题 |
| description | text | 当天做什么(markdown) |
| pedagogy_note | text | 关键教学提醒(如"不是每个人都要做网站") |
| required_deliverables | text[] | 见下面"deliverable_type" 枚举 |
| ai_coach_prompts | text[] | 当日 AI 教练的开场提示词数组 |

`deliverable_type` 枚举值:
- `reflection` / `interview_notes` / `business_plan` / `bmc` / `product_description_doc`
- `mvp_link` / `mvp_demo_video` / `first_pitch_video` / `pitch_deck` / `pitch_v2` / `final_pitch_video`
- `image` / `nvidia_cert_progress` / `company_visit_notes` / `presentation_video` / `final_reflection`

### 学员与提交相关

#### `students`
| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | |
| auth_user_id | uuid | FK → auth.users.id |
| cohort_id | uuid | FK |
| email | text | unique |
| slug | text | URL 标识符,unique |
| name | text | |
| age | int | |
| enrolled_at | date | 付款日(决定异步 onboarding 起点) |
| venture_name | text | |
| venture_tagline | text | |
| venture_url | text | |
| is_published | bool | 公开 logs 页面是否可见 |
| parent_email | text | 家长邮箱(收 weekly digest 用) |
| created_at | timestamptz | |

#### `submissions`
| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | |
| student_id | uuid | FK |
| curriculum_day_id | uuid | FK |
| deliverable_type | text | 见枚举 |
| content_text | text | 文本类内容 |
| file_url | text | Supabase Storage URL |
| external_url | text | 外部链接(MVP / 视频)|
| is_published | bool | 是否公开到 /logs/[slug] |
| submitted_at | timestamptz | |

### Daily Challenges(占位,Barry 后填规则)

#### `daily_challenges`
| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | |
| cohort_id | uuid | FK |
| name | text | "找用户 Challenge"、"MKT WAR" 等 |
| description | text | 玩法说明 |
| start_day | int | 从 Day N 开始(如 MKT WAR 从 Day 4) |
| end_day | int | Day N 结束(如 MKT WAR 到 Day 9) |
| rubric | jsonb | 评分细则(占位) |

#### `challenge_submissions`
| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | |
| student_id | uuid | FK |
| daily_challenge_id | uuid | FK |
| submitted_on_day | int | 哪一天交的 |
| content_text | text | |
| file_url | text | |
| score | numeric | mentor 打分(可空) |
| created_at | timestamptz | |

### AI Native 相关(v3 核心新增)

#### `voice_logs` —— 语音原始数据
| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | |
| student_id | uuid | FK |
| curriculum_day_id | uuid | FK |
| audio_url | text | Supabase Storage 中的 .webm / .mp3 |
| transcript_raw | text | Whisper 原始转写 |
| structured_summary | jsonb | Claude 结构化输出({today_done, insights, next_step}) |
| duration_seconds | int | |
| created_at | timestamptz | |

#### `ai_coach_messages` —— AI 教练对话历史
| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | |
| student_id | uuid | FK |
| role | text | 'user' / 'assistant' |
| content | text | |
| created_at | timestamptz | |

#### `submission_feedback` —— AI 即时反馈
| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | |
| submission_id | uuid | FK,unique(每个提交一份反馈) |
| ai_critique | text | 结构化反馈正文 |
| ai_questions | text[] | 5 个尖锐问题 |
| ai_action_items | text[] | "今晚就能改的 3 件事" |
| status | text | 'pending' / 'completed' / 'failed' |
| created_at | timestamptz | |

#### `parent_digests` —— 家长每周 digest
| 字段 | 类型 | 说明 |
|---|---|---|
| id | uuid | |
| student_id | uuid | FK |
| week_number | int | 1, 2, ... |
| period_start | date | |
| period_end | date | |
| content | text | AI 生成的家长版总结 |
| sent_at | timestamptz | 发送给家长邮箱的时间 |
| created_at | timestamptz | |

### Storage 桶

- `student-uploads` —— 公开,所有提交文件(PDF / 图片 / 视频)
- `voice-recordings` —— 私有,只有学员本人 + 系统能读

---

## 路由结构

```
omniapath-logs/
├── app/
│   ├── (public)/
│   │   ├── page.tsx                      # 首页(产品介绍,不列学员)
│   │   └── logs/[slug]/page.tsx          # 学员公开页
│   │
│   ├── login/page.tsx                    # 邮箱登录
│   ├── auth/callback/route.ts            # magic link 回调
│   │
│   ├── dashboard/                        # 受保护
│   │   ├── layout.tsx                    # 顶导航 + 阶段提示 + AI 教练入口
│   │   ├── page.tsx                      # 总览(根据 phase 展示不同内容)
│   │   ├── onboarding/page.tsx           # Onboarding 阶段专属页
│   │   ├── day-0/page.tsx                # 入住日页
│   │   ├── day/[n]/page.tsx              # Day 1-9 页
│   │   ├── coach/page.tsx                # AI 教练对话页
│   │   ├── voice/page.tsx                # 语音记录页
│   │   └── challenges/page.tsx           # Daily Challenges 页
│   │
│   ├── admin/                            # 受保护(只有 Barry)
│   │   ├── students/page.tsx             # 添加 / 激活学员
│   │   ├── cohort/page.tsx               # 编辑 cohort + 9 天内容
│   │   └── digests/page.tsx              # 家长 digest 监控
│   │
│   └── api/
│       ├── voice/transcribe/route.ts     # POST audio → Whisper
│       ├── voice/structure/route.ts      # POST transcript → Claude 结构化
│       ├── coach/stream/route.ts         # SSE streaming chat
│       ├── feedback/[submissionId]/route.ts  # 触发 AI 反馈生成
│       └── digest/cron/route.ts          # Vercel Cron,每周一凌晨跑
│
├── lib/
│   ├── supabase/
│   ├── claude.ts                         # Claude API client
│   ├── whisper.ts                        # Whisper API client
│   └── resend.ts                         # Resend client
│
├── middleware.ts                         # 保护 /dashboard /admin
└── .env.local                            # 不进 git!
```

---

## AI Native 4 大核心层(详细规格)

### #1 — 语音优先输入(Voice-First Logging)

**学员体验:**
1. 进入 `/dashboard/voice` 或在 day 页面点"用语音记录今日 reflection"
2. 大按钮:🎙️ "按住说话"
3. 学员说 30-90 秒
4. 松开 → 上传到 `voice-recordings` 桶
5. 显示"Whisper 正在转写..."
6. 转写完成 → 显示原文
7. 自动调 Claude → 结构化成 `{today_done, insights, next_step}`
8. 学员 review,可编辑
9. 一键发布(写入 `submissions` 作为 reflection)

**技术细节:**
- 浏览器录音:`MediaRecorder` API,导出 `.webm` 或 `.mp3`
- 上传:走 Supabase Storage SDK,private bucket
- Whisper API 调用:server-side,从 Storage 拉文件 → POST 到 OpenAI
- Claude 结构化 prompt(放在 `lib/prompts/voice-structure.ts`):
  ```
  你是 OMNIAPATH 创业训练营的助手。
  以下是一位学员的语音记录原文,他在记录今天的进展。
  请结构化成 3 部分:
  1. today_done(今天做了什么)
  2. insights(发现 / 学到的)
  3. next_step(下一步想做什么)
  保持学员的原话语气,不要改写。如果某部分缺失,留空字符串。

  转写原文:{transcript}
  ```
- **降级:** Whisper / Claude 失败时,学员仍可看到原文转写,手动编辑发布

**成本估算:** 每条 60 秒语音 ≈ Whisper $0.006 + Claude $0.005 = **$0.01 / 条**

---

### #2 — AI 教练(AI Coach)

**学员体验:**
- 进入 `/dashboard/coach`
- 像 ChatGPT 一样的聊天界面
- 但 AI **知道这个学员的全部上下文**:项目、所有 log、当前 day、最近提交
- 流式输出
- 每次 AI 回复后,会主动提一个 follow-up 问题(让对话往深走)

**技术细节:**
- API 路由 `/api/coach/stream`,使用 Server-Sent Events (SSE)
- 系统 prompt(放 `lib/prompts/coach-system.ts`):
  ```
  你是 OMNIAPATH 创业营的 AI 教练。

  你的角色:
  - 不是老师,是一个有创业经验的同伴
  - 不替学员做决定,只帮他想得更深
  - 用问题推动他自己找到答案
  - 中文交流,语气朋友 + 导师之间

  这个学员的上下文:
  姓名:{name}
  年龄:{age}
  当前阶段:{phase}(如 Day 3)
  项目:{venture_name} - {venture_tagline}
  最近提交:{recent_submissions_summary}
  最近的 reflection:{recent_reflections}

  红线:
  - 不替他写 BP / 写代码 / 写 pitch deck —— 只帮他思考
  - 如果他想要"快速答案",拒绝并给出一个能让他自己想清楚的问题
  ```
- 上下文注入:每次对话,把学员最近 5 条 log + 最近 3 个提交 inline 进 system prompt
- 历史:用 `ai_coach_messages` 表存所有消息,每次 API 调用带最近 20 条

**降级:** Claude 失败时,显示"AI 教练暂时不可用,请稍后再试,或联系 mentor"

**成本估算:** 一个学员一周大约 50 条消息 × $0.015 = $0.75/周/学员

---

### #3 — 即时提交反馈(Instant Submission Feedback)

**学员体验:**
1. 学员上传 BP / Pitch Deck / MVP 链接
2. 立刻显示:"AI 正在审阅你的提交,大概 2 分钟..."
3. 后台 worker 调用 Claude
4. 完成后页面自动刷新,显示反馈卡片:
   - 📝 **结构化 critique**(2-3 段)
   - ❓ **5 个最可能被投资人质疑的点**
   - ✅ **今晚就能改的 3 件事**

**Claude prompt 模板(以 BP 为例,放 `lib/prompts/feedback-bp.ts`):**

```
你是一位经验丰富的早期投资人,正在审阅一位 14-18 岁创业训练营学员提交的商业计划书。

你的反馈分 3 部分:
1. 结构化 critique:从问题陈述、用户画像、解决方案、商业模式、市场规模 5 个维度,每个 1-2 句话讲清楚"做得好的"和"需要改的"
2. 5 个最可能被投资人在 demo day 现场质疑的尖锐问题
3. 一份"今晚 30 分钟内就能改的 3 件事"清单(具体、可执行)

风格:像一位真实投资人,直接但建设性。不绕弯子。中文。

学员姓名:{name}
项目名:{venture_name}
项目描述:{venture_tagline}
当前阶段:Day {day_number} / 9

BP 内容:
{bp_text_or_summary}
```

**触发机制:**
- 学员上传后 → API 路由 `/api/feedback/[submissionId]`
- 异步执行(Vercel Edge Function 或 Vercel Cron 队列)
- 完成后写入 `submission_feedback` 表
- 学员页面用 Supabase Realtime 订阅,完成时自动更新

**降级:** 失败时显示"反馈生成失败,你的提交已保存,可以联系 mentor 直接看"

**成本估算:** 每次反馈 ≈ Claude $0.05(按 4000 token 输入 + 1500 token 输出),9 天每人约 8 次提交 = **$0.40/学员/营**

---

### #4 — 家长每周 Digest(Parent Weekly Digest)

**家长体验:**
1. 学员入营第二周开始,家长每周一早上收到一封邮件
2. 主题:`[OMNIAPATH] 本周你的孩子做了什么 - Week 1`
3. 内容(由 AI 生成):
   - 一段总结:"这周 [孩子姓名] 完成了 Day X-Y,主要在做 [项目]"
   - 3 个亮点:**他的进展、他的挣扎、他的突破**
   - 一段引述:学员自己语音 reflection 里最有意思的一句话
   - 一张照片(他的最新 MVP 截图或 BMC 图)
   - 一句:"如果想了解更多,可以登录 omniapath.com/logs/[slug] 看公开的旅程"

**生成机制:**
- Vercel Cron Job 每周一 09:00 触发 `/api/digest/cron`
- 遍历所有处于"营期 + post-camp 第一周"的学员
- 每个学员:拉过去 7 天的 submissions + voice_logs + coach 对话(选有意思的)
- 调用 Claude → 生成家长版 digest
- 通过 Resend 发送到 `students.parent_email`

**Claude prompt(放 `lib/prompts/parent-digest.ts`):**

```
你正在为一位 14-18 岁学员的家长撰写每周进度报告。

风格要求:
- 用家长能听懂的语言,不堆创业术语
- 温暖但真实(不要只报喜不报忧)
- 引用学员自己说的话(从语音 reflection 里),让家长感受到孩子真实的样子
- 中文

格式:
- 一段总结(2-3 句)
- 进展(1 段)
- 挣扎(1 段)—— 如果有
- 突破(1 段)—— 如果有
- 学员的一句原话
- 结尾邀请家长去公开页面看更多

学员姓名:{name}
项目:{venture_name} - {venture_tagline}
本周进度:Day {start_day} - Day {end_day}

本周提交:{submissions_summary}
本周语音 reflection 摘录:{voice_log_excerpts}
本周与 AI 教练的关键对话:{coach_highlights}
```

**降级:** 生成失败的 digest 不发送,在 admin 页面给 Barry 看,Barry 决定是手动重试还是跳过

**成本估算:** 每个 digest ≈ Claude $0.10,9 天 cohort 大约发 2-3 个 digest/学员 = **$0.30/学员/营**

---

## 总成本估算(每期 20 学员)

| 类别 | 单价 | 数量 | 小计 |
|---|---|---|---|
| Whisper 语音转写 | $0.006/min | 20 学员 × 30 min | $3.60 |
| Claude AI 教练 | $0.015/msg | 20 × 50 msg | $15.00 |
| Claude 结构化 voice | $0.005/log | 20 × 30 logs | $3.00 |
| Claude 即时反馈 | $0.05/feedback | 20 × 8 提交 | $8.00 |
| Claude 家长 digest | $0.10/digest | 20 × 3 digest | $6.00 |
| Supabase | 免费 tier | - | $0 |
| Vercel | 免费 tier | - | $0 |
| Resend | 免费 tier(3000 封/月) | - | $0 |
| **总计** | | | **~$35-40 / 期** |

按你 200 学员/年的规模,**全年 AI 成本 ~$400-500**。可以忽略。

---

## 构建顺序(7 个里程碑)

每个里程碑做完都让 Barry 验证,过了再做下一个。

### M1 — 基础设施(2-3 天)
- Supabase 项目 + 所有表 + RLS
- Auth(magic link)+ middleware
- 阶段路由逻辑(根据 today + cohort 日期算出学员所处阶段)
- Dashboard 骨架(分阶段渲染不同内容)

**验证:** Barry 用自己邮箱登录,看到一个能识别"现在是 Onboarding / Day 0 / Day N / Post-camp"的 dashboard。

### M2 — 9 天内容 + 手动上传(1-2 天)
- 把 9 天 curriculum 数据塞进 `curriculum_days`
- Day 页面布局(任务说明 + 上传 cards)
- 6+ 种 deliverable 上传组件
- 提交 + 公开 toggle

**验证:** Barry 当一回学员,9 天每天的提交都能跑通。

### M3 — 语音输入层(2-3 天)⭐ AI #1
- 浏览器录音组件
- Supabase Storage 上传
- `/api/voice/transcribe`(Whisper)
- `/api/voice/structure`(Claude)
- 学员 review + 编辑 + 发布

**验证:** Barry 说一段 1 分钟语音,看到原文 + 结构化结果 + 可编辑发布。

### M4 — AI 教练(2-3 天)⭐ AI #2
- `/dashboard/coach` 聊天界面
- `/api/coach/stream` SSE
- 上下文注入(学员历史)
- 历史持久化

**验证:** Barry 跟 AI 教练聊 5 轮,体验流式输出 + 上下文准确。

### M5 — 即时反馈(2 天)⭐ AI #3
- 上传 BP → 触发 `/api/feedback/[id]`
- 异步生成
- Realtime 订阅 → 自动刷新
- 反馈卡片 UI

**验证:** Barry 上传一份测试 BP,2 分钟内拿到 critique + 5 问 + 3 件能改的事。

### M6 — 家长 Digest + 邮件(2 天)⭐ AI #4
- Resend 集成
- Vercel Cron 配置
- `/api/digest/cron` 实现
- Admin 页面看历史 digest

**验证:** Barry 手动触发一次 digest 生成,自己用家长邮箱收到一封测试邮件。

### M7 — Daily Challenges + 公开页面整合(1-2 天)
- `daily_challenges` UI(占位玩法,数据结构准备好)
- 学员公开 logs 页面 = submissions 中 is_published = true 的整合呈现
- 学员个人页 footer 加"Part of OMNIAPATH"链接

**验证:** Barry 的整段 9 天测试旅程,从 admin 后台到学员视角到家长视角到公开页面全部跑通。

**总时长估算:** **12-17 天纯 dev**。Barry 的工作流是边做边学,实际 3-5 周完整完成。

---

## API Keys 清单(.env.local)

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...           # ⚠️ 绝不能 NEXT_PUBLIC

# AI
ANTHROPIC_API_KEY=...                    # ⚠️ server-only
OPENAI_API_KEY=...                       # ⚠️ server-only(给 Whisper 用)

# Email
RESEND_API_KEY=...                       # ⚠️ server-only

# Vercel Cron secret(用来防止 cron 被外部触发)
CRON_SECRET=随机生成一个长字符串
```

**Vercel 部署时,在 Project Settings → Environment Variables 全部再加一遍。**

---

## 文档版本
- **版本:** v3.0(AI Native + Cohort Mode)
- **基础:** 取代 v1 + v2
- **状态:** Daily Challenges 玩法占位,Barry 后续提供
- **日期:** 2026-05-07
