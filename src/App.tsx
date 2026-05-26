export function App() {
  return (
    <main
      style={{
        padding: 'var(--spacing-xl)',
        color: 'var(--color-text-primary)',
        backgroundColor: 'var(--color-bg-primary)',
        fontFamily: 'var(--font-family-sans)',
        minHeight: '100vh',
      }}
    >
      <h1
        style={{
          fontSize: 'var(--text-lg)',
          fontWeight: 'var(--font-weight-semibold)',
          marginBottom: 'var(--spacing-md)',
        }}
      >
        kakaobank-v1
      </h1>
      <p style={{ color: 'var(--color-text-secondary)' }}>
        Vite 6 + React 19 + Tailwind v4 + Storybook 8
      </p>
    </main>
  );
}
