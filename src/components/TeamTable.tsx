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

// The status word is always shown; the badge color is extra emphasis.
function statusTone(status: Member["status"]): "lime" | "violet" | "plain" {
  if (status === "Active") return "lime";
  if (status === "Away") return "violet";
  return "plain";
}

const cellBorder = { borderBottom: "var(--border-width) dashed var(--color-border)" };
const headCell = {
  textAlign: "left",
  padding: "8px",
  color: "var(--color-text-muted)",
  fontSize: "var(--text-small)",
  fontWeight: "var(--weight-semibold)",
  ...cellBorder,
} as const;

function TeamTable() {
  return (
    <section
      aria-labelledby="team-title"
      style={{
        backgroundColor: "var(--color-surface)",
        border: "var(--border-width) solid var(--color-border)",
        borderRadius: "var(--radius-md)",
        boxShadow: "var(--shadow-pop)",
        padding: "20px",
        overflowX: "auto",
      }}
    >
      <h2 id="team-title" style={{ margin: "0 0 12px 0", fontSize: "20px", fontWeight: "var(--weight-heavy)" }}>
        Team Members
      </h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th scope="col" style={headCell}>Name</th>
            <th scope="col" style={headCell}>Role</th>
            <th scope="col" style={headCell}>Status</th>
          </tr>
        </thead>
        <tbody>
          {team.map((member) => (
            <tr key={member.name}>
              <th scope="row" style={{ textAlign: "left", padding: "12px 8px", fontWeight: "var(--weight-semibold)", ...cellBorder }}>
                {member.name}
              </th>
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
