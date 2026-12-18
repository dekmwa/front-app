import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface LoginResponse { token: string; }
export interface MeResponse { id: number; username: string; email: string; role: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
    private http = inject(HttpClient);
    private baseUrl = "http://localhost:8080";

    login(username: string, password: string): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.baseUrl}/auth/sign-in`, { username, password })
            .pipe(tap(res => localStorage.setItem('token', res.token)));
    }

    me(): Observable<MeResponse> {
        return this.http.get<MeResponse>(`${this.baseUrl}/auth/me`);
    }

    logout(): void {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('username');
    }

    getToken(): string | null { return localStorage.getItem('token'); }
    isLoggedIn(): boolean { return !!this.getToken(); }
    getRole(): string | null { return localStorage.getItem('role'); }
    getUsername(): string | null { return localStorage.getItem('username'); }
}