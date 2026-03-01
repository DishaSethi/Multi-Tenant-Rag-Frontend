"use client";
import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, Bot, User } from 'lucide-react';

interface LoginProps {
  onLogin: (tenantId: string, userId: string) => void;
}

export default function LoginScreen({ onLogin }: LoginProps) {
  const [tenantId, setTenantId] = useState("");
  const [userId, setUserId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate that both fields are filled before submitting
    if (tenantId.trim() && userId.trim()) {
      onLogin(tenantId.trim(), userId.trim());
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8 bg-[#171717] p-10 rounded-3xl border border-white/5 shadow-2xl">
        
        {/* Header Section */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-4 transition-transform hover:scale-110 duration-300">
            <Bot className="h-10 w-10 text-blue-500" />
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">AI Workspace</h2>
          <p className="mt-2 text-sm text-gray-400 italic">Secure Multi-Tenant RAG Gateway</p>
        </div>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          
          {/* Tenant ID Input */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase ml-2 tracking-widest">Workspace ID</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <ShieldCheck className="h-5 w-5 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
              </div>
              <input
                type="text"
                required
                value={tenantId}
                onChange={(e) => setTenantId(e.target.value)}
                className="block w-full pl-10 pr-3 py-3.5 border border-white/10 rounded-xl bg-[#212121] text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 transition-all"
                placeholder="tenant_id"
              />
            </div>
          </div>

          {/* User ID Input */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase ml-2 tracking-widest">Username</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
              </div>
              <input
                type="text"
                required
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="block w-full pl-10 pr-3 py-3.5 border border-white/10 rounded-xl bg-[#212121] text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50 transition-all"
                placeholder="user_id"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold rounded-xl text-black bg-white hover:bg-blue-600 hover:text-white transition-all transform hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] active:scale-[0.98]"
            >
              Initialize Session
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </form>
        
        {/* Footer info */}
        <div className="text-center pt-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-[10px] text-gray-500 font-medium">System Ready</span>
            </div>
        </div>
      </div>
    </div>
  );
}