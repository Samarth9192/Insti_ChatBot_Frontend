import React from "react";

export default function Header({ onClear, hasMessages }) {
  return (
    <div className="bg-panel border-b border-border px-6 py-4 flex items-center gap-3">
      <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center text-white font-bold text-sm">
        IG
      </div>
      <div>
        <h1 className="text-text font-semibold text-base leading-none">Insti GPT</h1>
        <p className="text-text-dim text-xs mt-0.5">AI Assistant</p>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
        <span className="hidden sm:inline text-text-dim text-xs">AI Model</span>
        {hasMessages && (
          <button
            type="button"
            onClick={onClear}
            className="ml-2 rounded-lg border border-border px-3 py-1.5 text-xs text-text-dim transition-colors hover:border-accent hover:text-text"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}