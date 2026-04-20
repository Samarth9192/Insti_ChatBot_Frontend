import React from "react";

const QUICK = [
  { label: "Saarang & Shaastra", q: "Tell me about Saarang and Shaastra fests" },
  { label: "GC system", q: "Explain the General Championship points system" },
];

export default function Welcome({ onSuggest }) {
  return (
    <div className="relative flex flex-col items-center justify-center flex-1 px-6 py-16 text-center overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 bg-linear-to-br from-accent/10 via-transparent to-purple-500/10 blur-3xl opacity-60" />

      {/* Floating icon */}
      <div className="relative mb-10">
        <div className="w-24 h-24 rounded-3xl bg-linear-to-br from-accent/20 to-purple-500/20 border border-border flex items-center justify-center shadow-2xl backdrop-blur-xl">
          <span className="text-5xl">🎓</span>
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent animate-ping opacity-75" />
      </div>

      {/* Heading */}
      <h2 className="font-display font-extrabold text-4xl text-text mb-3 tracking-tight">
        Hey Junta 👋
      </h2>

      {/* Subtitle */}
      <p className="text-text-dim text-base font-body max-w-md mb-12 leading-relaxed">
        I'm{" "}
        <span className="text-accent font-semibold">InstiGPT</span> — your AI guide for everything IIT Madras.
        Ask me about academics, hostels, clubs, fests, procedures, or just Insti life.
      </p>

      {/* Suggestions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full">
        {QUICK.map((item) => (
          <button
            key={item.label}
            onClick={() => onSuggest(item.q)}
            className="group relative px-5 py-4 rounded-2xl bg-panel border border-border 
                       hover:border-accent/50 hover:bg-surface 
                       text-sm text-text-dim hover:text-text 
                       transition-all duration-300 text-left font-body 
                       shadow-md hover:shadow-xl overflow-hidden cursor-pointer"
          >
            {/* Hover glow */}
            <div className="absolute inset-0 bg-linear-to-r from-accent/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition duration-300" />

            <span className="relative block text-accent text-xs font-display font-semibold mb-1 uppercase tracking-wide">
              {item.label}
            </span>

            <span className="relative">
              {item.q.length > 60 ? item.q.slice(0, 60) + "…" : item.q}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}