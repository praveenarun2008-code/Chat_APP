export default function Footer(){
  return (
    <footer style={{ textAlign: 'center', padding: 18, color: 'var(--muted)', marginTop: 28 }}>
      <small>© {new Date().getFullYear()} Mini Dashboard • Built with React + Vite</small>
    </footer>
  )
}
