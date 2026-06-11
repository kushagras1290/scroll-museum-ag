import { ArrowDown } from "lucide-react";
import MagneticHover from "@/components/animation/MagneticHover";
import RevealOnScroll from "@/components/animation/RevealOnScroll";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      {/* Section 1: Entrance */}
      <section className="relative flex h-[100vh] w-full flex-col items-center justify-center overflow-hidden">
        <div className="z-10 text-center">
          <h1 className="text-6xl sm:text-8xl font-sans tracking-tighter font-light mb-8 text-shadow-gold mix-blend-difference">
            SCROLL MUSEUM
          </h1>
          <p className="max-w-md mx-auto text-muted text-sm sm:text-base mb-12">
            A quiet archive of impossible artifacts,<br />
            digital ghosts, and things that never existed.
          </p>
          <MagneticHover strength={0.6}>
            <div className="flex flex-col items-center justify-center gap-4 text-xs tracking-widest text-gold uppercase opacity-80 hover:opacity-100 transition-opacity cursor-pointer">
              <span>Enter</span>
              <ArrowDown className="animate-bounce" size={16} />
            </div>
          </MagneticHover>
        </div>
        
        {/* Spotlight Effect */}
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.08),rgba(0,0,0,0)_50%)]" />
      </section>

      {/* Section 2: First Exhibit Reveal */}
      <section className="relative flex min-h-[100vh] w-full items-center justify-center px-4 py-24">
        <RevealOnScroll className="w-full max-w-4xl">
           <div className="glass-panel w-full p-8 md:p-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center rounded-sm relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              
              <div className="relative aspect-square bg-white/5 flex items-center justify-center overflow-hidden border border-white/10 group-hover:border-gold/20 transition-colors duration-700">
                 {/* Mock artifact placeholder */}
                 <div className="w-24 h-24 border border-gold/50 rounded-full group-hover:scale-110 group-hover:border-gold transition-all duration-700 ease-out shadow-[0_0_15px_rgba(212,175,55,0.2)]" />
                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
              <div className="relative z-10">
                <p className="text-gold text-xs tracking-widest uppercase mb-4">AI Relics</p>
                <h2 className="text-3xl md:text-4xl font-light mb-6 text-foreground/90">The First Prompt Ever Written</h2>
                <p className="text-muted text-sm leading-relaxed mb-8">
                  A sentence carved into the beginning of machine conversation. Recovered from a forgotten terminal, this prompt appears to have asked nothing useful and everything important.
                </p>
                <MagneticHover strength={0.3}>
                  <button className="text-xs uppercase tracking-widest border-b border-white/30 pb-1 hover:border-gold hover:text-gold transition-colors cursor-pointer bg-transparent">
                    View Exhibit
                  </button>
                </MagneticHover>
              </div>
           </div>
        </RevealOnScroll>
      </section>

      {/* Section 3: Hallway */}
      <section className="relative min-h-[100vh] w-full flex flex-col items-center justify-center py-24 px-4 bg-gradient-to-b from-transparent to-black/50">
        <RevealOnScroll>
          <h2 className="text-center text-xl md:text-2xl font-light mb-16 text-muted">More exhibits lie ahead.</h2>
        </RevealOnScroll>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
           {['The Cursor That Escaped', 'A Database That Dreamed', 'The Algorithm’s Mirror'].map((title, i) => (
             <RevealOnScroll key={i} delay={i * 0.2}>
               <div className="glass-panel p-6 flex flex-col items-start rounded-sm hover:border-gold/30 hover:bg-white/[0.02] transition-colors cursor-pointer group h-full relative overflow-hidden">
                 <div className="w-full aspect-[4/3] bg-white/5 mb-6 border border-white/5 flex items-center justify-center">
                   <div className="w-12 h-12 border border-white/20 group-hover:border-gold/50 group-hover:rotate-45 transition-all duration-500" />
                 </div>
                 <h3 className="text-lg font-light mb-2 text-foreground/90">{title}</h3>
                 <p className="text-xs text-muted mb-4 opacity-70 group-hover:opacity-100 transition-opacity">Synthetic Memories</p>
                 <span className="text-gold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity mt-auto pt-4 border-t border-white/5 w-full">Examine</span>
               </div>
             </RevealOnScroll>
           ))}
        </div>
      </section>
      
      {/* Footer */}
      <footer className="w-full py-12 text-center text-xs text-muted/50 tracking-widest uppercase">
        <RevealOnScroll>
          The museum closes.<br/>The artifacts keep watching.
        </RevealOnScroll>
      </footer>
    </main>
  );
}
