export interface StatsCard {
  title: string;
  value: string | number;
  percentChange: number;
  icon: string;
  color: 'primary' | 'accent' | 'warn' | 'success';
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
}

export interface VisitsDataPoint {
  label: string;
  visits: number;
}

export type DateFilterOption =
  | 'today'
  | 'yesterday'
  | 'this_week'
  | 'last_week'
  | 'this_month'
  | 'last_month'
  | 'custom';

export interface DateRange {
  start: Date;
  end: Date;
}
