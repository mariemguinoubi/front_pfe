import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  registerUser(userData: any): Observable<any> {
    return this.http.post(`http://localhost:8000/api/register/`, userData).pipe(
      catchError(this.handleError)
    );
  }

  login(user: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/login/`, user).pipe(
    tap((response: any) => {
      if (response && response.access) {
        localStorage.setItem('userToken', response.access); 
        localStorage.setItem('refreshToken', response.refresh);  
      }
    }),
    catchError(this.handleError)
  );
}

  logoutRequest(): Observable<any> {
  const token = localStorage.getItem('userToken');  
  if (!token) {
    return throwError('No token found. Please log in.');
  }

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.post(`${this.apiUrl}/logout/`, {}, { headers }).pipe(
    catchError(this.handleError)
  );
}

  logout() {
  const refreshToken = localStorage.getItem('refresh');
  const accessToken = localStorage.getItem('access');

  if (!refreshToken) {
    console.error('Aucun token de rafraîchissement trouvé');
    return throwError(() => new Error('No refresh token'));
  }

  const headers = new HttpHeaders({
    'Authorization': `Bearer ${accessToken}`,
    'Content-Type': 'application/json'
  });

  return this.http.post(`${this.apiUrl}/logout/`, 
    { refresh: refreshToken }, 
    { headers: headers }
  );
}

clearLocalTokens() {
  localStorage.removeItem('access');
  localStorage.removeItem('refresh');
}



  getUserDetails(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/users/${userId}/`).pipe(
      catchError(this.handleError)
    );
  }

  updateUser(userId: number, userData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/users/${userId}/update/`, userData).pipe(
      catchError(this.handleError)
    );
  }

  deleteUser(userId: number): Observable<any> {
   return this.http.delete(`${this.apiUrl}/users/${userId}/delete/`).pipe(
    catchError(this.handleError)
  );
}

reportUser(userId: string): Observable<any> {
   return this.http.post(`${this.apiUrl}/users/${userId}/report/`, {}).pipe(
    catchError(this.handleError)
  );
}

  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/users/`).pipe(
      catchError(this.handleError)
    );
  }

  
  getUsersByRole(role: string): Observable<any[]> {
  const url = role
    ? `${this.apiUrl}/users/by-role/?role=${role}`
    : `${this.apiUrl}/users/by-role/`;

  return this.http.get<any[]>(url).pipe(
    catchError(this.handleError)
  );
}

   private handleError(error: any): Observable<never> {
    let errorMessage = '';

    if (error.error instanceof ErrorEvent) {
       errorMessage = `Error: ${error.error.message}`;
    } else {
       errorMessage = `Server Error: ${error.status} - ${error.statusText}`;
    }

    console.error(errorMessage);
    return throwError(errorMessage); 
  }
}
