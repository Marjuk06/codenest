"use client";

import React, { useEffect, useState } from 'react';
import { db } from '../lib/firebase';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import SkeletonCard from './SkeletonCard'; 
import Link from 'next/link';

export default function ProjectShowcase() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      // Get the list of apps from Firebase
      const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProjects(data);
      setLoading(false); 
    };
    fetchProjects();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (projects.length === 0) {
    return <div className="text-zinc-500 text-center py-20">No projects found.</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <Link 
          key={project.id} 
          href={`/apps/${project.id}`}
          className="group relative bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:border-blue-500/50 transition duration-300 block"
        >
          
          <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition rounded-2xl"></div>

          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              
              {/* --- IMAGE LOGIC STARTS HERE --- */}
              <div className="w-14 h-14 bg-zinc-950 rounded-xl border border-zinc-800 flex items-center justify-center overflow-hidden shadow-inner">
                {project.icon ? (
                  <img 
                    src={project.icon} 
                    alt={project.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500" 
                  />
                ) : (
                  <span className="text-2xl">🚀</span>
                )}
              </div>
              {/* --- IMAGE LOGIC ENDS HERE --- */}

              <span className="px-2 py-1 bg-zinc-950 border border-zinc-800 rounded text-[10px] uppercase text-zinc-400 font-bold tracking-wider">
                {project.category}
              </span>
            </div>

            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition">
              {project.name}
            </h3>
            <p className="text-zinc-400 text-sm mb-6 flex-grow leading-relaxed line-clamp-2">
              {project.tagline}
            </p>

            <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
              <span className="text-xs text-zinc-500 font-mono flex items-center gap-1 bg-zinc-950 px-2 py-1 rounded">
                 {project.version}
              </span>
              
              <span className="text-sm font-semibold text-white hover:text-blue-400 flex items-center gap-2 transition group-hover:translate-x-1 duration-300">
                View Details →
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}