import React, { useState } from "react";

export default function ChatInput({ onSend, loading }) {
  const [input, setInput] = useState("");

  function handleSend() {
    if (!input.trim() || loading) return;
    onSend(input);
    setInput("");
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="bg-panel border-t border-border px-4 py-4">
      <div className="flex items-center gap-3 bg-surface border border-border rounded-xl px-4 py-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Ask anything"
          className="flex-1 bg-transparent text-text text-sm outline-none placeholder-text-dim"
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="bg-accent hover:bg-accent-soft disabled:opacity-40 text-white text-sm px-4 py-1.5 rounded-lg transition-colors"
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
      <p className="text-text-dim text-xs text-center mt-2">Press Enter to send</p>
    </div>
  );
}