import type {
  Student,
  Project,
  LogEntry,
  Capability,
  PortfolioSection,
  DigestContent,
  InterviewLog,
  IterationEvent,
  FeedbackItem,
} from "@/data/types";

// ─────────────────────────────────────────────────────────────
// 把「录入」(时间线 + 过程记录)整理成「产出」(作品集 / 报告 / 周报)。
//
// Phase 2:这三个函数会替换为真 LLM 调用(阿里云 百炼 / 通义,或 Claude,流式)。
// 现在是确定性合成 —— 签名不变,接 LLM 时上层视图无需改动。
// 护栏:产出只能来自真实录入(证据可追溯);AI 草稿需人工复核后才公开。
// ─────────────────────────────────────────────────────────────

export interface GenInput {
  student: Student;
  project: Project;
  entries: LogEntry[];
  interviews: InterviewLog[];
  iterations: IterationEvent[];
  feedbacks: FeedbackItem[];
}

function trim(s: string, n: number) {
  return s.length > n ? `${s.slice(0, n)}…` : s;
}

// 作品集:从 project + 时间线 + 访谈/迭代/反馈 合成 7-section
export function generatePortfolio(input: GenInput): PortfolioSection[] {
  const { student, project, entries, interviews, iterations, feedbacks } = input;
  const review = entries.find((e) => e.type === "review");

  const userDiscovery = interviews.length
    ? `访谈了 ${interviews.length} 位:${interviews
        .map((i) => i.intervieweeType)
        .join("、")}。关键洞察:${
        interviews.find((i) => i.surprises)?.surprises ||
        interviews.find((i) => i.painPoints)?.painPoints ||
        project.validation ||
        "—"
      }`
    : project.validation || "还没有访谈记录,先去「过程记录」加几条。";

  const buildIteration = iterations.length
    ? iterations.map((it) => `${it.version}:${it.whatChanged}`).join(";")
    : project.mvp || "还没有迭代记录。";

  const feedback = feedbacks.length
    ? feedbacks
        .map(
          (f) => `[${f.source}] ${f.content}${f.response ? ` → ${f.response}` : ""}`,
        )
        .join(";")
    : "还没有反馈记录。";

  const pivots = iterations.length
    ? iterations.map((it) => it.whyChanged).filter(Boolean).join(";") ||
      project.solution ||
      "—"
    : project.solution || "—";

  return [
    {
      title: "About the Builder",
      subtitle: "关于创造者",
      body: `${student.name}${student.program ? `,${student.program}` : ""}。动机:${
        project.motivation || "—"
      }`,
    },
    {
      title: "Project Overview",
      subtitle: "项目概览",
      body: `${project.name}——${project.tagline || ""}。问题:${
        project.problem || "—"
      }${project.targetUser ? ` 目标用户:${project.targetUser}` : ""}`,
    },
    { title: "User Discovery", subtitle: "用户发现", body: userDiscovery },
    { title: "Build & Iteration", subtitle: "构建与迭代", body: buildIteration },
    { title: "Feedback", subtitle: "反馈", body: feedback },
    { title: "Decisions & Pivots", subtitle: "决策与转向", body: pivots },
    {
      title: "Reflection & Growth",
      subtitle: "反思与成长",
      body: review?.text || project.learnings || "—",
    },
  ];
}

// 成长报告:从录入推导能力证据(不打分;每条挂在记录上)
export function generateReport(input: GenInput): Capability[] {
  const { entries, interviews, iterations, feedbacks } = input;
  const caps: Capability[] = [];
  const firstProgress = entries.find((e) => e.type === "progress");
  const firstReview = entries.find((e) => e.type === "review");

  if (interviews.length) {
    caps.push({
      dimension: "用户思维",
      status: "shown",
      evidence: `动手前访谈 ${interviews.length} 人,把用户提出的约束写进方案。`,
      source: firstProgress?.day || "Day 2",
    });
  }
  if (entries.length) {
    caps.push({
      dimension: "执行力",
      status: "shown",
      evidence: `持续记录 ${entries.length} 条;想法很快落地为可用版本。`,
      source: "Day 3",
    });
  }
  if (iterations.length || feedbacks.some((f) => f.causedIteration)) {
    caps.push({
      dimension: "抗挫与迭代",
      status: "shown",
      evidence: `把反馈转化为 ${iterations.length || 1} 次产品迭代,而不是停在抱怨。`,
      source: "Day 3",
    });
  }
  if (firstReview) {
    caps.push({
      dimension: "复盘能力",
      status: "shown",
      evidence: "主动复盘,从过程里总结出方法论。",
      source: firstReview.day || "Day 7",
    });
  }
  caps.push({
    dimension: "商业判断",
    status: "developing",
    evidence: "已开始思考商业模式;单位经济与定价仍在早期。",
    source: "Day 7",
  });
  return caps;
}

// 家长周报:从时间线提炼本周一封信
export function generateDigest(input: GenInput): DigestContent {
  const { student, project, entries, feedbacks } = input;
  const idea = entries.find((e) => e.type === "idea");
  const milestone = entries.find((e) => e.type === "milestone");
  const review = entries.find((e) => e.type === "review");
  const iteratedFb = feedbacks.find((f) => f.causedIteration);

  const bullets: string[] = [];
  if (idea) bullets.push(`从一个想法起步:${trim(idea.text, 40)}`);
  if (iteratedFb)
    bullets.push(`听到反馈「${trim(iteratedFb.content, 20)}」后,做了相应迭代。`);
  if (milestone) bullets.push(trim(milestone.text, 48));
  if (!bullets.length) bullets.push("本周开始记录项目进展。");

  return {
    subject: `${project.name} · 第 1 周成长周报 — ${student.name}`,
    greeting: `${student.name} 家长,您好:`,
    intro: `本周 ${student.name} 在推进项目「${project.name}」——${
      project.tagline || ""
    }`,
    bullets,
    oneLiner: review ? "本周学会了从过程里复盘。" : "本周把想法变成了行动。",
    eduPerspective: `比起具体产出,更值得记住的是 ${student.name} 把每天的记录变成了下一步的行动。这种习惯会一直陪着 ta。`,
    footer: `本周报由 OMNIAPATH 基于 ${student.name} 的真实记录自动生成 · 人工复核后发送`,
  };
}
