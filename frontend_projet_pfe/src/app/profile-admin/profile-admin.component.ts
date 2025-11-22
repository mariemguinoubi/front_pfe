import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NavmedecinComponent } from '../navmedecin/navmedecin.component';
import { NavbarAdminComponent } from "../navbar-admin/navbar-admin.component";
@Component({
  selector: 'app-profile-admin',
  standalone: true,
  templateUrl: './profile-admin.component.html',
  styleUrls: ['./profile-admin.component.css'],
  imports: [FormsModule, CommonModule,  NavbarAdminComponent],
})
export class ProfileAdminComponent implements OnInit {
  user = {
    first_name: '',
    last_name: '',
    email: '',
    role: '',
    password: '',
    profile_image: '',
    phone_number: '',
    national_id: '',
    gender: ''
  };

  isEditing: boolean = false;

  constructor(private userService: UserService, private router: Router) {}

  ngOnInit() {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');

    if (storedUser && storedUser.id) {
      this.userService.getUserDetails(storedUser.id).subscribe(
        (data: any) => {
          this.user = {
            first_name: data.first_name || '',
            last_name: data.last_name || '',
            email: data.email || '',
            role: data.role || '',
            password: '', 
            profile_image: data.profile_image || '',
            phone_number: data.phone_number || '',
            national_id: data.national_id || '',
            gender: data.gender || ''
          };
        },
        (error) => {
          console.error('Erreur lors de la récupération du profil :', error);
        }
      );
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
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');

    if (storedUser && storedUser.id) {
      this.userService.updateUser(storedUser.id, this.user).subscribe(
        (updatedUser) => {
          localStorage.setItem('user', JSON.stringify(updatedUser));
          alert('Profil mis à jour avec succès !');
          this.isEditing = false;
        },
        (error) => {
          console.error('Erreur lors de la mise à jour du profil :', error);
          alert('Échec de la mise à jour du profil.');
        }
      );
    }
  }

  onDeleteProfile() {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');

    if (storedUser && storedUser.id) {
      if (confirm('Êtes-vous sûr de vouloir supprimer votre profil ? Cette action est irréversible.')) {
        this.userService.deleteUser(storedUser.id).subscribe(
          () => {
            localStorage.removeItem('user');
            alert('Profil supprimé avec succès.');
            this.router.navigate(['/']);  
          },
          (error) => {
            console.error('Erreur lors de la suppression du profil :', error);
            alert('Une erreur est survenue lors de la suppression du profil.');
          }
        );
      }
    }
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
