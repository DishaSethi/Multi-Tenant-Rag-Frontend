
// "use client";
// import React, { useState, useEffect } from 'react';
// import { PanelLeft, Bot, Database, MessageSquare } from 'lucide-react';
// import Sidebar from '@/components/Sidebar';
// import InputBar from '@/components/InputBar';
// import UploadModal from '@/components/UploadModel'; 
// import { chatApi } from '@/lib/api';
// import { Message } from '@/types';
// import LoginScreen from '@/components/LoginScreen';
// import { Manager } from '@/components/Manager'; // 1. Uncommented Manager

// export default function ChatPage() {
//   // UI States
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);
//   const [showUpload, setShowUpload] = useState(false);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [hasDocuments, setHasDocuments] = useState<boolean | null>(null);
  
//   // 2. VIEW STATE: Controls which component is visible
//   const [activeView, setActiveView] = useState<'chat' | 'manager'>('chat');
  
//   // Data States
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [input, setInput] = useState("");
  
//   // Identity States
//   const [tenantId, setTenantId] = useState(""); 
//   const [userId, setUserId] = useState(""); 
//   const [sessionId, setSessionId] = useState("session_" + Date.now());
//   const [sessions,setSessions]=useState<any[]>([]);

//   useEffect(()=>{
//     const fetchSessions=async()=>{
//       if(!tenantId|| !userId) return;
//       try{
//         const res=await fetch(`http://127.0.1:8000/api/history/list?tenant_id=${tenantId}&user_id=${userId}`);
//         const data=await res.json();
//         setSessions(data.sessions||[]);
//       } catch(err){
//         console.error("History fetch failed",err);
//       }
//     };
//     fetchSessions();
//   },[tenantId,userId,messages]);

// const loadSession = async (id: string) => {
//   setSessionId(id);
//   setActiveView('chat');
//   setMessages([]); 

//   try {
//     const url = `http://127.0.0.1:8000/api/history/${id}?tenant_id=${tenantId}&user_id=${userId}`;
//     const res = await fetch(url);
//     const data = await res.json();
    
//     // SAFE GUARD: Check if data.messages exists before mapping
//     if (data && data.messages) {
//       const history = data.messages.map((m: any) => ({
//         role: m.role,
//         content: m.content
//       }));
//       setMessages(history);
//     } else {
//       console.warn("No messages found in response:", data);
//       setMessages([]); // Default to empty if data is weird
//     }
//   } catch (e) {
//     console.error("Failed to load chat history:", e);
//   }
// };

//   useEffect(() => {
//     const checkUserDocuments = async () => {
//       if (isAuthenticated && tenantId && userId) {
//         try {
//           // Pointing to your FastAPI local server
//           const response = await fetch(`http://127.0.0.1:8000/api/check?tenant_id=${tenantId}&user_id=${userId}`);
//           const data = await response.json();
//           const isEmpty = data.count === 0;
//           setHasDocuments(!isEmpty);
//           if (isEmpty) setShowUpload(true);
//         } catch (error) {
//           console.error("Failed to verify workspace documents:", error);
//         }
//       }
//     };
//     checkUserDocuments();
//   }, [isAuthenticated, tenantId, userId]);

//   const startNewChat = () => {
//     const newId = "session_" + Date.now();
//     setSessionId(newId);
//     setMessages([]);
//     setActiveView('chat'); // Reset view to chat for new sessions
//   };

//   const handleLogin = (tId: string, uId: string) => {
//     setTenantId(tId);
//     setUserId(uId);
//     setIsAuthenticated(true);
//   };

//   const handleSend = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!input.trim()) return;
//     const currentInput = input;
//     setMessages(prev => [...prev, { role: "user", content: currentInput }]);
//     setInput("");
//     try {
//       const data = await chatApi.sendMessage(currentInput, tenantId, userId, sessionId);
//       setMessages(prev => [...prev, { role: "assistant", content: data.answer }]);
//     } catch (error) {
//       setMessages(prev => [...prev, { role: "assistant", content: "Error connecting to the brain." }]);
//     }
//   };

//   if (!isAuthenticated) return <LoginScreen onLogin={handleLogin} />;

//   return (
//     <div className="flex h-screen bg-[#131315] text-[#e5e1e4] font-['Inter'] overflow-hidden">
//       {/* 3. SIDEBAR: Passing view states */}
//       <Sidebar 
//         isOpen={isSidebarOpen} 
//         tenantId={tenantId} 
//         setTenantId={setTenantId} 
//         onNewChat={()=>{
//           setMessages([]);
//           setSessionId("session_" + Date.now());
//         }}
//         activeView={activeView}
//         setActiveView={setActiveView}
//         sessions={sessions}
//         currentSessionId={sessionId}
//         onLoadSession={loadSession}
//       />

//       <main className="flex-1 flex flex-col relative min-w-0 bg-[#0e0e10]">
//         <header className="p-4 flex items-center justify-between border-b border-[#3C4A42]/40 bg-[#1c1b1d] z-10">
//           <div className="flex items-center gap-4 text-zinc-500">
//             <button 
//               onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
//               className="p-2 text-zinc-500 hover:text-[#4edea3] hover:bg-[#2a2a2c] transition-colors"
//             >
//               <PanelLeft size={20} />
//             </button>
//             <span className="font-['JetBrains_Mono'] text-[0.65rem] text-[#bbcabf] uppercase tracking-widest font-bold">
//               {tenantId} / {userId} / {activeView === 'chat' ? 'Conversations' : 'Knowledge Library'}
//             </span>
//           </div>
//           <div className="flex items-center gap-2 px-3 py-1 bg-[#10b981]/10 border border-[#10b981]/30">
//             <div className="w-1.5 h-1.5 bg-[#10b981] animate-pulse"></div>
//             <span className="font-['JetBrains_Mono'] text-[0.6rem] text-[#10b981] font-bold uppercase tracking-widest">
//               Active
//             </span>
//           </div>
//         </header>

//         {/* 4. DYNAMIC CONTENT AREA */}
//         <div className="flex-1 overflow-y-auto">
//           {activeView === 'chat' ? (
//             /* --- CHAT VIEW --- */
//             <div className="max-w-3xl mx-auto py-8 px-4">
//               {messages.length === 0 ? (
//                 <div className="h-full flex flex-col items-center justify-center pt-24 opacity-60">
//                   <Bot size={48} className="mb-6 text-[#4edea3]" />
//                   <h2 className="font-['Space_Grotesk'] text-xl font-bold tracking-tight uppercase text-[#e5e1e4]">
//                     System Initialized
//                   </h2>
//                   <p className="font-['JetBrains_Mono'] text-[0.65rem] text-[#bbcabf]/70 uppercase tracking-wider mt-2">
//                     Workspace: <span className="text-[#4edea3] font-bold">{tenantId}</span>
//                   </p>
//                 </div>
//               ) : (
//                 messages.map((m, i) => (
//                   <div key={i} className={`mb-8 flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
//                     <div className={`max-w-[85%] px-5 py-4 ${
//                       m.role === 'user' 
//                         ? 'bg-[#4edea3]/10 text-[#e5e1e4] border border-[#4edea3]/30' 
//                         : 'bg-[#1c1b1d] text-[#bbcabf] border border-[#3C4A42]/40'
//                     }`}>
//                       <p className="whitespace-pre-wrap text-sm font-['Inter'] leading-relaxed">
//                         {m.content}
//                       </p>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>
//           ) : (
//             /* --- MANAGER VIEW --- */
//             <div className="h-full">
//                <Manager 
//                 tenantId={tenantId} 
//                 userId={userId} 
//                 setActiveView={setActiveView} 
//                />
//             </div>
//           )}
//         </div>

//         {/* Hide input bar when managing files */}
//         {activeView === 'chat' && (
//           <InputBar 
//             input={input} 
//             setInput={setInput} 
//             onSend={handleSend} 
//             onPlusClick={() => setShowUpload(true)} 
//           />
//         )}
//       </main>

//       {showUpload && (
//         <UploadModal 
//             onClose={() => setShowUpload(false)} 
//             tenantId={tenantId} 
//             userId={userId} 
//         />
//       )}
//     </div>
//   );
// };

"use client";
import React, { useState, useEffect } from 'react';
import { PanelLeft, Bot, Database, MessageSquare } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import InputBar from '@/components/InputBar';
import UploadModal from '@/components/UploadModel'; 
import { chatApi } from '@/lib/api';
import { Message } from '@/types';
import LoginScreen from '@/components/LoginScreen';
import { Manager } from '@/components/Manager'; 

export default function ChatPage() {
  // UI States
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUpload, setShowUpload] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasDocuments, setHasDocuments] = useState<boolean | null>(null);
  
  // VIEW STATE: Controls which component is visible
  const [activeView, setActiveView] = useState<'chat' | 'manager'>('chat');
  
  // Data States
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  
  // Identity States
  const [tenantId, setTenantId] = useState(""); 
  const [userId, setUserId] = useState(""); 
  const [sessionId, setSessionId] = useState("session_" + Date.now());
  const [sessions,setSessions]=useState<any[]>([]);

  useEffect(()=>{
    const fetchSessions=async()=>{
      if(!tenantId|| !userId) return;
      try{
        const res=await fetch(`http://127.0.1:8000/api/history/list?tenant_id=${tenantId}&user_id=${userId}`);
        const data=await res.json();
        setSessions(data.sessions||[]);
      } catch(err){
        console.error("History fetch failed",err);
      }
    };
    fetchSessions();
  },[tenantId,userId,messages]);

const loadSession = async (id: string) => {
  setSessionId(id);
  setActiveView('chat');
  setMessages([]); 

  try {
    const url = `http://127.0.0.1:8000/api/history/${id}?tenant_id=${tenantId}&user_id=${userId}`;
    const res = await fetch(url);
    const data = await res.json();
    
    if (data && data.messages) {
      const history = data.messages.map((m: any) => ({
        role: m.role,
        content: m.content
      }));
      setMessages(history);
    } else {
      console.warn("No messages found in response:", data);
      setMessages([]); 
    }
  } catch (e) {
    console.error("Failed to load chat history:", e);
  }
};

  useEffect(() => {
    const checkUserDocuments = async () => {
      if (isAuthenticated && tenantId && userId) {
        try {
          const response = await fetch(`http://127.0.0.1:8000/api/check?tenant_id=${tenantId}&user_id=${userId}`);
          const data = await response.json();
          const isEmpty = data.count === 0;
          setHasDocuments(!isEmpty);
          if (isEmpty) setShowUpload(true);
        } catch (error) {
          console.error("Failed to verify workspace documents:", error);
        }
      }
    };
    checkUserDocuments();
  }, [isAuthenticated, tenantId, userId]);

  const handleLogin = (tId: string, uId: string) => {
    setTenantId(tId);
    setUserId(uId);
    setIsAuthenticated(true);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const currentInput = input;
    setMessages(prev => [...prev, { role: "user", content: currentInput }]);
    setInput("");
    try {
      const data = await chatApi.sendMessage(currentInput, tenantId, userId, sessionId);
      setMessages(prev => [...prev, { role: "assistant", content: data.answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: "assistant", content: "Error connecting to the brain." }]);
    }
  };

  if (!isAuthenticated) return <LoginScreen onLogin={handleLogin} />;

  return (
    <div className="flex h-screen bg-background text-text-primary font-sans overflow-hidden">
      <Sidebar 
        isOpen={isSidebarOpen} 
        tenantId={tenantId} 
        setTenantId={setTenantId} 
        onNewChat={()=>{
          setMessages([]);
          setSessionId("session_" + Date.now());
        }}
        activeView={activeView}
        setActiveView={setActiveView}
        sessions={sessions}
        currentSessionId={sessionId}
        onLoadSession={loadSession}
      />

      <main className="flex-1 flex flex-col relative min-w-0 bg-surface-sunken">
        <header className="p-4 flex items-center justify-between border-b border-border-main/40 bg-surface z-10">
          <div className="flex items-center gap-4 text-text-secondary/50">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
              className="p-2 hover:text-brand hover:bg-surface-hover transition-colors"
            >
              <PanelLeft size={20} />
            </button>
            <span className="font-mono text-[0.65rem] text-text-secondary uppercase tracking-widest font-bold">
              {tenantId} / {userId} / {activeView === 'chat' ? 'Conversations' : 'Knowledge Library'}
            </span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-success/10 border border-success/30">
            <div className="w-1.5 h-1.5 bg-success animate-pulse"></div>
            <span className="font-mono text-[0.6rem] text-success font-bold uppercase tracking-widest">
              Active
            </span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          {activeView === 'chat' ? (
            <div className="max-w-3xl mx-auto py-8 px-4">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center pt-24 opacity-60">
                  <Bot size={48} className="mb-6 text-brand" />
                  <h2 className="font-display text-xl font-bold tracking-tight uppercase text-text-primary">
                    System Initialized
                  </h2>
                  <p className="font-mono text-[0.65rem] text-text-secondary/70 uppercase tracking-wider mt-2">
                    Workspace: <span className="text-brand font-bold">{tenantId}</span>
                  </p>
                </div>
              ) : (
                messages.map((m, i) => (
                  <div key={i} className={`mb-8 flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[85%] px-5 py-4 ${
                      m.role === 'user' 
                        ? 'bg-brand/10 text-text-primary border border-brand/30' 
                        : 'bg-surface text-text-secondary border border-border-main/40'
                    }`}>
                      <p className="whitespace-pre-wrap text-sm font-sans leading-relaxed">
                        {m.content}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="h-full">
               <Manager 
                tenantId={tenantId} 
                userId={userId} 
                setActiveView={setActiveView} 
               />
            </div>
          )}
        </div>

        {activeView === 'chat' && (
          <InputBar 
            input={input} 
            setInput={setInput} 
            onSend={handleSend} 
            onPlusClick={() => setShowUpload(true)} 
          />
        )}
      </main>

      {showUpload && (
        <UploadModal 
            onClose={() => setShowUpload(false)} 
            tenantId={tenantId} 
            userId={userId} 
        />
      )}
    </div>
  );
}