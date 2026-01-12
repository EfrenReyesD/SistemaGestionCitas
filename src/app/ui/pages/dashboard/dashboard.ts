import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { DataService } from '../../../data/services/data.service';
import { AuthService } from '../../../data/services/auth.service';
import { User } from '../../../data/models/user.interface';
import { Appointment } from '../../../data/models/medical.interface';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  currentUser: User | null = null;
  currentDate = new Date();
  stats = {
    totalPatients: 0,
    todayAppointments: 0,
    pendingAppointments: 0,
    completedAppointments: 0
  };
  recentAppointments: Appointment[] = [];
  isLoading = true;

  constructor(
    private dataService: DataService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.isLoading = true;
    this.cdr.detectChanges();

    // Cargar estadísticas y citas al mismo tiempo
    forkJoin({
      stats: this.dataService.getStats(),
      appointments: this.dataService.getAppointments()
    }).subscribe({
      next: ({ stats, appointments }) => {
        this.stats = stats;
        this.recentAppointments = appointments
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .slice(0, 5);
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading dashboard data:', error);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getWelcomeMessage(): string {
    const hour = new Date().getHours();
    let greeting = 'Buenos días';
    
    if (hour >= 12 && hour < 18) {
      greeting = 'Buenas tardes';
    } else if (hour >= 18) {
      greeting = 'Buenas noches';
    }

    return `${greeting}, ${this.currentUser?.fullName}`;
  }

  getStatusBadgeClass(status: string): string {
    const classes = {
      'scheduled': 'badge badge--warning',
      'completed': 'badge badge--success',
      'cancelled': 'badge badge--danger',
      'no-show': 'badge badge--secondary'
    };
    return classes[status as keyof typeof classes] || 'badge';
  }

  getStatusText(status: string): string {
    const statusTexts = {
      'scheduled': 'Programada',
      'completed': 'Completada',
      'cancelled': 'Cancelada',
      'no-show': 'No asistió'
    };
    return statusTexts[status as keyof typeof statusTexts] || status;
  }
}
