"use client";

import { useState, type ReactNode } from "react";
import { Plus } from "lucide-react";
import type {
  InterviewLog,
  IterationEvent,
  FeedbackItem,
  FeedbackSource,
} from "@/data/types";
import { Reveal } from "./Reveal";
import { useLang } from "@/lib/i18n";

const inputCls =
  "w-full rounded-md border border-brand-line px-3 py-2 text-[14px] text-brand-ink placeholder:text-brand-gray focus:border-brand-blue focus:outline-none";
const labelCls = "block text-[13px] font-medium text-brand-gray";

// 反馈来源(存储为中文值)→ i18n key
const SRC_KEY: Record<string, string> = {
  用户: "src_user",
  导师: "src_mentor",
  AI: "src_ai",
  自我: "src_self",
};
const FEEDBACK_SOURCES: FeedbackSource[] = ["用户", "导师", "AI", "自我"];

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

function Shell({
  index,
  title,
  subtitle,
  hint,
  children,
}: {
  index: string;
  title: string;
  subtitle: string;
  hint: string;
  children: ReactNode;
}) {
  const { lang } = useLang();
  return (
    <section className="rounded-lg border border-brand-line p-4 sm:p-5">
      <div className="flex items-baseline gap-2.5">
        <span className="text-xs font-medium tabular-nums text-brand-gray">
          {index}
        </span>
        <h3 className="text-[15px] font-semibold text-brand-ink">{title}</h3>
        {lang === "zh" && (
          <span className="text-xs text-brand-gray">{subtitle}</span>
        )}
      </div>
      <p className="mt-1 text-xs text-brand-gray">{hint}</p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function AddBtn({ onClick, disabled }: { onClick: () => void; disabled: boolean }) {
  const { t } = useLang();
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="tap inline-flex items-center justify-center gap-1.5 rounded-md bg-brand-blue px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
    >
      <Plus size={16} strokeWidth={2} />
      {t("btn_add")}
    </button>
  );
}

function Toggle<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { label: string; value: T }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`tap rounded-[4px] border px-3 py-2 text-[13px] transition-colors ${
            value === o.value
              ? "border-brand-blue bg-brand-blue text-white"
              : "border-brand-line bg-white text-brand-gray hover:text-brand-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

// ── Interview Log ────────────────────────────────────────────
function InterviewModule({
  items,
  onAdd,
}: {
  items: InterviewLog[];
  onAdd: (i: InterviewLog) => void;
}) {
  const { t } = useLang();
  const [intervieweeType, setIntervieweeType] = useState("");
  const [acquainted, setAcquainted] = useState(true);
  const [goal, setGoal] = useState("");
  const [keyQuotes, setKeyQuotes] = useState("");
  const [painPoints, setPainPoints] = useState("");
  const [surprises, setSurprises] = useState("");

  const canAdd = intervieweeType.trim().length > 0 && goal.trim().length > 0;

  function add() {
    if (!canAdd) return;
    onAdd({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      intervieweeType: intervieweeType.trim(),
      acquainted,
      goal: goal.trim(),
      keyQuotes: keyQuotes.trim(),
      painPoints: painPoints.trim(),
      surprises: surprises.trim(),
    });
    setIntervieweeType("");
    setGoal("");
    setKeyQuotes("");
    setPainPoints("");
    setSurprises("");
    setAcquainted(true);
  }

  return (
    <Shell
      index="01"
      title="Interview Log"
      subtitle="用户访谈"
      hint={t("iv_hint")}
    >
      <div className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label={t("f_interviewee")}>
            <input
              className={inputCls}
              value={intervieweeType}
              onChange={(e) => setIntervieweeType(e.target.value)}
              placeholder={t("ph_interviewee")}
            />
          </Field>
          <Field label={t("f_acquainted")}>
            <Toggle
              value={acquainted ? "y" : "n"}
              onChange={(v) => setAcquainted(v === "y")}
              options={[
                { label: t("opt_know"), value: "y" },
                { label: t("opt_stranger"), value: "n" },
              ]}
            />
          </Field>
        </div>
        <Field label={t("f_goal")}>
          <input
            className={inputCls}
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder={t("ph_goal")}
          />
        </Field>
        <Field label={t("f_quotes")}>
          <textarea
            rows={2}
            className={`${inputCls} resize-none`}
            value={keyQuotes}
            onChange={(e) => setKeyQuotes(e.target.value)}
          />
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label={t("f_pain")}>
            <textarea
              rows={2}
              className={`${inputCls} resize-none`}
              value={painPoints}
              onChange={(e) => setPainPoints(e.target.value)}
            />
          </Field>
          <Field label={t("f_surprise")}>
            <textarea
              rows={2}
              className={`${inputCls} resize-none`}
              value={surprises}
              onChange={(e) => setSurprises(e.target.value)}
            />
          </Field>
        </div>
        <AddBtn onClick={add} disabled={!canAdd} />
      </div>

      {items.length > 0 && (
        <ul className="mt-5 space-y-3 border-t border-brand-line pt-4">
          {items.map((it) => (
            <li key={it.id} className="text-[14px]">
              <div className="flex items-center gap-2">
                <span className="font-medium text-brand-ink">
                  {it.intervieweeType}
                </span>
                <span className="rounded-[4px] bg-[#f2f2f2] px-1.5 py-0.5 text-xs text-brand-gray">
                  {it.acquainted ? t("opt_know") : t("opt_stranger")}
                </span>
              </div>
              <p className="mt-1 text-brand-gray">
                {t("lbl_goal")}
                {it.goal}
              </p>
              {it.keyQuotes && (
                <p className="mt-1 text-brand-ink">{it.keyQuotes}</p>
              )}
              {it.painPoints && (
                <p className="mt-1 text-brand-gray">
                  {t("lbl_pain")}
                  {it.painPoints}
                </p>
              )}
              {it.surprises && (
                <p className="mt-1 text-brand-gray">
                  {t("lbl_surprise")}
                  {it.surprises}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </Shell>
  );
}

// ── Iteration Timeline ───────────────────────────────────────
function IterationModule({
  items,
  onAdd,
}: {
  items: IterationEvent[];
  onAdd: (i: IterationEvent) => void;
}) {
  const { t } = useLang();
  const [version, setVersion] = useState("");
  const [whatChanged, setWhatChanged] = useState("");
  const [whyChanged, setWhyChanged] = useState("");
  const [result, setResult] = useState("");
  const [nextQuestion, setNextQuestion] = useState("");

  const canAdd = version.trim().length > 0 && whatChanged.trim().length > 0;

  function add() {
    if (!canAdd) return;
    onAdd({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      version: version.trim(),
      whatChanged: whatChanged.trim(),
      whyChanged: whyChanged.trim(),
      result: result.trim(),
      nextQuestion: nextQuestion.trim(),
    });
    setVersion("");
    setWhatChanged("");
    setWhyChanged("");
    setResult("");
    setNextQuestion("");
  }

  return (
    <Shell
      index="02"
      title="Iteration Timeline"
      subtitle="产品迭代"
      hint={t("it_hint")}
    >
      <div className="space-y-3">
        <Field label={t("f_version")}>
          <input
            className={inputCls}
            value={version}
            onChange={(e) => setVersion(e.target.value)}
            placeholder={t("ph_version")}
          />
        </Field>
        <Field label={t("f_whatchanged")}>
          <textarea
            rows={2}
            className={`${inputCls} resize-none`}
            value={whatChanged}
            onChange={(e) => setWhatChanged(e.target.value)}
          />
        </Field>
        <Field label={t("f_whychanged")}>
          <textarea
            rows={2}
            className={`${inputCls} resize-none`}
            value={whyChanged}
            onChange={(e) => setWhyChanged(e.target.value)}
          />
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label={t("f_result")}>
            <textarea
              rows={2}
              className={`${inputCls} resize-none`}
              value={result}
              onChange={(e) => setResult(e.target.value)}
            />
          </Field>
          <Field label={t("f_nextq")}>
            <textarea
              rows={2}
              className={`${inputCls} resize-none`}
              value={nextQuestion}
              onChange={(e) => setNextQuestion(e.target.value)}
            />
          </Field>
        </div>
        <AddBtn onClick={add} disabled={!canAdd} />
      </div>

      {items.length > 0 && (
        <ul className="mt-5 space-y-3 border-t border-brand-line pt-4">
          {items.map((it) => (
            <li key={it.id} className="text-[14px]">
              <span className="font-medium text-brand-ink">{it.version}</span>
              <p className="mt-1 text-brand-ink">{it.whatChanged}</p>
              {it.whyChanged && (
                <p className="mt-1 text-brand-gray">
                  {t("lbl_why")}
                  {it.whyChanged}
                </p>
              )}
              {it.result && (
                <p className="mt-1 text-brand-gray">
                  {t("lbl_result")}
                  {it.result}
                </p>
              )}
              {it.nextQuestion && (
                <p className="mt-1 text-brand-gray">
                  {t("lbl_next")}
                  {it.nextQuestion}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </Shell>
  );
}

// ── Feedback Loop Tracker ────────────────────────────────────
function FeedbackModule({
  items,
  onAdd,
}: {
  items: FeedbackItem[];
  onAdd: (f: FeedbackItem) => void;
}) {
  const { t } = useLang();
  const [source, setSource] = useState<FeedbackSource>("用户");
  const [content, setContent] = useState("");
  const [response, setResponse] = useState("");
  const [causedIteration, setCausedIteration] = useState(false);

  const canAdd = content.trim().length > 0;

  function add() {
    if (!canAdd) return;
    onAdd({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      source,
      content: content.trim(),
      response: response.trim(),
      causedIteration,
    });
    setSource("用户");
    setContent("");
    setResponse("");
    setCausedIteration(false);
  }

  return (
    <Shell
      index="03"
      title="Feedback Loop"
      subtitle="反馈闭环"
      hint={t("fb_hint")}
    >
      <div className="space-y-3">
        <Field label={t("f_source")}>
          <Toggle
            value={source}
            onChange={setSource}
            options={FEEDBACK_SOURCES.map((s) => ({
              label: t(SRC_KEY[s]),
              value: s,
            }))}
          />
        </Field>
        <Field label={t("f_content")}>
          <textarea
            rows={2}
            className={`${inputCls} resize-none`}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </Field>
        <Field label={t("f_response")}>
          <textarea
            rows={2}
            className={`${inputCls} resize-none`}
            value={response}
            onChange={(e) => setResponse(e.target.value)}
          />
        </Field>
        <Field label={t("f_caused")}>
          <Toggle
            value={causedIteration ? "y" : "n"}
            onChange={(v) => setCausedIteration(v === "y")}
            options={[
              { label: t("opt_yes"), value: "y" },
              { label: t("opt_no"), value: "n" },
            ]}
          />
        </Field>
        <AddBtn onClick={add} disabled={!canAdd} />
      </div>

      {items.length > 0 && (
        <ul className="mt-5 space-y-3 border-t border-brand-line pt-4">
          {items.map((it) => (
            <li key={it.id} className="text-[14px]">
              <div className="flex items-center gap-2">
                <span className="rounded-[4px] bg-[#f2f2f2] px-1.5 py-0.5 text-xs text-brand-gray">
                  {t(SRC_KEY[it.source])}
                </span>
                {it.causedIteration && (
                  <span className="rounded-[4px] bg-brand-tint px-1.5 py-0.5 text-xs font-medium text-brand-blue">
                    {t("badge_iterated")}
                  </span>
                )}
              </div>
              <p className="mt-1 text-brand-ink">{it.content}</p>
              {it.response && (
                <p className="mt-1 text-brand-gray">
                  {t("lbl_response")}
                  {it.response}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </Shell>
  );
}

export function CaptureView({
  interviews,
  iterations,
  feedbacks,
  onAddInterview,
  onAddIteration,
  onAddFeedback,
}: {
  interviews: InterviewLog[];
  iterations: IterationEvent[];
  feedbacks: FeedbackItem[];
  onAddInterview: (i: InterviewLog) => void;
  onAddIteration: (i: IterationEvent) => void;
  onAddFeedback: (f: FeedbackItem) => void;
}) {
  const { t } = useLang();
  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-brand-gray">
        {t("capture_intro")}
      </p>
      <Reveal>
        <InterviewModule items={interviews} onAdd={onAddInterview} />
      </Reveal>
      <Reveal delay={60}>
        <IterationModule items={iterations} onAdd={onAddIteration} />
      </Reveal>
      <Reveal delay={120}>
        <FeedbackModule items={feedbacks} onAdd={onAddFeedback} />
      </Reveal>
    </div>
  );
}
