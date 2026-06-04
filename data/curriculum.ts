export type DeliverableType =
  | "reflection"
  | "interview_notes"
  | "business_plan"
  | "bmc"
  | "product_description_doc"
  | "mvp_link"
  | "mvp_demo_video"
  | "first_pitch_video"
  | "pitch_deck"
  | "pitch_v2"
  | "mock_pitch_video"
  | "final_pitch_draft"
  | "final_pitch_video"
  | "image"
  | "nvidia_cert_progress"
  | "company_visit_notes"
  | "presentation_video"
  | "final_reflection";

export type ScheduleBlock = { time: string; title: string };

export type CurriculumDay = {
  day_number: number;
  date: string;
  theme_en: string;
  theme_zh: string;
  subtitle: string;
  schedule: ScheduleBlock[];
  pedagogy_note?: string;
  required_deliverables: DeliverableType[];
  ai_coach_prompts: string[];
};

export const CURRICULUM: CurriculumDay[] = [
  {
    day_number: 1,
    date: "2026-07-16",
    theme_en: "Ideation & Problem Discovery",
    theme_zh: "痛点挖掘",
    subtitle: "想法路演 + 团队组建 + 用户挑战",
    schedule: [
      { time: "9:00 – 10:00", title: "个人想法路演 + Feedback" },
      { time: "11:00 – 12:00", title: "团队组建" },
      { time: "13:30 – 14:15", title: "What is MVP" },
      {
        time: "14:30 – 16:30",
        title:
          "Team Time:MVP Brainstorm + BMC + 用户画像 + 竞品分析",
      },
      {
        time: "16:30 – 17:00",
        title: "Secret Challenge:找用户 challenge",
      },
      {
        time: "17:00",
        title: "Group Reflection + Life Odyssey 练习(Designing Your Life)",
      },
    ],
    pedagogy_note:
      "贯穿主题:AI Native 引入 —— 从今天起,每日 reflection 用语音 + AI 结构化。",
    required_deliverables: ["reflection", "image"],
    ai_coach_prompts: [
      "你的 idea pitch 听完了 mentor feedback,你打算怎么调整?",
      "你的目标用户是 A,但你现在还不认识 A —— 你今天可以怎么找到第一个 A?",
    ],
  },
  {
    day_number: 2,
    date: "2026-07-17",
    theme_en: "Market Research & Idea Validation",
    theme_zh: "市场调研",
    subtitle: "真实用户访谈 + 客户发现成果展示",
    schedule: [
      { time: "9:00 – 9:45", title: "Talk to Customers(怎样采访客户)" },
      {
        time: "10:00 – 12:00",
        title: "Team Time:Interview Your Customers(用 worksheet 框架)",
      },
      { time: "13:30 – 14:15", title: "Venture Capital 101" },
      { time: "14:45+", title: "Mentor 给 feedback + Wrap up insights" },
      { time: "17:00 – 18:00", title: "Dinner Break" },
      {
        time: "晚饭后",
        title: "Present Customer Discovery(每组讲今天找到了什么)",
      },
    ],
    pedagogy_note:
      "不能只靠问卷,必须有 real ppl insights —— 对面坐下聊。",
    required_deliverables: [
      "interview_notes",
      "reflection",
      "presentation_video",
    ],
    ai_coach_prompts: [
      "你今天访谈的 5 个人里,有几个真的有这个问题?有几个只是出于礼貌点头?",
      "把你听到的最意外的一句话告诉我 —— 那一句往往是你方向对不对的关键信号。",
    ],
  },
  {
    day_number: 3,
    date: "2026-07-18",
    theme_en: "Business Model Design",
    theme_zh: "商业模式设计",
    subtitle: "BMC + BP 撰写 ⭐ Business Plan EOD DUE",
    schedule: [
      { time: "9:00 – 9:45", title: "Founder's Talk(一线创业者反馈)" },
      {
        time: "10:00 – 10:45",
        title: "Business Model + MVP 5 个核心 feature 定义",
      },
      {
        time: "11:00 – 12:00",
        title: "Team Time:BMC + 教 prompt 写 product description doc",
      },
      {
        time: "13:30 – 16:30",
        title:
          "Team Time:BMC feedback + Business Plan Writing(mentor 巡回)",
      },
      { time: "17:00", title: "Group Reflection" },
      { time: "EOD ⏰", title: "BP DUE — 必须提交" },
    ],
    pedagogy_note:
      "不是每个人都要做网站 —— 什么类型的产品适合什么样的 MVP,要因项目而异。",
    required_deliverables: [
      "business_plan",
      "bmc",
      "product_description_doc",
      "reflection",
    ],
    ai_coach_prompts: [
      "如果一个投资人只问你一个问题,他最可能问什么?你怎么答?",
      "你的 BP 里最弱的一段是哪段?为什么是它?",
    ],
  },
  {
    day_number: 4,
    date: "2026-07-19",
    theme_en: "Minimal Viable Product (MVP)",
    theme_zh: "最小可行产品",
    subtitle: "Vibe Coding + AI native 编程实战",
    schedule: [
      { time: "9:00 – 9:45", title: "DGX Spark Experience 体验" },
      {
        time: "10:00 – 10:45",
        title: "Vibe Coding(AI 编程)+ intentional prompt feature 教学",
      },
      { time: "11:00 – 12:00", title: "Team Time:MVP 共创产品原型" },
      { time: "13:30 – 14:30", title: "1st Mock Pitch" },
      { time: "14:30 – 16:30", title: "Team Time:Work on MVP, BMC" },
      { time: "17:00", title: "Group Reflection" },
      { time: "EOD ⚡", title: "Challenge announce — MKT WAR 启动" },
    ],
    pedagogy_note:
      "除了网站还可以做什么? —— MVP 形式多样:Notion 页 + 表单、微信小程序、Telegram bot、视频脚本 + 分销链接、纸质 prototype + 真人扮演……",
    required_deliverables: [
      "mvp_link",
      "mvp_demo_video",
      "first_pitch_video",
      "reflection",
    ],
    ai_coach_prompts: [
      "你的 MVP 是网站吗?如果是 —— 真的需要吗?有没有更省事的形式?",
      "想象你 MVP 的第一个用户:他怎么找到你的?他怎么知道这值得花 5 分钟试一下?",
    ],
  },
  {
    day_number: 5,
    date: "2026-07-20",
    theme_en: "Deep Learning Fundamentals",
    theme_zh: "深度学习基础",
    subtitle: "NVIDIA 认证全天课",
    schedule: [
      {
        time: "9:00 – 12:00",
        title: "NVIDIA Certified Course(深度学习基础)",
      },
      { time: "13:30 – 16:30", title: "NVIDIA Certified Course 续" },
      { time: "17:00", title: "Group Reflection" },
    ],
    pedagogy_note:
      "今天不是直接为创业项目服务,但是关键的'拓宽视野'日 —— 你的项目里有没有哪一块理论上可以用 AI / ML?",
    required_deliverables: ["nvidia_cert_progress", "reflection"],
    ai_coach_prompts: [
      "你今天学的深度学习,能不能用在你的 MVP 上?",
      "如果不能直接用,你的项目里有没有哪一块理论上可以用 AI / ML?",
    ],
  },
  {
    day_number: 6,
    date: "2026-07-21",
    theme_en: "Pitch Workshop",
    theme_zh: "路演工作坊",
    subtitle: "路演结构 + 国际视角 + 人文关怀",
    schedule: [
      {
        time: "9:00 – 9:45",
        title: "Pitch structure(外籍导师主讲,国际视角)",
      },
      {
        time: "10:00 – 12:00",
        title: "Team Time:Pitch Deck 路演 PPT 制作(自己做 PPT)",
      },
      { time: "13:30 – 16:30", title: "Company Visit" },
      { time: "17:00", title: "Group Reflection" },
      { time: "EOD ⚡", title: "MKT WAR 评分日" },
    ],
    pedagogy_note:
      "PPT 自己做!AI 是工具不是替身。Pitch 中要带人文关怀视角(创业不只是商业,有价值观)。",
    required_deliverables: ["pitch_deck", "company_visit_notes", "reflection"],
    ai_coach_prompts: [
      "你的 pitch deck 第一页讲的是什么?如果只能留一页,你会留哪一页?为什么?",
    ],
  },
  {
    day_number: 7,
    date: "2026-07-22",
    theme_en: "Mock Pitch",
    theme_zh: "路演彩排",
    subtitle: "路演反馈 + 创业人文关怀",
    schedule: [
      {
        time: "9:00 – 9:45",
        title: "Business, Social Value & Care(创业与人文关怀)",
      },
      {
        time: "10:00 – 12:00",
        title: "Pitch Feedback from Entrepreneurs(一线创业者给反馈)",
      },
      { time: "13:30 – 16:30", title: "Team Time:2nd Mock Pitch" },
      { time: "17:00", title: "Group Reflection" },
    ],
    required_deliverables: ["pitch_v2", "mock_pitch_video", "reflection"],
    ai_coach_prompts: [
      "Mentor 提的 5 个问题里,哪个最让你不舒服?为什么?",
      "明天你站在投资人面前,如果只能传递一句话,那句话是什么?",
    ],
  },
  {
    day_number: 8,
    date: "2026-07-23",
    theme_en: "Final Prep",
    theme_zh: "最终准备日",
    subtitle: "Buffer 日 —— 把 demo day 想跑的一切跑一遍",
    schedule: [
      {
        time: "全天",
        title:
          "Team Time:Final pitch draft + 视频录制 + 设备调试(Barry 后续填具体安排)",
      },
      { time: "17:00", title: "Group Reflection" },
    ],
    pedagogy_note: "明天是 demo day —— 今晚之前,把所有还没定的事情定下来。",
    required_deliverables: ["final_pitch_draft", "reflection"],
    ai_coach_prompts: [
      "你明天最担心的是什么?担心的事如果真发生,你打算怎么 recover?",
    ],
  },
  {
    day_number: 9,
    date: "2026-07-24",
    theme_en: "Demo Day",
    theme_zh: "最终路演",
    subtitle: "Final Pitch + Closing Ceremony + Closing Party",
    schedule: [
      { time: "9:00 – 10:45", title: "Final Pitch & Judge(最终路演)" },
      { time: "11:00 – 12:00", title: "Closing Ceremony(闭营)" },
      { time: "18:00+", title: "Closing Party 🎉" },
    ],
    pedagogy_note:
      "今天是终点,也是起点 —— 你的 logs 页面会留下来,继续讲你的故事。",
    required_deliverables: ["final_pitch_video", "final_reflection"],
    ai_coach_prompts: [
      "今天 demo day 跑完后,如果只能记一句话,你会记下什么?",
      "回头看 9 天前那个刚入营的你,他现在的你想跟他说什么?",
    ],
  },
];

export function getCurriculumDay(dayNumber: number): CurriculumDay | undefined {
  return CURRICULUM.find((d) => d.day_number === dayNumber);
}
