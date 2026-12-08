import { signal, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { DataService, errorMessage } from '../services/data.service';

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-tab5',
  templateUrl: './tab5.page.html',
  styleUrls: ['./tab5.page.scss'],
})
export class Tab5Page {
  private readonly data = inject(DataService);
  private readonly router = inject(Router);
  readonly username = signal('');
  readonly error = signal('');
  readonly darkMode = signal(false);

  async ionViewWillEnter() {
    this.darkMode.set(localStorage.getItem('darkMode') === 'true');
    this.username.set('');
    this.error.set('');
    try {
      const profile = await this.data.profile();
      if (profile) this.username.set(profile.username);
      else await this.router.navigateByUrl('/login', { replaceUrl: true });
    } catch (err) { this.error.set(errorMessage(err)); }
  }

  toggleDarkMode(enabled: boolean) {
    this.darkMode.set(enabled);
    this.data.toggleDarkMode(enabled);
  }

  async logout() {
    try {
      await this.data.logout();
      await this.router.navigateByUrl('/login', { replaceUrl: true });
    } catch (err) { this.error.set(errorMessage(err)); }
  }
}
