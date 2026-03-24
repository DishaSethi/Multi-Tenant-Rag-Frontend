

// "use client";

// import React, { useState, useEffect } from 'react';
// import { Trash2, FileText, Plus, Loader2, Database, ArrowLeft, RefreshCw } from 'lucide-react';
// // Import your new modal component here
// import ManagerUploadModal from './ManagerUploadModal';

// interface Document {
//   name: string;
//   date: string;
// }

// export const Manager = ({ 
//   tenantId, 
//   userId, 
//   setActiveView 
// }: { 
//   tenantId: string; 
//   userId: string; 
//   setActiveView: (view: 'chat' | 'manager') => void 
// }) => {
//   const [documents, setDocuments] = useState<Document[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   // State to control the modal visibility
//   const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

//   const fetchDocs = async () => {
//     setIsLoading(true);
//     try {
//       const response = await fetch(`http://127.0.0.1:8000/api/docs/list?tenant_id=${tenantId}&user_id=${userId}`);
//       const data = await response.json();
//       setDocuments(data.documents || []);
//     } catch (error) {
//       console.error("Failed to load documents:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleDelete = async (filename: string) => {
//     if (!window.confirm(`Are you sure you want to remove "${filename}"?`)) return;

//     try {
//       const response = await fetch(
//         `http://127.0.0.1:8000/api/docs/delete?filename=${encodeURIComponent(filename)}&tenant_id=${tenantId}&user_id=${userId}`,
//         { method: 'DELETE' }
//       );
//       if (response.ok) {
//         setDocuments(documents.filter(doc => doc.name !== filename));
//       }
//     } catch (error) {
//       alert("Error deleting document.");
//     }
//   };

//   useEffect(() => { fetchDocs(); }, [tenantId, userId]);

//   return (
//     <div className="min-h-screen bg-[#131315] text-[#e5e1e4] font-['Inter'] p-8">
//       {/* NEW: The ManagerUploadModal component.
//          onSuccess triggers the fetchDocs to refresh the table.
//       */}
//       {isUploadModalOpen && (
//         <ManagerUploadModal 
//           tenantId={tenantId}
//           userId={userId}
//           onClose={() => setIsUploadModalOpen(false)}
//           onSuccess={()=>{
//             setTimeout(()=>{
//               fetchDocs();
//             },1000);
//           }} 
//         />
//       )}

//       {/* Header Area */}
//       <div className="max-w-4xl mx-auto flex items-center justify-between mb-10">
//         <div className="flex items-center gap-4">
//           <button 
//             onClick={() => setActiveView('chat')} 
//             className="p-2 text-zinc-500 hover:text-[#4edea3] transition-colors"
//           >
//             <ArrowLeft size={24} />
//           </button>
//           <div>
//             <h1 className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight uppercase text-[#e5e1e4]">
//               Knowledge Manager
//             </h1>
//             <p className="font-['JetBrains_Mono'] text-[0.7rem] text-[#bbcabf]/70 mt-1 uppercase tracking-wider">
//               Manage workspace context: <span className="text-[#4edea3]">{tenantId}</span>
//             </p>
//           </div>
//         </div>
        
//         <div className="flex items-center gap-4">
//           <button 
//             onClick={fetchDocs} 
//             className="text-zinc-500 hover:text-[#4edea3] hover:rotate-180 transition-all duration-500 p-2"
//           >
//             <RefreshCw size={20} />
//           </button>
          
//           <button 
//             onClick={() => setIsUploadModalOpen(true)}
//             className="flex items-center gap-2 bg-[#4edea3] text-[#003824] font-['JetBrains_Mono'] text-[0.65rem] font-bold px-4 py-2 uppercase hover:bg-[#6ffbbe] border border-[#4edea3] active:translate-y-[1px] transition-transform"
//           >
//             <Plus size={16} />
//             NEW_DOCUMENT
//           </button>
//         </div>
//       </div>

//       {/* Stats Cards (Brutalist Grid) */}
//       <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-0 border border-[#3C4A42]/40 mb-10 bg-[#1c1b1d]">
//         <div className="p-6 border-b md:border-b-0 md:border-r border-[#3C4A42]/40 flex items-center gap-4">
//           <Database size={24} className="text-[#4edea3]" />
//           <div>
//             <div className="font-['Inter'] text-[0.65rem] font-bold uppercase tracking-widest text-[#bbcabf]/60 mb-1">
//               Workspace Context
//             </div>
//             <div className="font-['JetBrains_Mono'] text-xl font-bold text-[#e5e1e4]">
//               {tenantId}
//             </div>
//           </div>
//         </div>
//         <div className="p-6 flex items-center gap-4">
//           <FileText size={24} className="text-[#4edea3]" />
//           <div>
//             <div className="font-['Inter'] text-[0.65rem] font-bold uppercase tracking-widest text-[#bbcabf]/60 mb-1">
//               Files Indexed
//             </div>
//             <div className="font-['JetBrains_Mono'] text-xl font-bold text-[#e5e1e4]">
//               {documents.length} Vectors
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Main List */}
//       <div className="max-w-4xl mx-auto bg-[#0e0e10] border border-[#3C4A42]/40 flex flex-col min-h-[400px]">
//         {/* Toolbar Header */}
//         <div className="p-4 border-b border-[#3C4A42]/40 flex justify-between items-center bg-[#1c1b1d]">
//           <span className="font-['JetBrains_Mono'] text-[0.65rem] text-[#bbcabf] uppercase tracking-widest">
//             Document Context
//           </span>
//           <span className="font-['JetBrains_Mono'] text-[0.65rem] text-zinc-500 uppercase">
//             {documents.length} Files Total
//           </span>
//         </div>

//         <div className="flex-grow">
//           {isLoading ? (
//             <div className="p-20 text-center flex flex-col items-center justify-center h-full text-zinc-500">
//               <Loader2 size={24} className="animate-spin mb-4 text-[#4edea3]" />
//               <p className="font-['JetBrains_Mono'] text-[0.65rem] uppercase tracking-widest animate-pulse">
//                 Syncing Knowledge Base...
//               </p>
//             </div>
//           ) : documents.length === 0 ? (
//             <div 
//               className="p-20 flex flex-col items-center justify-center text-center h-full group cursor-pointer hover:bg-[#4edea3]/5 transition-colors border-dashed border border-transparent hover:border-[#4edea3]/40 m-4"
//               onClick={() => setIsUploadModalOpen(true)}
//             >
//               <FileText size={32} className="text-[#10b981] mb-3 group-hover:scale-110 transition-transform opacity-50" />
//               <div className="font-['JetBrains_Mono'] text-[0.65rem] font-bold uppercase text-[#e5e1e4] mb-1">
//                 Library Empty
//               </div>
//               <div className="font-['JetBrains_Mono'] text-[0.55rem] uppercase text-[#bbcabf]/40">
//                 Click NEW_DOCUMENT to upload
//               </div>
//             </div>
//           ) : (
//             <div className="divide-y divide-[#3C4A42]/20">
//               {documents.map((doc) => (
//                 <div key={doc.name} className="p-4 flex items-center justify-between hover:bg-[#2a2a2c] transition-colors group">
//                   <div className="flex items-center gap-3">
//                     <FileText size={20} className="text-[#4edea3]" />
//                     <div>
//                       <div className="font-['JetBrains_Mono'] text-[0.75rem] font-bold text-[#e5e1e4]">
//                         {doc.name}
//                       </div>
//                       <div className="font-['JetBrains_Mono'] text-[0.6rem] text-[#bbcabf]/50 uppercase mt-0.5">
//                         Indexed: {doc.date}
//                       </div>
//                     </div>
//                   </div>
//                   <button 
//                     onClick={() => handleDelete(doc.name)}
//                     className="text-zinc-600 hover:text-[#ffb4ab] p-2 transition-colors flex items-center justify-center"
//                     title="Delete Document"
//                   >
//                     <Trash2 size={18} />
//                   </button>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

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
    <div className="min-h-screen bg-background text-text-primary font-sans p-8">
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
      <div className="max-w-4xl mx-auto flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveView('chat')} 
            className="p-2 text-zinc-500 hover:text-brand transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight uppercase text-text-primary">
              Knowledge Manager
            </h1>
            <p className="font-mono text-[0.7rem] text-text-secondary/70 mt-1 uppercase tracking-wider">
              Manage workspace context: <span className="text-brand">{tenantId}</span>
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={fetchDocs} 
            className="text-zinc-500 hover:text-brand hover:rotate-180 transition-all duration-500 p-2"
          >
            <RefreshCw size={20} />
          </button>
          
          <button 
            onClick={() => setIsUploadModalOpen(true)}
            className="flex items-center gap-2 bg-brand text-brand-dark font-mono text-[0.65rem] font-bold px-4 py-2 uppercase hover:bg-brand-hover border border-brand active:translate-y-[1px] transition-transform"
          >
            <Plus size={16} />
            NEW_DOCUMENT
          </button>
        </div>
      </div>

      {/* Stats Cards (Brutalist Grid) */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-0 border border-border-main/40 mb-10 bg-surface">
        <div className="p-6 border-b md:border-b-0 md:border-r border-border-main/40 flex items-center gap-4">
          <Database size={24} className="text-brand" />
          <div>
            <div className="font-sans text-[0.65rem] font-bold uppercase tracking-widest text-text-secondary/60 mb-1">
              Workspace Context
            </div>
            <div className="font-mono text-xl font-bold text-text-primary">
              {tenantId}
            </div>
          </div>
        </div>
        <div className="p-6 flex items-center gap-4">
          <FileText size={24} className="text-brand" />
          <div>
            <div className="font-sans text-[0.65rem] font-bold uppercase tracking-widest text-text-secondary/60 mb-1">
              Files Indexed
            </div>
            <div className="font-mono text-xl font-bold text-text-primary">
              {documents.length} Vectors
            </div>
          </div>
        </div>
      </div>

      {/* Main List */}
      <div className="max-w-4xl mx-auto bg-surface-sunken border border-border-main/40 flex flex-col min-h-[400px]">
        {/* Toolbar Header */}
        <div className="p-4 border-b border-border-main/40 flex justify-between items-center bg-surface">
          <span className="font-mono text-[0.65rem] text-text-secondary uppercase tracking-widest">
            Document Context
          </span>
          <span className="font-mono text-[0.65rem] text-zinc-500 uppercase">
            {documents.length} Files Total
          </span>
        </div>

        <div className="flex-grow">
          {isLoading ? (
            <div className="p-20 text-center flex flex-col items-center justify-center h-full text-zinc-500">
              <Loader2 size={24} className="animate-spin mb-4 text-brand" />
              <p className="font-mono text-[0.65rem] uppercase tracking-widest animate-pulse">
                Syncing Knowledge Base...
              </p>
            </div>
          ) : documents.length === 0 ? (
            <div 
              className="p-20 flex flex-col items-center justify-center text-center h-full group cursor-pointer hover:bg-brand/5 transition-colors border-dashed border border-transparent hover:border-brand/40 m-4"
              onClick={() => setIsUploadModalOpen(true)}
            >
              <FileText size={32} className="text-success mb-3 group-hover:scale-110 transition-transform opacity-50" />
              <div className="font-mono text-[0.65rem] font-bold uppercase text-text-primary mb-1">
                Library Empty
              </div>
              <div className="font-mono text-[0.55rem] uppercase text-text-secondary/40">
                Click NEW_DOCUMENT to upload
              </div>
            </div>
          ) : (
            <div className="divide-y divide-border-main/20">
              {documents.map((doc) => (
                <div key={doc.name} className="p-4 flex items-center justify-between hover:bg-surface-hover transition-colors group">
                  <div className="flex items-center gap-3">
                    <FileText size={20} className="text-brand" />
                    <div>
                      <div className="font-mono text-[0.75rem] font-bold text-text-primary">
                        {doc.name}
                      </div>
                      <div className="font-mono text-[0.6rem] text-text-secondary/50 uppercase mt-0.5">
                        Indexed: {doc.date}
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDelete(doc.name)}
                    className="text-zinc-600 hover:text-error p-2 transition-colors flex items-center justify-center"
                    title="Delete Document"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};