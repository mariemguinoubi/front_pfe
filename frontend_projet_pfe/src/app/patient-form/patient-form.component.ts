import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router'; 
import { PatientService } from '../../services/patient.service';
import { HttpClientModule } from '@angular/common/http';
import { NavmedecinComponent } from "../navmedecin/navmedecin.component";

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [ReactiveFormsModule, HttpClientModule, NavmedecinComponent],
  templateUrl: './patient-form.component.html',
  styleUrls: ['./patient-form.component.css']
})
export class PatientFormComponent {
  patientForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private router: Router 
  ) {
    this.patientForm = this.fb.group({
  fileNumber: ['', [Validators.required, Validators.min(0)]],
  name: ['', Validators.required],
  age: ['', [Validators.required, Validators.min(0)]],
  cin: ['', [Validators.required, Validators.pattern('^[0-9]{8}$')]],
  chronicIllnesses: [''],
  pastSurgeries: [''],
  allergies: [''],
  currentTreatments: [''],
  
});

  }

  onSubmit() {
    if (this.patientForm.valid) {
      const formData = {
  file_number: this.patientForm.value.fileNumber,
  cin: this.patientForm.value.cin,
  nom: this.patientForm.value.name,
  age: this.patientForm.value.age,
  chronic_illnesses: this.patientForm.value.chronicIllnesses,
  past_surgeries: this.patientForm.value.pastSurgeries,
  allergies: this.patientForm.value.allergies,
  current_treatments: this.patientForm.value.currentTreatments,
 
};


      this.patientService.savePatient(formData).subscribe({
        next: (response) => {
          alert('✅ Patient enregistré avec succès !');
          this.patientForm.reset();
          this.router.navigate(['/medecin']); 
        },
        error: (error) => {
          console.error('Erreur:', error);
          alert('⚠️ Erreur lors de l\'enregistrement du patient');
        }
      });
    } else {
      alert('⚠️ Veuillez remplir correctement tous les champs requis.');
    }
  }
}
