import { useEffect } from "react"

export default function Toast({ message = "", onClose }) {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => onClose && onClose(), 2600)
    return () => clearTimeout(t)
  },)

  if (!message) return null

  const style = {
    position: "fixed",
    right: 20,
    bottom: 24,
    background: "rgba(0,0,0,0.8)",
    color: "white",
    padding: "10px 14px",
    borderRadius: 8,
    boxShadow: "0 6px 20px rgba(2,6,23,0.2)",
    zIndex: 9999,
  }

  return (
    <div style={style} role="status">
      {message}
    </div>
  )
}
