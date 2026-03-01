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
    <div className="p-4 md:pb-10 bg-gradient-to-t from-[#212121] via-[#212121] to-transparent">
      <form onSubmit={onSend} className="max-w-3xl mx-auto relative group">
        <div className="relative flex items-end w-full bg-[#2f2f2f] rounded-2xl border border-white/10 focus-within:border-white/20 transition px-2 py-2 shadow-2xl">
          <button 
            type="button"
            onClick={onPlusClick}
            className="p-2 text-gray-400 hover:text-white transition rounded-xl hover:bg-white/5"
          >
            <Plus size={24} />
          </button>
          
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder-gray-500 py-2 px-2 resize-none max-h-40 text-[15px]"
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
            className="p-2 bg-white text-black rounded-xl disabled:bg-white/20 disabled:text-gray-500 transition ml-2 shadow-sm"
          >
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  );
}