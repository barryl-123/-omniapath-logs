> **状态:设计北极星(vibe spec)。** 收到 2026-06-05。
> 一句话:**发的时候像 Instagram,沉淀出来像 Stanford。**
> **现在已/可早做(不动品牌、不碰社交):** Stanford 展柜(作品集已重做)、My Path 动效、基础 motion(本次前拉:`Reveal`/`CountUp` + globals.css `pop-in`/`reveal-up`/`goal-pulse`/`.tap`,应用在 成长进度 / 作品集 / 动态)。
> **Phase 2(严格按 addendum 的安全/审核/cohort):** Instagram 那层(视频 + cohort feed + 鼓励反应)——前端形态已在 `/feed` 预览,真实后端仍 parked。
> **别把 feed/社交加进 Part B。** Part B 仍是内部隔离地基。
> 颜色保持品牌(蓝+白),更野的颜色 = brand-stretch,单独决定。

---

# OMNIAPATH — Vibe & 设计语言:Stanford ePortfolio × Instagram

> 设计北极星 / vibe spec。配合 `omniapath_logs_master_v3.md`(产品)和 `omniapath_logs_addendum_video_feed.md`(视频 + feed)使用。
> **一句话:发的时候像 Instagram,沉淀出来像 Stanford。**

---

## 核心融合

- **Instagram = 怎么"进"(日常体验 / 捕捉):** 视频 / 图优先、移动优先、feed、快、有动感、Gen Z。
- **Stanford = 什么"出"(长期产出 / 价值):** 可信、有叙事、像样的成长 ePortfolio——能拿给大学 / 雇主看。
- **桥:** 每一条 "post"(视频 / 图 / log)既是 feed 里的内容,也是**自动流进 portfolio 的 evidence**。Instagram 拉使用,Stanford 给价值。两者不是两个产品,是同一条数据的两个面。

---

## 五条设计原则

1. **Capture like Instagram, showcase like Stanford.** 进得快、出得体面。
2. **靠"动"显活,靠"克制"显可信。** Motion 不是装饰;扁平但活,像 Linear / Vercel。Instagram 的能量来自运动,不是花哨。
3. **移动优先、拇指优先。** 底部导航 + 中间一键录制。学生在手机上。
4. **Post → Portfolio。** 发的每条内容自动沉淀成作品集对应 section,不用最后再整理。
5. **社交能量,锁范围、带安全。** feed / 反应锁在**被监督的 cohort 内、过内容审核、鼓励式而非点赞计数**——取 Instagram 的"感觉",**不取它的公开网络机制**,尤其对未成年人。

---

## 视觉语言

- **颜色:** 深蓝 #0046E0 + 浅蓝 #4A9EFF + 白,克制(Stanford-clean)。Instagram 的能量来自**动效 + 真实视频内容 + 大胆字重**,不是彩虹渐变。(更野的颜色 = brand-stretch,单独决定,会动到品牌手册。)
- **字:** 确定、大胆的 display(Inter,lead with weight)——Stanford 那种自信感。
- **形 / 深度:** 干净扁平的底 + **触感动效**(按下 / 抬起、交互时的层次)。不上玻璃质感 / 渐变(除非 brand-stretch)。
- **图像:** 真实学生视频 / 图是**主角内容**(Instagram)。人脸 / 地点 / PII 按安全规则处理(默认匿名、过审)。

## 动效语言(那个"活")

- 路径时间线**自己画出来**;节点弹入;滚动时逐条浮现。
- 点击有**触感**(按下、反应弹跳);数字**跳动**(streak / GMV / 进度 %);进度条填充。
- 里程碑**庆祝瞬间**(到"首位付费用户"时深蓝脉冲——手册允许"罕见的真情绪")。
- feed 下拉刷新、swipe、弹性过渡。整体 = **Linear 那种手感**:扁平,但每个交互都活。

---

## 屏(把融合落到具体页)

| 屏 | 偏哪边 | 做成什么 |
|---|---|---|
| **Feed / 首页** | Instagram | cohort 内的视频 / 图 "build post" 流 + 鼓励反应。Instagram 的形,cohort 的边界 + 审核。 |
| **录制 / Capture** | Instagram | 中间一键,**视频优先**(像 stories):见到用户、做了迭代、pitch。 |
| **My Path** | 融合 | 动效旅程:第一个想法 → 第一个付费用户,关卡解锁。 |
| **My Portfolio** | Stanford | **展柜**——7 section、精致、可分享、可信。这是"出来"的那件东西。 |
| **Profile** | Stanford | 数字身份(兴趣 / 项目领域 / 成长),但**锁范围**:无公开粉丝数、无点赞排行。 |

---

## 取舍(各取什么、刻意不取什么)

**取自 Instagram:** 移动优先、视频 / 图优先、feed、stories、动效、点赞 → 改成具体鼓励反应、快捕捉、Gen Z 能量。
**不取:** 公开个人主页、粉丝 / 点赞计数、开放发现、算法公开流、未审核评论。(安全 + 品牌反人气竞赛。)

**取自 Stanford:** portfolio = 数字身份、叙事 / meaningful experiences、可信度、展柜逻辑。
**不取:** 从零手搭静态网站那种摩擦(OMNIAPATH 自动生成初稿)。**Stanford 保持轻参考**——对国内材料注意崇洋,只作其一参考。

---

## 阶段

- **现在可早做(不动品牌、不碰社交):** Stanford 展柜(portfolio)、My Path 动效、基础 motion。
- **Phase 2:** Instagram 那层(视频 + cohort feed + 鼓励反应)——严格按 addendum 的安全 / 审核 / cohort 锁定来。
- **别把 feed / 社交加进 Part B。** Part B 仍是内部隔离的地基。

---

## 一句话给设计 / CC

做一个"**日常像在发 Instagram、攒出来像 Stanford ePortfolio**"的东西:移动优先、视频优先、动效让它活;社交锁在被监督的 cohort、鼓励式反应、内容过审;portfolio 是干净、可信、可分享的产出。**扁平但活,克制但有能量。**
