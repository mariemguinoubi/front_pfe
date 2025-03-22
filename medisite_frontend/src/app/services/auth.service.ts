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
} //profile.ts/// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: any;

  constructor() {
    // Récupérer l'utilisateur du localStorage (si disponible)
    const user = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<any>(user ? JSON.parse(user) : null);
    this.currentUser = this.currentUserSubject.asObservable();
  }

  // Fonction pour se connecter (simulé)
  signIn(email: string, password: string) {
    // Simuler l'utilisateur avec des données fictives
    const fakeUser = {
      email: email,
      first_name: 'John',
      role: 'Doctor', // Role par défaut ici, tu peux changer selon le test
      profile_image: 'https://via.placeholder.com/150'
    };

    // Sauvegarder l'utilisateur dans localStorage
    localStorage.setItem('currentUser', JSON.stringify(fakeUser));
    this.currentUserSubject.next(fakeUser);
  }

  // Fonction pour récupérer l'utilisateur actuel
  getCurrentUser() {
    return this.currentUserSubject.value;
  }

  // Fonction de déconnexion
  logout() {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  // Vérifier si l'utilisateur est connecté
  isLoggedIn(): boolean {
    return this.currentUserSubject.value !== null;
  }

  // Vérifier si l'utilisateur est un Radiologue
  isRadiologue(): boolean {
    const user = this.getCurrentUser();
    return user && user.role === 'Radiologue';
  }

  // Vérifier si l'utilisateur est un Docteur
  isDoctor(): boolean {
    const user = this.getCurrentUser();
    return user && user.role === 'Doctor';
  }

  // Vérifier si l'utilisateur a un rôle spécifique
  hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    return user && user.role === role;
  }
}