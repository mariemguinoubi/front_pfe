import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule } from '@angular/router';
import { NavmedecinComponent } from '../navmedecin/navmedecin.component';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../../services/patient.service';

export interface Medecin {
  cin: string;
  file_number: string;
  nom?: string;
  age?: number;
  created_at?: string;
  last_viewed_at?: string;
  exam_type?: string;
  type_analysis?: string;       
  region_anatomique?: string;  
}
@Component({
  selector: 'app-medecin',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    RouterModule,
    NavmedecinComponent,
    FormsModule
  ],
  templateUrl: './medecin.component.html',
  styleUrls: ['./medecin.component.css']
})
export class MedecinComponent implements OnInit {

  displayedColumns: string[] = ['file_number', 'cin', 'created_at', 'last_viewed_at', 'action'];
  dataSource: Medecin[] = [];
  allPatients: Medecin[] = [];
newPatient: Medecin = {
  cin: '',
  file_number: '',
  nom: '',             
  age: undefined,      
  created_at: '',
  last_viewed_at: '',
  exam_type: ''
};
  searchInput: string = '';
  filterType: string = '';
  searchDate: string = '';

  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients(): void {
    this.patientService.getAllPatients().subscribe((patients: Medecin[]) => {
      this.allPatients = patients;
      this.dataSource = [...this.allPatients];
    }, (error) => {
      console.error('Erreur lors du chargement des patients:', error);
      alert('Une erreur est survenue lors du chargement des patients.');
    });
  }

  addPatient(): void {
  if (this.newPatient.cin && this.newPatient.file_number && this.newPatient.nom && this.newPatient.age != null) {
    this.patientService.savePatient(this.newPatient).subscribe(
      (response) => {
        alert('Patient ajouté avec succès.');
        this.loadPatients();
        this.newPatient = {
          cin: '',
          file_number: '',
          nom: '',
          age: undefined,
          created_at: '',
          last_viewed_at: '',
          exam_type: ''
        };
      },
      (error) => {
        console.error('Erreur lors de l\'ajout du patient:', error);
        alert('Une erreur est survenue lors de l\'ajout du patient.');
      }
    );
  } else {
    alert('Veuillez remplir tous les champs obligatoires (CIN, fichier, nom, âge).');
  }
}






  applyFilter(): void {
    this.dataSource = this.allPatients.filter(patient => {
      const searchContent = (patient.cin + patient.file_number).toLowerCase();
      const nameMatches = this.searchInput
        ? searchContent.includes(this.searchInput.toLowerCase())
        : true;

      const typeMatches = this.filterType
        ? patient.exam_type === this.filterType
        : true;

      const dateMatches = this.searchDate
        ? new Date(patient.created_at || '').toISOString().split('T')[0] === this.searchDate
        : true;

      return nameMatches && typeMatches && dateMatches;
    });
  }
}
