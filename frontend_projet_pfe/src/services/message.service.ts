import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MessageService {
  private baseUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  sendMessage(senderId: string, receiverId: string, content: string) {
    return this.http.post(`http://localhost:8000/api/messages/`, {
      sender: senderId,
      receiver: receiverId,
      content
    });
  }
 getConversation(user1: string, user2: string) {
  return this.http.get(`${this.baseUrl}/conversation/?user1=${user1}&user2=${user2}`);
}
sendMessageWithFile(formData: FormData) {
return this.http.post<any>('http://localhost:8000/api/messages/', formData);
}


}
