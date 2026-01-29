import React, { useEffect } from 'react';

export default function Toast({ message, onClose }: { message: string, onClose: () => void }) {
  
  // Auto-close after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-6 right-6 z-50 animate-bounce-in">
      <div className="bg-zinc-900 border border-green-500/30 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4">
        <div className="bg-green-500/10 p-2 rounded-full text-green-500">
          ✓
        </div>
        <div>
           <h4 className="font-bold text-sm">Success</h4>
           <p className="text-zinc-400 text-xs">{message}</p>
        </div>
      </div>
    </div>
  );
}