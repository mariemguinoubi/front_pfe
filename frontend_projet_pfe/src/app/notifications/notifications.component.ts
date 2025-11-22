import { Component, OnInit } from '@angular/core';
import { Notification, NotificationService } from '../../services/notification.service';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavbarAdminComponent } from '../navbar-admin/navbar-admin.component';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  imports: [
    CommonModule,
    RouterModule,
    NavbarAdminComponent,NgIf
  ],
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent implements OnInit {
  notifications: Notification[] = [];

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.notificationService.getNotifications().subscribe({
      next: (data) => (this.notifications = data),
      error: (err) => console.error('Erreur lors du chargement', err),
    });
  }

  markAsRead(notification: Notification): void {
    this.notificationService.markAsRead(notification.id).subscribe({
      next: () => {
        notification.read = true; 
      },
      error: (err) => console.error('Erreur lors de la mise à jour', err),
    });
  }
}
