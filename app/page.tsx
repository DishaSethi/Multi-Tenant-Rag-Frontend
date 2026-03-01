"use client";
import React, { useState, useEffect } from 'react';
import { PanelLeft, Bot, Database, MessageSquare } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import InputBar from '@/components/InputBar';
import UploadModal from '@/components/UploadModel'; 
import { chatApi } from '@/lib/api';
import { Message } from '@/types';
import LoginScreen from '@/components/LoginScreen';
import { Manager } from '@/components/Manager'; // 1. Uncommented Manager

export default function ChatPage() {
  // UI States
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUpload, setShowUpload] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasDocuments, setHasDocuments] = useState<boolean | null>(null);
  
  // 2. VIEW STATE: Controls which component is visible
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
    
    // SAFE GUARD: Check if data.messages exists before mapping
    if (data && data.messages) {
      const history = data.messages.map((m: any) => ({
        role: m.role,
        content: m.content
      }));
      setMessages(history);
    } else {
      console.warn("No messages found in response:", data);
      setMessages([]); // Default to empty if data is weird
    }
  } catch (e) {
    console.error("Failed to load chat history:", e);
  }
};

  useEffect(() => {
    const checkUserDocuments = async () => {
      if (isAuthenticated && tenantId && userId) {
        try {
          // Pointing to your FastAPI local server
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

  const startNewChat = () => {
    const newId = "session_" + Date.now();
    setSessionId(newId);
    setMessages([]);
    setActiveView('chat'); // Reset view to chat for new sessions
  };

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
    <div className="flex h-screen bg-[#212121] text-white overflow-hidden">
      {/* 3. SIDEBAR: Passing view states */}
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

      <main className="flex-1 flex flex-col relative min-w-0">
        <header className="p-4 flex items-center justify-between border-b border-white/5 bg-[#212121]">
          <div className="flex items-center gap-4 text-gray-400">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-white/5 rounded-md transition">
              <PanelLeft size={20} />
            </button>
            <span className="font-medium text-white/80 uppercase text-[10px] tracking-widest">
              {tenantId} / {userId} / {activeView === 'chat' ? 'Conversations' : 'Knowledge Library'}
            </span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
            <span className="text-[10px] text-blue-400 font-bold uppercase tracking-tight">Active</span>
          </div>
        </header>

        {/* 4. DYNAMIC CONTENT AREA */}
        <div className="flex-1 overflow-y-auto">
          {activeView === 'chat' ? (
            /* --- CHAT VIEW --- */
            <div className="max-w-3xl mx-auto py-8 px-4">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center pt-24 opacity-30">
                  <Bot size={64} className="mb-4 text-blue-500" />
                  <h2 className="text-xl font-medium">System Initialized</h2>
                  <p className="text-sm mt-2">Workspace: <b>{tenantId}</b></p>
                </div>
              ) : (
                messages.map((m, i) => (
                  <div key={i} className={`mb-8 flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[85%] px-4 py-2 rounded-2xl ${m.role === 'user' ? 'bg-[#2f2f2f] border border-white/5 shadow-sm' : 'text-gray-200'}`}>
                      <p className="whitespace-pre-wrap text-[15px] leading-relaxed">{m.content}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            /* --- MANAGER VIEW --- */
            <div className="h-full">
               <Manager 
                tenantId={tenantId} 
                userId={userId} 
                setActiveView={setActiveView} 
               />
            </div>
          )}
        </div>

        {/* Hide input bar when managing files */}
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
};