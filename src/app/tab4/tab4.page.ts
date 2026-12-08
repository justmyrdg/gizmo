import { signal, ChangeDetectionStrategy, Component, ElementRef, inject, ViewChild } from '@angular/core';
import { Chart, LinearScale, LineController, CategoryScale, PointElement, LineElement } from 'chart.js';
import { DataService, errorMessage, Statistics } from '../services/data.service';

Chart.register(LinearScale, LineController, CategoryScale, PointElement, LineElement);

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
})
export class Tab4Page {
  private readonly data = inject(DataService);
  @ViewChild('lineChart') private canvas!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart<'line'>;
  private requestNumber = 0;
  readonly analytics = signal<Statistics | null>(null);
  readonly error = signal('');

  async ionViewDidEnter() {
    const request = ++this.requestNumber;
    this.error.set('');
    this.analytics.set(null);
    try {
      const stats = await this.data.statistics();
      if (request !== this.requestNumber) return;
      this.analytics.set(stats);
      this.chart?.destroy();
      const theme = getComputedStyle(this.canvas.nativeElement);
      const color = theme.color;
      const grid = { color: 'rgba(128,128,128,0.25)' };
      this.chart = new Chart(this.canvas.nativeElement, {
        type: 'line',
        data: {
          labels: stats.points.map(point => new Date(point.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
          datasets: [{ label: 'Solve Times', data: stats.points.map(point => point.seconds), borderColor: theme.getPropertyValue('--ion-color-primary').trim(), tension: 0.2 }],
        },
        options: { maintainAspectRatio: false, scales: {
          x: { ticks: { color }, grid: { display: false } },
          y: { beginAtZero: true, ticks: { color }, grid },
        } },
      });
    } catch (err) {
      if (request === this.requestNumber) this.error.set(errorMessage(err));
    }
  }

  ionViewWillLeave() {
    this.requestNumber++;
    this.chart?.destroy();
    this.chart = undefined;
  }
}
