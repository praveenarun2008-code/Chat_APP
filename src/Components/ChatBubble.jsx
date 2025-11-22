export default function ChatBubble({ sender = 'assistant', text = '' }){
  const isUser = sender === 'user'
  return (
    <div className={`bubble ${isUser ? 'user' : 'assistant'}`}>
      <div className="bubble-text">{text}</div>
    </div>
  )
}
