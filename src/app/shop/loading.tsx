export default function Loading() {
  return (
    <div className="wrap" style={{ padding: '48px 24px 80px' }} aria-busy="true">
      <div className="sk" style={{ height: 56, width: 260, marginBottom: 24 }} />
      <div className="pgrid grid">{Array.from({ length: 12 }, (_, i) => <div key={i} className="sk" style={{ height: 360 }} />)}</div>
    </div>
  );
}
