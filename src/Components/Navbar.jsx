import { Link } from "react-router-dom"
import "../styles/navbar.css"
import { useUserStore } from "../store/UserStore"

export default function Navbar({ username = "Guest", onLogout }) {
  const theme = useUserStore((s) => s.theme)
  const toggleTheme = useUserStore((s) => s.toggleTheme)

  return (
    <nav className="navbar">
      <h2 className="brand">MyReactApp</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/chat">Chat</Link>
        <Link to="/profile">Profile</Link>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === "light" ? "🌞" : "🌙"}
        </button>

        <p style={{ color: "var(--text)", margin: 0 }}>
          Hi, {username || "Guest"}
        </p>
        {typeof onLogout === "function" && (
          <button onClick={onLogout} style={{ marginLeft: 8 }} className="btn">
            Logout
          </button>
        )}
      </div>
    </nav>
  )
}

