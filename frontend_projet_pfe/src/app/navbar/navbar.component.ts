import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class SidebarComponent {
  constructor(private router: Router, private userService: UserService) {}

  logout(): void {
    this.userService.logout().subscribe({
      next: () => {
        this.userService.clearLocalTokens(); 
        this.router.navigate(['/sign-in']);
      },
      error: (err: any) => {
        console.error('Erreur de déconnexion :', err);
        this.userService.clearLocalTokens(); 
        this.router.navigate(['/sign-in']);
      }
    });
  }
}
