import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, Event } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth-service';
import { Subscription, filter } from 'rxjs';

@Component({
  imports: [CommonModule, MatButtonModule],
  selector: 'app-user-header',
  styleUrl: './user-header.css',
  templateUrl: './user-header.html',
})
export class UserHeader implements OnInit, OnDestroy {
  private auth = inject(AuthService);
  private router = inject(Router);
  private sub?: Subscription;

  username: string | null = null;
  role: string | null = null;

  ngOnInit(): void {
    this.refresh();
    this.sub = this.router.events
      .pipe(filter((e: Event): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => this.refresh());
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  refresh(): void {
    this.username = this.auth.getUsername();
    this.role = this.auth.getRole();
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
