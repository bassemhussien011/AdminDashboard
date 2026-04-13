import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { provideNativeDateAdapter } from '@angular/material/core';
import { DateFilterOption, DateRange } from '../../../../core/models/analytics.model';

export type ReportPeriod = 'day' | 'week' | 'month' | 'year';

export interface DateFilterChange {
  option: DateFilterOption;
  period: ReportPeriod;
  customRange?: DateRange;
}

@Component({
  selector: 'app-date-filter',
  standalone: true,
  imports: [
    FormsModule,
    MatIconModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './date-filter.html',
  styleUrl: './date-filter.scss',
})
export class DateFilter {
  filterChange = output<DateFilterChange>();

  selectedPeriod = signal<ReportPeriod>('week');
  selectedSalesFilter = signal('sales');
  showCustomRange = signal(false);
  customStart = signal<Date | null>(null);
  customEnd = signal<Date | null>(null);

  readonly periods: { value: ReportPeriod; label: string }[] = [
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
    { value: 'year', label: 'Year' },
  ];

  onPeriodChange(period: ReportPeriod): void {
    this.selectedPeriod.set(period);
    this.emitChange();
  }

  onCustomToggle(): void {
    this.showCustomRange.update((v) => !v);
  }

  onCustomDateChange(): void {
    const start = this.customStart();
    const end = this.customEnd();
    if (start && end) {
      this.filterChange.emit({
        option: 'custom',
        period: this.selectedPeriod(),
        customRange: { start, end },
      });
    }
  }

  private emitChange(): void {
    const periodToFilter: Record<ReportPeriod, DateFilterOption> = {
      day: 'today',
      week: 'this_week',
      month: 'this_month',
      year: 'this_month',
    };
    this.filterChange.emit({
      option: periodToFilter[this.selectedPeriod()],
      period: this.selectedPeriod(),
    });
  }
}
