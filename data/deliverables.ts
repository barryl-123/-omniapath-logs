import type { DeliverableType } from "./curriculum";

export type DeliverableInputKind = "textarea" | "url";

export type DeliverableMeta = {
  type: DeliverableType;
  label: string;
  description: string;
  input_kind: DeliverableInputKind;
  publishable: boolean;
  url_hint?: string;
  textarea_placeholder?: string;
};

export const DELIVERABLES: Record<DeliverableType, DeliverableMeta> = {
  reflection: {
    type: "reflection",
    label: "Daily Reflection",
    description:
      "今天做了什么 / 学到了什么 / 明天打算干啥。M3 上线后这里默认是语音输入。",
    input_kind: "textarea",
    publishable: true,
    textarea_placeholder: "今天的 reflection……",
  },
  interview_notes: {
    type: "interview_notes",
    label: "User Interview Notes",
    description: "5 段访谈记录(每段:对方背景、说的关键话、你的发现)。",
    input_kind: "textarea",
    publishable: true,
    textarea_placeholder: "Interview 1: 对方是…… 关键话:…… 我的发现:……",
  },
  business_plan: {
    type: "business_plan",
    label: "Business Plan ⭐",
    description: "EOD 必交。可以贴 Notion / Google Docs / PDF 链接。",
    input_kind: "url",
    publishable: true,
    url_hint: "https://docs.google.com/...",
  },
  bmc: {
    type: "bmc",
    label: "Business Model Canvas",
    description: "BMC 图片或链接(在线工具如 Strategyzer 也行)。",
    input_kind: "url",
    publishable: true,
    url_hint: "https://… (BMC 图片或在线 BMC 链接)",
  },
  product_description_doc: {
    type: "product_description_doc",
    label: "Product Description Doc",
    description: "用 prompt 写出来的产品描述 doc(AI native 实战的产物)。",
    input_kind: "url",
    publishable: false,
    url_hint: "https://docs.google.com/... 或 Notion 链接",
  },
  mvp_link: {
    type: "mvp_link",
    label: "MVP Link",
    description: "你的 MVP URL(网站 / Notion / Telegram bot / Tally form 等)。",
    input_kind: "url",
    publishable: true,
    url_hint: "https://your-mvp.example.com",
  },
  mvp_demo_video: {
    type: "mvp_demo_video",
    label: "MVP Demo Video",
    description: "录一段 1-2 分钟的 demo,贴 YouTube / Loom / B 站链接。",
    input_kind: "url",
    publishable: true,
    url_hint: "https://www.loom.com/share/...",
  },
  first_pitch_video: {
    type: "first_pitch_video",
    label: "First Pitch (45s)",
    description: "你的第一次 45 秒口头介绍。",
    input_kind: "url",
    publishable: false,
    url_hint: "https://www.loom.com/share/...",
  },
  pitch_deck: {
    type: "pitch_deck",
    label: "Pitch Deck (PDF)",
    description: "自己设计的 pitch deck PDF 链接。",
    input_kind: "url",
    publishable: true,
    url_hint: "https://docs.google.com/presentation/...",
  },
  pitch_v2: {
    type: "pitch_v2",
    label: "Pitch Deck v2",
    description: "根据 mentor 反馈迭代后的版本。",
    input_kind: "url",
    publishable: true,
    url_hint: "https://docs.google.com/presentation/...",
  },
  mock_pitch_video: {
    type: "mock_pitch_video",
    label: "Mock Pitch Video",
    description: "彩排时的 pitch 录像。",
    input_kind: "url",
    publishable: false,
    url_hint: "https://www.loom.com/share/...",
  },
  final_pitch_draft: {
    type: "final_pitch_draft",
    label: "Final Pitch Draft",
    description: "Demo day 前的最终草稿(deck + 讲稿都行)。",
    input_kind: "url",
    publishable: false,
    url_hint: "https://docs.google.com/...",
  },
  final_pitch_video: {
    type: "final_pitch_video",
    label: "Final Pitch Video ⭐",
    description: "Demo day 当天的 3 分钟最终路演。关键产出。",
    input_kind: "url",
    publishable: true,
    url_hint: "https://www.youtube.com/watch?v=...",
  },
  image: {
    type: "image",
    label: "Image / Photo",
    description: "BMC 手稿、用户画像、竞品分析等手画稿的照片(贴图床或云盘链接)。",
    input_kind: "url",
    publishable: true,
    url_hint: "https://... 图片链接",
  },
  nvidia_cert_progress: {
    type: "nvidia_cert_progress",
    label: "NVIDIA Cert Progress",
    description: "NVIDIA 认证课程进度截图(图床链接)。",
    input_kind: "url",
    publishable: false,
    url_hint: "https://... 截图链接",
  },
  company_visit_notes: {
    type: "company_visit_notes",
    label: "Company Visit Notes",
    description: "今天访问公司学到的 3 件事。",
    input_kind: "textarea",
    publishable: true,
    textarea_placeholder: "1. 第一个观察…… 2. 第二个…… 3. 第三个……",
  },
  presentation_video: {
    type: "presentation_video",
    label: "Presentation Video",
    description: "客户发现展示视频(可选)。",
    input_kind: "url",
    publishable: true,
    url_hint: "https://www.loom.com/share/...",
  },
  final_reflection: {
    type: "final_reflection",
    label: "Final Reflection",
    description: "整段 9 天旅程的 final reflection —— 你想留给一年后的自己什么。",
    input_kind: "textarea",
    publishable: true,
    textarea_placeholder: "9 天前我以为创业是…… 现在我发现……",
  },
};
