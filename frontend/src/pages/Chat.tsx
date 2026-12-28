import { useState, useEffect, useRef } from "react";

import Logo from "../assets/Logo.svg";
import LogoText from "../assets/Logo_text.svg";

import { ChatInput } from "../components/chat/ChatInput";
import { InitialMessage } from "../components/chat/InitialMessage";
import { UserMessage } from "../components/chat/UserMessage";
import { AIvyMessage } from "../components/chat/AIvyMessage";
import { TypingIndicator } from "../components/chat/TypingIndicator";

import type { ChatMessage } from "../types/chat";

import { sendMessage } from "../api/chat";
import type { PlantAnalysis } from "../types/chat";

type ChatProps = {
  plant: PlantAnalysis;
  image: string;
};

export function Chat({ plant, image }: ChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: crypto.randomUUID(),
      type: "initial",
      plant,
      image,
    },
  ]);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function getPlantAnalysis(): PlantAnalysis {
    const initialMessage = messages.find(
      (message) => message.type === "initial",
    );

    if (!initialMessage || initialMessage.type !== "initial") {
      throw new Error("Plant information not found.");
    }

    return initialMessage.plant;
  }

  async function onSend(message: string) {
    if (!message.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      type: "user",
      content: message,
    };

    setMessages((previous) => [...previous, userMessage]);
    setLoading(true);

    try {
      const plant = getPlantAnalysis();

      const response = await sendMessage(message, plant, messages);

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        type: "assistant",
        content: response,
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch (error) {
      console.error("Error sending message:", error);

      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        type: "assistant",
        content: "Sorry! I couldn't process your message. Please try again.",
      };

      setMessages((previous) => [...previous, errorMessage]);
    } finally {
      setLoading(false);
    }
  }

  function renderMessage(message: ChatMessage) {
    switch (message.type) {
      case "initial":
        return (
          <InitialMessage image={message.image} plantAnalysis={message.plant} />
        );

      case "user":
        return <UserMessage message={message.content} />;

      case "assistant":
        return <AIvyMessage message={message.content} />;
    }
  }

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  return (
    <div className="flex h-dvh min-h-0 flex-col overflow-hidden bg-cream">
      {/* Header */}
      <header className="flex w-full shrink-0 items-center justify-center bg-mint px-4 py-3">
        <div className="flex items-center gap-2">
          <img src={Logo} alt="AI·vy botanical logo" className="h-10 w-auto" />
          <img src={LogoText} alt="AI·vy" className="h-7 w-auto" />
        </div>
      </header>

      {/* Main */}
      <main className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 py-5 md:px-10">
        {messages.map((message) => (
          <div key={message.id}>{renderMessage(message)}</div>
        ))}
        {loading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </main>

      {/* Footer */}
      <footer className="w-full shrink-0 bg-cream px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <ChatInput onSend={onSend} message={message} setMessage={setMessage} />
      </footer>
    </div>
  );
}
