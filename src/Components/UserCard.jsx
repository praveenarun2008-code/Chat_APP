export default function UserCard({ name = "Not set", email = "Not set", study = "Not set" }) {
  const initials = name
    .split(" ")
    .map((s) => s[0])
    .join("")
    .slice(0, 2)

  return (
    <div className="card" style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <div style={{
        width: 64,
        height: 64,
        borderRadius: 12,
        background: "var(--accent)",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        fontSize: 20
      }}>{initials || "U"}</div>

      <div>
        <h3 style={{ margin: 0, marginBottom: 8 }}>User Information</h3>
        <p style={{ margin: 0 }}><strong>Name:</strong> {name}</p>
        <p style={{ margin: 0 }}><strong>Email:</strong> {email}</p>
        <p style={{ margin: 0 }}><strong>Study:</strong> {study}</p>
      </div>
    </div>
  )
}
