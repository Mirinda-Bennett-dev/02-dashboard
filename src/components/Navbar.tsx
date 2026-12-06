import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Overview", current: true },
  { label: "Reports", current: false },
  { label: "Settings", current: false },
];

function Navbar() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        padding: "12px var(--space-lg)",
        backgroundColor: "var(--color-bg)",
      }}
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          minHeight: "60px",
          boxSizing: "border-box",
          padding: "8px 8px 8px var(--space-md)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "var(--space-sm)",
          backgroundColor: "var(--color-surface)",
          border: "var(--border-width) solid var(--color-border)",
          borderRadius: "var(--radius-md)",
          boxShadow: "var(--shadow-pop)",
        }}
      >
        <span style={{ fontWeight: "var(--weight-heavy)", fontSize: "18px" }}>
          Bennett Analytics<span style={{ color: "var(--color-primary)" }} aria-hidden="true">.</span>
        </span>
        <nav aria-label="Main" style={{ display: "flex", gap: "2px", alignItems: "center" }}>
          {links.map((link) => (
            <a
              key={link.label}
              href="#"
              aria-current={link.current ? "page" : undefined}
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "var(--target-min)",
                padding: "0 12px",
                borderRadius: "var(--radius-pill)",
                backgroundColor: link.current ? "var(--color-text)" : "transparent",
                color: link.current ? "var(--color-bg)" : "var(--color-text)",
                textDecoration: "none",
                fontSize: "15px",
                fontWeight: "var(--weight-semibold)",
              }}
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
