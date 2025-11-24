import ChatBubble from "./ChatBubble"

export default function MessageList({ messages = [] }){
  return (
    <div className="message-list">
      {messages.map((m) => (
        <ChatBubble key={m.id ?? Math.random()} sender={m.sender} text={m.text} />
      ))}
    </div>
  )
}
