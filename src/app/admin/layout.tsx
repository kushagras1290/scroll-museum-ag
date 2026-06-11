import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-black">
      <aside className="w-64 border-r border-white/10 p-6 flex flex-col gap-6 bg-black z-10 relative">
        <h2 className="text-xl font-light tracking-widest text-gold mb-8">ADMIN CMS</h2>
        <nav className="flex flex-col gap-4 text-sm">
          <Link href="/admin" className="hover:text-white text-muted transition-colors">Overview</Link>
          <Link href="/admin/exhibits" className="hover:text-white text-muted transition-colors">Exhibits</Link>
          <Link href="/admin/guestbook" className="hover:text-white text-muted transition-colors">Guestbook</Link>
        </nav>
        <Link href="/" className="mt-auto text-xs text-muted hover:text-white transition-colors">← Back to Museum</Link>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto relative z-10 bg-black">
        {children}
      </main>
    </div>
  );
}
