import React, { useEffect, useRef } from "react";
import Header from "./components/Header.jsx";
import ChatInput from "./components/ChatInput.jsx";
import Welcome from "./components/Welcomescreen.jsx";
import { BotMessage, UserMessage } from "./components/Chatmessage.jsx";
import { useChat } from "./hooks/useChat.js";

export default function App() {
  const { messages, loading, error, sendMessage, clearChat } = useChat();
  const hasMessages = messages.length > 0;

  const endRef = useRef(null);

  // auto scroll to bottom
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <main className="min-h-screen bg-bg text-text flex justify-center">
      <section className="w-full max-w-4xl min-h-screen flex flex-col bg-panel">
        <Header onClear={clearChat} hasMessages={hasMessages} />

        <div className="flex-1 overflow-y-auto px-4 py-6">
          {!hasMessages ? (
            <Welcome onSuggest={sendMessage} />
          ) : (
            <div className="space-y-5">
              {messages.map((message) =>
                message.role === "user" ? (
                  <UserMessage key={message.id} text={message.text} />
                ) : (
                  <BotMessage key={message.id} text={message.text} />
                )
              )}
              {loading && <BotMessage isLoading />}
              <div ref={endRef} />
            </div>
          )}

          {error && (
            <p className="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </p>
          )}
        </div>

        <ChatInput onSend={sendMessage} loading={loading} />
      </section>
    </main>
  );
}