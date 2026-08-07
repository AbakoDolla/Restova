const metrics = [
  ['Revenue today', '€4,280', '+12.4%'],
  ['Open orders', '18', '4 in kitchen'],
  ['Tables served', '42', 'of 56'],
];

export default function DashboardPage() {
  return (
    <main className="shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">RESTOVA / OPERATIONS</p>
          <h1>Good evening, Alex.</h1>
          <p className="muted">Here is what is happening across your restaurant.</p>
        </div>
        <span className="status">Service live</span>
      </header>
      <section className="metrics">
        {metrics.map(([label, value, detail]) => (
          <article className="metric" key={label}>
            <p className="muted">{label}</p>
            <strong>{value}</strong>
            <small>{detail}</small>
          </article>
        ))}
      </section>
      <section className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">REAL-TIME PULSE</p>
            <h2>Tonight&apos;s service</h2>
          </div>
          <span className="accent-dot">Updated just now</span>
        </div>
        <div className="service-grid">
          <div><span>Kitchen throughput</span><b>86%</b></div>
          <div><span>Average ticket</span><b>18m 42s</b></div>
          <div><span>Guest satisfaction</span><b>4.8 / 5</b></div>
        </div>
      </section>
    </main>
  );
}