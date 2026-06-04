"use client";

import { useState, type ReactNode } from "react";
import { Plus, Check, Search, ArrowRight, RotateCcw } from "lucide-react";
import {
  seedCustomers,
  seedMeetings,
  type Customer,
  type Meeting,
} from "@/data/burbur";

type Tab = "today" | "customers" | "meetings";

const inputCls =
  "w-full border border-brand-line px-3 py-2 text-[14px] text-brand-ink placeholder:text-brand-gray focus:border-brand-blue focus:outline-none";

const TABS: { key: Tab; label: string }[] = [
  { key: "today", label: "今天" },
  { key: "customers", label: "客户" },
  { key: "meetings", label: "会议" },
];

export function BurburApp() {
  const [customers, setCustomers] = useState<Customer[]>(seedCustomers);
  const [meetings, setMeetings] = useState<Meeting[]>(seedMeetings);
  const [tab, setTab] = useState<Tab>("today");

  const nameOf = (id: string) =>
    customers.find((c) => c.id === id)?.name ?? "—";
  const openFollowUps = meetings.filter((m) => m.nextStep.trim() && !m.done);

  // input → 录入一次沟通(必要时顺手建客户)
  function logMeeting(custName: string, conversation: string, nextStep: string) {
    const name = custName.trim();
    let cust = customers.find((c) => c.name === name);
    if (!cust) {
      cust = {
        id: crypto.randomUUID(),
        name,
        company: "",
        notes: "",
        createdAt: new Date().toISOString(),
      };
      setCustomers((p) => [...p, cust as Customer]);
    }
    const m: Meeting = {
      id: crypto.randomUUID(),
      customerId: cust.id,
      date: "今天",
      conversation: conversation.trim(),
      nextStep: nextStep.trim(),
      done: false,
      createdAt: new Date().toISOString(),
    };
    setMeetings((p) => [m, ...p]);
  }

  function toggleDone(id: string) {
    setMeetings((p) =>
      p.map((m) => (m.id === id ? { ...m, done: !m.done } : m)),
    );
  }

  function addCustomer(name: string, company: string) {
    setCustomers((p) => [
      ...p,
      {
        id: crypto.randomUUID(),
        name: name.trim(),
        company: company.trim(),
        notes: "",
        createdAt: new Date().toISOString(),
      },
    ]);
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* header */}
      <header className="border-b border-brand-line">
        <div className="mx-auto max-w-3xl px-5 py-5 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold tracking-tight text-brand-blue">
                burbur
              </span>
              <span className="text-sm text-brand-gray">闭环工作流</span>
            </div>
            <a
              href="/"
              className="text-[13px] text-brand-gray transition-colors hover:text-brand-ink"
            >
              ← OMNIAPATH Logs
            </a>
          </div>
          <p className="mt-1.5 text-sm text-brand-gray">
            客户信息和每次 meeting 对话都存得下、找得到,output 自动驱动下一步。
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <LoopChip>录入 input</LoopChip>
            <ArrowRight size={13} className="text-brand-gray" />
            <LoopChip>整理 + 待办 output</LoopChip>
            <ArrowRight size={13} className="text-brand-gray" />
            <LoopChip>驱动下一次 input</LoopChip>
            <RotateCcw size={13} className="text-brand-gray" />
          </div>
        </div>
      </header>

      {/* tabs */}
      <nav className="border-b border-brand-line">
        <div className="mx-auto flex max-w-3xl gap-6 px-5 sm:px-8">
          {TABS.map((tb) => (
            <button
              key={tb.key}
              type="button"
              onClick={() => setTab(tb.key)}
              className={`-mb-px whitespace-nowrap border-b-2 py-3 text-sm transition-colors ${
                tab === tb.key
                  ? "border-brand-blue font-medium text-brand-ink"
                  : "border-transparent text-brand-gray hover:text-brand-ink"
              }`}
            >
              {tb.label}
              {tb.key === "today" && openFollowUps.length > 0
                ? ` (${openFollowUps.length})`
                : ""}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 sm:px-8">
        {tab === "today" && (
          <TodayView
            customers={customers}
            openFollowUps={openFollowUps}
            nameOf={nameOf}
            onLog={logMeeting}
            onDone={toggleDone}
          />
        )}
        {tab === "customers" && (
          <CustomersView
            customers={customers}
            meetings={meetings}
            onAdd={addCustomer}
          />
        )}
        {tab === "meetings" && (
          <MeetingsView
            meetings={meetings}
            nameOf={nameOf}
            onDone={toggleDone}
          />
        )}
      </main>

      <footer className="mt-auto border-t border-brand-line">
        <div className="mx-auto max-w-3xl px-5 py-5 sm:px-8">
          <p className="text-xs text-brand-gray">
            burbur 原型 · 数据为示例,刷新后清空 · 闭环:input → output → input
          </p>
        </div>
      </footer>
    </div>
  );
}

function LoopChip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-[4px] bg-brand-tint px-2 py-1 font-medium text-brand-blue">
      {children}
    </span>
  );
}

// ── Today:input(录入)→ output(待跟进)──────────────────────────
function TodayView({
  customers,
  openFollowUps,
  nameOf,
  onLog,
  onDone,
}: {
  customers: Customer[];
  openFollowUps: Meeting[];
  nameOf: (id: string) => string;
  onLog: (cust: string, conversation: string, nextStep: string) => void;
  onDone: (id: string) => void;
}) {
  const [cust, setCust] = useState("");
  const [conversation, setConversation] = useState("");
  const [nextStep, setNextStep] = useState("");

  const canSave = cust.trim().length > 0 && conversation.trim().length > 0;

  function save() {
    if (!canSave) return;
    onLog(cust, conversation, nextStep);
    setCust("");
    setConversation("");
    setNextStep("");
  }

  return (
    <div className="space-y-8">
      {/* input */}
      <div className="border border-brand-line p-4 sm:p-5">
        <h2 className="text-sm font-medium text-brand-gray">
          记录一次沟通 · input
        </h2>
        <div className="mt-3 space-y-3">
          <input
            list="burbur-customers"
            className={inputCls}
            placeholder="客户(选已有,或直接输入新名字)"
            value={cust}
            onChange={(e) => setCust(e.target.value)}
          />
          <datalist id="burbur-customers">
            {customers.map((c) => (
              <option key={c.id} value={c.name} />
            ))}
          </datalist>
          <textarea
            rows={3}
            className={`${inputCls} resize-none`}
            placeholder="这次聊了什么?(meeting 对话 / 要点)"
            value={conversation}
            onChange={(e) => setConversation(e.target.value)}
          />
          <input
            className={inputCls}
            placeholder="下一步要做什么?(会变成待办)"
            value={nextStep}
            onChange={(e) => setNextStep(e.target.value)}
          />
          <button
            type="button"
            onClick={save}
            disabled={!canSave}
            className="inline-flex items-center justify-center gap-1.5 bg-brand-blue px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={16} strokeWidth={2} />
            保存这次沟通
          </button>
        </div>
      </div>

      {/* output */}
      <div>
        <h2 className="text-sm font-medium text-brand-gray">
          待跟进 · output（{openFollowUps.length}）
        </h2>
        {openFollowUps.length === 0 ? (
          <p className="mt-3 text-sm text-brand-gray">
            都跟进完了。录入新的沟通,这里会自动生成下一步。
          </p>
        ) : (
          <ul className="mt-2 border-t border-brand-line">
            {openFollowUps.map((m) => (
              <li
                key={m.id}
                className="flex items-start justify-between gap-3 border-b border-brand-line py-3"
              >
                <div className="min-w-0">
                  <p className="text-[15px] text-brand-ink">
                    <span className="font-medium">{nameOf(m.customerId)}</span>
                    {" · "}
                    {m.nextStep}
                  </p>
                  <p className="mt-0.5 truncate text-[13px] text-brand-gray">
                    来自:{m.conversation}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDone(m.id)}
                  className="inline-flex flex-none items-center gap-1 border border-brand-line px-2.5 py-1 text-[13px] text-brand-gray transition-colors hover:border-brand-blue hover:text-brand-blue"
                >
                  <Check size={14} strokeWidth={2} />
                  完成
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-3 text-xs leading-relaxed text-brand-gray">
          这些待办来自你录入的 meeting——output 回来驱动你今天的下一步,形成闭环。
        </p>
      </div>
    </div>
  );
}

// ── Customers:可搜索 + 新增 ───────────────────────────────────
function CustomersView({
  customers,
  meetings,
  onAdd,
}: {
  customers: Customer[];
  meetings: Meeting[];
  onAdd: (name: string, company: string) => void;
}) {
  const [q, setQ] = useState("");
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");

  const filtered = customers.filter((c) =>
    `${c.name} ${c.company} ${c.notes}`.toLowerCase().includes(q.toLowerCase()),
  );

  function add() {
    if (!name.trim()) return;
    onAdd(name, company);
    setName("");
    setCompany("");
    setAdding(false);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-0 flex-1">
          <Search
            size={15}
            strokeWidth={1.75}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-brand-gray"
          />
          <input
            className={`${inputCls} pl-9`}
            placeholder="搜索客户(名字 / 公司 / 备注)"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <button
          type="button"
          onClick={() => setAdding((v) => !v)}
          className="inline-flex flex-none items-center gap-1.5 border border-brand-line px-3 py-2 text-[13px] text-brand-gray transition-colors hover:border-brand-blue-light hover:text-brand-ink"
        >
          <Plus size={15} strokeWidth={2} />
          新客户
        </button>
      </div>

      {adding && (
        <div className="mt-3 flex flex-wrap items-center gap-2 border border-brand-line p-3">
          <input
            className={`${inputCls} min-w-[120px] flex-1`}
            placeholder="名字"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className={`${inputCls} min-w-[120px] flex-1`}
            placeholder="公司 / 身份"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
          <button
            type="button"
            onClick={add}
            disabled={!name.trim()}
            className="bg-brand-blue px-3 py-2 text-[13px] font-medium text-white transition-colors hover:bg-brand-blue-light disabled:cursor-not-allowed disabled:opacity-40"
          >
            添加
          </button>
        </div>
      )}

      <div className="mt-4 border-t border-brand-line">
        {filtered.map((c) => {
          const ms = meetings.filter((m) => m.customerId === c.id);
          const open = ms.filter((m) => m.nextStep.trim() && !m.done).length;
          return (
            <div key={c.id} className="border-b border-brand-line py-4">
              <div className="flex items-baseline gap-2">
                <h3 className="text-[15px] font-semibold text-brand-ink">
                  {c.name}
                </h3>
                {c.company && (
                  <span className="text-xs text-brand-gray">{c.company}</span>
                )}
              </div>
              {c.notes && (
                <p className="mt-1 text-[14px] text-brand-gray">{c.notes}</p>
              )}
              <p className="mt-1.5 text-xs text-brand-gray">
                {ms.length} 次 meeting · {open} 待跟进
              </p>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="py-4 text-sm text-brand-gray">没有匹配的客户。</p>
        )}
      </div>
    </div>
  );
}

// ── Meetings:全部对话可搜索 ───────────────────────────────────
function MeetingsView({
  meetings,
  nameOf,
  onDone,
}: {
  meetings: Meeting[];
  nameOf: (id: string) => string;
  onDone: (id: string) => void;
}) {
  const [q, setQ] = useState("");

  const filtered = meetings.filter((m) =>
    `${nameOf(m.customerId)} ${m.conversation} ${m.nextStep}`
      .toLowerCase()
      .includes(q.toLowerCase()),
  );

  return (
    <div>
      <div className="relative">
        <Search
          size={15}
          strokeWidth={1.75}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-brand-gray"
        />
        <input
          className={`${inputCls} pl-9`}
          placeholder="搜索会议对话 / 客户 / 下一步"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="mt-4 border-t border-brand-line">
        {filtered.map((m) => (
          <div key={m.id} className="border-b border-brand-line py-4">
            <div className="flex items-baseline gap-2">
              <h3 className="text-[15px] font-semibold text-brand-ink">
                {nameOf(m.customerId)}
              </h3>
              <span className="text-xs text-brand-gray">{m.date}</span>
            </div>
            <p className="mt-1.5 text-[15px] leading-relaxed text-brand-ink">
              {m.conversation}
            </p>
            {m.nextStep && (
              <div className="mt-2 flex items-center gap-2">
                <span className="text-[13px] text-brand-gray">下一步:</span>
                <span className="text-[13px] text-brand-ink">{m.nextStep}</span>
                {m.done ? (
                  <span className="rounded-[4px] bg-[#f2f2f2] px-1.5 py-0.5 text-xs text-brand-gray">
                    已完成
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onDone(m.id)}
                    className="inline-flex items-center gap-1 text-xs text-brand-blue transition-colors hover:text-brand-blue-light"
                  >
                    <Check size={12} strokeWidth={2} />
                    标记完成
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="py-4 text-sm text-brand-gray">没有匹配的会议。</p>
        )}
      </div>
    </div>
  );
}
