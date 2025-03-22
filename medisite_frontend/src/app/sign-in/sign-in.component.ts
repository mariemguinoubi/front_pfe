import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css']
})
export class SignInComponent {
  user = { email: '', password: '' };
  errorMessage = '';

  constructor(private router: Router) {}

  onLogin() {
    if (!this.user.email || !this.user.password) {
      alert('Please fill in all fields.');
      return;
    }

    const userData = JSON.parse(localStorage.getItem('user') || '{}');

    if (userData.email === this.user.email && userData.password === this.user.password) {
      this.router.navigate(['/profile']);
    } else {
      alert('Invalid email or password');
    }
  }
}
