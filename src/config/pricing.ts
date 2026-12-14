import { policy } from './services';
export type Rates = {
  base: Record<string, number>;
  extraDog: number;
  minimum: number;
  garden: Record<string, number>;
};
export const pricing: { mode: 'enquiry' | 'demo' | 'live'; demo: Rates; live: Rates | null } = {
  mode: 'enquiry',
  // Illustrative pence per visit. Never used in live mode.
  demo: {
    base: { weekly: 1000, fortnightly: 1500, once: 3000 },
    extraDog: 250,
    minimum: 1000,
    garden: { small: 0, medium: 300, large: 600 },
  },
  live: null,
};

export const workload = {
  approved: false,
  // Above these provisional dog-days, assess the maintenance round individually.
  maxDogDays: 42,
  maxDogs: 6,
  days: { weekly: 7, fortnightly: 14 },
  loads: [
    { id: 'unknown', name: 'Not sure yet' },
    { id: 'clear', name: 'Recently cleared' },
    { id: 'normal', name: 'A few days’ worth' },
    { id: 'heavy', name: 'Heavy build‑up' },
    { id: 'missed', name: 'A gap in regular visits' },
  ],
  layouts: [
    { id: 'unknown', name: 'Not sure yet' },
    { id: 'simple', name: 'Easy access, one area' },
    { id: 'extra', name: 'Several areas' },
    { id: 'difficult', name: 'Tricky access or layout' },
  ],
  rules: [
    [
      'Regular visits',
      policy.reset + ' The maintenance price reflects the dogs, areas and access agreed.',
    ],
    [
      'First visits and one-offs',
      'We assess the work already there separately. A subscription doesn’t include clearing historical build-up. The initial clean has its own agreed price, independent of later visits.',
    ],
    [
      'If something changes',
      'More dogs, extra areas, difficult access or a gap between visits can change the work involved. We’ll agree any revised price with you before extra work starts.',
    ],
  ],
  initial: 'Initial build-up assessed separately',
  routine: 'We’ll confirm what’s needed on the first visit',
  manual: 'Workload check needed before pricing',
  single: 'One-off price depends on current build-up',
};
