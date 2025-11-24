import { useState } from "react"
import { useUserStore } from "../store/UserStore"
import PageContainer from "../Components/PageContainer"
import UserCard from "../Components/UserCard"
import Toast from "../Components/Toast"

export default function Profile() {
  const { name, email, study, setName, setEmail, setStudy } = useUserStore()
  const [localName, setLocalName] = useState(name)
  const [localEmail, setLocalEmail] = useState(email)
  const [localStudy, setLocalStudy] = useState(study)
  const [message, setMessage] = useState("")

  function save() {
    setName(localName)
    setEmail(localEmail)
    setStudy(localStudy)
    setMessage("Profile saved successfully")
  }

  function reset() {
    setLocalName(name)
    setLocalEmail(email)
    setLocalStudy(study)
    setMessage("Changes reverted")
  }

  return (
    <PageContainer title="Profile">
      <UserCard name={name} email={email} study={study} />

      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20, maxWidth: 520 }}>
        <label style={{ fontSize: 13, color: "var(--muted)" }}>Name</label>
        <input
          type="text"
          placeholder="Enter Name"
          value={localName}
          onChange={(e) => setLocalName(e.target.value)}
          style={{ padding: "10px", borderRadius: 8, border: "1px solid rgba(0,0,0,0.08)" }}
        />

        <label style={{ fontSize: 13, color: "var(--muted)" }}>Email</label>
        <input
          type="email"
          placeholder="Enter Email"
          value={localEmail}
          onChange={(e) => setLocalEmail(e.target.value)}
          style={{ padding: "10px", borderRadius: 8, border: "1px solid rgba(0,0,0,0.08)" }}
        />

        <label style={{ fontSize: 13, color: "var(--muted)" }}>Study</label>
        <input
          type="text"
          placeholder="Enter Study"
          value={localStudy}
          onChange={(e) => setLocalStudy(e.target.value)}
          style={{ padding: "10px", borderRadius: 8, border: "1px solid rgba(0,0,0,0.08)" }}
        />

        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <button onClick={save} className="btn">Save Changes</button>
          <button onClick={reset} className="logout-btn" style={{ background: "#fff", color: "var(--accent)", border: "1px solid var(--accent)" }}>Revert</button>
        </div>
      </div>

      <Toast message={message} onClose={() => setMessage("")} />
    </PageContainer>
  )
}
