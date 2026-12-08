import { MSG_MAX, MSG_MIN, TOPICS, TOPIC_EXTRA } from './contact';
import type { Topic } from './contact';
// Shared by the browser (instant feedback) and the server (the real check). Returns error CODES; the UI translates them.
export type ContactFields = { topic?: string; name?: string; email?: string; phone?: string; company?: string; orderNo?: string; message?: string };
export function validateContact(a: ContactFields): Record<string, string> {
  const e: Record<string, string> = {};
  const topic = TOPICS.includes(a.topic as Topic) ? (a.topic as Topic) : null;
  if (!topic) e.topic = 'required';
  if (!String(a.name ?? '').trim()) e.name = 'required';
  if (!String(a.email ?? '').trim()) e.email = 'required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(a.email))) e.email = 'email';
  if (String(a.phone ?? '').trim() && !/^(\+?966|0)?5\d{8}$/.test(String(a.phone).replace(/[\s-]/g, ''))) e.phone = 'phone';
  const extra = topic ? TOPIC_EXTRA[topic] : undefined;
  if (extra && !String(a[extra] ?? '').trim()) e[extra] = 'required';
  const m = String(a.message ?? '').trim();
  if (!m) e.message = 'required'; else if (m.length < MSG_MIN) e.message = 'short'; else if (m.length > MSG_MAX) e.message = 'long';
  return e;
}
