/** @format */

import { signal, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DataService, errorMessage } from '../services/data.service';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrl: './signup.page.scss',
})
export class SignupPage {
  private router = inject(Router);
  private dataService = inject(DataService);

  readonly errorMessage = signal('');

  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  isParticipated: boolean = false;

  readonly busy = signal(false);

  async signup() {
    if (this.busy()) return;
    this.errorMessage.set('');
    this.busy.set(true);
    try {
      if (!this.email.trim() || !this.password) throw new Error('Fill out all missing values.');
      if (this.password !== this.confirmPassword) throw new Error('Passwords must match.');
      if (this.password.length < 8) throw new Error('Use at least 8 characters for your password.');
      await this.dataService.signup(this.email, this.password, this.isParticipated);
      await this.router.navigateByUrl('/login', { replaceUrl: true });
    } catch (err) {
      this.errorMessage.set(errorMessage(err));
    } finally {
      this.busy.set(false);
    }
  }
}
