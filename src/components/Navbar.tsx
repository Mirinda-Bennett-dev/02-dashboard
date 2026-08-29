import ThemeToggle from "./ThemeToggle";

function Navbar() {
  return (
    <header
      style={{
        backgroundColor: "var(--color-surface)",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          padding: "12px var(--space-lg)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-md)",
        }}
      >
        <span style={{ fontWeight: 700, fontSize: "18px" }}>Bennett Analytics</span>
        <nav style={{ display: "flex", gap: "var(--space-md)", alignItems: "center" }}>
          <a href="#" style={{ color: "var(--color-text)", textDecoration: "none", fontSize: "14px", fontWeight: 600 }}>
            Overview
          </a>
          <a href="#" style={{ color: "var(--color-text-muted)", textDecoration: "none", fontSize: "14px" }}>
            Reports
          </a>
          <a href="#" style={{ color: "var(--color-text-muted)", textDecoration: "none", fontSize: "14px" }}>
            Settings
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

export default Navbar;