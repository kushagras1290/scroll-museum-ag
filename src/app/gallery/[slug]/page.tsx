import RevealOnScroll from "@/components/animation/RevealOnScroll";
import Link from "next/link";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ExhibitDetail({ params }: Props) {
  const resolvedParams = await params;
  const title = resolvedParams.slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <main className="min-h-screen pt-32 px-8 pb-24 max-w-5xl mx-auto w-full">
      <Link href="/gallery" className="text-xs text-muted hover:text-gold transition-colors tracking-widest uppercase mb-12 inline-block">
        ← Back to Gallery
      </Link>
      
      <RevealOnScroll>
        <div className="glass-panel w-full p-8 md:p-16 mb-16 rounded-sm relative overflow-hidden">
           <div className="w-full aspect-[21/9] bg-white/5 border border-white/10 flex items-center justify-center mb-12 shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] group overflow-hidden">
             <div className="w-32 h-32 border border-gold/40 rounded-full group-hover:scale-110 group-hover:border-gold transition-all duration-[2000ms] animate-[pulse_4s_ease-in-out_infinite]" />
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
             <div className="md:col-span-2">
               <p className="text-gold text-xs tracking-widest uppercase mb-4">Recovered Artifact</p>
               <h1 className="text-3xl md:text-5xl font-light mb-8 text-foreground/90">{title}</h1>
               <p className="text-muted text-sm md:text-base leading-relaxed mb-8">
                 A surreal digital exhibit extracted from the dark corners of a forgotten server. This artifact appears to have memory of its own interactions. The origin remains heavily debated by digital historians.
               </p>
             </div>
             
             <div className="border-l border-white/10 pl-8">
               <h3 className="text-xs text-muted tracking-widest uppercase mb-4">Curator Note</h3>
               <p className="text-sm italic text-foreground/80 leading-relaxed">
                 "Recovered from Cache Layer 9. It appears to remember every search except the one that mattered."
               </p>
               <div className="mt-8 pt-8 border-t border-white/10">
                 <p className="text-xs text-muted mb-2">Condition: <span className="text-white">Fragmented</span></p>
                 <p className="text-xs text-muted mb-2">Status: <span className="text-gold">Still indexing</span></p>
                 <p className="text-xs text-muted">Views: <span className="text-white">1,024</span></p>
               </div>
             </div>
           </div>
        </div>
      </RevealOnScroll>
    </main>
  );
}
