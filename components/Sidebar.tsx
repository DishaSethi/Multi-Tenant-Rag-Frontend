"use client";
import React from 'react';
import { Plus, MessageSquare, Shield, Database, Layout, Clock } from 'lucide-react';

interface SidebarProps {
  tenantId: string;
  setTenantId: (id: string) => void;
  onNewChat: () => void;
  isOpen: boolean;
  activeView: 'chat' | 'manager';
  setActiveView: (view: 'chat' | 'manager') => void;
  
  // Logic Props
  sessions: any[]; // Changed from 'session' to 'sessions' for clarity
  currentSessionId: string;
  onLoadSession: (sessionId: string) => void;
}

export default function Sidebar({ 
  tenantId, 
  setTenantId, 
  onNewChat, 
  isOpen, 
  activeView, 
  setActiveView,
  sessions,
  currentSessionId,
  onLoadSession
}: SidebarProps) {
  
  if (!isOpen) return null;

  return (
    <aside className="w-64 bg-[#171717] border-r border-white/10 p-4 flex flex-col h-full overflow-hidden">
      {/* 1. Brand Logo */}
      <div className="flex items-center gap-2 px-2 mb-8 mt-2">
        <Layout className="text-blue-500" size={20} />
        <span className="font-bold text-sm tracking-wide uppercase">SaaS RAG</span>
      </div>

      {/* 2. Primary Actions */}
      <div className="space-y-2 mb-8">
        <button 
          onClick={onNewChat}
          className="flex items-center gap-2 w-full p-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-xs font-medium text-white shadow-lg shadow-blue-600/20"
        >
          <Plus size={16} />
          New Chat Session
        </button>
      </div>

      {/* 3. Navigation (View Switcher) */}
      <div className="mb-8 space-y-1">
        <p className="text-[10px] font-bold text-gray-500 px-2 mb-3 uppercase tracking-widest">Main Menu</p>
        
        <button 
          onClick={() => setActiveView('chat')}
          className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
            activeView === 'chat' ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5'
          }`}
        >
          <MessageSquare size={16} />
          <span className="text-sm font-medium">AI Chat</span>
        </button>

        <button 
          onClick={() => setActiveView('manager')}
          className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
            activeView === 'manager' ? 'bg-blue-500/10 text-blue-400' : 'text-gray-400 hover:bg-white/5'
          }`}
        >
          <Database size={16} />
          <span className="text-sm font-medium">Knowledge Base</span>
        </button>
      </div>

      {/* 4. Active Tenant Control */}
      <div className="mb-8 px-2">
        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1 mb-3">
          <Shield size={10} /> Security Boundary
        </label>
        <input 
          type="text"
          value={tenantId}
          onChange={(e) => setTenantId(e.target.value)}
          className="w-full bg-[#2f2f2f] border border-white/5 rounded-lg px-3 py-2 text-xs text-blue-400 font-mono focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition"
          placeholder="Tenant ID..."
        />
      </div>

      {/* 5. Session History */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <p className="text-[10px] font-bold text-gray-500 px-2 mb-3 uppercase tracking-widest flex items-center gap-2">
          <Clock size={10} /> Context History
        </p>
        
        <div className="space-y-1">
          {sessions.length === 0 ? (
            <div className="px-3 py-2 text-[11px] text-gray-600 italic">
              No recent conversations
            </div>
          ) : (
            sessions.map((s) => (
              <button
                key={s.id}
                onClick={() => onLoadSession(s.id)}
                className={`w-full text-left flex flex-col gap-0.5 p-3 rounded-xl transition-all border ${
                  currentSessionId === s.id 
                    ? 'bg-white/5 border-blue-500/30 text-blue-400' 
                    : 'border-transparent text-gray-400 hover:bg-white/5 hover:text-gray-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <MessageSquare size={12} className={currentSessionId === s.id ? "text-blue-500" : "text-gray-600"} />
                  <span className="text-xs font-medium truncate">{s.title || "Untitled Chat"}</span>
                </div>
                <span className="text-[10px] pl-5 opacity-40 font-mono uppercase">{s.date}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </aside>
  );
}