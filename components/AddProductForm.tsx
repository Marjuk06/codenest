"use client";

import React, { useState } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { uploadToR2 } from '../lib/r2'; // Import the R2 helper
import Toast from './Toast';

export default function AddProductForm() {
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  // File states
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [screenshotFiles, setScreenshotFiles] = useState<FileList | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    description: '',
    version: '',
    downloadUrl: '',
    category: 'software'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let iconUrl = "";
      const imageList: string[] = [];

      // 1. Upload Icon to Cloudflare R2
      if (iconFile) {
        iconUrl = await uploadToR2(iconFile, 'icons');
      }

      // 2. Upload Screenshots to Cloudflare R2
      if (screenshotFiles) {
        for (let i = 0; i < screenshotFiles.length; i++) {
          const url = await uploadToR2(screenshotFiles[i], 'screenshots');
          imageList.push(url);
        }
      }

      // 3. Save Data to Firebase (Text + Image Links)
      await addDoc(collection(db, "products"), {
        ...formData,
        icon: iconUrl,        // Saving the LINK to the icon
        images: imageList,    // Saving the LINKS to screenshots
        totalDownloads: 0,
        isVisible: true,
        createdAt: new Date()
      });
      
      setShowToast(true);
      
      // Reset form
      setFormData({ name: '', tagline: '', description: '', version: '', downloadUrl: '', category: 'software' });
      setIconFile(null);
      setScreenshotFiles(null);
      
    } catch (error) {
      console.error(error);
      alert("Upload failed. Check console for details.");
    }
    setLoading(false);
  };

  return (
    <div className="relative">
      {showToast && <Toast message="App published successfully!" onClose={() => setShowToast(false)} />}

      <form onSubmit={handleSubmit} className="space-y-4 bg-zinc-900/50 p-6 rounded-xl border border-zinc-800">
        <h3 className="text-xl font-bold text-white mb-4">New Project</h3>
        
        {/* Name & Tagline */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-400 mb-1">App Name</label>
            <input type="text" required className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-white outline-none"
              value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
          </div>
          <div>
            <label className="block text-xs text-zinc-400 mb-1">Tagline</label>
            <input type="text" required className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-white outline-none"
              value={formData.tagline} onChange={(e) => setFormData({...formData, tagline: e.target.value})} />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs text-zinc-400 mb-1">Full Description</label>
          <textarea rows={3} required className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-white outline-none resize-none"
            placeholder="Tell us why this app is cool..." value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
        </div>

        {/* FILE UPLOADS - The Missing Part */}
        <div className="grid grid-cols-2 gap-4 bg-zinc-950/50 p-3 rounded border border-zinc-800/50">
          {/* Icon Upload */}
          <div>
             <label className="block text-xs text-blue-400 mb-2 font-bold">1. App Icon</label>
             <input 
               type="file" 
               accept="image/*"
               className="w-full text-xs text-zinc-500 file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-500 cursor-pointer"
               onChange={(e) => setIconFile(e.target.files ? e.target.files[0] : null)}
             />
          </div>
          {/* Screenshot Upload */}
          <div>
             <label className="block text-xs text-blue-400 mb-2 font-bold">2. Screenshots</label>
             <input 
               type="file" 
               multiple 
               accept="image/*"
               className="w-full text-xs text-zinc-500 file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-zinc-700 file:text-white hover:file:bg-zinc-600 cursor-pointer"
               onChange={(e) => setScreenshotFiles(e.target.files)}
             />
          </div>
        </div>

        {/* Version & Category */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-400 mb-1">Version</label>
            <input type="text" placeholder="v1.0.0" className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-white outline-none"
              value={formData.version} onChange={(e) => setFormData({...formData, version: e.target.value})} />
          </div>
          <div>
            <label className="block text-xs text-zinc-400 mb-1">Category</label>
            <select className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-white outline-none"
              value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
              <option value="software">Software</option>
              <option value="extension">Extension</option>
              <option value="web-tool">Web Tool</option>
            </select>
          </div>
        </div>

        {/* Link */}
        <div>
          <label className="block text-xs text-zinc-400 mb-1">Download/GitHub Link</label>
          <input type="url" required className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-white text-sm font-mono text-blue-400 outline-none"
            value={formData.downloadUrl} onChange={(e) => setFormData({...formData, downloadUrl: e.target.value})} />
        </div>

        <button disabled={loading} type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 rounded transition disabled:opacity-50 disabled:cursor-not-allowed">
          {loading ? "Uploading to Cloudflare..." : "Publish App"}
        </button>

      </form>
    </div>
  );
}