export default function Icon({ n, className = '' }: { n: string; className?: string }) {
  return <svg className={`ico ${className}`.trim()} aria-hidden="true"><use href={`#i-${n}`} /></svg>;
}
