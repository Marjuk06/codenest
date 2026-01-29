export default function SkeletonCard() {
  return (
    <div className="bg-zinc-900/50 border border-zinc-800/50 p-6 rounded-2xl h-[280px] flex flex-col animate-pulse">
      
      {/* Icon & Badge Placeholder */}
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 bg-zinc-800 rounded-xl"></div>
        <div className="w-16 h-6 bg-zinc-800 rounded"></div>
      </div>

      {/* Title Placeholder */}
      <div className="w-3/4 h-6 bg-zinc-800 rounded mb-3"></div>
      
      {/* Description Placeholder */}
      <div className="w-full h-4 bg-zinc-800/50 rounded mb-2"></div>
      <div className="w-2/3 h-4 bg-zinc-800/50 rounded mb-6"></div>

      {/* Footer Placeholder */}
      <div className="mt-auto border-t border-zinc-800 pt-4 flex justify-between items-center">
        <div className="w-10 h-4 bg-zinc-800/50 rounded"></div>
        <div className="w-20 h-8 bg-zinc-800 rounded-lg"></div>
      </div>
    </div>
  );
}