import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
@Component({
  selector: 'app-navradio',
  imports: [],
  templateUrl: './navradio.component.html',
  styleUrl: './navradio.component.css'
})
export class NavradioComponent {
  constructor(private router: Router, private userService: UserService) {}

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
