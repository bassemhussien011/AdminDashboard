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
import { VisitsDataPoint } from '../../../../core/models/analytics.model';

@Component({
  selector: 'app-visits-chart',
  standalone: true,
  imports: [MatProgressSpinnerModule],
  templateUrl: './visits-chart.html',
  styleUrl: './visits-chart.scss',
})
export class VisitsChart implements OnDestroy {
  data = input<VisitsDataPoint[]>([]);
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

  private async renderChart(data: VisitsDataPoint[], el: HTMLElement): Promise<void> {
    const ApexCharts = (await import('apexcharts')).default;

    if (this.chart) {
      this.chart.destroy();
    }

    const shortLabels = data.map((d) => d.label.charAt(0));

    const options = {
      series: [
        {
          name: 'Visits',
          data: data.map((d) => d.visits),
        },
      ],
      chart: {
        type: 'bar' as const,
        height: 240,
        fontFamily: 'Inter, Roboto, sans-serif',
        toolbar: { show: false },
        sparkline: { enabled: false },
      },
      colors: ['#4F6BF2'],
      plotOptions: {
        bar: {
          borderRadius: 4,
          columnWidth: '55%',
        },
      },
      xaxis: {
        categories: shortLabels,
        labels: {
          style: { colors: '#94A3B8', fontSize: '11px' },
        },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      yaxis: { show: false },
      grid: { show: false },
      dataLabels: { enabled: false },
      tooltip: {
        y: {
          formatter: (val: number) => `${val.toLocaleString()} visits`,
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
