"use client";

import React, { useState, useEffect } from 'react';
import { Trash2, FileText, Plus, Loader2, Database, ArrowLeft, RefreshCw } from 'lucide-react';
// Import your new modal component here
import ManagerUploadModal from './ManagerUploadModal';

interface Document {
  name: string;
  date: string;
}

export const Manager = ({ 
  tenantId, 
  userId, 
  setActiveView 
}: { 
  tenantId: string; 
  userId: string; 
  setActiveView: (view: 'chat' | 'manager') => void 
}) => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  // State to control the modal visibility
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const fetchDocs = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/docs/list?tenant_id=${tenantId}&user_id=${userId}`);
      const data = await response.json();
      setDocuments(data.documents || []);
    } catch (error) {
      console.error("Failed to load documents:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (filename: string) => {
    if (!window.confirm(`Are you sure you want to remove "${filename}"?`)) return;

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/docs/delete?filename=${encodeURIComponent(filename)}&tenant_id=${tenantId}&user_id=${userId}`,
        { method: 'DELETE' }
      );
      if (response.ok) {
        setDocuments(documents.filter(doc => doc.name !== filename));
      }
    } catch (error) {
      alert("Error deleting document.");
    }
  };

  useEffect(() => { fetchDocs(); }, [tenantId, userId]);

  return (
    <div className="min-h-screen bg-[#212121] text-gray-100 p-8">
      {/* NEW: The ManagerUploadModal component.
         onSuccess triggers the fetchDocs to refresh the table.
      */}
      {isUploadModalOpen && (
        <ManagerUploadModal 
          tenantId={tenantId}
          userId={userId}
          onClose={() => setIsUploadModalOpen(false)}
          onSuccess={()=>{
            setTimeout(()=>{
              fetchDocs();
            },1000);
          }} 
        />
      )}

      {/* Header Area */}
      <div className="max-w-4xl mx-auto flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => setActiveView('chat')} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold">Knowledge Manager</h1>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Now opens the modal instead of clicking a hidden input */}
          <button 
            onClick={() => setIsUploadModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-all shadow-lg"
          >
            <Plus size={16} />
            Add Document
          </button>
          
          <button onClick={fetchDocs} className="p-2 hover:rotate-180 transition-all duration-500 text-gray-400">
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-blue-600/10 border border-blue-500/20 p-4 rounded-xl flex items-center gap-4">
          <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400">
            <Database size={24} />
          </div>
          <div>
            <p className="text-[10px] text-blue-400 uppercase tracking-widest font-bold">Workspace Context</p>
            <p className="text-sm font-mono">{tenantId}</p>
          </div>
        </div>
        <div className="bg-purple-600/10 border border-purple-500/20 p-4 rounded-xl flex items-center gap-4">
          <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-[10px] text-purple-400 uppercase tracking-widest font-bold">Files Indexed</p>
            <p className="text-sm font-mono">{documents.length} Files</p>
          </div>
        </div>
      </div>

      {/* Main List */}
      <div className="max-w-4xl mx-auto bg-[#2f2f2f] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-white/5 bg-white/5 flex justify-between font-bold text-[10px] text-gray-400 uppercase tracking-widest">
          <span>File Inventory</span>
          <span>Action</span>
        </div>

        {isLoading ? (
          <div className="p-20 text-center text-gray-500">
             <div className="animate-spin mb-4 inline-block"><RefreshCw size={24}/></div>
             <p className="animate-pulse">Scanning Knowledge Base...</p>
          </div>
        ) : documents.length === 0 ? (
          <div className="p-20 text-center text-gray-400">
            <p className="mb-2">Your library is currently empty.</p>
            <p className="text-xs opacity-50 italic">Click "Add Document" to upload your first PDF.</p>
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {documents.map((doc) => (
              <div key={doc.name} className="flex items-center justify-between p-4 hover:bg-white/[0.02] transition-colors group">
                <div className="flex items-center gap-3">
                  <FileText size={20} className="text-blue-500 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-sm font-medium">{doc.name}</p>
                    <p className="text-[10px] text-gray-500">Last indexed: {doc.date}</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleDelete(doc.name)}
                  className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};