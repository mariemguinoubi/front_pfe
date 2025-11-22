import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { ImageService } from '../../services/image.service';
import { NavmedecinComponent } from '../navmedecin/navmedecin.component';

interface ImageMedicale {
  image: string;
  image_date: string;
  type_analysis: string;
}

@Component({
  selector: 'app-patient-profile',
  standalone: true,
  templateUrl: './patient-profile.component.html',
  styleUrls: ['./patient-profile.component.css'],
  imports: [CommonModule, FormsModule, NavmedecinComponent],
})
export class PatientProfileComponent implements OnInit {
  isEditing: boolean = false;
  isEditingHistory: boolean = false;
  patient: any = {};
  file_number: string = '';
  medicalAnalysisList: any[] = [];
  imageMedicaleList: ImageMedicale[] = [];
  selectedImage: any = null;
typesAnalyse: string[] = ['Radiologie', 'IRM', 'Scanner', 'Échographie'];

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private router: Router,
    private imageService: ImageService
  ) {}

  ngOnInit(): void {
    this.file_number = this.route.snapshot.paramMap.get('file_number') || '';
    if (this.file_number) {
      this.patientService.getPatientByFileNumber(this.file_number).subscribe({
        next: (data) => {
          this.patient = data;
          this.voirRapport();  

        },
        error: (err) => {
          alert('Échec du chargement des données du patient.');
          console.error(err);
        },
      });
    }
  }

  voirRapport() {
    this.imageService.getAnalysisByFileNumber(this.file_number).subscribe({
      next: (data) => {
        if (Array.isArray(data)) {
          this.medicalAnalysisList = data;

          this.imageMedicaleList = data
            .filter((item) => item.image)
            .map((item) => ({
              image: item.image,
              image_date: item.image_date,
              type_analysis: item.type_analysis,
            }));
        } else {
          alert('Aucun rapport trouvé.');
        }
      },
      
        
      
    });
  }

  afficherRapport(rapport: any) {
    this.router.navigate(['/rapport-medical', this.file_number], {
      state: {
        file_number: this.file_number,
        patientId: this.patient._id,
        cin: rapport.cin,
        nom: this.patient.nom,
        age: this.patient.age,
        image_date: rapport.image_date,
        type_analysis: rapport.type_analysis,
        image: rapport.image,
        deepseek_report: rapport.deepseek_report,
        commentaire: rapport.commentaire,
        anomalies: rapport.anomalies,
        status: rapport.status,
      },
    });
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
  }

  saveChanges(): void {
    const fileNumberPattern = /^\d{1,8}$/;
    const cinPattern = /^\d{8}$/;

    if (!fileNumberPattern.test(this.patient.file_number)) {
      alert('Le numéro de dossier doit comporter entre 1 et 8 chiffres.');
      return;
    }

    if (!cinPattern.test(this.patient.cin)) {
      alert('Le CIN doit comporter exactement 8 chiffres.');
      return;
    }

    this.patientService.updatePatient(this.file_number, this.patient).subscribe({
      next: () => {
        alert('Informations mises à jour avec succès !');
        this.isEditing = false;
      },
      error: (err) => {
        alert('Erreur lors de la mise à jour des informations.');
        console.error(err);
      },
    });
  }

  toggleEditHistory(): void {
    this.isEditingHistory = !this.isEditingHistory;
    if (this.isEditingHistory) {
      this.patient.chronic_illnesses_string = this.patient.chronic_illnesses || '';
      this.patient.allergies_string = this.patient.allergies || '';
      this.patient.current_treatments_string = this.patient.current_treatments || '';
      this.patient.past_surgeries_string = this.patient.past_surgeries || '';
    }
  }

  saveMedicalHistory(): void {
    this.patient.chronic_illnesses = this.patient.chronic_illnesses_string;
    this.patient.allergies = this.patient.allergies_string;
    this.patient.current_treatments = this.patient.current_treatments_string;
    this.patient.past_surgeries = this.patient.past_surgeries_string;

    this.patientService.updatePatient(this.file_number, this.patient).subscribe({
      next: () => {
        alert('Historique médical mis à jour avec succès !');
        this.isEditingHistory = false;
      },
      error: (err) => {
        alert("Erreur lors de la mise à jour de l'historique médical.");
        console.error(err);
      },
    });
  }

  afficherImage(image: any): void {
    this.selectedImage = image;
  }

  fermerImage(): void {
    this.selectedImage = null;
  }
  demanderScanner(patient: any): void {
  if (
    !patient.cin ||
    !patient.file_number ||
    !patient.nom ||
    patient.age == null ||
    !patient.type_analysis ||
    !patient.region_anatomique
  ) {
    alert('Informations patient manquantes, y compris type d’analyse et région anatomique.');
    return;
  }

  const scannerRequest = {
    patient_cin: patient.cin,
    file_number: patient.file_number,
    nom: patient.nom,
    age: patient.age,
    type_analysis: patient.type_analysis,
    region_anatomique: patient.region_anatomique || '',
    status: 'Pending'
  };

  console.log('scannerRequest envoyé :', scannerRequest); 

  this.patientService.saveScannerRequest(scannerRequest).subscribe(
    (res) => {
      alert('Demande de scanner envoyée avec succès.');
    },
    (error) => {
      console.error('Erreur lors de l\'envoi de la demande de scanner :', error);
      alert('Erreur lors de l\'envoi de la demande de scanner.');
    }
  );
}

}
