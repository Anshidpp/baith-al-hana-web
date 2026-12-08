import { NextResponse } from 'next/server';
import { validateApplication } from '@/lib/validate-application';
import { ROLES } from '@/lib/careers';

// SAMPLE endpoint: validates the application and returns a reference number. It does NOT store the form or the CV yet (no database / file storage).
export async function POST(req: Request) {
  let f: FormData;
  try { f = await req.formData(); } catch { return NextResponse.json({ error: 'bad_request' }, { status: 400 }); }
  const g = (k: string) => String(f.get(k) ?? '');
  const cv = f.get('cv');
  const file = cv instanceof File ? { size: cv.size, name: cv.name } : null;
  const errors = validateApplication({ name: g('name'), email: g('email'), phone: g('phone'), city: g('city'), consent: g('consent') }, file);
  if (g('note').length > 600) errors.note = 'long';
  const role = g('role');
  if (role !== 'general' && !ROLES.some(r => r.id === role)) errors.role = 'required';
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });
  const ref = `CR-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 1296).toString(36).toUpperCase().padStart(2, '0')}`;
  return NextResponse.json({ ref, role, createdAt: new Date().toISOString() });
}
