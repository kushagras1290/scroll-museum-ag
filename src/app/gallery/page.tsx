"use client";

import MagneticHover from "@/components/animation/MagneticHover";
import RevealOnScroll from "@/components/animation/RevealOnScroll";
import Link from "next/link";

export default function GalleryPage() {
  const exhibits = [
    { id: 1, slug: 'the-first-prompt-ever-written', title: 'The First Prompt Ever Written', category: 'AI Relics', status: 'Examine' },
    { id: 2, slug: 'the-cursor-that-escaped', title: 'The Cursor That Escaped', category: 'Dead Interfaces', status: 'Examine' },
    { id: 3, slug: 'a-database-that-dreamed', title: 'A Database That Dreamed', category: 'Synthetic Memories', status: 'Examine' },
    { id: 4, slug: 'the-forgotten-loading-screen', title: 'The Forgotten Loading Screen', category: 'Interface Fossils', status: 'Examine' },
    { id: 5, slug: 'the-algorithms-mirror', title: 'The Algorithm’s Mirror', category: 'Lost Algorithms', status: 'Examine' },
    { id: 6, slug: 'the-infinite-cache', title: 'The Infinite Cache', category: 'Synthetic Memories', status: 'Examine' },
  ];

  return (
    <main className="min-h-screen pt-32 px-8 pb-24 max-w-7xl mx-auto w-full">
      <RevealOnScroll>
        <h1 className="text-4xl md:text-5xl font-light mb-4">Museum Gallery</h1>
        <p className="text-muted text-sm max-w-xl mb-16">
          Browse the complete collection of recovered digital artifacts. Filter by origin, memory state, or anomaly type.
        </p>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {exhibits.map((exhibit, i) => (
          <RevealOnScroll key={exhibit.id} delay={i * 0.1}>
            <Link href={`/gallery/${exhibit.slug}`} className="block h-full">
              <div className="glass-panel p-6 flex flex-col items-start rounded-sm hover:border-gold/30 hover:bg-white/[0.02] transition-colors cursor-pointer group h-full relative overflow-hidden">
                <div className="w-full aspect-[4/3] bg-white/5 mb-6 border border-white/5 flex items-center justify-center">
                  <div className="w-12 h-12 border border-white/20 group-hover:border-gold/50 group-hover:rotate-45 transition-all duration-500" />
                </div>
                <h3 className="text-lg font-light mb-2 text-foreground/90">{exhibit.title}</h3>
                <p className="text-xs text-muted mb-4 opacity-70 group-hover:opacity-100 transition-opacity">{exhibit.category}</p>
                <div className="mt-auto pt-4 border-t border-white/5 w-full flex justify-between items-center">
                  <span className="text-gold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    {exhibit.status}
                  </span>
                  <MagneticHover strength={0.2}>
                    <button 
                      className="text-xs text-muted hover:text-white transition-colors bg-transparent border-none outline-none"
                      onClick={(e) => {
                        e.preventDefault();
                        // Like mock
                      }}
                    >
                      Like
                    </button>
                  </MagneticHover>
                </div>
              </div>
            </Link>
          </RevealOnScroll>
        ))}
      </div>
    </main>
  );
}
