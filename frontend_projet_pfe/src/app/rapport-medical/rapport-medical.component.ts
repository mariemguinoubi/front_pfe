import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavmedecinComponent } from "../navmedecin/navmedecin.component";
import { jsPDF } from 'jspdf';
import { HttpClient } from '@angular/common/http';
import { ImageService } from '../../services/image.service';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-rapport-medical',
  standalone: true,
  imports: [CommonModule, FormsModule, NavmedecinComponent],
  templateUrl: './rapport-medical.component.html',
  styleUrls: ['./rapport-medical.component.css']
})
export class RapportMedicalComponent implements OnInit {
  patient: any = {};
  aiReport: any = {};
  imageUrl: string = '';   
  radiologistComment: string | null = null;
  file_number: string = '';
  analysis: any[] = [];
  error: string = '';
  medicalAnalysis: any = null;
  data: any;
  anomalies: any[] = [];
  nom: string = '';
  age: string = '';
zoomed = false;

  ordonnance: {
    patient_name: string;
    patient_address: string;
    patient_phone: string;
    patient_birthdate: string;
    medications: { name: string; duration: string; }[];
    medecin: string;
    medecin_address?: string;
    medecin_phone?: string;
  } = {
    patient_name: '',
    patient_address: '',
    patient_phone: '',
    patient_birthdate: '',
    medications: [],
    medecin: '',
    medecin_address: '',
    medecin_phone: ''
  };

  lettre: {
    patient_name: string;
    destinataire: string;
    objet: string;
    motif_consultation: string;
    diagnostic: string;
    recommandations: string;
    medecin_emetteur: string;
    coordonnees_medecin: string;
  } = {
    patient_name: '',
    destinataire: '',
    objet: '',
    motif_consultation: '',
    diagnostic: '',
    recommandations: '',
    medecin_emetteur: '',
    coordonnees_medecin: ''
  };

  @ViewChild('ordonnancePdf', { static: false }) ordonnancePdf!: ElementRef;
  @ViewChild('lettrePdf', { static: false }) lettrePdf!: ElementRef;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private imageservice: ImageService
  ) {}

  ngOnInit(): void {
    this.data = history.state;

    if (!this.data || !this.data.file_number) {
      alert("Données d'analyse manquantes.");
    } else {
      this.file_number = this.data.file_number;
      this.getAnalysis();
    }
  }

  getAnalysis(): void {
  this.imageservice.getAnalysisByFileNumber(this.file_number).subscribe({
    next: (data: any[]) => {
      if (!data || data.length === 0) {
        alert("Aucune analyse trouvée.");
        return;
      }

      this.analysis = data;
       this.imageUrl = data[0].image;
      this.anomalies = data[0].anomalies || [];
      this.nom = data[0].nom;
      this.age = data[0].age;
      this.radiologistComment = data[0].commentaire;
    },
    error: (err) => {
      alert('Erreur lors du chargement du rapport.');
      console.error(err);
    }
  });
}


  addMedication() {
    this.ordonnance.medications.push({ name: '', duration: '' });
  }

  removeMedication(index: number) {
    this.ordonnance.medications.splice(index, 1);
  }

  submitOrdonnance() {
    this.http.post('http://localhost:8000/api/ordonnances/', this.ordonnance).subscribe({
      next: () => {
        alert('Ordonnance ajoutée avec succès.');
        this.ordonnance = {
          patient_name: '',
          patient_address: '',
          patient_phone: '',
          patient_birthdate: '',
          medications: [],
          medecin: '',
          medecin_address: '',
          medecin_phone: ''
        };
      },
      error: (err) => {
        alert("Erreur lors de l'ajout de l'ordonnance.");
        console.error(err);
      }
    });
  }

  submitLettre() {
    if (!this.lettre.patient_name || !this.lettre.destinataire || !this.lettre.diagnostic || !this.lettre.medecin_emetteur) {
      alert('Veuillez remplir les champs obligatoires : patient, destinataire, diagnostic, médecin.');
      return;
    }

    const payload = {
      patientName: this.lettre.patient_name,
      specialty: this.lettre.destinataire,
      reason: this.lettre.objet || '',
      motifConsultation: this.lettre.motif_consultation || '',
      diagnostic: this.lettre.diagnostic,
      recommandations: this.lettre.recommandations || '',
      medecinEmetteur: this.lettre.medecin_emetteur,
      coordonneesMedecin: this.lettre.coordonnees_medecin || ''
    };

    this.http.post('http://localhost:8000/api/lettres-orientation/', payload).subscribe({
      next: () => {
        alert('Lettre d’orientation ajoutée avec succès.');
        this.lettre = {
          patient_name: '',
          destinataire: '',
          objet: '',
          motif_consultation: '',
          diagnostic: '',
          recommandations: '',
          medecin_emetteur: '',
          coordonnees_medecin: ''
        };
      },
      error: (err) => {
        console.error('Erreur serveur :', err);
        alert("Erreur lors de l'ajout de la lettre : " + (err?.error?.detail || 'données invalides.'));
      }
    });
  }
toggleZoom() {
  this.zoomed = !this.zoomed;
  const imageElement = document.querySelector('.medical-image');
  if (imageElement) {
    if (this.zoomed) {
      imageElement.classList.add('zoomed');
    } else {
      imageElement.classList.remove('zoomed');
    }
  }
}
  generateOrdonnancePDF() {
    const element = this.ordonnancePdf.nativeElement;
    html2canvas(element).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('Ordonnance.pdf');
    });
  }

  generateLettrePDF() {
    const element = this.lettrePdf.nativeElement;
    html2canvas(element).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('LettreOrientation.pdf');
    });
  }

  printOrdonnance(): void {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 20;
    const today = new Date().toLocaleDateString();

    // En-tête médecin
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(`Dr. ${this.ordonnance.medecin}`, 10, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.text(`Adresse : ${this.ordonnance.medecin_address}`, 10, y);
    y += 6;
    doc.text(`Téléphone : ${this.ordonnance.medecin_phone}`, 10, y);
    y += 10;

    // Titre centré
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text('ORDONNANCE MÉDICALE', pageWidth / 2, y, { align: 'center' });
    y += 10;

    // Date
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text(`Date : ${today}`, pageWidth - 50, y); // aligné à droite
    y += 10;

    // Informations patient
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text('Informations du patient :', 10, y);
    y += 8;
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text(`Nom : ${this.ordonnance.patient_name}`, 15, y); y += 7;
    doc.text(`Adresse : ${this.ordonnance.patient_address}`, 15, y); y += 7;
    doc.text(`Téléphone : ${this.ordonnance.patient_phone}`, 15, y); y += 7;
    doc.text(`Date de naissance : ${this.ordonnance.patient_birthdate}`, 15, y); y += 10;

    // Médicaments
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text('Prescription :', 10, y);
    y += 8;
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");

    const meds = this.ordonnance.medications;
    if (Array.isArray(meds) && meds.length > 0) {
      meds.forEach((med: any) => {
        doc.text(`• ${med.name} - Durée : ${med.duration}`, 15, y);
        y += 7;
      });
    } else {
      doc.text(`• Aucun médicament prescrit`, 15, y);
      y += 7;
    }

    // Signature
    y += 15;
    doc.setFontSize(12);
    doc.text('Signature du médecin :', 10, y);
    y += 20;
    doc.line(60, y, pageWidth - 20, y); // ligne de signature

    // Sauvegarde PDF
    doc.save('ordonnance.pdf');
  }



printLettreOrientation(): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 20;
  const today = new Date().toLocaleDateString();

  // En-tête médecin
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text(`Dr. ${this.lettre.medecin_emetteur}`, 10, y);
  y += 7;
  doc.setFont("helvetica", "normal");
  doc.text(`Coordonnées : ${this.lettre.coordonnees_medecin || 'N/A'}`, 10, y);
  y += 10;

  // Titre centré
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text('LETTRE D’ORIENTATION', pageWidth / 2, y, { align: 'center' });
  y += 10;

  // Date
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text(`Date : ${today}`, pageWidth - 50, y); // aligné à droite
  y += 10;

  // Informations patient
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text('Informations du patient :', 10, y);
  y += 8;
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text(`Nom : ${this.lettre.patient_name}`, 15, y); y += 7;

  // Destinataire
  y += 3;
  doc.setFont("helvetica", "bold");
  doc.text('Destinataire :', 10, y);
  y += 7;
  doc.setFont("helvetica", "normal");
  doc.text(`${this.lettre.destinataire}`, 15, y); y += 10;

  // Objet
  doc.setFont("helvetica", "bold");
  doc.text('Objet :', 10, y);
  y += 7;
  doc.setFont("helvetica", "normal");
  doc.text(`${this.lettre.objet}`, 15, y); y += 10;

  // Motif de consultation
  doc.setFont("helvetica", "bold");
  doc.text('Motif de consultation :', 10, y);
  y += 7;
  doc.setFont("helvetica", "normal");
  doc.text(doc.splitTextToSize(this.lettre.motif_consultation, pageWidth - 30), 15, y);
  y += 20;

  // Diagnostic
  doc.setFont("helvetica", "bold");
  doc.text('Diagnostic :', 10, y);
  y += 7;
  doc.setFont("helvetica", "normal");
  doc.text(doc.splitTextToSize(this.lettre.diagnostic, pageWidth - 30), 15, y);
  y += 20;

  // Recommandations
  if (this.lettre.recommandations) {
    doc.setFont("helvetica", "bold");
    doc.text('Recommandations :', 10, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.text(doc.splitTextToSize(this.lettre.recommandations, pageWidth - 30), 15, y);
    y += 20;
  }

  // Signature
  doc.setFont("helvetica", "normal");
  doc.text('Signature du médecin :', 10, y);
  y += 20;
  doc.line(60, y, pageWidth - 20, y);

  // Sauvegarde PDF
  doc.save('lettre_orientation.pdf');
}


}
