import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  constructor(private router: Router, private userService: UserService) {}

  logout(): void {
    this.userService.logoutRequest().subscribe({
      next: () => {
        this.userService.logout();  
        this.router.navigate(['/sign-in']);
      },
      error: (err: any) => {
        console.error('Erreur de déconnexion :', err);
        this.userService.logout();  
        this.router.navigate(['/sign-in']);
      }
    });
  }
}
