import { Component } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';  
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css'],
  standalone: true,
  imports: [
    FormsModule,
    HttpClientModule,  
    CommonModule
  ]
})
export class UserComponent {
  user = {
    last_name: '',
    first_name: '',
    email: '',
    role: '',
    password: '',
    confirmPassword: '',
    profile_image: '',
    national_id: '',
    phone_number: '',
    gender: '',is_active: true
  };

  errorMessage: string = '';

  constructor(private router: Router, private userService: UserService) {}

  isPasswordStrong(password: string): boolean {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar;
  }

  isEmailValid(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return emailRegex.test(email);
  }

  onSubmit() {
    const {
      last_name,
      first_name,
      email,
      role,
      password,
      confirmPassword,
      profile_image,
      
      national_id,
      phone_number,
      gender
    } = this.user;

    if (
      !last_name || !first_name || !email || !role || !password || !confirmPassword ||
      !profile_image || !national_id || !phone_number || !gender
    ) {
      alert('Please fill in all the fields!');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    if (!this.isPasswordStrong(password)) {
      alert('Password must be strong!');
      return;
    }
    
    if (!this.isEmailValid(email)) {
      alert('Invalid email format!');
      return;
    }

    if (phone_number.length !== 8 || !/^\d+$/.test(phone_number)) {
      alert('Phone number must be exactly 8 digits!');
      return;
    }

    if (national_id.length !== 8 || !/^\d+$/.test(national_id)) {
      alert('National ID must be exactly 8 digits!');
      return;
    }
    console.log('Sending user data:', this.user);
     this.userService.registerUser(this.user).subscribe({
      next: () => {
        alert('Account successfully created!');
        setTimeout(() => {
          this.router.navigate(['/sign-in']);
        }, 1000);
      },
      error: err => {
        console.error(err);
        alert('Error creating account. Please try again.');
      }
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.user.profile_image = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }
}
