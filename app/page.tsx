import Navbar from '../components/Navbar';
import ProjectShowcase from '../components/ProjectShowcase';
import Footer from '../components/Footer';


export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white selection:bg-blue-500/30">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        
        {/* Background Glow (The "Aura") */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
        
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-block mb-4 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold tracking-wide uppercase">
            Official Portfolio
          </div>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Crafting Digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Experiences
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Welcome to my digital workshop. Here you will find tools like 
            <span className="text-white font-semibold"> Tavelyn</span>, 
            <span className="text-white font-semibold"> CN Drop</span>, and more.
          </p>
          
          {/* Action Buttons */}
          <div className="flex justify-center gap-4">
            <a href="#projects" className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-zinc-200 transition">
              View Projects
            </a>
            <a href="https://github.com/Marjuk06" target="_blank" className="px-8 py-3 border border-white/20 rounded-full hover:bg-white/5 transition">
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Project Section */}
      <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
           <h2 className="text-3xl font-bold">Latest Builds</h2>
           <div className="h-px bg-zinc-800 flex-1"></div>
        </div>
        
        {/* The Grid Component */}
        <ProjectShowcase />
        
      </section>
      <Footer />

    </main>
  );
}