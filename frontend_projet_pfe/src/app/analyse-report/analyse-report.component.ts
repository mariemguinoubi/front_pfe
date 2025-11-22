// analyse-report.component.ts

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'; // <-- Ajout du Router ici
import { ImageService } from '../../services/image.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavradioComponent } from '../navradio/navradio.component';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-analyse-report',
  templateUrl: './analyse-report.component.html',
  styleUrls: ['./analyse-report.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, NavradioComponent],
})
export class AnalyseReportComponent implements OnInit {
  id: string = '';
  image: string = '';
  anomalies: any[] = [];
  rapportIA: string = '';
  commentaire: string = '';
  file_number: string = '';
  cin: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router, // <-- Injecter le Router
    private imageService: ImageService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.id = params['id'];
      this.image = params['imageSrc'];
      this.file_number = params['file_number'];
      this.cin = params['cin'];
      this.anomalies = JSON.parse(params['anomalies'] || '[]');
      this.commentaire = params['commentaire'];
      this.rapportIA = params['report'];

      if (this.id) {
        this.chargerRapportDepuisServeur(this.id);
      }
    });
  }

  chargerRapportDepuisServeur(id: string) {
    this.imageService.getAnalyseById(id).subscribe((res) => {
      this.rapportIA = res.deepseek_report;
      this.anomalies = res.anomalies;
      this.commentaire = res.commentaire;
      this.image = res.image;
      this.file_number = res.file_number;
      this.cin = res.cin;
    });
  }

  televerserImage(event: any) {
    const formData = new FormData();
    formData.append('image', event.target.files[0]);

    this.imageService.uploadImage(formData).subscribe(
      (res) => {
        this.image = res.imageUrl;
        alert('Image téléversée avec succès.');
      },
      (err) => {
        console.error('Erreur de téléversement :', err);
        alert('Échec du téléversement.');
      }
    );
  }

  telechargerPDF() {
    const data = document.getElementById('pdf-content');
    if (data) {
      html2canvas(data).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('rapport_analyse.pdf');
      });
    }
  }

  sauvegarderCommentaire() {
    const data = {
      commentaire: this.commentaire,
      anomalies: this.anomalies,
    };

    this.imageService.saveReport(this.id, data).subscribe(
      () => {
        alert(' sauvegardé avec succée.');
        this.router.navigate(['/radiologue']); // <-- Redirection ici
      },
      (err) =>
        console.error('Erreur lors de la sauvegarde du commentaire :', err)
    );
  }

  confirmerDetection() {
    const data = {
      commentaire: this.commentaire,
      anomalies: this.anomalies,
      status: 'confirmé',
    };

    this.imageService.saveReport(this.id, data).subscribe(
      () => alert('Détection confirmée.'),
      (err) => console.error('Erreur lors de la confirmation :', err)
    );
  }

  enregistrerFauxPositif() {
    const data = {
      commentaire: this.commentaire,
      anomalies: this.anomalies,
      status: 'faux_positif',
    };

    this.imageService.saveReport(this.id, data).subscribe(
      () => alert('Faux positif enregistré.'),
      (err) => console.error('Erreur lors de l’enregistrement :', err)
    );
  }

  enregistrerFauxNegatif() {
    const data = {
      commentaire: this.commentaire,
      anomalies: this.anomalies,
      status: 'faux_négatif',
    };

    this.imageService.saveReport(this.id, data).subscribe(
      () => alert('Faux négatif enregistré.'),
      (err) => console.error('Erreur lors de l’enregistrement :', err)
    );
  }

  modifierDetection() {
    const newAnomaly = prompt("Type d'anomalie :");
    const newProbability = prompt('Probabilité :');

    if (newAnomaly && newProbability) {
      this.anomalies.push({ type: newAnomaly, probability: newProbability });
      alert('Anomalie ajoutée.');
      this.sauvegarderCommentaire();
    } else {
      alert('Tous les champs sont requis.');
    }
  }
}
