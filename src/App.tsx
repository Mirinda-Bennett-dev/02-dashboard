import Button from "./components/Button";
import Input from "./components/Input";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import TeamTable from "./components/TeamTable";

function App() {
  return (
    <div style={{ fontFamily: "var(--font-main)", minHeight: "100vh" }}>
      <Navbar />
      <main style={{ maxWidth: "1080px", margin: "0 auto", padding: "var(--space-md) var(--space-lg) var(--space-xl)" }}>
        <h1 style={{ margin: "var(--space-md) 0 var(--space-sm) 0", fontSize: "clamp(32px, 6vw, 44px)", fontWeight: "var(--weight-heavy)", letterSpacing: "-0.03em" }}>
          Overview
        </h1>
        <p style={{ margin: 0, color: "var(--color-text-muted)" }}>
          Welcome back, Mirinda. Here is what is happening today.
        </p>

        <div style={{ display: "flex", gap: "var(--space-md)", flexWrap: "wrap", marginTop: "var(--space-lg)" }}>
          <StatCard label="Active Users" value="1,284" trend="+12% this month" />
          <StatCard label="Revenue" value="$8,420" trend="+4% this month" />
          <StatCard label="Bounce Rate" value="32%" trend="+3% this month" positive={false} />
        </div>

        <div style={{ marginTop: "var(--space-lg)" }}>
          <TeamTable />
        </div>

        <section
          aria-labelledby="invite-title"
          style={{
            backgroundColor: "var(--color-primary-soft)",
            border: "var(--border-width) solid var(--color-border)",
            borderRadius: "var(--radius-md)",
            boxShadow: "var(--shadow-pop)",
            padding: "20px",
            marginTop: "var(--space-lg)",
            maxWidth: "420px",
          }}
        >
          <h2 id="invite-title" style={{ margin: "0 0 16px 0", fontSize: "20px", fontWeight: "var(--weight-heavy)" }}>
            Invite a teammate
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
            <Input label="Email address" placeholder="colleague@company.com" type="email" />
            <div>
              <Button label="Send Invitation" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;