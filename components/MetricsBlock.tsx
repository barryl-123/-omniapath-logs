import type { Student } from "@/data/students";

function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

function formatRevenue(usd: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(usd);
}

export default function MetricsBlock({
  metrics,
}: {
  metrics: Student["metrics"];
}) {
  const items = [
    { label: "Users", value: formatNumber(metrics.users) },
    { label: "Paying Customers", value: formatNumber(metrics.paying_customers) },
    { label: "Revenue", value: formatRevenue(metrics.revenue_usd) },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-px overflow-hidden rounded-xl border border-[color:var(--border)] bg-[color:var(--border)]">
      {items.map((item) => (
        <div key={item.label} className="bg-white p-6 sm:p-8">
          <div className="text-4xl sm:text-5xl font-semibold tracking-tight text-[color:var(--foreground)] tabular-nums">
            {item.value}
          </div>
          <div className="mt-2 text-sm text-[color:var(--muted)]">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
