import type { Certificate } from "@/content/types";

/** 合格の証としてもらえる、架空の会社の株券カード */
export function StockCertificate({
  certificate,
  locked = false,
  issuedAt,
}: {
  certificate: Certificate;
  locked?: boolean;
  /** 発行日（合格日） */
  issuedAt?: string;
}) {
  if (locked) {
    return (
      <div className="flex aspect-[1.6] w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-line bg-panel/60 p-4 text-center text-muted">
        <span className="font-dot text-3xl opacity-50">？？？</span>
        <span className="mt-2 text-xs">クイズに合格すると発行されます</span>
      </div>
    );
  }

  const date = issuedAt
    ? new Date(issuedAt).toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric" })
    : null;

  return (
    <div
      className="relative aspect-[1.6] w-full overflow-hidden rounded-lg p-2 text-paper-ink shadow-lg shadow-black/40"
      style={{ backgroundColor: certificate.color }}
    >
      {/* 紙幣のような地紋 */}
      <div
        className="relative flex h-full flex-col rounded border-2 bg-paper px-4 py-3"
        style={{
          borderColor: certificate.color,
          backgroundImage: `repeating-radial-gradient(circle at 50% 120%, transparent 0 6px, ${certificate.color}14 6px 7px)`,
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <span className="font-mono text-[10px] tracking-widest opacity-70">
            CODE {certificate.code}
          </span>
          <span className="font-mono text-[10px] tracking-widest opacity-70">No. 000001</span>
        </div>

        <div className="flex flex-1 items-center gap-3">
          <span className="text-4xl sm:text-5xl" aria-hidden="true">
            {certificate.emoji}
          </span>
          <div className="min-w-0">
            <p className="font-dot text-2xl tracking-[0.4em]" style={{ color: certificate.color }}>
              株券
            </p>
            <p className="truncate font-bold">{certificate.company}</p>
            <p className="truncate font-mono text-[10px] tracking-wider opacity-70">
              {certificate.companyEn}
            </p>
          </div>
        </div>

        <div className="flex items-end justify-between gap-2 text-[10px]">
          <span>
            壱株券
            {date && <span className="ml-2 opacity-70">{date} 発行</span>}
          </span>
          {/* つきの。の印 */}
          <span className="flex size-10 shrink-0 rotate-[-12deg] items-center justify-center rounded-full border-2 border-down text-[9px] leading-none font-bold text-down">
            つきの
          </span>
        </div>
      </div>
    </div>
  );
}
