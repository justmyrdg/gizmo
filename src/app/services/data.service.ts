import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

export type Category = '2x2' | '3x3' | '4x4';
export interface Profile { id: number; username: string; email: string; participated: boolean }
export interface Solve { id: string; centiseconds: number | null; scramble: string; date: string }
export type NewSolve = Omit<Solve, 'date'> & { category: Category };
export interface Statistics {
  count: number;
  dnf: number;
  best: number | null;
  slowest: number | null;
  average: number | null;
  points: { date: string; seconds: number }[];
}

export function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'The request failed. Please try again.';
}

@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly router = inject(Router);

  private async request<T>(path: string, body?: object): Promise<T> {
    let response: Response;
    try {
      response = await fetch('/api' + path, body === undefined ? {} : {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      });
    } catch {
      throw new Error('Cannot reach the server. Check your connection and try again.');
    }
    if (response.status === 401 && path === '/auth/me') return null as T;
    if (!response.ok) {
      if (response.status === 401 && !path.startsWith('/auth/')) {
        void this.router.navigateByUrl('/login', { replaceUrl: true });
      }
      const message = await response.json().catch(() => ({}));
      throw new Error(message.error ?? 'The server could not complete the request.');
    }
    if (response.status === 204) {
      return undefined as T;
    }
    if (!response.headers.get('content-type')?.includes('application/json')) {
      throw new Error('The API is unavailable. Please try again.');
    }
    return response.json() as Promise<T>;
  }

  profile() { return this.request<Profile | null>('/auth/me'); }
  login(email: string, password: string) { return this.request<void>('/auth/login', { email, password }); }
  signup(email: string, password: string, participated: boolean) {
    return this.request<void>('/auth/signup', { email, password, participated });
  }
  logout() { return this.request<void>('/auth/logout', {}); }
  save(solve: NewSolve) { return this.request<void>('/solves', solve); }
  history(category: Category) { return this.request<Solve[]>('/solves?category=' + category); }
  statistics() { return this.request<Statistics>('/statistics?category=3x3'); }
  toggleDarkMode(enabled: boolean) {
    localStorage.setItem('darkMode', String(enabled));
    if (enabled) document.body.setAttribute('color-theme', 'dark');
    else document.body.removeAttribute('color-theme');
  }
}
