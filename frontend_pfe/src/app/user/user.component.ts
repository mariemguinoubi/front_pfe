import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {
  user = {
    name: '',
    email: '',
    role: '',
    password: '',
    confirmPassword: '',
    profileImage: ''
  };
  errorMessage: string = '';

  constructor(private router: Router) {}

  // Function to check if the password is strong
  isPasswordStrong(password: string): boolean {
    const minLength = 8; // Minimum length
    const hasUpperCase = /[A-Z]/.test(password); // At least one uppercase letter
    const hasLowerCase = /[a-z]/.test(password); // At least one lowercase letter
    const hasNumbers = /[0-9]/.test(password); // At least one number
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password); // At least one special character

    return password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar;
  }

  // Function to check if the email is valid
  isEmailValid(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return emailRegex.test(email);
  }

  // Function to handle form submission
  onSubmit() {
    // Check if the passwords match
    if (this.user.password !== this.user.confirmPassword) {
      this.errorMessage = 'Passwords do not match!';
      alert(this.errorMessage);
      return;
    }

    // Check for empty required fields
    if (!this.user.name || !this.user.email || !this.user.role || !this.user.password || !this.user.profileImage) {
      this.errorMessage = 'Please fill in all fields!';
      alert(this.errorMessage);
      return;
    }

    // Check password strength
    if (!this.isPasswordStrong(this.user.password)) {
      this.errorMessage = 'Password must be at least 8 characters long, with an uppercase letter, a number, and a special character!';
      alert(this.errorMessage);
      return;
    }

    // Check email validity
    if (!this.isEmailValid(this.user.email)) {
      this.errorMessage = 'Please enter a valid email!';
      alert(this.errorMessage);
      return;
    }

    // Store user data in localStorage
    localStorage.setItem('user', JSON.stringify(this.user));

    // Show success alert
    alert('Account successfully created!');

    // Delay redirect to sign-in page
    setTimeout(() => {
      this.router.navigate(['/sign-in']);
    }, 1000); // Wait 1 second before redirect
  }

  // Function to handle profile image selection
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.user.profileImage = e.target.result; // Update image as base64
      };
      reader.readAsDataURL(file);
    }
  }
}
