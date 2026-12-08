'use client';
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap emp"><h3>Something went wrong</h3><p>We could not load the products.</p>
      <button className="btn btn-p" onClick={reset}>Try again</button></div>
  );
}
