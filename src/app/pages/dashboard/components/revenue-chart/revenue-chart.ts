import {
  Component,
  input,
  effect,
  signal,
  ElementRef,
  viewChild,
  PLATFORM_ID,
  inject,
  OnDestroy,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RevenueDataPoint } from '../../../../core/models/analytics.model';

@Component({
  selector: 'app-revenue-chart',
  standalone: true,
  imports: [MatProgressSpinnerModule],
  templateUrl: './revenue-chart.html',
  styleUrl: './revenue-chart.scss',
})
export class RevenueChart implements OnDestroy {
  data = input<RevenueDataPoint[]>([]);
  loading = input(false);

  private readonly platformId = inject(PLATFORM_ID);
  private chart: any = null;
  chartContainer = viewChild<ElementRef>('chartContainer');
  chartReady = signal(false);

  constructor() {
    effect(() => {
      const d = this.data();
      const container = this.chartContainer();
      if (d.length > 0 && container && isPlatformBrowser(this.platformId)) {
        this.renderChart(d, container.nativeElement);
      }
    });
  }

  private async renderChart(data: RevenueDataPoint[], el: HTMLElement): Promise<void> {
    const ApexCharts = (await import('apexcharts')).default;

    if (this.chart) {
      this.chart.destroy();
    }

    const options = {
      series: [
        {
          name: 'Revenue',
          data: data.map((d) => d.revenue),
        },
      ],
      chart: {
        type: 'area' as const,
        height: 280,
        fontFamily: 'Inter, Roboto, sans-serif',
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      colors: ['#4F6BF2'],
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.4,
          opacityTo: 0.05,
          stops: [0, 90, 100],
        },
      },
      stroke: {
        curve: 'smooth' as const,
        width: 3,
      },
      xaxis: {
        categories: data.map((d) => d.date),
        labels: {
          style: { colors: '#94A3B8', fontSize: '12px' },
        },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      yaxis: {
        labels: {
          style: { colors: '#94A3B8', fontSize: '12px' },
          formatter: (val: number) => `$${(val / 1000).toFixed(1)}k`,
        },
      },
      grid: {
        borderColor: '#E2E8F0',
        strokeDashArray: 4,
        xaxis: { lines: { show: false } },
      },
      dataLabels: { enabled: false },
      tooltip: {
        y: {
          formatter: (val: number) => `$${val.toLocaleString()}`,
        },
      },
    };

    this.chart = new ApexCharts(el, options);
    await this.chart.render();
    this.chartReady.set(true);
  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }
}
