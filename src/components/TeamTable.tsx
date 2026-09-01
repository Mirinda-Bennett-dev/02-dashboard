import Badge from "./Badge";

type Member = {
  name: string;
  role: string;
  status: "Active" | "Away" | "Offline";
};

const team: Member[] = [
  { name: "Mirinda Bennett", role: "UI Engineer", status: "Active" },
  { name: "Jordan Lee", role: "Product Manager", status: "Away" },
  { name: "Sam Carter", role: "Backend Developer", status: "Offline" },
  { name: "Ava Nguyen", role: "UX Researcher", status: "Active" },
];

function statusTone(status: Member["status"]): "green" | "amber" | "blue" {
  if (status === "Active") return "green";
  if (status === "Away") return "amber";
  return "blue";
}

const cellBorder = { borderBottom: "1px solid rgba(148, 163, 184, 0.25)" };

function TeamTable() {
  return (
    <section
      style={{
        backgroundColor: "var(--color-surface)",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
        padding: "var(--space-md)",
        overflowX: "auto",
      }}
    >
      <h2 style={{ margin: "0 0 16px 0", fontSize: "18px" }}>Team Members</h2>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", padding: "8px", color: "var(--color-text-muted)", ...cellBorder }}>Name</th>
            <th style={{ textAlign: "left", padding: "8px", color: "var(--color-text-muted)", ...cellBorder }}>Role</th>
            <th style={{ textAlign: "left", padding: "8px", color: "var(--color-text-muted)", ...cellBorder }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {team.map((member) => (
            <tr key={member.name}>
              <td style={{ padding: "12px 8px", fontWeight: 600, ...cellBorder }}>{member.name}</td>
              <td style={{ padding: "12px 8px", color: "var(--color-text-muted)", ...cellBorder }}>{member.role}</td>
              <td style={{ padding: "12px 8px", ...cellBorder }}>
                <Badge label={member.status} tone={statusTone(member.status)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default TeamTable;