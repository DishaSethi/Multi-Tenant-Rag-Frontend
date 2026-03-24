

"use client";

import { useState, useEffect, useRef } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatWindowProps {
  tenantId: string;
  userId: string;
  sessionId: string;
}

export default function ChatWindow({ tenantId, userId, sessionId }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // 1. Auto-scroll to bottom when messages update
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 2. Load history on mount (Triple-Key Fetch)
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch(`/api/history?session_id=${sessionId}&tenant_id=${tenantId}&user_id=${userId}`);
        const data = await res.json();
        if (data.history) setMessages(data.history);
      } catch (err) {
        console.error("Failed to load history:", err);
      }
    };
    fetchHistory();
  }, [sessionId, tenantId, userId]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: input,
          session_id: sessionId,
          tenant_id: tenantId,
          user_id: userId,
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.answer }]);
      } else {
        throw new Error(data.detail || "Failed to get response");
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages((prev) => [...prev, { role: "assistant", content: "⚠️ Error connecting to secure backend." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto border border-border-main/40 bg-background font-sans shadow-2xl">
      {/* Header with Security Badge */}
      <div className="p-4 border-b border-border-main/40 bg-surface flex justify-between items-center">
        <h2 className="font-display font-bold text-text-primary uppercase tracking-tight text-sm">
          SMM Secure Assistant
        </h2>
        <span className="font-mono text-[0.65rem] bg-brand/10 text-brand px-2 py-1 border border-brand/30 uppercase tracking-widest">
          {tenantId} | {userId}
        </span>
      </div>

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-surface-sunken">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] p-4 text-sm leading-relaxed ${
              msg.role === "user" 
                ? "bg-brand/10 text-text-primary border border-brand/30" 
                : "bg-surface-hover text-text-secondary border border-border-main/40"
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="font-mono text-[0.65rem] text-brand uppercase tracking-widest animate-pulse p-4 border border-border-main/40 bg-surface">
              Assistant is thinking...
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-border-main/40 bg-surface flex gap-3">
        <input
          className="flex-1 bg-background border border-border-main/40 p-3 text-text-primary text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all font-sans placeholder:text-text-secondary/30"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ask about your strategy..."
        />
        <button
          onClick={sendMessage}
          disabled={isLoading}
          className="bg-brand text-brand-dark font-mono text-[0.75rem] font-bold px-6 py-2 uppercase tracking-widest hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed border border-brand active:translate-y-[1px] transition-transform"
        >
          Send
        </button>
      </div>
    </div>
  );
}