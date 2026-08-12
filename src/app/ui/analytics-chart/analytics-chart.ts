import { Component, input } from '@angular/core';
import { Enrollment } from '../../models/enrollment.model';

@Component({
  selector: 'tms-analytics-chart',
  standalone: true,
  templateUrl: './analytics-chart.html',
  styleUrl: './analytics-chart.scss',
})
export class AnalyticsChartComponent {
  data = input.required<Enrollment[]>();

  get approved() {
    return this.data().filter((e) => e.status === 'Approved').length;
  }
  get pending() {
    return this.data().filter((e) => e.status === 'Pending').length;
  }
  get rejected() {
    return this.data().filter((e) => e.status === 'Rejected').length;
  }
}
