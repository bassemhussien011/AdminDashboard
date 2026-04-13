import { Component, inject, OnInit, signal, OnDestroy } from '@angular/core';
import { Subject, takeUntil, finalize } from 'rxjs';
import { AnalyticsService } from '../../core/services/analytics.service';
import { OrdersService } from '../../core/services/orders.service';
import {
  StatsCard,
  RevenueDataPoint,
  VisitsDataPoint,
  DateFilterOption,
} from '../../core/models/analytics.model';
import { Order } from '../../core/models/order.model';
import { DateFilter, DateFilterChange } from './components/date-filter/date-filter';
import { StatsCards } from './components/stats-cards/stats-cards';
import { RevenueChart } from './components/revenue-chart/revenue-chart';
import { VisitsChart } from './components/visits-chart/visits-chart';
import { RecentOrders } from './components/recent-orders/recent-orders';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DateFilter, StatsCards, RevenueChart, VisitsChart, RecentOrders],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit, OnDestroy {
  private readonly analyticsService = inject(AnalyticsService);
  private readonly ordersService = inject(OrdersService);
  private readonly destroy$ = new Subject<void>();

  statsCards = signal<StatsCard[]>([]);
  revenueData = signal<RevenueDataPoint[]>([]);
  visitsData = signal<VisitsDataPoint[]>([]);
  recentOrders = signal<Order[]>([]);

  loadingCards = signal(true);
  loadingRevenue = signal(true);
  loadingVisits = signal(true);
  loadingOrders = signal(true);

  ngOnInit(): void {
    this.loadData('this_week');
  }

  onFilterChange(event: DateFilterChange): void {
    this.loadData(event.option, event.customRange);
  }

  private loadData(
    filter: DateFilterOption,
    customRange?: { start: Date; end: Date },
  ): void {
    this.loadingCards.set(true);
    this.loadingRevenue.set(true);
    this.loadingVisits.set(true);
    this.loadingOrders.set(true);

    this.analyticsService
      .getStatsCards(filter, customRange)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loadingCards.set(false)),
      )
      .subscribe((cards) => this.statsCards.set(cards));

    this.analyticsService
      .getRevenueData(filter, customRange)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loadingRevenue.set(false)),
      )
      .subscribe((data) => this.revenueData.set(data));

    this.analyticsService
      .getVisitsData(filter, customRange)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loadingVisits.set(false)),
      )
      .subscribe((data) => this.visitsData.set(data));

    this.ordersService
      .getRecentOrders(5)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loadingOrders.set(false)),
      )
      .subscribe((orders) => this.recentOrders.set(orders));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
