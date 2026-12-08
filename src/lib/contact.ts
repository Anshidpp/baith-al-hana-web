// SAMPLE CONFIG. The client has NOT supplied contact details, hours, topics or response times.
// Fill the empty strings with real values and the page uses them (links, copy buttons). Until then it shows [placeholder] text.
export const CONTACT = {
  phone: '',        // e.g. '+966 11 000 0000'
  whatsapp: '',     // digits only, e.g. '966500000000'
  email: '',        // e.g. 'hello@example.com'
  address: '',      // head office address
  maps: '',         // Google Maps link to the head office
};

export type Topic = 'general' | 'order' | 'wholesale' | 'support' | 'partner';
export const TOPICS: Topic[] = ['general', 'order', 'wholesale', 'support', 'partner'];   // [PLACEHOLDER] topics to be confirmed
export const TOPIC_ICON: Record<Topic, string> = { general: 'chat', order: 'box', wholesale: 'warehouse', support: 'shield', partner: 'globe' };
// extra field each topic asks for: the form adapts when the visitor picks a topic
export const TOPIC_EXTRA: Partial<Record<Topic, 'orderNo' | 'company'>> = { order: 'orderNo', support: 'orderNo', wholesale: 'company' };
export const MSG_MIN = 10;
export const MSG_MAX = 800;
export const DAYS = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'];   // Saudi week, Saturday first
