import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Assurez-vous d'importer CommonModule si nécessaire

@Component({
  selector: 'app-home',
  standalone: true, // Déclaration de composant autonome
  imports: [CommonModule], // Assurez-vous d'importer CommonModule pour ngFor
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  // Liste des médecins (4 médecins)
  doctors = [
    { name: 'Dr. Jean Dupont', role: 'Cardiologist', photo: 'assets/images/pic4.png' },
    { name: 'Dr. Marie Durand', role: 'Pediatrician', photo: 'assets/images/pic2.png' },
    { name: 'Dr. Pierre Martin', role: 'Orthopedic Surgeon', photo: 'assets/images/pic3.png' },
    { name: 'Dr. Sophie Lefevre', role: 'General Practitioner', photo: 'assets/images/pic1.png' }
  ];

  // Liste des radiologues (4 radiologues)
  radiologists = [
    { name: 'Dr. Alice Bernard', role: 'Radiologist', photo: 'assets/images/radilo1.jpg' },
    { name: 'Dr. Jacques Lefevre', role: 'Radiologist', photo: 'assets/images/radio3.jpg' },
    { name: 'Dr. Claire Lefevre', role: 'Radiologist', photo: 'assets/images/radilo4.jpg' },
    { name: 'Dr. Thomas Moreau', role: 'Radiologist', photo: 'assets/images/radio2.jpg' }
  ];
}
