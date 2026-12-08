import { signal, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Category, DataService, errorMessage, Solve } from '../services/data.service';

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
})
export class Tab3Page {
  private readonly data = inject(DataService);
  private requestNumber = 0;
  readonly selectedCategory = signal<Category>('3x3');
  readonly solves = signal<Solve[]>([]);
  readonly error = signal('');
  readonly loading = signal(false);

  ionViewWillEnter() { return this.load(); }

  async load() {
    const request = ++this.requestNumber;
    this.error.set('');
    this.solves.set([]);
    this.loading.set(true);
    try {
      const solves = await this.data.history(this.selectedCategory());
      if (request === this.requestNumber) this.solves.set(solves);
    } catch (err) {
      if (request === this.requestNumber) this.error.set(errorMessage(err));
    } finally {
      if (request === this.requestNumber) this.loading.set(false);
    }
  }
}
