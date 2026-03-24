

// "use client";
// import React from 'react';
// import { Plus, MessageSquare, Shield, Database, Layout, Clock } from 'lucide-react';

// interface SidebarProps {
//   tenantId: string;
//   setTenantId: (id: string) => void;
//   onNewChat: () => void;
//   isOpen: boolean;
//   activeView: 'chat' | 'manager';
//   setActiveView: (view: 'chat' | 'manager') => void;
  
//   // Logic Props
//   sessions: any[]; // Changed from 'session' to 'sessions' for clarity
//   currentSessionId: string;
//   onLoadSession: (sessionId: string) => void;
// }

// export default function Sidebar({ 
//   tenantId, 
//   setTenantId, 
//   onNewChat, 
//   isOpen, 
//   activeView, 
//   setActiveView,
//   sessions,
//   currentSessionId,
//   onLoadSession
// }: SidebarProps) {
  
//   if (!isOpen) return null;

//   return (
//     <aside className="w-64 bg-[#1c1b1d] border-r border-[#3C4A42]/40 flex flex-col h-full overflow-hidden z-50 shrink-0">
//       {/* 1. Brand Logo */}
//       <div className="flex items-center gap-3 px-6 py-6 border-b border-[#3C4A42]/40 mb-6 bg-[#131315]">
//         <Layout className="text-[#4edea3]" size={24} />
//         <div>
//           <div className="font-['JetBrains_Mono'] font-black text-lg tracking-tighter uppercase text-[#4edea3]">
//             SaaS RAG
//           </div>
//           <div className="font-['Space_Grotesk'] tracking-tight uppercase text-[0.6rem] font-bold text-[#4edea3]/60 mt-0.5">
//             System Active
//           </div>
//         </div>
//       </div>

//       {/* 2. Primary Actions */}
//       <div className="px-4 mb-6">
//         <button 
//           onClick={onNewChat}
//           className="flex items-center justify-center gap-2 w-full bg-[#4edea3] text-[#003824] font-['JetBrains_Mono'] text-[0.75rem] font-bold px-4 py-3 uppercase tracking-widest hover:bg-[#6ffbbe] border border-[#4edea3] active:translate-y-[1px] transition-transform"
//         >
//           <Plus size={16} />
//           New_Session
//         </button>
//       </div>

//       {/* 3. Navigation (View Switcher) */}
//       <div className="mb-8 flex flex-col">
//         <p className="font-['Space_Grotesk'] text-[0.7rem] font-bold text-[#bbcabf]/60 px-6 mb-2 uppercase tracking-tight">
//           Main Menu
//         </p>
        
//         <button 
//           onClick={() => setActiveView('chat')}
//           className={`w-full flex items-center gap-3 px-6 py-3 font-['Space_Grotesk'] tracking-tight uppercase text-[0.75rem] font-bold transition-colors ${
//             activeView === 'chat' 
//               ? 'bg-[#10b981]/10 text-[#4edea3] border-l-2 border-[#4edea3]' 
//               : 'text-zinc-500 hover:text-[#e5e1e4] hover:bg-[#2a2a2c] border-l-2 border-transparent'
//           }`}
//         >
//           <MessageSquare size={16} />
//           <span>AI Chat</span>
//         </button>

//         <button 
//           onClick={() => setActiveView('manager')}
//           className={`w-full flex items-center gap-3 px-6 py-3 font-['Space_Grotesk'] tracking-tight uppercase text-[0.75rem] font-bold transition-colors ${
//             activeView === 'manager' 
//               ? 'bg-[#10b981]/10 text-[#4edea3] border-l-2 border-[#4edea3]' 
//               : 'text-zinc-500 hover:text-[#e5e1e4] hover:bg-[#2a2a2c] border-l-2 border-transparent'
//           }`}
//         >
//           <Database size={16} />
//           <span>Knowledge Base</span>
//         </button>
//       </div>

//       {/* 4. Active Tenant Control */}
//       <div className="mb-6 px-6">
//         <label className="font-['Space_Grotesk'] text-[0.7rem] font-bold text-[#bbcabf]/60 uppercase tracking-tight flex items-center gap-2 mb-2">
//           <Shield size={12} /> Security Boundary
//         </label>
//         <input 
//           type="text"
//           value={tenantId}
//           onChange={(e) => setTenantId(e.target.value)}
//           className="w-full bg-[#131315] border border-[#3C4A42]/40 px-3 py-2 text-xs text-[#4edea3] font-['JetBrains_Mono'] focus:outline-none focus:border-[#4edea3] focus:ring-1 focus:ring-[#4edea3] transition-all placeholder:text-zinc-600"
//           placeholder="Tenant ID..."
//         />
//       </div>

//       {/* 5. Session History */}
//       <div className="flex-1 overflow-y-auto border-t border-[#3C4A42]/40 pt-4 custom-scrollbar">
//         <p className="font-['Space_Grotesk'] text-[0.7rem] font-bold text-[#bbcabf]/60 px-6 mb-2 uppercase tracking-tight flex items-center gap-2">
//           <Clock size={12} /> Context History
//         </p>
        
//         <div className="flex flex-col">
//           {sessions.length === 0 ? (
//             <div className="px-6 py-3 font-['JetBrains_Mono'] text-[0.65rem] text-zinc-600 uppercase">
//               No recent conversations
//             </div>
//           ) : (
//             sessions.map((s) => (
//               <button
//                 key={s.id}
//                 onClick={() => onLoadSession(s.id)}
//                 className={`w-full text-left flex flex-col gap-1 px-6 py-3 transition-colors border-l-2 ${
//                   currentSessionId === s.id 
//                     ? 'bg-[#2a2a2c] border-[#4edea3] text-[#4edea3]' 
//                     : 'border-transparent text-zinc-500 hover:bg-[#2a2a2c] hover:text-[#e5e1e4]'
//                 }`}
//               >
//                 <div className="flex items-center gap-3">
//                   <MessageSquare size={14} className={currentSessionId === s.id ? "text-[#4edea3]" : "text-zinc-600"} />
//                   <span className="font-['JetBrains_Mono'] text-[0.7rem] font-bold uppercase truncate">
//                     {s.title || "Untitled Chat"}
//                   </span>
//                 </div>
//                 <span className="font-['JetBrains_Mono'] text-[0.55rem] pl-7 text-[#bbcabf]/50 uppercase tracking-widest">
//                   {s.date}
//                 </span>
//               </button>
//             ))
//           )}
//         </div>
//       </div>
//     </aside>
//   );
// }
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
    <aside className="w-64 bg-surface border-r border-border-main/40 flex flex-col h-full overflow-hidden z-50 shrink-0">
      {/* 1. Brand Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-border-main/40 mb-6 bg-background">
        <Layout className="text-brand" size={24} />
        <div>
          <div className="font-mono font-black text-lg tracking-tighter uppercase text-brand">
            SaaS RAG
          </div>
          <div className="font-display tracking-tight uppercase text-[0.6rem] font-bold text-brand/60 mt-0.5">
            System Active
          </div>
        </div>
      </div>

      {/* 2. Primary Actions */}
      <div className="px-4 mb-6">
        <button 
          onClick={onNewChat}
          className="flex items-center justify-center gap-2 w-full bg-brand text-brand-dark font-mono text-[0.75rem] font-bold px-4 py-3 uppercase tracking-widest hover:bg-brand-hover border border-brand active:translate-y-[1px] transition-transform"
        >
          <Plus size={16} />
          New_Session
        </button>
      </div>

      {/* 3. Navigation (View Switcher) */}
      <div className="mb-8 flex flex-col">
        <p className="font-display text-[0.7rem] font-bold text-text-secondary/60 px-6 mb-2 uppercase tracking-tight">
          Main Menu
        </p>
        
        <button 
          onClick={() => setActiveView('chat')}
          className={`w-full flex items-center gap-3 px-6 py-3 font-display tracking-tight uppercase text-[0.75rem] font-bold transition-colors ${
            activeView === 'chat' 
              ? 'bg-success/10 text-brand border-l-2 border-brand' 
              : 'text-zinc-500 hover:text-text-primary hover:bg-surface-hover border-l-2 border-transparent'
          }`}
        >
          <MessageSquare size={16} />
          <span>AI Chat</span>
        </button>

        <button 
          onClick={() => setActiveView('manager')}
          className={`w-full flex items-center gap-3 px-6 py-3 font-display tracking-tight uppercase text-[0.75rem] font-bold transition-colors ${
            activeView === 'manager' 
              ? 'bg-success/10 text-brand border-l-2 border-brand' 
              : 'text-zinc-500 hover:text-text-primary hover:bg-surface-hover border-l-2 border-transparent'
          }`}
        >
          <Database size={16} />
          <span>Knowledge Base</span>
        </button>
      </div>

      {/* 4. Active Tenant Control */}
      <div className="mb-6 px-6">
        <label className="font-display text-[0.7rem] font-bold text-text-secondary/60 uppercase tracking-tight flex items-center gap-2 mb-2">
          <Shield size={12} /> Security Boundary
        </label>
        <input 
          type="text"
          value={tenantId}
          onChange={(e) => setTenantId(e.target.value)}
          className="w-full bg-background border border-border-main/40 px-3 py-2 text-xs text-brand font-mono focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all placeholder:text-zinc-600"
          placeholder="Tenant ID..."
        />
      </div>

      {/* 5. Session History */}
      <div className="flex-1 overflow-y-auto border-t border-border-main/40 pt-4 custom-scrollbar">
        <p className="font-display text-[0.7rem] font-bold text-text-secondary/60 px-6 mb-2 uppercase tracking-tight flex items-center gap-2">
          <Clock size={12} /> Context History
        </p>
        
        <div className="flex flex-col">
          {sessions.length === 0 ? (
            <div className="px-6 py-3 font-mono text-[0.65rem] text-zinc-600 uppercase">
              No recent conversations
            </div>
          ) : (
            sessions.map((s) => (
              <button
                key={s.id}
                onClick={() => onLoadSession(s.id)}
                className={`w-full text-left flex flex-col gap-1 px-6 py-3 transition-colors border-l-2 ${
                  currentSessionId === s.id 
                    ? 'bg-surface-hover border-brand text-brand' 
                    : 'border-transparent text-zinc-500 hover:bg-surface-hover hover:text-text-primary'
                }`}
              >
                <div className="flex items-center gap-3">
                  <MessageSquare size={14} className={currentSessionId === s.id ? "text-brand" : "text-zinc-600"} />
                  <span className="font-mono text-[0.7rem] font-bold uppercase truncate">
                    {s.title || "Untitled Chat"}
                  </span>
                </div>
                <span className="font-mono text-[0.55rem] pl-7 text-text-secondary/50 uppercase tracking-widest">
                  {s.date}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </aside>
  );
}