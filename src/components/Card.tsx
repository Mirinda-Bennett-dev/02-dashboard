type CardProps = {
  title: string;
  text: string;
};

function Card({ title, text }: CardProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--color-surface)",
        border: "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--radius-md)",
        boxShadow: "var(--shadow-pop)",
        padding: "24px",
        maxWidth: "360px",
      }}
    >
      <h3 style={{ margin: "0 0 8px 0", fontSize: "20px", fontWeight: "var(--weight-heavy)" }}>{title}</h3>
      <p style={{ margin: 0, color: "var(--color-text-muted)", lineHeight: 1.6 }}>{text}</p>
    </div>
  );
}

export default Card;
