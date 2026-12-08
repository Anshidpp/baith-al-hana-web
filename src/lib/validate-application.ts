import { CV_EXT, CV_MAX } from './careers';
// Shared by the browser (instant feedback) and the server (the real check). Returns error CODES; the UI translates them.
export type AppFields = { name?: string; email?: string; phone?: string; city?: string; note?: string; consent?: string | boolean };
export function validateApplication(a: AppFields, file?: { size: number; name: string } | null): Record<string, string> {
  const e: Record<string, string> = {};
  if (!String(a.name ?? '').trim()) e.name = 'required';
  if (!String(a.email ?? '').trim()) e.email = 'required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(a.email))) e.email = 'email';
  if (!String(a.phone ?? '').trim()) e.phone = 'required';
  else if (!/^(\+?966|0)?5\d{8}$/.test(String(a.phone).replace(/[\s-]/g, ''))) e.phone = 'phone';
  if (!String(a.city ?? '').trim()) e.city = 'required';
  if (!file || !file.size) e.file = 'file';
  else {
    const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
    if (!CV_EXT.includes(ext) || file.size > CV_MAX) e.file = 'file';
  }
  if (!(a.consent === true || a.consent === 'true' || a.consent === 'on')) e.consent = 'consent';
  return e;
}
