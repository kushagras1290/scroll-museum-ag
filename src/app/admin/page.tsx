export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-light mb-8 text-foreground/90">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-sm">
          <h3 className="text-muted text-sm uppercase tracking-widest mb-2">Total Exhibits</h3>
          <p className="text-4xl font-light text-gold">5</p>
        </div>
        <div className="glass-panel p-6 rounded-sm">
          <h3 className="text-muted text-sm uppercase tracking-widest mb-2">Total Views</h3>
          <p className="text-4xl font-light text-gold">1,024</p>
        </div>
        <div className="glass-panel p-6 rounded-sm">
          <h3 className="text-muted text-sm uppercase tracking-widest mb-2">Pending Notes</h3>
          <p className="text-4xl font-light text-gold">2</p>
        </div>
      </div>
    </div>
  );
}
