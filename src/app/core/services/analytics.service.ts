import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import {
  StatsCard,
  RevenueDataPoint,
  VisitsDataPoint,
  DateFilterOption,
  DateRange,
} from '../models/analytics.model';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  getStatsCards(filter: DateFilterOption, customRange?: DateRange): Observable<StatsCard[]> {
    const multiplier = this.getMultiplier(filter);

    const cards: StatsCard[] = [
      {
        title: 'Total Revenue',
        value: `$${(45231.89 * multiplier).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        percentChange: 20.1,
        icon: 'attach_money',
        color: 'primary',
      },
      {
        title: 'Daily Revenue',
        value: `$${(2350.4 * multiplier).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        percentChange: 10.5,
        icon: 'trending_up',
        color: 'accent',
      },
      {
        title: 'Items Sold',
        value: Math.round(12234 * multiplier).toLocaleString(),
        percentChange: -5.4,
        icon: 'shopping_cart',
        color: 'warn',
      },
      {
        title: 'Active Users',
        value: Math.round(573 * multiplier).toLocaleString(),
        percentChange: 12.2,
        icon: 'people',
        color: 'success',
      },
    ];

    return of(cards).pipe(delay(300));
  }

  getRevenueData(filter: DateFilterOption, customRange?: DateRange): Observable<RevenueDataPoint[]> {
    const data = this.generateRevenueData(filter);
    return of(data).pipe(delay(400));
  }

  getVisitsData(filter: DateFilterOption, customRange?: DateRange): Observable<VisitsDataPoint[]> {
    const data = this.generateVisitsData(filter);
    return of(data).pipe(delay(350));
  }

  private getMultiplier(filter: DateFilterOption): number {
    switch (filter) {
      case 'today':
        return 0.04;
      case 'yesterday':
        return 0.035;
      case 'this_week':
        return 0.25;
      case 'last_week':
        return 0.23;
      case 'this_month':
        return 1;
      case 'last_month':
        return 0.92;
      case 'custom':
        return 0.5;
      default:
        return 1;
    }
  }

  private generateRevenueData(filter: DateFilterOption): RevenueDataPoint[] {
    switch (filter) {
      case 'today':
      case 'yesterday':
        return this.generateHourlyData();
      case 'this_week':
      case 'last_week':
        return this.generateWeeklyData();
      default:
        return this.generateMonthlyData();
    }
  }

  private generateHourlyData(): RevenueDataPoint[] {
    const hours = ['6AM', '8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM', '10PM'];
    return hours.map((h) => ({
      date: h,
      revenue: Math.round(150 + Math.random() * 500),
    }));
  }

  private generateWeeklyData(): RevenueDataPoint[] {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map((d) => ({
      date: d,
      revenue: Math.round(2000 + Math.random() * 5000),
    }));
  }

  private generateMonthlyData(): RevenueDataPoint[] {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.map((m) => ({
      date: m,
      revenue: Math.round(15000 + Math.random() * 30000),
    }));
  }

  private generateVisitsData(filter: DateFilterOption): VisitsDataPoint[] {
    switch (filter) {
      case 'today':
      case 'yesterday':
        return ['6AM', '9AM', '12PM', '3PM', '6PM', '9PM'].map((l) => ({
          label: l,
          visits: Math.round(50 + Math.random() * 300),
        }));
      case 'this_week':
      case 'last_week':
        return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((l) => ({
          label: l,
          visits: Math.round(200 + Math.random() * 1000),
        }));
      default:
        return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((l) => ({
          label: l,
          visits: Math.round(1000 + Math.random() * 5000),
        }));
    }
  }
}
