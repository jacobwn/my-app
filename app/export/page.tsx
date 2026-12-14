export default function Home() {
  return (
    <main style={{ padding: 40 }}>
      <h1>Export</h1>
      <a href="/api/export" download>
        <button>Download Excel</button>
      </a>
    </main>
  );
}