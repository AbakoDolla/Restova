export default function KitchenDisplayPage() {
  return (
    <main
      style={{
        background: '#111827',
        color: '#f9fafb',
        minHeight: '100vh',
        padding: '48px',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <p style={{ color: '#f59e0b', fontWeight: 800, letterSpacing: '0.18em' }}>
        RESTOVA / KITCHEN
      </p>
      <h1 style={{ fontSize: '48px', margin: '16px 0' }}>Service is moving.</h1>
      <p style={{ color: '#9ca3af' }}>Orders will appear here in real time during service.</p>
    </main>
  );
}