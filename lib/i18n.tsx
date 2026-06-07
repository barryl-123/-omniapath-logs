"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export type Lang = "zh" | "en";

type Entry = { zh: string; en: string };

// 界面文案(chrome)中英对照。学生填写的内容(seed / 用户输入)不在此翻译。
export const STR: Record<string, Entry> = {
  brand_sub: { zh: "Founder Journey · 创业旅程", en: "Founder Journey" },
  project_label: { zh: "项目", en: "Project" },

  // 全站导航
  nav_home: { zh: "首页", en: "Home" },
  nav_journey: { zh: "Founder Journey", en: "Founder Journey" },
  nav_feed: { zh: "动态", en: "Feed" },
  nav_mobile: { zh: "移动版", en: "Mobile" },
  nav_burbur: { zh: "burbur", en: "burbur" },

  // 落地页
  lp_badge: {
    zh: "暑假夏令营 · 9 天 Builder 体验",
    en: "Summer camp · 9-day builder sprint",
  },
  lp_hero1: { zh: "9 天,把想法变成", en: "In 9 days, turn an idea into" },
  lp_hero2: { zh: "真实项目成长档案", en: "a real project growth portfolio" },
  lp_sub: {
    zh: "每次用户访谈、每次产品迭代、每次反馈循环,都自动沉淀成一个可展示、可分享的个人 ePortfolio。营期结束后还可以继续孵化。",
    en: "Every user interview, iteration, and feedback loop auto-compounds into a shareable personal ePortfolio — keep incubating after camp.",
  },
  lp_cta: { zh: "开始创建项目", en: "Start your project" },
  lp_loop_title: { zh: "核心闭环", en: "The core loop" },
  lp_loop1_t: { zh: "每天记录", en: "Log daily" },
  lp_loop1_d: {
    zh: "上传访谈、原型、反馈和反思",
    en: "Upload interviews, prototypes, feedback, reflections",
  },
  lp_loop2_t: { zh: "AI 整理", en: "AI organizes" },
  lp_loop2_d: {
    zh: "AI 提炼信号、识别假设、给出追问",
    en: "AI distills signals, flags assumptions, asks follow-ups",
  },
  lp_loop3_t: { zh: "Portfolio 更新", en: "Portfolio updates" },
  lp_loop3_d: {
    zh: "自动生成成长时间线和证据页面",
    en: "Auto-builds your growth timeline + evidence pages",
  },
  lp_loop4_t: { zh: "分享展示", en: "Share it" },
  lp_loop4_d: {
    zh: "生成可分享链接,给导师 / 家长 / 申请方看",
    en: "A shareable link for mentors / parents / admissions",
  },
  lp_records_title: { zh: "PORTFOLIO 会记录什么", en: "What the portfolio captures" },
  lp_rec_interview: { zh: "用户访谈", en: "User interviews" },
  lp_rec_prototype: { zh: "产品迭代", en: "Iterations" },
  lp_rec_feedback: { zh: "用户反馈", en: "Feedback" },
  lp_rec_decision: { zh: "关键决策", en: "Key decisions" },
  lp_rec_reflection: { zh: "每周反思", en: "Weekly reflection" },
  lp_rec_timeline: { zh: "成长时间线", en: "Growth timeline" },

  // 动态 /feed
  feed_title: { zh: "动态 · Cohort 内部", en: "Feed · Inside your cohort" },
  feed_banner1: { zh: "被监督的同伴流", en: "A supervised peer feed" },
  feed_banner2: {
    zh: "——仅同一期 cohort、审核通过、本人选择分享的内容可见;导师全程可见、可下架。",
    en: " — only same-cohort, approved, opt-in posts are visible; mentors see all and can take posts down.",
  },
  feed_banner3: {
    zh: "无公开链接 / 无粉丝 / 无点赞排行",
    en: "No public links / no followers / no like leaderboard",
  },
  feed_banner4: {
    zh: "。反应是给作者的鼓励信号,不是人气分。(Phase 2 预览 · 真实版需登录 + 审核 + 阿里云 OSS)",
    en: ". Reactions are encouragement signals for the author, not popularity scores. (Phase 2 preview · real version needs login + moderation + Alibaba OSS)",
  },
  feed_ph: {
    zh: "发一条 build 动态到本期 cohort……",
    en: "Post a build update to your cohort…",
  },
  feed_visible: { zh: "仅本期 cohort · 导师可见", en: "Cohort-only · mentor-visible" },
  feed_publish: { zh: "发布", en: "Post" },
  feed_media_note: {
    zh: "图片 / 视频:真实版会先过内容安全审核才进 feed(Phase 2)。原型不持久化。",
    en: "Image / video: the real version runs content-safety moderation before posting (Phase 2). Prototype isn't persisted.",
  },
  feed_mentor: { zh: "导师可见", en: "Mentor-visible" },
  fr_useful: { zh: "我会用", en: "I'd use it" },
  fr_respect: { zh: "respect", en: "respect" },
  fr_smart_pivot: { zh: "聪明的转向", en: "smart pivot" },
  fr_want_more: { zh: "想看后续", en: "want more" },

  // 移动版 /path
  pm_project: { zh: "项目「burbur」", en: "building 「burbur」" },
  pm_origin: { zh: "起点", en: "Start" },
  pm_path: { zh: "路径", en: "Path" },
  pm_me: { zh: "我", en: "Me" },
  pm_capture: { zh: "记录今天 · 拍一段", en: "Log today · record" },
  pm_done: { zh: "今天已记录", en: "Logged today" },

  // 创作地球 CreationGlobe
  cg_title: {
    zh: "创作地球 · Build in Public",
    en: "Creation Galaxy · Build in Public",
  },
  cg_sub: {
    zh: "{n} 位 builder 在同一个创作地球里公开 build —— 每个人都是一颗星球。拖动任意 bubble,移动鼠标地球会倾斜;点一个看 ta 的公开页。",
    en: "{n} builders building in public in one galaxy — each is a planet. Drag any bubble, move your mouse to tilt, click one to open their public page.",
  },
  cg_input_ph: {
    zh: "输入你的名字,落到创作地球上",
    en: "Type your name to land on the galaxy",
  },
  cg_find: { zh: "找到我", en: "Find me" },
  cg_hint: {
    zh: "可拖动星球、鼠标悬停地球倾斜;点右侧卡片头像上传你的照片。原型演示:真实登录 + 持久化在 Phase 2(Supabase)。",
    en: "Drag planets, hover to tilt; tap the card avatar to upload your photo. Prototype — real login + persistence in Phase 2 (Supabase).",
  },
  cg_you: { zh: "你", en: "You" },
  cg_building: { zh: "正在公开 build ·", en: "Building in public ·" },
  cg_public: { zh: "公开页", en: "Public" },
  cg_open_full: { zh: "打开完整公开页", en: "Open full public page" },
  cg_go_build: { zh: "去工作台 build", en: "Go build in the workspace" },
  cg_you_empty: {
    zh: "这是你的位置。点头像上传照片,开始记录,你的公开页就会在这里长出来。",
    en: "This is your spot. Tap the avatar to add a photo, start logging, and your public page grows here.",
  },
  cg_isbuild: { zh: " 正在 build「", en: " is building 「" },
  cg_demo_note: {
    zh: "(demo · 公开页占位;真实数据在 Phase 2 接入)",
    en: "(demo · placeholder public page; real data lands in Phase 2)",
  },

  // build in public
  build_public_btn: { zh: "公开 build", en: "Build in Public" },
  back_workspace: { zh: "返回工作台", en: "Back to workspace" },
  public_badge: { zh: "公开页 · 所有人可见", en: "Public page · anyone can see" },
  building_public: {
    zh: "正在公开 build 这个项目,欢迎围观。",
    en: "is building this in public — follow along.",
  },
  public_updates: { zh: "进展", en: "Updates" },
  about_build: { zh: "在 build 什么", en: "What I'm building" },
  copy: { zh: "复制", en: "Copy" },
  copied: { zh: "已复制", en: "Copied" },

  // input / output groups + AI generate
  grp_input: { zh: "录入", en: "Input" },
  grp_output: { zh: "产出 · AI", en: "Output · AI" },
  ai_output_note: {
    zh: "AI 产出 · 由你的录入自动生成,可手动微调",
    en: "AI output · generated from your inputs, editable",
  },
  ai_generate: { zh: "由 AI 生成", en: "Generate with AI" },

  // founder journey progress
  journey_title: {
    zh: "Founder Journey · 创业旅程进度",
    en: "Founder Journey progress",
  },
  journey_done: { zh: "已完成 {x} / {n} 步", en: "{x} of {n} milestones" },
  cnt_interviews: { zh: "访谈", en: "interviews" },
  cnt_iterations: { zh: "迭代", en: "iterations" },
  cnt_feedback: { zh: "反馈", en: "feedback" },
  cnt_entries: { zh: "记录", en: "entries" },

  // tabs
  tab_timeline: { zh: "成长时间线", en: "Timeline" },
  tab_capture: { zh: "过程记录", en: "Process Log" },
  tab_portfolio: { zh: "作品集", en: "Portfolio" },
  tab_report: { zh: "成长报告", en: "Growth Report" },
  tab_digest: { zh: "家长周报", en: "Parent Digest" },

  // composer
  composer_ph: {
    zh: "今天有什么进展?写下来——一句话也可以。",
    en: "What did you make progress on today? One line is enough.",
  },
  metrics_ph: {
    zh: "关键数据(可选,逗号分隔,如:8 笔成交, ¥320 GMV)",
    en: "Key metrics (optional, comma-separated — e.g. 8 deals, ¥320 GMV)",
  },
  btn_record: { zh: "记录", en: "Log" },
  today: { zh: "今天", en: "Today" },

  // entry types
  type_idea: { zh: "想法", en: "Idea" },
  type_progress: { zh: "进展", en: "Progress" },
  type_iterate: { zh: "迭代", en: "Iterate" },
  type_milestone: { zh: "里程碑", en: "Milestone" },
  type_review: { zh: "复盘", en: "Review" },

  // timeline
  timeline_empty: {
    zh: "还没有记录。写下你项目的第一条进展,开始你的成长时间线。",
    en: "No entries yet. Write your project's first update to start your timeline.",
  },

  // portfolio
  outcomes: { zh: "成果", en: "Outcomes" },
  from_process: { zh: "来自过程记录", en: "From process log" },
  ic_interviews: { zh: "{n} 次访谈记录", en: "{n} interviews" },
  ic_iterations: { zh: "{n} 次迭代", en: "{n} iterations" },
  ic_feedback: { zh: "{n} 条反馈闭环", en: "{n} feedback loops" },
  upload_evidence: { zh: "上传证据", en: "Upload evidence" },
  pf_kicker: { zh: "创业者作品集", en: "Founder Portfolio" },
  pf_built_in: { zh: "9 天 build", en: "Built in 9 days" },
  pf_highlights: { zh: "成果亮点", en: "Highlights" },

  // 成长进度(Layer D)
  tab_progress: { zh: "成长进度", en: "Progress" },
  pg_intro: {
    zh: "把课程变成一条可解锁的路 —— 记录越多,关卡越亮。不评分,只看真实行为。",
    en: "Turn the program into an unlockable path — the more you log, the more lights up. No grades, just real actions.",
  },
  pg_streak: { zh: "连续记录", en: "Logging streak" },
  pg_streak_unit: { zh: "天最长连续", en: "longest streak (days)" },
  pg_days_logged: { zh: "{x} / {n} 天有记录", en: "{x} / {n} days logged" },
  pg_path: { zh: "Founder 路径", en: "Founder path" },
  pg_path_done: { zh: "{x} / {n} 关已解锁", en: "{x} / {n} unlocked" },
  pg_goal: { zh: "终点", en: "Goal" },
  pg_next: { zh: "下一关", en: "Next" },
  pg_unlocked: { zh: "刚解锁", en: "Just unlocked" },
  pg_evidence: { zh: "证据完整度", en: "Evidence completeness" },
  pg_evidence_done: {
    zh: "{x} / {n} 个章节已有证据",
    en: "{x} / {n} sections backed by evidence",
  },
  pg_evidence_note: {
    zh: "证据越全,作品集越有说服力 —— 这里不给你打分。",
    en: "Fuller evidence makes a stronger portfolio — no grading here.",
  },
  pg_quests: { zh: "闭环任务", en: "Closed-loop quests" },
  pg_quests_note: {
    zh: "每条 = 一个「下一个最小验证」。完成一个,路径就往前一步。",
    en: 'Each = a "next minimal validation." Finish one to move forward.',
  },
  pg_quests_progress: { zh: "完成 {x} / {n}", en: "{x} / {n} done" },
  pg_mark_done: { zh: "标记完成", en: "Mark done" },
  pg_quest_done: { zh: "已完成", en: "Done" },
  pg_q_interview: {
    zh: "本周再找 1 个用户聊 15 分钟,验证一个假设",
    en: "Talk to 1 more user for 15 min this week to test an assumption",
  },
  pg_q_loop: {
    zh: "把最近一条反馈变成一次具体迭代",
    en: "Turn your latest feedback into a concrete iteration",
  },
  nd_streak: { zh: "已连续记录 {x} 天", en: "{x}-day logging streak" },
  nd_open: { zh: "看成长进度", en: "View progress" },

  // 桌面 living-path(对齐移动版 /path)
  pp_toward: { zh: "通往第一个付费用户", en: "To your first paying user" },
  pp_streak: { zh: "连续 {x} 天", en: "{x}-day streak" },
  pp_nodes: { zh: "{x} / {n} 个关键节点", en: "{x} / {n} key milestones" },
  cel_milestone: { zh: "里程碑达成", en: "Milestone reached" },

  // composer → portfolio 打通
  cmp_add_media: { zh: "图片 / 视频", en: "Image / video" },
  cmp_sink_to: { zh: "沉淀到作品集", en: "Save to portfolio" },
  cmp_sank: {
    zh: "已沉淀到作品集 · {s}",
    en: "Saved to portfolio · {s}",
  },

  // growth report
  report_note: {
    zh: "这份报告不给孩子打分。它记录学生在真实项目中做了什么,以及这些行为指向的能力。每一条都能追溯到他自己的记录。",
    en: "This report doesn't grade the student. It records what they actually did in a real project and the abilities those actions point to — every item traceable to their own log.",
  },
  status_shown: { zh: "已展现", en: "Demonstrated" },
  status_developing: { zh: "发展中", en: "Developing" },
  source: { zh: "出处", en: "Source" },

  // parent digest
  digest_subject: { zh: "主题", en: "Subject" },
  digest_oneliner: { zh: "本周一句话:", en: "This week in one line: " },
  digest_edu: { zh: "教育视角", en: "Educator's note" },

  // capture
  capture_intro: {
    zh: "结构化记录你的过程——访谈、迭代、反馈。填进去的内容会自动出现在作品集对应的章节里。",
    en: "Log your process in a structured way — interviews, iterations, feedback. What you add here flows automatically into the matching portfolio section.",
  },
  iv_hint: {
    zh: "每访谈一个人记一条;会自动进作品集的 User Discovery。",
    en: "One record per interview; flows into the portfolio's User Discovery.",
  },
  it_hint: {
    zh: "每改一版记一条;会自动进作品集的 Build & Iteration。",
    en: "One record per version; flows into Build & Iteration.",
  },
  fb_hint: {
    zh: "记下「听到 → 回应 → 是否迭代」;会自动进作品集的 Feedback。",
    en: "Log heard → responded → iterated?; flows into the portfolio's Feedback.",
  },
  f_interviewee: { zh: "访谈对象", en: "Interviewee" },
  ph_interviewee: { zh: "如:同宿舍楼同学", en: "e.g. a dormmate" },
  f_acquainted: { zh: "是否认识(防样本偏差)", en: "Do you know them? (sample bias)" },
  opt_know: { zh: "认识", en: "Know them" },
  opt_stranger: { zh: "不认识", en: "Stranger" },
  f_goal: { zh: "访谈目标", en: "Goal" },
  ph_goal: { zh: "想验证什么?", en: "What are you testing?" },
  f_quotes: { zh: "金句(用户原话)", en: "Key quote (their words)" },
  f_pain: { zh: "痛点", en: "Pain points" },
  f_surprise: { zh: "意外发现", en: "Surprises" },
  btn_add: { zh: "添加", en: "Add" },
  f_version: { zh: "版本名", en: "Version" },
  ph_version: { zh: "如:分档定价 v1", en: "e.g. Tiered pricing v1" },
  f_whatchanged: { zh: "改了什么", en: "What changed" },
  f_whychanged: { zh: "为什么改(来自哪条反馈)", en: "Why (which feedback)" },
  f_result: { zh: "结果", en: "Result" },
  f_nextq: { zh: "下一个问题", en: "Next question" },
  f_source: { zh: "来源", en: "Source" },
  src_user: { zh: "用户", en: "User" },
  src_mentor: { zh: "导师", en: "Mentor" },
  src_ai: { zh: "AI", en: "AI" },
  src_self: { zh: "自我", en: "Self" },
  f_content: { zh: "反馈内容", en: "Feedback" },
  f_response: { zh: "我的回应", en: "My response" },
  f_caused: { zh: "是否产生迭代", en: "Led to an iteration?" },
  opt_yes: { zh: "是", en: "Yes" },
  opt_no: { zh: "否", en: "No" },

  // small inline labels
  lbl_goal: { zh: "目标:", en: "Goal: " },
  lbl_pain: { zh: "痛点:", en: "Pain: " },
  lbl_surprise: { zh: "意外:", en: "Surprise: " },
  lbl_why: { zh: "因:", en: "Why: " },
  lbl_result: { zh: "结果:", en: "Result: " },
  lbl_next: { zh: "下一步:", en: "Next: " },
  lbl_response: { zh: "回应:", en: "Response: " },
  badge_iterated: { zh: "已迭代", en: "iterated" },

  // evidence
  add_evidence: { zh: "添加证据", en: "Add evidence" },
  ev_title_ph: { zh: "证据标题(可选)", en: "Evidence title (optional)" },
  choose_file: { zh: "选文件 / 图片", en: "Choose file / image" },
  or_word: { zh: "或", en: "or" },
  link_ph: {
    zh: "粘贴链接(原型 / 视频 / 截图)",
    en: "Paste a link (prototype / video / screenshot)",
  },
  add_link: { zh: "加链接", en: "Add link" },
  ev_hint: {
    zh: "文档 / 图片 / 音视频链接 / 原型链接都行。(原型阶段不持久化,刷新后清空)",
    en: "Docs / images / media or prototype links. (Prototype only — cleared on reload.)",
  },
  replace_file: { zh: "替换文件", en: "Replace file" },
  save: { zh: "保存", en: "Save" },
  cancel: { zh: "取消", en: "Cancel" },
  del: { zh: "删除", en: "Delete" },
  edit: { zh: "编辑", en: "Edit" },

  // footer
  footer: {
    zh: "原型 · 数据为示例 · 生产环境:Next.js + Supabase + Vercel",
    en: "Prototype · sample data · production: Next.js + Supabase + Vercel",
  },
};

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (k: string) => string;
};

const LangContext = createContext<Ctx>({
  lang: "zh",
  setLang: () => {},
  toggle: () => {},
  t: (k) => STR[k]?.zh ?? k,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("zh");
  const [chosen, setChosen] = useState(true); // 先假定已选(避免 SSR 闪弹窗)
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const sl = localStorage.getItem("omnia_lang");
      if (sl === "en" || sl === "zh") setLangState(sl);
      setChosen(localStorage.getItem("omnia_camp") === "1");
    } catch {
      /* localStorage 不可用时忽略 */
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("omnia_lang", l);
    } catch {}
  };
  const toggle = () => setLang(lang === "zh" ? "en" : "zh");
  const t = (k: string) => STR[k]?.[lang] ?? k;
  const choose = (l: Lang) => {
    setLang(l);
    setChosen(true);
    try {
      localStorage.setItem("omnia_camp", "1");
    } catch {}
  };

  return (
    <LangContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
      {mounted && !chosen && <CampGate onChoose={choose} />}
    </LangContext.Provider>
  );
}

// 首次进入:选「中文营 / 英文营」→ 决定全站界面语言(双语,随时可在右上角改)
function CampGate({ onChoose }: { onChoose: (l: Lang) => void }) {
  const router = useRouter();
  // 选营即「进门」→ 设定语言并落到首页(语言已持久化,导航/刷新都保持)
  const pick = (l: Lang) => {
    onChoose(l);
    router.push("/");
  };
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/95 px-6 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-lg border border-brand-line bg-white p-8 text-center shadow-xl">
        <Image
          src="/omniapath-logo.png"
          alt="OMNIAPATH"
          width={860}
          height={168}
          priority
          className="mx-auto h-6 w-auto"
        />
        <h2 className="mt-6 text-xl font-bold text-brand-ink">
          选择你的营 · Choose your camp
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-brand-gray">
          界面语言随营切换,随时可在右上角更改。
          <br />
          Language follows your camp — switch anytime up top.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => pick("zh")}
            className="tap rounded-lg bg-brand-blue px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-blue-light"
          >
            中文营
          </button>
          <button
            type="button"
            onClick={() => pick("en")}
            className="tap rounded-lg border border-brand-line px-4 py-3 text-base font-semibold text-brand-ink transition-colors hover:border-brand-blue"
          >
            English Camp
          </button>
        </div>
      </div>
    </div>
  );
}

export function useLang() {
  return useContext(LangContext);
}
