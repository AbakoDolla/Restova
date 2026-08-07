export default function CustomerOrderPage() {
  return (
    <main
      style={{
        background: '#f6f8f7',
        color: '#1f2937',
        minHeight: '100vh',
        padding: '48px 24px',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        <p style={{ color: '#0f766e', fontWeight: 800, letterSpacing: '0.18em' }}>RESTOVA</p>
        <h1 style={{ fontSize: '44px', letterSpacing: '-0.05em' }}>Welcome to your table.</h1>
        <p style={{ color: '#687681', fontSize: '18px' }}>
          Scan, explore the menu and order when you are ready.
        </p>
      </div>
    </main>
  );
}