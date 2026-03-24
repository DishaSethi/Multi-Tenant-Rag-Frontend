

// "use client";
// import { Plus, Send } from 'lucide-react';

// // 1. Ensure this interface matches what page.tsx is sending
// interface InputBarProps {
//   input: string;
//   setInput: (val: string) => void;
//   onSend: (e: React.FormEvent) => void;
//   onPlusClick: () => void;
// }

// // 2. Ensure you are using the correct Interface here
// export default function InputBar({ input, setInput, onSend, onPlusClick }: InputBarProps) {
//   return (
//     <div className="p-4 md:pb-8 bg-[#131315] border-t border-[#3C4A42]/40 font-['Inter']">
//       <form onSubmit={onSend} className="max-w-3xl mx-auto relative group">
//         <div className="relative flex items-end w-full bg-[#1c1b1d] border border-[#3C4A42]/40 focus-within:border-[#4edea3] focus-within:ring-1 focus-within:ring-[#4edea3] transition-all px-2 py-2">
          
//           <button 
//             type="button"
//             onClick={onPlusClick}
//             className="p-2 text-zinc-500 hover:text-[#4edea3] transition-colors hover:bg-[#2a2a2c] border border-transparent hover:border-[#3C4A42]/40 flex items-center justify-center group-focus-within:text-zinc-400"
//           >
//             <Plus size={20} />
//           </button>
          
//           <textarea
//             rows={1}
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             placeholder="Ask me anything..."
//             className="flex-1 bg-transparent border-none focus:outline-none focus:ring-0 text-[#e5e1e4] font-['Inter'] text-sm placeholder:text-zinc-600 py-2.5 px-3 resize-none max-h-40"
//             onKeyDown={(e) => {
//               if (e.key === 'Enter' && !e.shiftKey) {
//                 e.preventDefault();
//                 onSend(e as any);
//               }
//             }}
//           />

//           <button 
//             type="submit"
//             disabled={!input.trim()}
//             className="p-2 bg-[#4edea3] text-[#003824] disabled:opacity-50 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:border-zinc-700 disabled:cursor-not-allowed transition-all active:translate-y-[1px] ml-2 border border-[#4edea3] hover:bg-[#6ffbbe] flex items-center justify-center"
//           >
//             <Send size={18} />
//           </button>
//         </div>
        
//         {/* Subtle brutalist hint text */}
//         <div className="absolute -bottom-5 right-0 font-['JetBrains_Mono'] text-[0.5rem] text-[#bbcabf]/40 uppercase tracking-widest hidden md:block">
//           Shift+Enter for new line
//         </div>
//       </form>
//     </div>
//   );
// }
"use client";
import { Plus, Send } from 'lucide-react';

// 1. Ensure this interface matches what page.tsx is sending
interface InputBarProps {
  input: string;
  setInput: (val: string) => void;
  onSend: (e: React.FormEvent) => void;
  onPlusClick: () => void;
}

// 2. Ensure you are using the correct Interface here
export default function InputBar({ input, setInput, onSend, onPlusClick }: InputBarProps) {
  return (
    <div className="p-4 md:pb-8 bg-background border-t border-border-main/40 font-sans">
      <form onSubmit={onSend} className="max-w-3xl mx-auto relative group">
        <div className="relative flex items-end w-full bg-surface border border-border-main/40 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand transition-all px-2 py-2">
          
          <button 
            type="button"
            onClick={onPlusClick}
            className="p-2 text-text-secondary/60 hover:text-brand transition-colors hover:bg-surface-hover border border-transparent hover:border-border-main/40 flex items-center justify-center"
          >
            <Plus size={20} />
          </button>
          
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything..."
            className="flex-1 bg-transparent border-none focus:outline-none focus:ring-0 text-text-primary font-sans text-sm placeholder:text-text-secondary/30 py-2.5 px-3 resize-none max-h-40"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                onSend(e as any);
              }
            }}
          />

          <button 
            type="submit"
            disabled={!input.trim()}
            className="p-2 bg-brand text-brand-dark disabled:opacity-50 disabled:bg-surface-sunken disabled:text-text-secondary/30 disabled:border-border-main/20 transition-all active:translate-y-[1px] ml-2 border border-brand hover:bg-brand-hover flex items-center justify-center"
          >
            <Send size={18} />
          </button>
        </div>
        
        {/* Subtle brutalist hint text */}
        <div className="absolute -bottom-5 right-0 font-mono text-[0.5rem] text-text-secondary/40 uppercase tracking-widest hidden md:block">
          Shift+Enter for new line
        </div>
      </form>
    </div>
  );
}