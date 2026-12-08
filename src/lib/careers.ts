import { CFG } from './store-config';

// SAMPLE DATA. The client has NOT confirmed vacancies, teams, job types or locations.
// Replace with the real list (later: loaded from the admin Careers module / API). Titles and texts come from careers-i18n.ts placeholders.
export type Dept = 'retail' | 'warehouse' | 'sales' | 'support';
export type JobType = 'full' | 'part' | 'contract';
export type Role = { id: string; dept: Dept; type: JobType; city: number /* index into CFG.cities */ };

export const DEPTS: Dept[] = ['retail', 'warehouse', 'sales', 'support'];   // [PLACEHOLDER] teams to be confirmed
export const JOB_TYPES: JobType[] = ['full', 'part', 'contract'];

export const ROLES: Role[] = [
  { id: '1', dept: 'retail',    type: 'full',     city: 0 },
  { id: '2', dept: 'retail',    type: 'part',     city: 1 },
  { id: '3', dept: 'warehouse', type: 'full',     city: 0 },
  { id: '4', dept: 'sales',     type: 'full',     city: 4 },
  { id: '5', dept: 'support',   type: 'full',     city: 2 },
  { id: '6', dept: 'warehouse', type: 'contract', city: 1 },
];

export const CITY_LIST = CFG.cities;

// CV rules shared by the browser and the server
export const CV_MAX = 5 * 1024 * 1024;
export const CV_EXT = ['pdf', 'doc', 'docx'];
