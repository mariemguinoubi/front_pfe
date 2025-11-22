import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private baseUrl = 'http://localhost:8000'; 
  private apiUrl = `${this.baseUrl}/api/patients/`;
  private ordonnanceUrl = `${this.baseUrl}/api/ordonnances/`;  
  private lettreOrientationUrl = `${this.baseUrl}/api/lettres-orientation/`;  

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })  
    });
  }

  getAllPatients(): Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getAuthHeaders() });
  }

  savePatient(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data, { headers: this.getAuthHeaders() });
  }

  getPatientByFileNumber(file_number: string): Observable<any> {
    return this.http.get(`${this.apiUrl}${file_number}/`, { headers: this.getAuthHeaders() });
  }

  updatePatient(file_number: string, updatedData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}${file_number}/`, updatedData, { headers: this.getAuthHeaders() });
  }

  deletePatient(file_number: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}${file_number}/`, { headers: this.getAuthHeaders() });
  }

  getAllOrdonnances(): Observable<any> {
    return this.http.get(this.ordonnanceUrl, { headers: this.getAuthHeaders() });
  }

  saveOrdonnance(data: any): Observable<any> {
    return this.http.post(this.ordonnanceUrl, data, { headers: this.getAuthHeaders() });
  }

  getAllLettresOrientation(): Observable<any> {
    return this.http.get(this.lettreOrientationUrl, { headers: this.getAuthHeaders() });
  }

  saveLettreOrientation(data: any): Observable<any> {
    return this.http.post(this.lettreOrientationUrl, data, { headers: this.getAuthHeaders() });
  }

 saveScannerRequest(scannerRequestData: any): Observable<any> {
  return this.http.post(`${this.baseUrl}/scanner/`, scannerRequestData, {
    headers: this.getAuthHeaders() 
  });
}

  getAllScannerRequests(): Observable<any> {
    return this.http.get(`${this.baseUrl}/scanner/`, { headers: this.getAuthHeaders() });
  }

  updateScannerStatus(id: string, status: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/scanner/${id}/`, { status }, { headers: this.getAuthHeaders() });
  }

  getImageCount(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/api/image-count/`);
  }

  getReportCount(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/api/report-count/`);
  }

  getOrdonnancesByFileNumber(fileNumber: string) {
  return this.http.get<any[]>(`http://localhost:8000/api/ordonnances/by-patient/${fileNumber}`);
}

getLettresByFileNumber(fileNumber: string) {
  return this.http.get<any[]>(`http://localhost:8000/api/lettres-orientation/by-patient/${fileNumber}`);
}
getRequestCount() {
  return this.http.get<any>('http://localhost:8000/scanner/count/');
}


deleteScannerRequest(id: string): Observable<any> {
  return this.http.delete(`${this.apiUrl}/scanner/${id}`);
}
getMedicalAnalysis(fileNumber: string) {
  return this.http.get<any>(`http://localhost:8000/api/analysis/${fileNumber}`);
}





}
