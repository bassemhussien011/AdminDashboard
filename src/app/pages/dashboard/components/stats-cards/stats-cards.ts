import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { StatsCard } from '../../../../core/models/analytics.model';

@Component({
  selector: 'app-stats-cards',
  standalone: true,
  imports: [MatIconModule, MatProgressSpinnerModule],
  templateUrl: './stats-cards.html',
  styleUrl: './stats-cards.scss',
})
export class StatsCards {
  cards = input<StatsCard[]>([]);
  loading = input(false);
}
