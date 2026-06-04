# OMNIAPATH Logs — v2(Phase 1:多学生账号 + 持久化)

> 当前 `main` 即按本说明书构建(2026-06-04 起)。基于 v1(`docs/SPEC-v1.md`)。
> 北极星方向见本文件末尾「Part A」摘要 —— **那不是本次任务**。

## 这一版做什么(一句话)

给 v1 原型加上**真正的多学生账号**:每个学生登录后只能看到自己的成长记录,数据落到 Supabase 持久化。仍是内部工具,学生之间互不可见,暂不对外。

## 与 v1 的关系

| | v2 |
|---|---|
| **新增** | Supabase(账号 + 持久化)、登录、多学生数据隔离(RLS) |
| **不变** | 四个视图、品牌设计、示例内容(现在按"当前登录学生"加载) |
| **仍不做** | public、家长访问、跨学生浏览、AI、Whisper、Resend、自助注册 |

## 账号模型

- 内部工具,**不开放注册**。学生账号由管理员(Barry)在 Supabase 后台创建。
- 每个学生登录后**只能看到自己**的时间线、作品集、报告。学生之间互不可见。
- "互不可见"由数据库 **RLS 强制保证**,不是靠前端隐藏 —— 这是本版核心。
- 家长访问、对外 public 本版不做(架构留口子:`log_entries.media` / `visibility` 字段已建)。

## 技术栈

Next.js 16 (App Router) + TypeScript + Tailwind v4 + **Supabase**(Auth + Postgres)+ lucide-react。
Auth 用 **`@supabase/ssr`** 做服务端 session(**不要**用已弃用的 auth-helpers)。部署目标 Vercel。

## 关键文件

| 文件 | 作用 |
|---|---|
| `proxy.ts` + `lib/supabase/proxy.ts` | 刷新 session + 路由保护(Next 16:原 middleware 约定已改名 proxy)|
| `lib/supabase/server.ts` / `client.ts` | 服务端 / 浏览器端 Supabase client |
| `app/login/page.tsx` + `components/LoginForm.tsx` | 登录(邮箱+密码,无注册/无找回) |
| `app/page.tsx` | 服务端:校验登录 → 取当前学生数据 → 渲染 |
| `components/App.tsx` | 客户端 dashboard,四个 tab |
| `lib/repo.ts` | **数据访问唯一入口**(Phase 2 迁阿里云只改这层) |
| `lib/insights.ts` | **空的 AI 接口**(Phase 2 接百炼/通义千问;本次不实现、不调用) |
| `supabase/schema.sql` / `seed.sql` | 表结构+RLS+触发器 / 2 个 demo 学生 |

## 数据隔离(RLS)

`profiles` / `projects` / `log_entries` 全部开 RLS:任何用户只能读写 `auth.uid() = student_id`(profiles 为 `= id`)的行。写入(Composer)时 `student_id` 恒为当前登录用户,`with check` 再次强制。详见 `supabase/schema.sql`。

## 视图变更(相对 v1)

- 四个视图都读"当前登录学生"的数据(被 RLS 限定)。
- 成长报告 / 家长周报本版仍是**静态占位**(无 AI、无打分):仅 demo 学生「林子睿」有示例内容(`data/reports.ts`),其他学生显示空状态。
- **空状态**:
  - 时间线:`还没有记录。写下你项目的第一条进展,开始你的成长时间线。`
  - 作品集:`项目作品集还没建立。`
  - 成长报告:`记录还不够,先在时间线上积累几条。`
  - 家长周报:`本周还没有可生成的周报。`

## 不做(本版)

public / 跨学生浏览 · 家长访问 · 自助注册 · AI 分析/评分 · Whisper · Resend · 多媒体上传(只留字段)。`/admin` 自助建号本版**未做**(用 Supabase 后台建账号即可)。

## Supabase 设置步骤(给 Barry,一次性)

1. supabase.com 新建项目。
2. SQL Editor 运行 `supabase/schema.sql`(表+RLS+触发器)。
3. Authentication → Users → Add user,建两个用户:
   - `lin@demo.omniapath.com`,User Metadata `{"name":"林子睿"}`
   - `chen@demo.omniapath.com`,User Metadata `{"name":"陈一帆"}`
   (触发器自动建 profile;两个都设个密码,登录用。)
4. SQL Editor 运行 `supabase/seed.sql`(补 age/program + 项目 + 记录,按邮箱关联)。
5. 根目录建 `.env.local`(模板见 `.env.local.example`):
   ```
   NEXT_PUBLIC_SUPABASE_URL=你的项目 URL
   NEXT_PUBLIC_SUPABASE_ANON_KEY=你的 anon key
   ```
6. `npm install && npm run dev`,用两个账号分别登录验证隔离。

## 验收清单

- [ ] `.env.local` 配好后 `npm run dev` 无报错
- [ ] 未登录访问内部页 → 跳 `/login`;`/login` 无注册入口
- [ ] 学生 1 登录 → 只看到林子睿 / 翻篇
- [ ] 学生 2 登录 → 只看到陈一帆 / 跑腿铃,**看不到学生 1 任何内容**
- [ ] Composer 提交写入 Supabase,刷新后还在,且只属于当前学生
- [ ] 用学生 1 token 查学生 2 的行 → 拿不到(RLS 生效)
- [ ] 空学生登录 → 四个视图显示对应空状态(陈一帆的报告/周报即为空状态)
- [ ] 全程无 emoji;颜色只用品牌色板;圆角 ≤ 8px;登录页也遵守品牌
- [ ] 没有任何 AI / 阿里云 / 多媒体上传 / public / 家长 业务代码(接口空壳允许)

---

## Part A 摘要 · 北极星(不是本次任务)

青少年成长数据基础设施(OMNIAPATH × 阿里云):把学生在真实项目中的行动/思考/协作/表达,沉淀为可存储、可分析、可展示的长期资产。三层结构:**① Build in Public 数据层 → ② AI 成长分析层 → ③ 动态 Portfolio 展示层**。原则:**先验证闭环,再谈平台**。分工:OMNIAPATH 出场景与数据,阿里云出基础设施(OSS/CDN/内容安全)与 AI(百炼 / 通义千问)。

工程上现在就留好缝(本次已做):数据访问走 `lib/repo.ts`,AI 走空的 `lib/insights.ts`,多媒体字段已在 schema。迁阿里云时是**加法,不是重写**。AI 输出必须证据可追溯、经导师复核;涉及未成年人数据需监护人同意 + 内容安全 + 严格访问控制。

> 对阿里云的任何正式材料,需对其产品能力逐条核实官方文档并附链接后再用。
