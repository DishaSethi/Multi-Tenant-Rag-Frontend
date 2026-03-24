

// "use client";
// import React, { useState } from 'react';
// import { ShieldCheck, ArrowRight, Bot, User } from 'lucide-react';

// interface LoginProps {
//   onLogin: (tenantId: string, userId: string) => void;
// }

// export default function LoginScreen({ onLogin }: LoginProps) {
//   const [tenantId, setTenantId] = useState("");
//   const [userId, setUserId] = useState("");

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Validate that both fields are filled before submitting
//     if (tenantId.trim() && userId.trim()) {
//       onLogin(tenantId.trim(), userId.trim());
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#0e0e10] flex items-center justify-center p-4 font-['Inter']">
//       <div className="max-w-md w-full space-y-8 bg-[#131315] p-10 border border-[#3C4A42]/40 shadow-2xl relative overflow-hidden">
        
//         {/* Decorative Top Accent */}
//         <div className="absolute top-0 left-0 w-full h-1 bg-[#4edea3]/50"></div>

//         {/* Header Section */}
//         <div className="text-center">
//           <div className="mx-auto h-16 w-16 bg-[#4edea3]/10 border border-[#4edea3]/30 flex items-center justify-center mb-6 transition-transform hover:scale-110 duration-300">
//             <Bot className="h-8 w-8 text-[#4edea3]" />
//           </div>
//           <h2 className="text-3xl font-['Space_Grotesk'] font-bold text-[#e5e1e4] tracking-tight uppercase">
//             AI Workspace
//           </h2>
//           <p className="mt-2 font-['JetBrains_Mono'] text-[0.65rem] text-[#bbcabf]/70 uppercase tracking-widest">
//             Secure Multi-Tenant RAG Gateway
//           </p>
//         </div>

//         <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
          
//           {/* Tenant ID Input */}
//           <div className="space-y-2">
//             <label className="font-['JetBrains_Mono'] text-[0.65rem] font-bold text-[#bbcabf]/60 uppercase tracking-widest block">
//               Workspace ID
//             </label>
//             <div className="relative group">
//               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                 <ShieldCheck className="h-5 w-5 text-zinc-600 group-focus-within:text-[#4edea3] transition-colors" />
//               </div>
//               <input
//                 type="text"
//                 required
//                 value={tenantId}
//                 onChange={(e) => setTenantId(e.target.value)}
//                 className="block w-full pl-12 pr-4 py-3 border border-[#3C4A42]/40 bg-[#1c1b1d] text-[#e5e1e4] font-['JetBrains_Mono'] text-sm placeholder:text-zinc-600 focus:outline-none focus:border-[#4edea3] focus:ring-1 focus:ring-[#4edea3] transition-all"
//                 placeholder="tenant_id"
//               />
//             </div>
//           </div>

//           {/* User ID Input */}
//           <div className="space-y-2">
//             <label className="font-['JetBrains_Mono'] text-[0.65rem] font-bold text-[#bbcabf]/60 uppercase tracking-widest block">
//               Username
//             </label>
//             <div className="relative group">
//               <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                 <User className="h-5 w-5 text-zinc-600 group-focus-within:text-[#4edea3] transition-colors" />
//               </div>
//               <input
//                 type="text"
//                 required
//                 value={userId}
//                 onChange={(e) => setUserId(e.target.value)}
//                 className="block w-full pl-12 pr-4 py-3 border border-[#3C4A42]/40 bg-[#1c1b1d] text-[#e5e1e4] font-['JetBrains_Mono'] text-sm placeholder:text-zinc-600 focus:outline-none focus:border-[#4edea3] focus:ring-1 focus:ring-[#4edea3] transition-all"
//                 placeholder="user_id"
//               />
//             </div>
//           </div>

//           {/* Submit Button */}
//           <div className="pt-4">
//             <button
//               type="submit"
//               className="group relative w-full flex justify-center items-center gap-3 bg-[#4edea3] text-[#003824] font-['JetBrains_Mono'] text-[0.75rem] font-bold py-4 px-4 uppercase tracking-widest hover:bg-[#6ffbbe] border border-[#4edea3] active:translate-y-[1px] transition-transform"
//             >
//               Initialize_Session
//               <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
//             </button>
//           </div>
//         </form>
        
//         {/* Footer info */}
//         <div className="text-center pt-6 mt-6 border-t border-[#3C4A42]/40">
//             <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#10b981]/10 border border-[#10b981]/30">
//                 <div className="w-2 h-2 bg-[#10b981] animate-pulse"></div>
//                 <span className="font-['JetBrains_Mono'] text-[0.6rem] text-[#10b981] font-bold uppercase tracking-widest">
//                   System Ready
//                 </span>
//             </div>
//         </div>
//       </div>
//     </div>
//   );
// }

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
    <div className="min-h-screen bg-surface-sunken flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full space-y-8 bg-background p-10 border border-border-main/40 shadow-2xl relative overflow-hidden">
        
        {/* Decorative Top Accent */}
        <div className="absolute top-0 left-0 w-full h-1 bg-brand/50"></div>

        {/* Header Section */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-brand/10 border border-brand/30 flex items-center justify-center mb-6 transition-transform hover:scale-110 duration-300">
            <Bot className="h-8 w-8 text-brand" />
          </div>
          <h2 className="text-3xl font-display font-bold text-text-primary tracking-tight uppercase">
            AI Workspace
          </h2>
          <p className="mt-2 font-mono text-[0.65rem] text-text-secondary/70 uppercase tracking-widest">
            Secure Multi-Tenant RAG Gateway
          </p>
        </div>

        <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
          
          {/* Tenant ID Input */}
          <div className="space-y-2">
            <label className="font-mono text-[0.65rem] font-bold text-text-secondary/60 uppercase tracking-widest block">
              Workspace ID
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <ShieldCheck className="h-5 w-5 text-zinc-600 group-focus-within:text-brand transition-colors" />
              </div>
              <input
                type="text"
                required
                value={tenantId}
                onChange={(e) => setTenantId(e.target.value)}
                className="block w-full pl-12 pr-4 py-3 border border-border-main/40 bg-surface text-text-primary font-mono text-sm placeholder:text-zinc-600 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
                placeholder="tenant_id"
              />
            </div>
          </div>

          {/* User ID Input */}
          <div className="space-y-2">
            <label className="font-mono text-[0.65rem] font-bold text-text-secondary/60 uppercase tracking-widest block">
              Username
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-zinc-600 group-focus-within:text-brand transition-colors" />
              </div>
              <input
                type="text"
                required
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="block w-full pl-12 pr-4 py-3 border border-border-main/40 bg-surface text-text-primary font-mono text-sm placeholder:text-zinc-600 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
                placeholder="user_id"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="group relative w-full flex justify-center items-center gap-3 bg-brand text-brand-dark font-mono text-[0.75rem] font-bold py-4 px-4 uppercase tracking-widest hover:bg-brand-hover border border-brand active:translate-y-[1px] transition-transform"
            >
              Initialize_Session
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </form>
        
        {/* Footer info */}
        <div className="text-center pt-6 mt-6 border-t border-border-main/40">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-success/10 border border-success/30">
                <div className="w-2 h-2 bg-success animate-pulse"></div>
                <span className="font-mono text-[0.6rem] text-success font-bold uppercase tracking-widest">
                  System Ready
                </span>
            </div>
        </div>
      </div>
    </div>
  );
}