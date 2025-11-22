import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Notification {
  id: string;
  type: string;
  message: string;
  date: string;
  read: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
    
private apiUrl = 'http://localhost:8000/api/notifications/';

  constructor(private http: HttpClient) {}

  getNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(this.apiUrl);
  }

  markAsRead(id: string): Observable<any> {
    return this.http.put(`${this.apiUrl}read/${id}/`, {});
  }
getMessageNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}?type=message`);
  }
getUnreadMessageCount(): Observable<{ count: number }> {
    return this.http.get<{ count: number }>(`${this.apiUrl}unread-count?type=message`);
  }


  getUnreadNotificationCount() {
  return this.http.get<{ count: number }>('http://localhost:8000/api/notifications/unread-count');
}
getFinishedAnalysisNotifications(): Observable<any[]> {
  return this.http.get<any[]>('http://localhost:8000/api/notifications/analyse-terminees');
}

}
