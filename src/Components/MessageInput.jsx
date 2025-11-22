import { useState } from "react"

export default function MessageInput({ onSend }){
  const [value, setValue] = useState("")

  function send(){
    if(!value.trim()) return
    onSend && onSend(value)
    setValue("")
  }

  return (
    <div className="message-input">
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type a message..."
        rows={2}
      />
      <button onClick={send} className="btn">Send</button>
    </div>
  )
}
