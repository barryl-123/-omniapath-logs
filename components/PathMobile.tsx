"use client";

import { useState, useEffect } from "react";
import { useLang } from "@/lib/i18n";
import {
  Lightbulb,
  Users,
  Target,
  RefreshCw,
  Trophy,
  Video,
  Flame,
  Home,
  Layers,
  FileText,
  User,
} from "lucide-react";

/* OMNIAPATH brand tokens */
const C = {
  deepBlue: "#0046E0",
  lightBlue: "#4A9EFF",
  ink: "#0A0A0A",
  gray: "#666666",
  line: "#E5E5E5",
  white: "#FFFFFF",
  tint: "#F2F6FF",
  soft: "#F4F4F4",
};
const FONT =
  'Inter, "PingFang SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif';

const TYPE_ICON = {
  idea: Lightbulb,
  interview: Users,
  mvp: Target,
  iterate: RefreshCw,
  milestone: Trophy,
};

// 移动版「会生长的路径」demo —— 用 Yeyang / burbur,保持与全站一致。
const STAGES = [
  {
    id: "s1",
    day: "Day 1",
    label: "第一个想法",
    en: "First idea",
    type: "idea",
    text: "团队每天开会、聊客户,但聊完就忘——想做个把对话都存下来、还能提醒我的工具。",
    origin: true,
  },
  {
    id: "s2",
    day: "Day 2",
    label: "用户访谈",
    en: "Talked to users",
    type: "interview",
    text: "访谈 5 个小团队,一致痛点是「信息散」;有人说「光存没用,得到点提醒我」。",
  },
  {
    id: "s3",
    day: "Day 3",
    label: "第一个 MVP",
    en: "First MVP",
    type: "mvp",
    text: "一个表单 + 表格零成本上线,第一条 meeting 记录进去了。",
    metric: "MVP 上线",
  },
  {
    id: "s4",
    day: "Day 3",
    label: "第一次迭代",
    en: "First iteration",
    type: "iterate",
    text: "发现录了没人回头看,改成每天早上自动把「昨天的下一步」推给我——output 回喂 input。",
  },
  {
    id: "s5",
    day: "Day 7",
    label: "首位付费用户",
    en: "First customer",
    type: "milestone",
    text: "第一个团队愿意为「能搜到 + 到点提醒」付费订阅。",
    metric: "首位付费用户",
    milestone: true,
  },
];

function PathMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 19 L12 11 L20 4"
        stroke={C.deepBlue}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="4" cy="19" r="2.3" fill={C.white} stroke={C.gray} strokeWidth="1.9" />
      <circle
        cx="12"
        cy="11"
        r="2.3"
        fill={C.white}
        stroke={C.lightBlue}
        strokeWidth="1.9"
      />
      <circle cx="20" cy="4" r="3" fill={C.deepBlue} />
    </svg>
  );
}

const REACTIONS = [
  { key: "useful", label: "我会用" },
  { key: "respect", label: "respect" },
  { key: "more", label: "想看后续" },
];

function ReactionRow() {
  const [active, setActive] = useState<Record<string, boolean>>({});
  return (
    <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
      {REACTIONS.map((r) => {
        const on = active[r.key];
        return (
          <button
            key={r.key}
            onClick={() => setActive((a) => ({ ...a, [r.key]: !a[r.key] }))}
            className="op-press"
            style={{
              border: `1px solid ${on ? C.deepBlue : C.line}`,
              background: on ? C.tint : C.white,
              color: on ? C.deepBlue : C.gray,
              borderRadius: 999,
              padding: "6px 12px",
              fontFamily: FONT,
              fontSize: 12.5,
              fontWeight: 600,
              cursor: "pointer",
              animation: on ? "op-pop 0.32s cubic-bezier(.34,1.56,.64,1)" : "none",
            }}
          >
            {r.label}
            {on ? " · 1" : ""}
          </button>
        );
      })}
    </div>
  );
}

type Stage = (typeof STAGES)[number];

function PathNode({
  stage,
  idx,
  justAdded,
}: {
  stage: Stage;
  idx: number;
  justAdded: boolean;
}) {
  const Icon = TYPE_ICON[stage.type as keyof typeof TYPE_ICON];
  const ms = "milestone" in stage && stage.milestone;
  const { lang } = useLang();
  return (
    <div
      style={{
        display: "flex",
        gap: 14,
        animation: `op-rise 0.5s cubic-bezier(.34,1.56,.64,1) both`,
        animationDelay: `${idx * 0.05}s`,
      }}
    >
      {/* rail */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: 18,
        }}
      >
        {ms && justAdded && (
          <>
            <span
              className="op-burst"
              style={{
                position: "absolute",
                top: -2,
                width: 18,
                height: 18,
                borderRadius: "50%",
                border: `2px solid ${C.deepBlue}`,
              }}
            />
            <span
              className="op-burst"
              style={{
                position: "absolute",
                top: -2,
                width: 18,
                height: 18,
                borderRadius: "50%",
                border: `2px solid ${C.lightBlue}`,
                animationDelay: "0.18s",
              }}
            />
          </>
        )}
        <div
          style={{
            width: ms ? 18 : 13,
            height: ms ? 18 : 13,
            borderRadius: "50%",
            flexShrink: 0,
            marginTop: 3,
            background: ms ? C.deepBlue : C.white,
            border: ms ? "none" : `2px solid ${stage.origin ? C.deepBlue : C.line}`,
            animation: ms ? "op-pulse 2s ease-out infinite" : "none",
          }}
        />
        <div
          style={{
            flex: 1,
            width: 2,
            background: C.deepBlue,
            opacity: 0.85,
            marginTop: 4,
            minHeight: 18,
          }}
        />
      </div>
      {/* body */}
      <div style={{ flex: 1, minWidth: 0, paddingBottom: 22 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 6,
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              fontSize: 12.5,
              fontWeight: 800,
              color: ms ? C.deepBlue : C.ink,
            }}
          >
            <Icon size={14} strokeWidth={1.9} color={ms ? C.deepBlue : C.gray} />
            {lang === "en" ? stage.en : stage.label}
          </span>
          <span
            style={{
              fontSize: 9.5,
              fontWeight: 700,
              color: C.gray,
              letterSpacing: 1.2,
              textTransform: "uppercase",
            }}
          >
            {lang === "en" ? stage.label : stage.en}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.65, color: C.ink }}>
          {stage.text}
        </p>
        {"metric" in stage && stage.metric && (
          <span
            style={{
              display: "inline-block",
              marginTop: 8,
              padding: "3px 9px",
              fontSize: 11.5,
              fontWeight: 700,
              color: C.deepBlue,
              background: C.tint,
              borderRadius: 4,
            }}
          >
            {stage.metric}
          </span>
        )}
        {stage.type === "mvp" && <ReactionRow />}
      </div>
    </div>
  );
}

export function PathMobile() {
  const { t } = useLang();
  const [revealed, setRevealed] = useState(2);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [celebrate, setCelebrate] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState("home");

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  const total = STAGES.length;
  const done = revealed >= total;

  function add() {
    if (done) return;
    const next = STAGES[revealed];
    setRevealed((r) => r + 1);
    setJustAddedId(next.id);
    if ("milestone" in next && next.milestone) {
      setCelebrate(true);
      setTimeout(() => setCelebrate(false), 1600);
    }
  }

  const shown = STAGES.slice(0, revealed).slice().reverse();
  const pct = mounted ? Math.round((revealed / total) * 100) : 0;

  const NAV = [
    { key: "home", Icon: Home, label: "pm_path" },
    { key: "feed", Icon: Layers, label: "nav_feed" },
    { key: "folio", Icon: FileText, label: "tab_portfolio" },
    { key: "me", Icon: User, label: "pm_me" },
  ];

  return (
    <div
      style={{
        fontFamily: FONT,
        display: "flex",
        justifyContent: "center",
        padding: "24px 12px 40px",
        background: C.white,
      }}
    >
      {/* phone frame */}
      <div
        style={{
          width: 392,
          border: `1px solid ${C.line}`,
          borderRadius: 34,
          padding: 10,
          boxShadow: "0 12px 40px rgba(10,10,10,.08)",
          background: C.white,
        }}
      >
        <div
          className="op-screen"
          style={{
            position: "relative",
            height: 720,
            borderRadius: 26,
            background: C.white,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* celebration toast */}
          {celebrate && (
            <div
              style={{
                position: "absolute",
                top: 70,
                left: 0,
                right: 0,
                display: "flex",
                justifyContent: "center",
                zIndex: 5,
                animation: "op-toast .4s ease both",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  background: C.deepBlue,
                  color: C.white,
                  padding: "8px 16px",
                  borderRadius: 999,
                  fontSize: 12.5,
                  fontWeight: 700,
                  boxShadow: "0 6px 20px rgba(0,70,224,.35)",
                }}
              >
                <Trophy size={14} strokeWidth={2} /> {t("cel_milestone")} · First
                customer
              </div>
            </div>
          )}

          {/* scrollable content */}
          <div style={{ flex: 1, overflowY: "auto", padding: "22px 20px 16px" }}>
            {/* header */}
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <PathMark size={22} />
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: C.deepBlue,
                  letterSpacing: 0.4,
                }}
              >
                OMNIAPATH
              </span>
            </div>
            <div style={{ marginTop: 8, fontSize: 12.5, color: C.gray }}>
              <b style={{ color: C.ink }}>Yeyang</b> · {t("pm_project")}
            </div>

            {/* progress + streak */}
            <div
              style={{
                marginTop: 18,
                border: `1px solid ${C.line}`,
                borderRadius: 12,
                padding: "14px 16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: C.gray,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                  }}
                >
                  {t("pp_toward")}
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    fontSize: 12,
                    fontWeight: 700,
                    color: C.deepBlue,
                  }}
                >
                  <Flame size={13} strokeWidth={2} />{" "}
                  {t("pp_streak").replace("{x}", "7")}
                </span>
              </div>
              <div
                style={{
                  height: 8,
                  background: C.soft,
                  borderRadius: 999,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${pct}%`,
                    background: C.deepBlue,
                    borderRadius: 999,
                    transition: "width .7s cubic-bezier(.34,1.4,.64,1)",
                  }}
                />
              </div>
              <div style={{ marginTop: 8, fontSize: 12, color: C.gray }}>
                {t("pp_nodes")
                  .replace("{x}", String(Math.min(revealed, total)))
                  .replace("{n}", String(total))}
              </div>
            </div>

            {/* the living path */}
            <div style={{ marginTop: 22, marginBottom: 4 }}>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: C.deepBlue,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                }}
              >
                你的路径 · Your path
              </span>
            </div>
            <div style={{ marginTop: 14 }}>
              {shown.map((s, i) => (
                <PathNode
                  key={s.id}
                  stage={s}
                  idx={i}
                  justAdded={s.id === justAddedId}
                />
              ))}
              {/* origin cap */}
              <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <div style={{ width: 18, display: "flex", justifyContent: "center" }}>
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: C.gray,
                    }}
                  />
                </div>
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: C.gray,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                  }}
                >
                  {t("pm_origin")}
                </span>
              </div>
            </div>
          </div>

          {/* capture button (thumb zone) */}
          <div
            style={{
              padding: "10px 20px 14px",
              borderTop: `1px solid ${C.line}`,
              background: C.white,
            }}
          >
            <button
              onClick={add}
              className="op-press"
              disabled={done}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 9,
                background: done ? C.soft : C.deepBlue,
                color: done ? C.gray : C.white,
                border: "none",
                borderRadius: 12,
                padding: "14px",
                fontFamily: FONT,
                fontSize: 15,
                fontWeight: 700,
                cursor: done ? "default" : "pointer",
                boxShadow: done ? "none" : "0 6px 18px rgba(0,70,224,.28)",
              }}
            >
              <Video size={18} strokeWidth={2} />
              {done ? t("pm_done") : t("pm_capture")}
            </button>
          </div>

          {/* bottom nav */}
          <div style={{ display: "flex", borderTop: `1px solid ${C.line}`, background: C.white }}>
            {NAV.map(({ key, Icon, label }) => {
              const on = tab === key;
              return (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  className="op-press"
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 3,
                    background: "transparent",
                    border: "none",
                    padding: "10px 0 14px",
                    cursor: "pointer",
                    color: on ? C.deepBlue : C.gray,
                    fontFamily: FONT,
                  }}
                >
                  <Icon size={20} strokeWidth={on ? 2.2 : 1.8} />
                  <span style={{ fontSize: 10, fontWeight: on ? 700 : 500 }}>
                    {t(label)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
