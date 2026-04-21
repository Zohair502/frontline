export default function OfflinePage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '32rem' }}>
        <h1 style={{ marginBottom: '1rem' }}>You are offline</h1>
        <p>
          Frontline Reader could not load this page without a connection yet.
          Reconnect and try again.
        </p>
      </div>
    </main>
  );
}
