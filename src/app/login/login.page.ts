/** @format */

import { signal, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DataService, errorMessage } from '../services/data.service';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss',
})
export class LoginPage {
  private dataService = inject(DataService);
  private router = inject(Router);

  readonly errorMessage = signal('');

  email: string = '';
  password: string = '';

  readonly busy = signal(false);

  async login() {
    if (this.busy()) return;
    this.errorMessage.set('');
    this.busy.set(true);
    try {
      if (!this.email.trim() || !this.password) throw new Error('Fill out all missing values.');
      await this.dataService.login(this.email, this.password);
      await this.router.navigateByUrl('/tabs/tab1', { replaceUrl: true });
    } catch (err) {
      this.errorMessage.set(errorMessage(err));
    } finally {
      this.busy.set(false);
    }
  }
}
