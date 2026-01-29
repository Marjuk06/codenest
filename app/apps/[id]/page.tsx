"use client";

import React, { useEffect, useState } from 'react';
import { db } from '../../../lib/firebase';
import { doc, getDoc, updateDoc, increment } from 'firebase/firestore';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import Toast from '../../../components/Toast'; 

export default function AppDetails({ params }: { params: Promise<{ id: string }> }) {
  const [app, setApp] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // --- TOAST STATE ---
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: '' });

  // --- LIGHTBOX STATE ---
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const resolvedParams = React.use(params);

  useEffect(() => {
    const fetchApp = async () => {
      const docRef = doc(db, "products", resolvedParams.id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setApp({ id: docSnap.id, ...docSnap.data() });
      }
      setLoading(false);
    };
    fetchApp();
  }, [resolvedParams.id]);

  // --- KEYBOARD NAVIGATION ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageIndex]);

  const handleDownload = async () => {
    if (!app) return;
    try {
      await updateDoc(doc(db, "products", app.id), { totalDownloads: increment(1) });
      window.open(app.downloadUrl, '_blank');
      showCustomToast("Download started!"); // Optional: Feedback for download
    } catch (error) {
      console.error("Error", error);
      window.open(app.downloadUrl, '_blank');
    }
  };

  // --- HELPER: Show Custom Toast ---
  const showCustomToast = (msg: string) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  // --- ROBUST SHARE LOGIC (Works on HTTP) ---
  const handleShare = async () => {
    const shareData = {
      title: app.name,
      text: `Check out ${app.name} on CodeNest!`,
      url: window.location.href,
    };

    // 1. Try Native Share (Mobile)
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // User closed the share menu, do nothing
      }
    } 
    // 2. PC / Fallback for HTTP
    else {
      copyToClipboard(window.location.href);
    }
  };

  // The "Legacy" Copy Method (Works on insecure HTTP)
  const copyToClipboard = (text: string) => {
    // First try the modern way
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text)
        .then(() => showCustomToast("Link copied to clipboard!"))
        .catch(() => fallbackCopyTextToClipboard(text));
    } else {
      // Use the fallback immediately if not secure
      fallbackCopyTextToClipboard(text);
    }
  };

  const fallbackCopyTextToClipboard = (text: string) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    
    // Make it invisible
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    textArea.style.top = "0";
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
      const successful = document.execCommand('copy');
      if (successful) {
        showCustomToast("Link copied to clipboard!");
      } else {
        showCustomToast("Unable to copy link.");
      }
    } catch (err) {
      showCustomToast("Browser blocked copy.");
    }

    document.body.removeChild(textArea);
  };

  // --- LIGHTBOX CONTROLS ---
  const openLightbox = (index: number) => setSelectedImageIndex(index);
  const closeLightbox = () => setSelectedImageIndex(null);
  
  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (app && app.images && selectedImageIndex !== null) {
      setSelectedImageIndex((prev) => (prev! + 1) % app.images.length);
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (app && app.images && selectedImageIndex !== null) {
      setSelectedImageIndex((prev) => (prev! - 1 + app.images.length) % app.images.length);
    }
  };

  // --- SWIPE LOGIC ---
  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe) handleNext();
    if (isRightSwipe) handlePrev();
    
    setTouchStart(0);
    setTouchEnd(0);
  };

  if (loading) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-500 animate-pulse">Loading App Data...</div>;
  if (!app) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-white">App not found.</div>;

  return (
    <main className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-blue-500/30 relative">
      <Navbar />

      {/* CUSTOM TOAST NOTIFICATION */}
      {toast.show && (
        <div className="fixed bottom-10 right-10 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
           <Toast message={toast.message} onClose={() => setToast({ ...toast, show: false })} />
        </div>
      )}

      {/* HEADER SECTION */}
      <div className="relative pt-32 pb-20 border-b border-white/5 bg-zinc-900/20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] -z-10"></div>
        
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 items-center">
          <div className="w-32 h-32 md:w-40 md:h-40 bg-zinc-900 rounded-3xl border border-white/10 flex items-center justify-center shadow-2xl overflow-hidden">
             {app.icon ? (
               <img src={app.icon} alt={app.name} className="w-full h-full object-cover" />
             ) : (
               <span className="text-6xl">🚀</span>
             )}
          </div>

          <div>
            <div className="flex gap-3 mb-4">
              <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold rounded-full uppercase tracking-wider">{app.category}</span>
              <span className="px-3 py-1 bg-zinc-800 border border-zinc-700 text-zinc-400 text-xs font-mono rounded-full">{app.version}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">{app.name}</h1>
            <p className="text-xl text-zinc-400 max-w-2xl">{app.tagline}</p>
            
            <div className="flex flex-wrap gap-4 mt-8">
              <button onClick={handleDownload} className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:scale-105 active:scale-95 transition shadow-lg shadow-white/10 flex items-center gap-2 cursor-pointer">
                Download Now 
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
              </button>
              
              <button 
                onClick={handleShare}
                className="px-8 py-4 bg-zinc-900 border border-zinc-800 text-white font-semibold rounded-xl hover:bg-zinc-800 transition cursor-pointer flex items-center gap-2"
              >
                Share App
                <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT GRID */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
           <section>
             <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
               Preview 
               <span className="text-xs font-normal text-zinc-500 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">Scroll to view</span>
             </h3>
             <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
               {app.images && app.images.length > 0 ? (
                 app.images.map((img: string, i: number) => (
                   <div key={i} onClick={() => openLightbox(i)} className="flex-shrink-0 h-64 md:h-80 w-auto rounded-xl border border-zinc-800 overflow-hidden bg-zinc-900 cursor-zoom-in hover:border-blue-500/50 transition snap-center">
                     <img src={img} alt={`Screenshot ${i}`} className="h-full w-auto object-contain" />
                   </div>
                 ))
               ) : (
                 <div className="w-full py-10 text-center text-zinc-600 border border-dashed border-zinc-800 rounded-xl">No screenshots uploaded.</div>
               )}
             </div>
           </section>

           <section className="prose prose-invert max-w-none">
             <h3 className="text-xl font-bold mb-4 text-white">About this app</h3>
             <p className="text-zinc-400 leading-relaxed whitespace-pre-wrap">{app.description || "No description provided."}</p>
           </section>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl sticky top-24">
            <h3 className="font-semibold mb-6">App Information</h3>
            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b border-white/5"><span className="text-zinc-500 text-sm">Version</span><span className="font-mono text-sm">{app.version}</span></div>
              <div className="flex justify-between py-3 border-b border-white/5"><span className="text-zinc-500 text-sm">Last Updated</span><span className="font-mono text-sm text-green-400">Today</span></div>
              <div className="flex justify-between py-3 border-b border-white/5"><span className="text-zinc-500 text-sm">Downloads</span><span className="font-mono text-sm text-blue-400">{app.totalDownloads || 0}</span></div>
              <div className="flex justify-between py-3 border-b border-white/5"><span className="text-zinc-500 text-sm">License</span><span className="text-sm">Free</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* --- LIGHTBOX OVERLAY --- */}
      {selectedImageIndex !== null && app.images && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <button onClick={closeLightbox} className="absolute top-6 right-6 p-2 bg-zinc-800/50 rounded-full hover:bg-zinc-700 text-white transition z-50">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>

          <button onClick={handlePrev} className="absolute left-4 md:left-8 p-3 bg-zinc-800/50 rounded-full hover:bg-blue-600 text-white transition hidden md:block">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
          </button>

          <div className="relative max-w-full max-h-full" onClick={(e) => e.stopPropagation()}>
            <img src={app.images[selectedImageIndex]} alt="Fullscreen" className="max-h-[85vh] max-w-full object-contain rounded-lg shadow-2xl" />
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-zinc-400 text-sm">{selectedImageIndex + 1} / {app.images.length}</div>
          </div>

          <button onClick={handleNext} className="absolute right-4 md:right-8 p-3 bg-zinc-800/50 rounded-full hover:bg-blue-600 text-white transition hidden md:block">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </button>
        </div>
      )}

      <Footer />
    </main>
  );
}