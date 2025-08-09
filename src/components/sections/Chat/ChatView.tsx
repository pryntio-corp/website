"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Send } from "lucide-react"
import { useEffect, useState } from "react"
import io from "socket.io-client"

interface Message {
  id: string
  content: string
  role: "user" | "bot"
}


const socket = io("http://localhost:3333");

export default function ChatViewPage() {
  const [messages, setMessages] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value)
  }

  // const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault()
  //   if (!input.trim()) return
  //   setIsLoading(true)
  //   setMessages((prev) => [...prev, { id: Date.now().toString(), content: input, role: "user" }])
  //   setInput("")
  //   setTimeout(() => {
  //     setMessages((prev) => [
  //       ...prev,
  //       { id: Date.now().toString(), content: "I'm a bot", role: "bot" },
  //     ])
  //     setIsLoading(false)
  //   }, 1000)
  // }

  useEffect(() => {
    socket.on("message", (msg) => {

      console.log('message', msg)
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("message");
    };
  }, []);

  const sendMessage = () => {
    if (input.trim()) {
      socket.emit("message", input);
      setInput("");
    }
  };

  return (
    <div className="flex-1 items-center justify-center min-h-full bg-gray-50 p-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader className="border-b">
          <CardTitle>Chat</CardTitle>
        </CardHeader>
        <CardContent className="h-[60vh] overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="flex items-center justify-center h-full text-gray-500">
              Start a conversation by typing a message below
            </div>
          )}
          {messages.map((msg, index) => (
            <p key={index} className="border-b py-1 flex flex-col space-y-1">
              <div>{msg?.customer}</div>
              <div>{msg?.text}</div>
            </p>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[80%] p-3 rounded-lg bg-muted text-muted-foreground">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 rounded-full bg-current animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: "0.2s" }} />
                  <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: "0.4s" }} />
                </div>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="border-t p-4">
          <form className="flex w-full space-x-2">
            <Input
              value={input}
              onChange={handleInputChange}
              placeholder="Type your message..."
              className="flex-grow"
              disabled={isLoading}
            />
            <Button onClick={sendMessage} type="button" size="icon" disabled={isLoading || !input.trim()}>
              <Send className="h-4 w-4" />
              <span className="sr-only">Send message</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  )
}
