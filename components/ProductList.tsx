"use client";

import React, { useEffect, useState } from 'react';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query, orderBy, deleteDoc, doc } from 'firebase/firestore';
import ConfirmModal from './ConfirmModal'; // Import your new custom modal

export default function ProductList() {
  const [products, setProducts] = useState<any[]>([]);
  
  // State for the Custom Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProducts(docs);
    });
    return () => unsubscribe();
  }, []);

  // 1. User clicks the trash icon -> We open the modal
  const initiateDelete = (id: string) => {
    setSelectedAppId(id);
    setIsModalOpen(true);
  };

  // 2. User clicks "Delete" inside the modal -> We actually delete it
  const confirmDelete = async () => {
    if (selectedAppId) {
      try {
        await deleteDoc(doc(db, "products", selectedAppId));
        setIsModalOpen(false); // Close modal
        setSelectedAppId(null); // Reset selection
      } catch (error) {
        console.error("Error deleting:", error);
      }
    }
  };

  return (
    <>
      {/* The Custom Modal (Hidden by default) */}
      <ConfirmModal 
        isOpen={isModalOpen}
        title="Delete Project?"
        message="Are you sure you want to remove this app? This action cannot be undone and the data will be lost forever."
        onClose={() => setIsModalOpen(false)}
        onConfirm={confirmDelete}
      />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-zinc-300">Live Projects</h3>
        {products.length === 0 && <p className="text-zinc-600 text-sm">No apps found yet...</p>}
        
        <div className="grid gap-3">
          {products.map((app) => (
            <div key={app.id} className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex justify-between items-center group hover:border-zinc-700 transition">
              
              <div>
                <div className="font-bold text-white flex items-center gap-2">
                  {app.name} 
                  <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-700">{app.version}</span>
                </div>
                <div className="text-zinc-500 text-xs mt-1">{app.tagline}</div>
              </div>
              
              <div className="flex items-center gap-6">
                 <div className="text-right">
                    <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Downloads</div>
                    <div className="text-xl font-mono text-blue-400 font-bold">
                      {app.totalDownloads || 0}
                    </div>
                 </div>

                 {/* Updated Button: Calls initiateDelete instead of handleDelete */}
                 <button 
                   onClick={() => initiateDelete(app.id)}
                   className="p-2 text-zinc-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition"
                 >
                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                     <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                   </svg>
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}