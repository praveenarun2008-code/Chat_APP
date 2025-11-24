import { create } from "zustand"
import { persist } from "zustand/middleware"

export const useUserStore = create(
  persist(
    (set) => ({
      name: "",
      email: "",
      study: "",
      messages: [],
      loggedIn: false,
      theme: "light",

      setName: (name) => set({ name }),
      setEmail: (email) => set({ email }),
      setStudy: (study) => set({ study }),
      setLoggedIn: (v) => set({ loggedIn: v }),
      setTheme: (t) => set({ theme: t }),
      toggleTheme: () => set((s) => ({ theme: s.theme === "light" ? "dark" : "light" })),
      addMessage: (msg) => set((s) => ({ messages: [...s.messages, msg] })),
      clearMessages: () => set({ messages: [] }),
    }),
    {
      name: "user-store",
    }
  )
)
