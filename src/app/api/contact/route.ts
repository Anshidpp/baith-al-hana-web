import { NextResponse } from 'next/server';
import { validateContact } from '@/lib/validate-contact';

// SAMPLE endpoint: validates the message and returns a reference number. It does NOT store or e-mail anything yet.
// Before launch: save to a database and/or send to the client's inbox, and add rate limiting.
export async function POST(req: Request) {
  let b;
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_request' }, { status: 400 }); }
  if (b.site) return NextResponse.json({ ref: 'CT-OK' });   // honeypot field: real visitors never fill it, bots do. Pretend success.
  const errors = validateContact(b);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });
  const ref = `CT-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 1296).toString(36).toUpperCase().padStart(2, '0')}`;
  return NextResponse.json({ ref, topic: b.topic, createdAt: new Date().toISOString() });
}
