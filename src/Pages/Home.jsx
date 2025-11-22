import { useState } from "react"
import { useNavigate } from "react-router-dom"
import PageContainer from "../Components/PageContainer"
import { useUserStore } from "../store/UserStore"

export default function Home({ pageTitle }) {

  const setName = useUserStore((s) => s.setName)
  const setEmail = useUserStore((s) => s.setEmail)
  const setLoggedIn = useUserStore((s) => s.setLoggedIn)

  const [nameInput, setNameInput] = useState("")
  const [emailInput, setEmailInput] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleLogin = () => {
    if (!nameInput.trim() || !emailInput.trim()) {
      setError("All fields are required!")
      return
    }

    setError("")
    setName(nameInput)
    setEmail(emailInput)
    setLoggedIn(true)
    navigate("/profile")
  }

  return (
    <PageContainer title={pageTitle}>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 24 }}>
        <div className="login-box">

          {error && <p className="error-text" style={{ color: "#ef4444" }}>{error}</p>}

          <input
            type="text"
            placeholder="Enter Name"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="login-input"
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            className="login-input"
          />

          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    </PageContainer>
  )
}
