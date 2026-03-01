"use client";
import React, { useState } from 'react';
import { X, Upload, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { chatApi } from '@/lib/api';

interface ManagerUploadModalProps {
  onClose: () => void;
  onSuccess: () => void;
  tenantId: string;
  userId: string;
}

export default function ManagerUploadModal({ onClose, onSuccess, tenantId, userId }: ManagerUploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');

  const handleUpload = async () => {
    if (!file) return;
    setStatus('uploading');
    
    try {
      // Pass "knowledge_base" as the source_type so you can filter 
      // or track it differently than direct chat uploads.
      await chatApi.ingestPdf(file, tenantId, userId);

      setStatus('success');
      onSuccess(); 
      setTimeout(onClose, 1500); 
    } catch (error) {
      console.error("Ingestion failed:", error);
      setStatus('error');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[100] p-4">
      {/* ... (rest of your beautiful modal JSX remains the same) ... */}
      <div className="bg-[#1c1c1c] border border-white/10 rounded-[2rem] w-full max-w-md p-8 relative shadow-2xl">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white transition">
          <X size={20} />
        </button>

        <div className="mb-8">
          <h3 className="text-xl font-bold text-white">Add to Library</h3>
          <p className="text-xs text-gray-400 mt-1">Indexing to <span className="text-blue-400 font-mono">{tenantId}</span></p>
        </div>

        {status === 'success' ? (
          <div className="flex flex-col items-center py-10 text-blue-500 animate-in zoom-in duration-300">
            <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-4">
               <CheckCircle2 size={32} />
            </div>
            <p className="font-bold text-white">Knowledge Synced</p>
          </div>
        ) : (
          <div className="space-y-6">
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-3xl p-12 hover:bg-white/[0.02] hover:border-blue-500/30 cursor-pointer transition-all group">
              <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Upload size={24} className="text-blue-500" />
              </div>
              <span className="text-sm font-medium text-gray-300 text-center px-4">
                {file ? file.name : "Select PDF Document"}
              </span>
              <input 
                type="file" 
                accept=".pdf" 
                className="hidden" 
                onChange={(e) => setFile(e.target.files?.[0] || null)} 
              />
            </label>

            {status === 'error' && (
              <div className="flex items-center gap-2 text-red-400 text-[11px] bg-red-400/5 border border-red-400/10 p-3 rounded-xl">
                <AlertCircle size={14} />
                <span>Upload failed. Ensure source_type is handled by backend.</span>
              </div>
            )}

            <button 
              onClick={handleUpload}
              disabled={!file || status === 'uploading'}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold transition-all disabled:opacity-30 flex items-center justify-center gap-2"
            >
              {status === 'uploading' ? <Loader2 size={18} className="animate-spin" /> : "Confirm & Upload"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}