import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

export interface TmsUser {
  email: string;
  displayName: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private readonly base = $"{environment.apiUrl}/auth";
  private accessToken: string | null = null;

  currentUser = signal<TmsUser | null>(null);

  getAccessToken(): string | null {
    return this.accessToken;
  }

  hasRole(role: string): boolean {
    const user = this.currentUser();
    return user?.role === role || user?.role === 'Admin';
  }

  private decodeToken(token: string): TmsUser | null {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return {
        email: payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] ?? '',
        displayName: payload['FirstName'] ?? payload['email'] ?? 'User',
        role: payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] ?? ''
      };
    } catch {
      return null;
    }
  }

  async login(credentials: LoginRequest) {
    const response = await firstValueFrom(
      this.http.post<{ accessToken: string; refreshToken: string }>(
        $"{this.base}/login", credentials
      )
    );
    this.accessToken = response.accessToken;
    this.currentUser.set(this.decodeToken(response.accessToken));
  }

  async logout() {
    this.accessToken = null;
    this.currentUser.set(null);
  }

  async checkSession() {
    // No-op for JWT flow - token is in memory only
    this.currentUser.set(null);
  }
}