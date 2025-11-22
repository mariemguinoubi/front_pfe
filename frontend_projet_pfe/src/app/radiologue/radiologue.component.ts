import { Component, OnInit } from '@angular/core';
import { PatientService } from '../../services/patient.service';

import { CommonModule } from '@angular/common';
import { NavradioComponent } from "../navradio/navradio.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-radiologue',
  templateUrl: './radiologue.component.html',
  imports: [CommonModule, NavradioComponent],
  styleUrls: ['./radiologue.component.css']
})
export class RadiologueComponent implements OnInit {
  todoRequests: any[] = [];
  doneRequests: any[] = [];
  imageCount: number = 0;
  reportCount: number = 0;
  requestCount:number = 0;

  constructor(private patientService: PatientService, private router: Router) {}

  ngOnInit(): void {
    this.loadScannerRequests();
    this.loadStatistics();
  }

  loadScannerRequests(): void {
    this.patientService.getAllScannerRequests().subscribe(
      (requests) => {
        this.todoRequests = requests.filter((req: any) => req.status !== 'Done');
        this.doneRequests = requests.filter((req: any) => req.status === 'Done');
      },
      (error) => {
        console.error('Erreur lors de la récupération des demandes', error);
      }
    );
  }

  updateStatus(id: string, status: string): void {
    this.patientService.updateScannerStatus(id, status).subscribe(
      () => this.loadScannerRequests(),
      (error) => console.error('Erreur de mise à jour', error)
    );
  }

  loadStatistics(): void {
    this.patientService.getImageCount().subscribe(
      (res) => this.imageCount = res.count,
      (err) => console.error('Erreur imageCount', err)
    );

    this.patientService.getReportCount().subscribe(
      (res) => this.reportCount = res.count,
      (err) => console.error('Erreur reportCount', err)
    );

    this.patientService.getRequestCount().subscribe(
      (res) => this.requestCount = res.count,
      (err) => console.error('Erreur requestCount', err)
    );
  }

  goToImageUpload(request: any): void {
    this.router.navigate(['/image-upload'], {
      queryParams: {
        nom: request.nom,
        file_number: request.file_number,
        cin: request.patient_cin,
        age: request.age,
        region_anatomique: request.region_anatomique,  
        type_analysis: request.type_analysis  
      }
    });
  }

  goToMessaging(): void {
    this.router.navigate(['/chat']);
  }

}
