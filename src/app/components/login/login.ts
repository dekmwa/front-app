import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <div class="login-container">
      <h2>Вход</h2>
      <mat-form-field>
        <mat-label>Логин</mat-label>
        <input matInput [(ngModel)]="username" />
      </mat-form-field>
      <mat-form-field>
        <mat-label>Пароль</mat-label>
        <input matInput type="password" [(ngModel)]="password" />
      </mat-form-field>
      <div *ngIf="error" class="error">{{ error }}</div>
      <button matButton="elevated" (click)="login()" [disabled]="loading">Войти</button>
    </div>
  `,
  styles: [`
    .login-container { max-width: 400px; margin: 100px auto; display: flex; flex-direction: column; gap: 16px; }
    .error { color: red; }
  `]
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';
  error = '';
  loading = false;

  login(): void {
    this.loading = true;
    this.error = '';

    this.auth.login(this.username, this.password).subscribe({
      next: () => {
        this.auth.me().subscribe({
          next: (me) => {
            localStorage.setItem('role', me.role);
            localStorage.setItem('username', me.username);
            this.loading = false;

            if (me.role === 'ROLE_ADMIN') this.router.navigate(['/admin']);
            else if (me.role === 'ROLE_PROFESSOR') this.router.navigate(['/professor']);
            else this.router.navigate(['/student']);
          },
          error: () => { this.loading = false; this.error = 'Не удалось получить роль'; }
        });
      },
      error: (err) => {
        this.loading = false;
        this.error = err.status === 401 ? 'Неверный логин или пароль' : 'Ошибка сервера';
      }
    });
  }
}