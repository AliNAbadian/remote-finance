import React from 'react';

function FinanceApp() {
  return (
    <div style={styles.container}>
      <h1>Finance Module</h1>
      <p>Manage invoices, payments, and financial reports.</p>
      <div style={styles.grid}>
        <Card title="Revenue (MTD)" value="$124,500" />
        <Card title="Outstanding Invoices" value="23" />
        <Card title="Pending Payments" value="$18,200" />
      </div>
    </div>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div style={styles.card}>
      <div style={styles.cardValue}>{value}</div>
      <div style={styles.cardTitle}>{title}</div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: 800,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: 16,
    marginTop: 24,
  },
  card: {
    padding: 24,
    backgroundColor: 'white',
    borderRadius: 12,
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  cardValue: {
    fontSize: 28,
    fontWeight: 700,
    color: '#0f172a',
  },
  cardTitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
};

export default FinanceApp;
