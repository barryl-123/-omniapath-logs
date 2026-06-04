// 关键数据小标签:浅蓝底、深蓝字
export function MetricChip({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-[4px] bg-brand-tint px-2.5 py-1 text-[13px] font-medium text-brand-blue">
      {label}
    </span>
  );
}
