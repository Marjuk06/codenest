import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/20 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="font-bold text-xl tracking-tighter text-white">
          CodeNest<span className="text-blue-500">.</span>
        </div>

        {/* Navigation Links - ADMIN REMOVED */}
        <div className="flex gap-6 text-sm font-medium text-zinc-400">
          <Link href="/" className="hover:text-white transition">Home</Link>
          <Link href="#projects" className="hover:text-white transition">Projects</Link>
          <a href="https://github.com/Marjuk06" target="_blank" className="hover:text-white transition">GitHub</a>
        </div>

      </div>
    </nav>
  );
}