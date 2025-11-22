import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { NotificationService } from '../../services/notification.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar-admin',
  templateUrl: './navbar-admin.component.html',
    imports: [CommonModule], 

  styleUrls: ['./navbar-admin.component.css']
})
export class NavbarAdminComponent {
  unreadCount: number = 0;

  constructor(private router: Router, private userService: UserService,private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.fetchUnreadNotifications();
  }

  fetchUnreadNotifications(): void {
    this.notificationService.getUnreadNotificationCount().subscribe({
      next: (res) => {
        this.unreadCount = res.count;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des notifications :', err);
      }
    });
  }

  logout(): void {
    this.userService.logoutRequest().subscribe({
      next: () => {
        this.userService.logout();
        this.router.navigate(['/sign-in']);
      },
      error: (err: any) => {
        console.error('Erreur lors de la déconnexion', err);
        this.userService.logout();
        this.router.navigate(['/sign-in']);
      }
    });
  }
}

