import { NextResponse } from 'next/server';
import { priceCart } from '@/lib/pricing';

export async function POST(req: Request) {
  try { return NextResponse.json(priceCart(await req.json())); }
  catch { return NextResponse.json({ error: 'bad_request' }, { status: 400 }); }
}
