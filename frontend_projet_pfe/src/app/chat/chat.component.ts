import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { MessageService } from '../../services/message.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NavradioComponent } from "../navradio/navradio.component";

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css'],
  standalone: true,
  imports: [FormsModule, CommonModule, NavradioComponent],
})
export class ChatComponent implements OnInit {
  users: any[] = [];
  selectedUser: any;
  messageText: string = '';
  currentUserId: string = '';
  conversation: any[] = [];
  selectedFile: File | null = null;
  selectedFileName = '';
modalImageUrl: string | null = null;

  constructor(
    private userService: UserService,
    private messageService: MessageService
  ) {}

 ngOnInit(): void {
  const userData = localStorage.getItem('user');
  if (userData) {
    const user = JSON.parse(userData);
    this.currentUserId = user._id || user.id; // Compatibilité avec _id ou id
  }
  this.loadUsers();
}

  loadUsers() {
  this.userService.getUsersByRole('radiologist').subscribe((data) => {
    this.users = data;
        this.users = data.filter((user: any) => user._id !== this.currentUserId && user.id !== this.currentUserId);

  });
}
get filteredUsers() {
    return this.users.filter(user => user._id !== this.currentUserId && user.id !== this.currentUserId);

}
  selectUser(user: any) {
    this.selectedUser = user;
    this.loadConversation();
  }

  loadConversation() {
    if (!this.currentUserId || !this.selectedUser?.id) return;

    this.messageService
      .getConversation(this.currentUserId, this.selectedUser.id)
      .subscribe((data) => {
        this.conversation = data as any[];
      });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFileName = file.name;
      this.selectedFile = file;
    }
  }

  sendMessage() {
    if ((this.messageText || this.selectedFile) && this.selectedUser && this.currentUserId) {
      const formData = new FormData();
      formData.append('sender', this.currentUserId);
      formData.append('receiver', this.selectedUser.id);

      if (this.messageText) {
        formData.append('content', this.messageText);
      }

      if (this.selectedFile) {
        formData.append('file', this.selectedFile);
      }

      this.messageService.sendMessageWithFile(formData).subscribe(() => {
        this.messageText = '';
        this.selectedFile = null;
        this.selectedFileName = '';
        this.loadConversation();
      });
    }
  }

  isImage(fileUrl: string | null): boolean {
    return !!fileUrl && /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(fileUrl);
  }

  isPDF(fileUrl: string | null): boolean {
    return !!fileUrl && /\.pdf$/i.test(fileUrl);
  }

  isOtherFile(fileUrl: string | null): boolean {
    return !!fileUrl && !this.isImage(fileUrl) && !this.isPDF(fileUrl);
  }

  downloadFile(url: string): void {
    const link = document.createElement('a');
    link.href = url;
    link.download = url.split('/').pop() || 'fichier';
    link.click();
  }

  formatTimestamp(timestamp: string): string {
    return new Date(timestamp).toLocaleString();
  }
  openImageModal(url: string) {
  this.modalImageUrl = url;
}

closeImageModal() {
  this.modalImageUrl = null;
}
}
