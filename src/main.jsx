import ReactDOM from "react-dom/client"
import App from "./App.jsx"
import { BrowserRouter } from "react-router-dom"
import "./styles/Layout.css"
import "./styles/card.css"
import "./styles/navbar.css"
import "./styles/login.css"
import "./styles/chat.css"
import { useUserStore } from "./store/UserStore"

// set initial theme on document and subscribe to changes
const initialTheme = useUserStore.getState().theme || "light"
document.documentElement.setAttribute("data-theme", initialTheme)
useUserStore.subscribe((state) => {
  if (state.theme) document.documentElement.setAttribute("data-theme", state.theme)
})

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
