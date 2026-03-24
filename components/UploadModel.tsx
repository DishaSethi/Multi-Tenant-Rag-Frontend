// "use client";
// import React, { useState } from 'react';
// import { X, Upload, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
// import { chatApi } from '@/lib/api';

// interface UploadModalProps {
//   onClose: () => void;
//   tenantId: string;
//   userId: string;
// }

// export default function UploadModal({ onClose, tenantId, userId }: UploadModalProps) {
//   const [file, setFile] = useState<File | null>(null);
//   const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');

//   const handleUpload = async () => {
//     if (!file) return;
//     setStatus('uploading');
//     try {
//       await chatApi.ingestPdf(file, tenantId,userId);
//       setStatus('success');
//       setTimeout(onClose, 2000); // Auto-close after success
//     } catch (error) {
//       console.error(error);
//       setStatus('error');
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-[#0e0e10]/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 font-['Inter']">
//       <div className="bg-[#131315] border border-[#3C4A42]/40 w-full max-w-md p-8 relative shadow-2xl">
//         <button 
//           onClick={onClose} 
//           className="absolute top-6 right-6 text-zinc-500 hover:text-[#4edea3] transition-colors"
//         >
//           <X size={20} />
//         </button>

//         <h3 className="font-['Space_Grotesk'] text-xl font-bold tracking-tight uppercase text-[#e5e1e4] mb-1">
//           Add Knowledge
//         </h3>
//         <p className="font-['JetBrains_Mono'] text-[0.65rem] text-[#bbcabf]/70 uppercase tracking-wider mb-8">
//           Upload a PDF to train Gemini on your specific data.
//         </p>

//         {status === 'success' ? (
//           <div className="flex flex-col items-center py-12 text-[#4edea3] animate-in zoom-in">
//             <CheckCircle2 size={48} className="mb-4" />
//             <p className="font-['JetBrains_Mono'] font-bold text-[#e5e1e4] uppercase tracking-widest text-[0.75rem]">
//               Ingestion Complete!
//             </p>
//           </div>
//         ) : (
//           <div className="space-y-6">
//             <label className="flex flex-col items-center justify-center border border-dashed border-[#4edea3]/40 p-10 hover:bg-[#4edea3]/5 cursor-pointer transition-colors group">
//               <div className="mb-4 group-hover:scale-110 transition-transform">
//                 <Upload size={32} className="text-[#4edea3] opacity-80" />
//               </div>
//               <span className="font-['JetBrains_Mono'] text-[0.65rem] font-bold text-[#e5e1e4] uppercase tracking-widest text-center">
//                 {file ? file.name : "Drop your PDF here or click"}
//               </span>
//               <span className="font-['JetBrains_Mono'] text-[0.55rem] text-[#bbcabf]/40 uppercase mt-2">
//                 Supported: PDF (Max 50MB)
//               </span>
//               <input 
//                 type="file" 
//                 accept=".pdf" 
//                 className="hidden" 
//                 onChange={(e) => setFile(e.target.files?.[0] || null)} 
//               />
//             </label>

//             {status === 'error' && (
//               <div className="flex items-center gap-3 text-[#ffb4ab] bg-[#93000a]/20 border border-[#93000a]/50 p-4">
//                 <AlertCircle size={16} className="shrink-0" />
//                 <span className="font-['JetBrains_Mono'] text-[0.65rem] uppercase tracking-widest font-bold">
//                   System Error. Please try again.
//                 </span>
//               </div>
//             )}

//             <button 
//               onClick={handleUpload}
//               disabled={!file || status === 'uploading'}
//               className="w-full flex justify-center items-center gap-2 bg-[#4edea3] text-[#003824] font-['JetBrains_Mono'] text-[0.75rem] font-bold px-4 py-3 uppercase tracking-widest hover:bg-[#6ffbbe] border border-[#4edea3] active:translate-y-[1px] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {status === 'uploading' ? "Processing_Knowledge..." : "Confirm_&_Ingest"}
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";
import React, { useState } from 'react';
import { X, Upload, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { chatApi } from '@/lib/api';

interface UploadModalProps {
  onClose: () => void;
  tenantId: string;
  userId: string;
}

export default function UploadModal({ onClose, tenantId, userId }: UploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');

  const handleUpload = async () => {
    if (!file) return;
    setStatus('uploading');
    try {
      await chatApi.ingestPdf(file, tenantId,userId);
      setStatus('success');
      setTimeout(onClose, 2000); // Auto-close after success
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <div className="fixed inset-0 bg-surface-sunken/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 font-sans">
      <div className="bg-background border border-border-main/40 w-full max-w-md p-8 relative shadow-2xl">
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 text-zinc-500 hover:text-brand transition-colors"
        >
          <X size={20} />
        </button>

        <h3 className="font-display text-xl font-bold tracking-tight uppercase text-text-primary mb-1">
          Add Knowledge
        </h3>
        <p className="font-mono text-[0.65rem] text-text-secondary/70 uppercase tracking-wider mb-8">
          Upload a PDF to train Gemini on your specific data.
        </p>

        {status === 'success' ? (
          <div className="flex flex-col items-center py-12 text-brand animate-in zoom-in">
            <CheckCircle2 size={48} className="mb-4" />
            <p className="font-mono font-bold text-text-primary uppercase tracking-widest text-[0.75rem]">
              Ingestion Complete!
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <label className="flex flex-col items-center justify-center border border-dashed border-brand/40 p-10 hover:bg-brand/5 cursor-pointer transition-colors group">
              <div className="mb-4 group-hover:scale-110 transition-transform">
                <Upload size={32} className="text-brand opacity-80" />
              </div>
              <span className="font-mono text-[0.65rem] font-bold text-text-primary uppercase tracking-widest text-center">
                {file ? file.name : "Drop your PDF here or click"}
              </span>
              <span className="font-mono text-[0.55rem] text-text-secondary/40 uppercase mt-2">
                Supported: PDF (Max 50MB)
              </span>
              <input 
                type="file" 
                accept=".pdf" 
                className="hidden" 
                onChange={(e) => setFile(e.target.files?.[0] || null)} 
              />
            </label>

            {status === 'error' && (
              <div className="flex items-center gap-3 text-error bg-error-bg/20 border border-error-bg/50 p-4">
                <AlertCircle size={16} className="shrink-0" />
                <span className="font-mono text-[0.65rem] uppercase tracking-widest font-bold">
                  System Error. Please try again.
                </span>
              </div>
            )}

            <button 
              onClick={handleUpload}
              disabled={!file || status === 'uploading'}
              className="w-full flex justify-center items-center gap-2 bg-brand text-brand-dark font-mono text-[0.75rem] font-bold px-4 py-3 uppercase tracking-widest hover:bg-brand-hover border border-brand active:translate-y-[1px] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'uploading' ? "Processing_Knowledge..." : "Confirm_&_Ingest"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}