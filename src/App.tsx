import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";

function App() {
  return (
    <div style={{ fontFamily: "var(--font-main)", minHeight: "100vh" }}>
      <Navbar />
      <main style={{ maxWidth: "1080px", margin: "0 auto", padding: "var(--space-lg)" }}>
        <h1>Overview</h1>
        <p style={{ color: "var(--color-text-muted)" }}>
          Welcome back, Mirinda. Here is what is happening today.
        </p>

        <div style={{ display: "flex", gap: "var(--space-md)", flexWrap: "wrap", marginTop: "var(--space-lg)" }}>
          <StatCard label="Active Users" value="1,284" trend="+12% this month" />
          <StatCard label="Revenue" value="$8,420" trend="+4% this month" />
          <StatCard label="Bounce Rate" value="32%" trend="+3% this month" positive={false} />
        </div>
      </main>
    </div>
  );
}

export default App;