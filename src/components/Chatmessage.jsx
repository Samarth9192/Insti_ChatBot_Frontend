import React from "react";

function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 py-1 px-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-accent opacity-0 animate-blink-dot"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </div>
  );
}

export function UserMessage({ text }) {
  return (
    <div className="flex justify-end animate-fade-up">
      <div className="max-w-[75%] lg:max-w-[60%]">
        <div className="bg-accent text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm leading-relaxed font-body shadow-lg shadow-accent/10">
          {text}
        </div>
        <p className="text-xs text-muted text-right mt-1 font-mono">You</p>
      </div>
    </div>
  );
}

export function BotMessage({ text, isLoading }) {
  return (
    <div className="flex gap-3 animate-fade-up">
      <div className="shrink-0 w-8 h-8 rounded-xl bg-panel border border-border flex items-center justify-center mt-1">
        <span className="text-xs font-display font-bold text-accent">IG</span>
      </div>
      <div className="flex-1 max-w-[75%] lg:max-w-[65%]">
        <p className="text-xs text-muted font-mono mb-1.5">Insti_GPT</p>
        <div className="bg-panel border border-border rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed text-text shadow-md">
          {isLoading ? (
            <TypingDots />
          ) : (
            <p className="whitespace-pre-wrap">{text}</p>
          )}
        </div>
      </div>
    </div>
  );
}
