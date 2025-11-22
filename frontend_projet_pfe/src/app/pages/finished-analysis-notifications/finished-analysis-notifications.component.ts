import { Component, OnInit } from '@angular/core';
import { NotificationService, Notification } from '../../../services/notification.service';
import { CommonModule } from '@angular/common';
import { NavmedecinComponent } from "../../navmedecin/navmedecin.component";

@Component({
  selector: 'app-finished-analysis-notifications',
  standalone: true,
  imports: [CommonModule, NavmedecinComponent],
  templateUrl: './finished-analysis-notifications.component.html',
  styleUrl: './finished-analysis-notifications.component.css'
})
export class FinishedAnalysisNotificationsComponent implements OnInit {
  notifications: Notification[] = [];

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.notificationService.getFinishedAnalysisNotifications().subscribe({
      next: (data) => this.notifications = data,
      error: (err) => console.error(err)
    });
  }

  markAsRead(id: string): void {
    this.notificationService.markAsRead(id).subscribe({
      next: () => this.loadNotifications(),
      error: (err) => console.error('Erreur de mise à jour', err)
    });
  }
}
