import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { API_URL } from '../constants/api.constants';

interface JwtPayload {
  id: string;
  role: string;
  exp: number;
}

interface AuthResponse {
  token: string;
  message?: string;
}

@Service()
export class AuthService {
  private http = inject(HttpClient);

  private authUrl = `${API_URL}/auth`;

  isLoggedInSignal = signal(false);

  constructor() {
    this.isLoggedInSignal.set(this.isLoggedIn());
  }

  signup(user: {
    name: string;
    email: string;
    password: string;
    phone: string;
  }): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.authUrl}/signup`, user)
      .pipe(
        tap((response) => {
          localStorage.setItem('token', response.token);
          this.isLoggedInSignal.set(true);
        })
      );
  }

  login(credentials: {
    email: string;
    password: string;
  }): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.authUrl}/login`, credentials)
      .pipe(
        tap((response) => {
          localStorage.setItem('token', response.token);
          this.isLoggedInSignal.set(true);
        })
      );
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('token');

    if (!token) {
      return false;
    }

    try {
      const decoded = jwtDecode<JwtPayload>(token);

      if (!decoded.exp || decoded.exp * 1000 <= Date.now()) {
        localStorage.removeItem('token');
        return false;
      }

      return true;
    } catch {
      localStorage.removeItem('token');
      return false;
    }
  }

  getRole(): string | null {
    const token = localStorage.getItem('token');

    if (!token) {
      return null;
    }

    try {
      const decoded = jwtDecode<JwtPayload>(token);

      if (!decoded.exp || decoded.exp * 1000 <= Date.now()) {
        localStorage.removeItem('token');
        this.isLoggedInSignal.set(false);
        return null;
      }

      return decoded.role || null;
    } catch {
      localStorage.removeItem('token');
      this.isLoggedInSignal.set(false);
      return null;
    }
  }

  logout(): void {
    localStorage.removeItem('token');
    this.isLoggedInSignal.set(false);
  }
}