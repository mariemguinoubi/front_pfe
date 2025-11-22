import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { NotificationService } from '../../services/notification.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navmedecin',
  templateUrl: './navmedecin.component.html',
    imports: [CommonModule],  

  styleUrls: ['./navmedecin.component.css']
})
export class NavmedecinComponent implements OnInit {
  unreadCount: number = 0;

  constructor(private router: Router, private userService: UserService,private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.getAnalysisDoneNotifications();
  }

  getAnalysisDoneNotifications(): void {
    this.notificationService.getFinishedAnalysisNotifications().subscribe({
      next: (notifications) => {
        this.unreadCount = notifications.length;
      },
      error: (err) => {
        console.error('Erreur récupération notifications', err);
      }
    });
  }
   showFinishedAnalysisNotifications(): void {
    this.router.navigate(['/notifications/analyse-terminees']);
  }

  logout(): void {
    this.userService.logoutRequest().subscribe({
      next: () => {
        this.userService.logout();
        this.router.navigate(['/sign-in']);
      },
      error: (err) => {
        console.error('Erreur lors de la déconnexion', err);
        this.userService.logout();
        this.router.navigate(['/sign-in']);
      }
    });
  }
}
