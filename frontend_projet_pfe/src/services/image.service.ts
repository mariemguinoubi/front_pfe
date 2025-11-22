import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ImageService {
  private apiUrl = 'http://localhost:8000/api';
  private rootUrl = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  uploadImage(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/upload/`, formData);
  }

  getAllAnalyses(): Observable<any> {
    return this.http.get(`${this.apiUrl}/analyses/`);
  }

  
getAnalysisByFileNumber(file_number: string): Observable<any[]> {
  return this.http.get<any[]>(`http://localhost:8000/api/analysis/${file_number}/`);
}

  getAnalyseById(id: string) {
  return this.http.get<any>(`http://localhost:8000/api/analyses/${id}/`);
}
  saveReport(analysis_id: string, report: any): Observable<any> {
return this.http.post(`http://localhost:8000/api/update/${analysis_id}/`, report);
  }
  
getImageCount() {
  return this.http.get<{ count: number }>('http://localhost:8000/api/image-count/');
}

getReportCount() {
  return this.http.get<{ count: number }>('http://localhost:8000/api/report-count/');
}




}
