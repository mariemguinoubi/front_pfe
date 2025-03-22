// src/app/user.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';  // Pour les appels HTTP
import { Observable } from 'rxjs';  // Pour les flux de données asynchrones

@Injectable({
  providedIn: 'root'  // Le service sera disponible globalement dans l'application
})
export class UserService {
  private apiUrl = 'https://api.example.com/users';  // Remplace par ton URL d'API réelle

  constructor(private http: HttpClient) {}

  // Méthode pour récupérer la liste des utilisateurs
  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Méthode pour supprimer un utilisateur
  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Méthode pour signaler un utilisateur
  reportUser(id: number, reason: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/${id}/report`, { reason });
  }
}
