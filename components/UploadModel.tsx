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
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#171717] border border-white/10 rounded-3xl w-full max-w-md p-8 relative shadow-2xl">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white transition">
          <X size={20} />
        </button>

        <h3 className="text-xl font-semibold mb-2">Add Knowledge</h3>
        <p className="text-sm text-gray-400 mb-6">Upload a PDF to train Gemini on your specific data.</p>

        {status === 'success' ? (
          <div className="flex flex-col items-center py-10 text-green-500 animate-in zoom-in">
            <CheckCircle2 size={48} className="mb-4" />
            <p className="font-medium text-white">Ingestion Complete!</p>
          </div>
        ) : (
          <div className="space-y-6">
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-2xl p-10 hover:bg-white/5 cursor-pointer transition group">
              <div className="w-12 h-12 bg-blue-600/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Upload size={24} className="text-blue-500" />
              </div>
              <span className="text-sm font-medium text-gray-300">
                {file ? file.name : "Drop your PDF here or click"}
              </span>
              <input 
                type="file" 
                accept=".pdf" 
                className="hidden" 
                onChange={(e) => setFile(e.target.files?.[0] || null)} 
              />
            </label>

            {status === 'error' && (
              <div className="flex items-center gap-2 text-red-400 text-xs bg-red-400/10 p-3 rounded-lg">
                <AlertCircle size={14} />
                <span>Something went wrong. Please try again.</span>
              </div>
            )}

            <button 
              onClick={handleUpload}
              disabled={!file || status === 'uploading'}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-600/20"
            >
              {status === 'uploading' ? "Processing Knowledge..." : "Confirm & Ingest"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}