type InputProps = {
  label: string;
  placeholder?: string;
  type?: "text" | "email";
};

function Input({ label, placeholder, type = "text" }: InputProps) {
  return (
    <label
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-sm)",
        maxWidth: "320px",
      }}
    >
      <span style={{ fontSize: "var(--text-small)", fontWeight: "var(--weight-semibold)" }}>{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        style={{
          minHeight: "var(--target-min)",
          boxSizing: "border-box",
          padding: "0 14px",
          border: "var(--border-width) solid var(--color-border)",
          borderRadius: "var(--radius-sm)",
          backgroundColor: "var(--color-surface)",
          color: "var(--color-text)",
          fontFamily: "inherit",
          fontSize: "var(--text-body)",
        }}
      />
    </label>
  );
}

export default Input;
