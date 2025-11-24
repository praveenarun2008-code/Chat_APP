import { Routes, Route, Navigate, useNavigate } from "react-router-dom"
import Navbar from "./Components/Navbar"
import Home from "./Pages/Home"
import Profile from "./Pages/Profile"
import Chat from "./Pages/Chat"
import { useUserStore } from "./store/UserStore"
import Footer from "./Components/Footer"

export default function App() {

  const username = useUserStore((s) => s.name)
  const loggedIn = useUserStore((s) => s.loggedIn)
  const setLoggedIn = useUserStore((s) => s.setLoggedIn)
  const setName = useUserStore((s) => s.setName)
  const setEmail = useUserStore((s) => s.setEmail)
  const setStudy = useUserStore((s) => s.setStudy)
  const clearMessages = useUserStore((s) => s.clearMessages)

  const navigate = useNavigate()

  const handleLogout = () => {
    setName("")
    setEmail("")
    setStudy("")
    clearMessages()
    setLoggedIn(false)
    navigate("/")
  }

  return (
    <>
      <Navbar username={username} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={loggedIn ? <Navigate to="/profile" replace /> : <Home pageTitle="Login" />} />
        <Route path="/chat" element={loggedIn ? <Chat /> : <Navigate to="/" replace />} />
        <Route path="/profile" element={loggedIn ? <Profile /> : <Navigate to="/" replace />} />
      </Routes>

      <Footer />
    </>
  )
}
