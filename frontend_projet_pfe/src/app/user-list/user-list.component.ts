import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';  
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { NavbarAdminComponent } from "../navbar-admin/navbar-admin.component";
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css'],
  standalone: true,
  imports: [
    MatTableModule,
    MatIconModule,
    MatCardModule,
    CommonModule,
    FormsModule,
    NavbarAdminComponent,MatMenuModule
  ]
})
export class UserListComponent implements OnInit {
  displayedColumns: string[] = ['image', 'firstName', 'email', 'actions'];
  users: any[] = [];
  filteredDataSource: any[] = [];
  selectedUser: any = null;
  selectedRole: string = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.filterByRole();
  }

  fetchUsers() {
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.filteredDataSource = users;
      },
      error: (err) => console.error('Erreur lors de la récupération des utilisateurs', err)
    });
  }

  filterByRole() {
    this.userService.getUsersByRole(this.selectedRole).subscribe({
      next: (users) => {
        this.filteredDataSource = users;
      },
      error: (err) => console.error('Erreur lors du filtrage par rôle', err)
    });
  }

  viewUserDetails(user: any) {
    this.selectedUser = user;
  }

  closeUserDetails() {
    this.selectedUser = null;
  }

  deleteUser(user: any) {
    const confirmed = confirm(`Êtes-vous sûr de vouloir supprimer l'utilisateur ${user.first_name} ?`);
    if (confirmed) {
      this.userService.deleteUser(user.id).subscribe({
        next: () => {
          this.users = this.users.filter(u => u.id !== user.id);
          this.filterByRole();
          alert(`L'utilisateur ${user.first_name} a été supprimé avec succès.`);
        },
        error: (err) => {
          console.error('Erreur lors de la suppression de l’utilisateur', err);
          alert(`Une erreur s'est produite lors de la suppression de l'utilisateur.`);
        }
      });
    }
  }

  reportUser(user: any) {
    const confirmed = confirm(`Souhaitez-vous signaler l'utilisateur ${user.first_name} ?`);
    if (confirmed) {
      this.userService.reportUser(user.id).subscribe({
        next: () => {
          user.isReported = true;
          this.filteredDataSource = [...this.filteredDataSource]; 
          alert(`L'utilisateur ${user.first_name} a été signalé.`);
        },
        error: (err) => {
          console.error('Erreur lors du signalement de l’utilisateur', err);
          alert(`Une erreur s'est produite lors du signalement de l'utilisateur.`);
        }
      });
    }
  }
}
