import { OMNIAPATH_2026 } from "./cohort";

export type Student = {
  slug: string;
  name: string;
  age: number;
  program: string;
  cohort_id: string;
  enrolled_at: string;
  parent_email: string;
  venture: {
    name: string;
    tagline: string;
    stage: "Idea" | "Building MVP" | "Live" | "First Customer" | "Scaling";
    url?: string;
  };
  metrics: {
    users: number;
    paying_customers: number;
    revenue_usd: number;
  };
  logs: {
    date: string;
    title: string;
    body: string;
  }[];
};

export const students: Student[] = [
  {
    slug: "alex-chen",
    name: "Alex Chen",
    age: 16,
    program: "OMNIAPATH 2025 Cohort",
    cohort_id: OMNIAPATH_2026.id,
    enrolled_at: "2026-04-12",
    parent_email: "alex.parent@example.com",
    venture: {
      name: "Quill",
      tagline: "AI writing tool for students",
      stage: "Building MVP",
      url: "https://quill.example.com",
    },
    metrics: {
      users: 12,
      paying_customers: 0,
      revenue_usd: 0,
    },
    logs: [
      {
        date: "2025-04-15",
        title: "First user signed up",
        body: "今天 Quill 的第一个用户注册了 —— 来自我同学的同学。我们做了 5 次访谈,他说会用。",
      },
      {
        date: "2025-04-08",
        title: "提交了第一个原型",
        body: "用 Cursor + Claude 做了第一个能跑的原型。30 行核心代码,简陋但能用。下一步:让 5 个真实用户用一周。",
      },
    ],
  },
  {
    slug: "sophia-wang",
    name: "Sophia Wang",
    age: 17,
    program: "OMNIAPATH NEXT",
    cohort_id: OMNIAPATH_2026.id,
    enrolled_at: "2026-03-28",
    parent_email: "sophia.parent@example.com",
    venture: {
      name: "BloomBox",
      tagline: "订阅式植物盲盒",
      stage: "First Customer",
      url: "https://bloombox.example.com",
    },
    metrics: {
      users: 47,
      paying_customers: 3,
      revenue_usd: 89,
    },
    logs: [
      {
        date: "2025-04-20",
        title: "第一笔付费来了",
        body: "今天有 3 个用户从免费版升级到了月度订阅(¥199 / 月)。其中一个是我妈,但另外两个是真实陌生人,这才是真的开始。",
      },
      {
        date: "2025-04-10",
        title: "在小红书发了第一条内容",
        body: "发了一个 30 秒的视频,讲 BloomBox 是什么。播放 4000+,30 个人在私信问怎么订。今晚我把 landing page 上线。",
      },
    ],
  },
];
