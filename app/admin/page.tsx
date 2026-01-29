"use client";

import React, { useEffect, useState } from 'react';
import { auth, db } from '../../lib/firebase'; // added db here
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, onSnapshot } from 'firebase/firestore'; // needed for live stats
import AddProductForm from '../../components/AddProductForm'; 
import ProductList from '../../components/ProductList'; 
import AdminLogin from '../../components/AdminLogin';

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // State for the math
  const [stats, setStats] = useState({
    totalDownloads: 0,
    activeApps: 0
  });

  // 1. Check if user is logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // 2. Calculate stats in real-time
  useEffect(() => {
    if (!user) return; // only run if logged in

    // listen to the 'products' collection
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      let downloads = 0;
      
      snapshot.docs.forEach(doc => {
        const data = doc.data();
        // add this app's downloads to the pile
        downloads += (data.totalDownloads || 0);
      });

      setStats({
        totalDownloads: downloads,
        activeApps: snapshot.size // total number of docs = total apps
      });
    });

    return () => unsubscribe();
  }, [user]);

  if (loading) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-500">Checking Security...</div>;

  if (!user) {
    return <AdminLogin />;
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8 font-sans">
      
      {/* header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Command Center
          </h1>
          <p className="text-zinc-500 text-sm mt-1">Welcome back, Commander.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs">
             Authenticated
           </div>
           <button 
             onClick={() => signOut(auth)}
             className="text-sm text-zinc-400 hover:text-white underline"
           >
             Logout
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* left side: the form */}
        <div className="lg:col-span-1">
          <AddProductForm />
        </div>

        {/* right side: stats & list */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* stats card */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 p-6 rounded-2xl">
            <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                <div className="text-zinc-400 text-xs">Total Downloads</div>
                <div className="text-2xl font-mono mt-1 text-white">
                  {/* REAL DATA NOW */}
                  {stats.totalDownloads}
                </div>
              </div>
              <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                <div className="text-zinc-400 text-xs">System Status</div>
                <div className="text-sm font-mono mt-2 text-green-400">ONLINE</div>
              </div>
            </div>
          </div>

          {/* LIST AREA */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 p-6 rounded-2xl min-h-[300px]">
             <ProductList />
          </div>

        </div>

      </div>
    </div>
  );
}