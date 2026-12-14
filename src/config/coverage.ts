export type Status = 'covered' | 'outside' | 'confirm';
export interface Location {
  name: string;
  kind: 'town' | 'village';
  districts: string[];
  status: Status;
  intro: string;
  details: string;
}
export const locations: Location[] = [];
// Keep false unless this is a complete list of every supported district.
export const exhaustive = false;
