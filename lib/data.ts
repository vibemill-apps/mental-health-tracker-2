export interface Metric {
  label: string;
  value: string;
  change: number;
  direction: 'up' | 'down';
  color: 'red' | 'amber' | 'emerald' | 'blue';
}

export interface ScreeningRecord {
  date: string;
  totalScreened: number;
  anxietyPositive: number;
  depressionPositive: number;
  suicidalIdeation: number;
}

export const clinicInfo = {
  name: 'Zócalo Health',
  location: 'Los Angeles, CA',
  lastUpdated: '2026-05-17',
  source: 'NPR',
  sourceUrl: 'https://www.npr.org/2026/05/17/nx-s1-5779576/immigration-ice-cbp-mental-health-children',
};

export const metrics: Metric[] = [
  { label: 'Anxiety Screening Positive', value: '34%', change: 18, direction: 'up', color: 'red' },
  { label: 'Depression Screening Positive', value: '28%', change: 22, direction: 'up', color: 'amber' },
  { label: 'Suicidal Ideation Reported', value: '9%', change: 15, direction: 'up', color: 'red' },
  { label: 'Patients Screened (Monthly)', value: '1,247', change: 5, direction: 'up', color: 'blue' },
  { label: 'Follow-up Referrals', value: '412', change: 12, direction: 'up', color: 'emerald' },
];

export const screeningHistory: ScreeningRecord[] = [
  { date: '2025-01', totalScreened: 980, anxietyPositive: 180, depressionPositive: 140, suicidalIdeation: 40 },
  { date: '2025-04', totalScreened: 1020, anxietyPositive: 210, depressionPositive: 160, suicidalIdeation: 50 },
  { date: '2025-07', totalScreened: 1100, anxietyPositive: 250, depressionPositive: 200, suicidalIdeation: 65 },
  { date: '2025-10', totalScreened: 1150, anxietyPositive: 290, depressionPositive: 230, suicidalIdeation: 80 },
  { date: '2026-01', totalScreened: 1200, anxietyPositive: 340, depressionPositive: 280, suicidalIdeation: 100 },
  { date: '2026-04', totalScreened: 1247, anxietyPositive: 420, depressionPositive: 350, suicidalIdeation: 112 },
];

export const ageGroupBreakdown = [
  { group: '0-17', anxietyRate: 28, depressionRate: 22, suicidalRate: 12 },
  { group: '18-34', anxietyRate: 38, depressionRate: 32, suicidalRate: 10 },
  { group: '35-64', anxietyRate: 30, depressionRate: 26, suicidalRate: 8 },
  { group: '65+', anxietyRate: 22, depressionRate: 18, suicidalRate: 5 },
];
// good enough
// hmm
// not sure why
// recheck this
