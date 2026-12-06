type ButtonProps = {
  label: string;
  variant?: "primary" | "secondary";
  type?: "button" | "submit";
};

function Button({ label, variant = "primary", type = "button" }: ButtonProps) {
  const isPrimary = variant === "primary";

  return (
    <button
      type={type}
      style={{
        minHeight: "var(--target-min)",
        padding: "0 22px",
        border: "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--radius-sm)",
        boxShadow: "var(--shadow-pop)",
        backgroundColor: isPrimary ? "var(--color-primary)" : "var(--color-surface)",
        color: isPrimary ? "var(--color-on-primary)" : "var(--color-text)",
        fontFamily: "inherit",
        fontSize: "var(--text-body)",
        fontWeight: "var(--weight-semibold)",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}

export default Button;
