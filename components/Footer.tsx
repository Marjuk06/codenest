export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-zinc-950 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} <span className="text-white font-medium">CodeNest</span> by Marjuk Amin.
        </div>
        
        <div className="flex gap-8 text-zinc-500 text-sm">
          <a href="https://github.com/Marjuk06" target="_blank" className="hover:text-white transition">GitHub</a>
          <a href="#" className="hover:text-white transition">Privacy</a>
          <a href="#" className="hover:text-white transition">Terms</a>
        </div>
      </div>
    </footer>
  );
}