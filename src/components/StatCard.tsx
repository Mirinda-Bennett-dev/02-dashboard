type StatCardProps = {
  label: string;
  value: string;
  trend: string;
  /** Whether the change is good news (true) or bad news (false). */
  positive?: boolean;
};

function ArrowIcon({ up }: { up: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: up ? undefined : "rotate(180deg)" }}>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

function StatCard({ label, value, trend, positive = true }: StatCardProps) {
  // The arrow shows direction; the words "Good" or "Watch" carry the meaning, so it never relies on color alone.
  const up = !trend.trim().startsWith("-");

  return (
    <div
      style={{
        backgroundColor: "var(--color-surface)",
        border: "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--radius-md)",
        boxShadow: "var(--shadow-pop)",
        padding: "20px",
        minWidth: "200px",
        flex: 1,
      }}
    >
      <p style={{ margin: 0, fontSize: "var(--text-small)", color: "var(--color-text-muted)", fontWeight: "var(--weight-semibold)" }}>
        {label}
      </p>
      <p style={{ margin: "8px 0 6px 0", fontSize: "32px", fontWeight: "var(--weight-heavy)", letterSpacing: "-0.02em" }}>{value}</p>
      <p
        style={{
          margin: 0,
          display: "flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "var(--text-small)",
          fontWeight: "var(--weight-semibold)",
          color: positive ? "var(--color-positive)" : "var(--color-negative)",
        }}
      >
        <ArrowIcon up={up} />
        <span>{trend}</span>
        <span
          style={{
            marginLeft: "auto",
            padding: "1px 8px",
            border: "var(--border-width) solid currentColor",
            borderRadius: "var(--radius-pill)",
            fontSize: "12px",
          }}
        >
          {positive ? "Good" : "Watch"}
        </span>
      </p>
    </div>
  );
}

export default StatCard;
