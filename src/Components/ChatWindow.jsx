import MessageList from "./MessageList"
import MessageInput from "./MessageInput"
import { useUserStore } from "../store/UserStore"

export default function ChatWindow(){
  const messages = useUserStore((s) => s.messages)
  const addMessage = useUserStore((s) => s.addMessage)

  // send message and simulate assistant reply
  function handleSend(text){
    if(!text || !text.trim()) return
    const userMsg = { sender: 'user', text: text.trim(), id: Date.now() }
    addMessage(userMsg)

    // simulated assistant reply
    setTimeout(()=>{
      const reply = { sender: 'assistant', text: `Assistant: I received — ${text.trim()}`, id: Date.now()+1 }
      addMessage(reply)
    }, 700)
  }

  return (
    <div className="chat-window">
      <MessageList messages={messages} />
      <MessageInput onSend={handleSend} />
    </div>
  )
}
