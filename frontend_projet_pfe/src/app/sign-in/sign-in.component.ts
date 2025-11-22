import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class SignInComponent {
  user = { email: '', password: '' };
  errorMessage = '';

  constructor(
    private router: Router,
    private userService: UserService
  ) {}

  onLogin() {
    this.errorMessage = '';

    if (!this.user.email || !this.user.password) {
      this.errorMessage = 'Veuillez remplir tous les champs.';
      return;
    }

    this.userService.login(this.user).subscribe({
      next: (response: any) => {
        if (response && response.user && response.access && response.refresh) {
          localStorage.setItem('user', JSON.stringify(response.user));
          localStorage.setItem('user_id', response.user.id);
          localStorage.setItem('access', response.access);
          localStorage.setItem('refresh', response.refresh);

          const role = response.user.role;
          switch (role) {
            case 'admin':
              this.router.navigate(['/dashboard']);
              break;
            case 'medecin':
              this.router.navigate(['/medecin']);
              break;
            case 'radiologist':
              this.router.navigate(['/radiologue']);
              break;
            default:
              this.router.navigate(['/']);
              break;
          }
        } else {
          this.errorMessage = "Réponse invalide du serveur.";
        }
      },
      error: (err) => {
        if (err.error && err.error.error) {
          this.errorMessage = err.error.error;  
        } else {
          this.errorMessage = '🚫 Ce compte a été signalé. Vous pourrez vous reconnecter dans 24h.';
        }
        console.error(err);
      }
    });
  }
}
