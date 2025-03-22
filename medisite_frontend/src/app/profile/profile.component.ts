import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user = {
    name: '',
    email: '',
    role: '',
    password: '',
    profileImage: '', 
  };

  isEditing: boolean = false; 
  ngOnInit() {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');

    if (storedUser) {
      this.user.profileImage = storedUser.profileImage || '';
      this.user.name = storedUser.name || '';
      this.user.email = storedUser.email || '';
      this.user.role = storedUser.role || '';
      this.user.password = storedUser.password || ''; 
    }
  }

  onEditProfile() {
    this.isEditing = true; 
  }

  onCancelEdit() {
    this.isEditing = false; 
    this.ngOnInit(); 
  }

  onSaveProfile() {
    localStorage.setItem('user', JSON.stringify(this.user)); 

    
    alert('Profile updated successfully!');
    this.isEditing = false; 
  }

  // Fonction pour supprimer le profil
  onDeleteProfile() {

    localStorage.removeItem('user');

    alert('Profile deleted');
    this.ngOnInit(); 
  }
//modification profile 
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.user.profileImage = e.target.result; 
      };
      reader.readAsDataURL(file);
    }
  }
}
