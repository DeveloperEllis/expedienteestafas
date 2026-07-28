export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isCompleted: boolean;
}

export interface SecurityStatus {
  id: string;
  label: string;
  status: 'active' | 'ready' | 'pending';
  detail: string;
}
