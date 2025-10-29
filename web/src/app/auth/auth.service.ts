import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API_URL = 'http://localhost:3000/api/auth';

  constructor(private http: HttpClient, private router: Router) {}

  login(credentials: { email: string; password: string }) {
    return this.http.post<{ access_token: string }>(
      `${this.API_URL}/login`,
      credentials
    ).pipe(
      tap((res) => {
        // ✅ Always use the same key as the interceptor expects
        localStorage.setItem('token', res.access_token);
        console.log('Token saved:', res.access_token);
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    const token = localStorage.getItem('token');
    console.log('getToken() →', token); // ✅ debug line
    return token;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
