import { CFG } from './store-config';

// SAMPLE DATA. The client has NOT confirmed branch locations, count, hours or services.
// Replace with the real list (later: loaded from the admin Branches module / API).
// Every text value shown to visitors comes from branches-i18n.ts placeholders until the real data exists.
export type BranchType = 'retail' | 'wholesale' | 'pickup';
export type Branch = {
  id: string;
  city: number;            // index into CFG.cities
  types: BranchType[];     // what this branch offers
  pin: [number, number];   // map placeholder position in % (x, y). Not real coordinates.
  tel?: string;            // real phone later, e.g. '+966...'
  whatsapp?: string;       // real WhatsApp number later
  maps?: string;           // real Google Maps link later
};

export const BRANCHES: Branch[] = [
  { id: 'b1', city: 0, types: ['retail', 'wholesale', 'pickup'], pin: [52, 46] },
  { id: 'b2', city: 0, types: ['retail', 'pickup'],              pin: [60, 56] },
  { id: 'b3', city: 1, types: ['retail', 'wholesale'],           pin: [18, 58] },
  { id: 'b4', city: 2, types: ['retail'],                        pin: [24, 70] },
  { id: 'b5', city: 4, types: ['retail', 'pickup'],              pin: [80, 34] },
  { id: 'b6', city: 3, types: ['wholesale'],                     pin: [26, 36] },
];

export const CITY_LIST = CFG.cities;
