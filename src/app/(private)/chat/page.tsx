import ChatViewPage from "@/components/sections/Chat/ChatView";

export default function ChatPage() {
  return (
    <div className="flex-1 w-full min-h-80">
      <div className="flex z-10">
        <ChatViewPage/>
      </div>
    </div>
  )
}