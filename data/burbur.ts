// burbur — 闭环工作流原型的数据模型 + 种子数据
// 闭环:录入沟通(input)→ 整理成可检索记录与待办(output)→ 待办驱动下一次录入(input)

export interface Customer {
  id: string;
  name: string;
  company: string;
  notes: string;
  createdAt: string;
}

export interface Meeting {
  id: string;
  customerId: string;
  date: string; // 展示用,如 "今天" / "周一"
  conversation: string; // 这次聊了什么(input)
  nextStep: string; // 下一步(output)
  done: boolean; // 下一步是否已完成
  createdAt: string;
}

export const seedCustomers: Customer[] = [
  {
    id: "c1",
    name: "张老师",
    company: "明德中学",
    notes: "负责对接夏令营合作,关心安全与师资。",
    createdAt: "2026-06-01T09:00:00.000Z",
  },
  {
    id: "c2",
    name: "王女士",
    company: "学生家长",
    notes: "孩子 15 岁,考虑 Flagship Camp,对创业方向感兴趣。",
    createdAt: "2026-06-02T09:00:00.000Z",
  },
  {
    id: "c3",
    name: "李总",
    company: "未来教育",
    notes: "潜在渠道合作,想先看一期效果。",
    createdAt: "2026-06-02T15:00:00.000Z",
  },
];

export const seedMeetings: Meeting[] = [
  {
    id: "m4",
    customerId: "c1",
    date: "今天",
    conversation:
      "张老师收到方案,反馈学校有意向,想安排一次校内宣讲让家长了解。",
    nextStep: "确认 6 月校内宣讲的时间和场地",
    done: false,
    createdAt: "2026-06-04T10:00:00.000Z",
  },
  {
    id: "m2",
    customerId: "c2",
    date: "昨天",
    conversation: "家长问营期时间和费用,孩子对创业方向很感兴趣。",
    nextStep: "把 7 月营期日程和费用单发给王女士",
    done: false,
    createdAt: "2026-06-03T14:00:00.000Z",
  },
  {
    id: "m1",
    customerId: "c1",
    date: "周一",
    conversation:
      "第一次聊夏令营合作,学校想要一个试点班,最关心安全和师资背景。",
    nextStep: "发一份师资 + 安全方案给张老师",
    done: true,
    createdAt: "2026-06-01T10:00:00.000Z",
  },
  {
    id: "m3",
    customerId: "c3",
    date: "周一",
    conversation: "初步聊渠道分成,对方想先看一期真实效果再决定。",
    nextStep: "约一次线下 demo",
    done: true,
    createdAt: "2026-06-01T16:00:00.000Z",
  },
];
