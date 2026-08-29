type StatCardProps = {
  label: string;
  value: string;
  trend: string;
  positive?: boolean;
};

function StatCard({ label, value, trend, positive = true }: StatCardProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--color-surface)",
        borderRadius: "12px",
        padding: "var(--space-md)",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
        minWidth: "200px",
        flex: 1,
      }}
    >
      <p style={{ margin: 0, fontSize: "13px", color: "var(--color-text-muted)", fontWeight: 600 }}>
        {label}
      </p>
      <p style={{ margin: "8px 0 4px 0", fontSize: "28px", fontWeight: 700 }}>{value}</p>
      <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: positive ? "#16a34a" : "#dc2626" }}>
        {trend}
      </p>
    </div>
  );
}

export default StatCard;