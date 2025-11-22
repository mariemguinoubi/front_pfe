import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ImageService } from '../../services/image.service';
import { Router } from '@angular/router';
import { NavradioComponent } from '../navradio/navradio.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-image-upload',
  standalone: true,
  templateUrl: './image-upload.component.html',
  styleUrls: ['./image-upload.component.css'],
  imports: [FormsModule, CommonModule, NavradioComponent],
})
export class ImageUploadComponent implements OnInit {
  fileNumber: string = '';
  cin: string = '';
  imageDate: string = '';
  typeAnalysis: string = '';
  selectedFile: File | null = null;
  fileTouched: boolean = false;
  report: string | null = null;
  isLoading: boolean = false;

  // 🔹 Champs ajoutés
  nom: string = '';
  age: number | null = null;

  constructor(
    private imageService: ImageService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.fileNumber = params['file_number'] || '';
      this.cin = params['cin'] || '';
      this.nom = params['nom'] || '';
      this.age = params['age'] ? Number(params['age']) : null;
      this.typeAnalysis=params['type_analysis']||'';
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    this.fileTouched = true;
  }

  analyzeImage() {
    const cinStr = this.cin.trim();
    const numeroStr = this.fileNumber.trim();
    const nomStr = this.nom.trim();

    if (!numeroStr || !cinStr || !this.imageDate || !this.typeAnalysis || !this.selectedFile || !nomStr || this.age == null) {
      alert('❌ Veuillez remplir tous les champs obligatoires et télécharger une image.');
      return;
    }

    if (!/^\d{8}$/.test(cinStr)) {
      alert('❌ Le CIN doit contenir exactement 8 chiffres.');
      return;
    }

    if (!/^\d{1,4}$/.test(numeroStr)) {
      alert('❌ Le numéro du dossier doit contenir jusqu\'à 4 chiffres.');
      return;
    }

    if (this.age <= 0 || isNaN(this.age)) {
      alert('❌ L\'âge doit être un nombre valide supérieur à 0.');
      return;
    }

    if (!/^[A-Za-zÀ-ÿ\s'-]{2,}$/.test(nomStr)) {
      alert('❌ Le nom doit contenir au moins 2 lettres valides.');
      return;
    }

    const formData = new FormData();
    formData.append('image', this.selectedFile, this.selectedFile.name);
    formData.append('file_number', numeroStr);
    formData.append('cin', cinStr);
    formData.append('image_date', this.imageDate);
    formData.append('type_analysis', this.typeAnalysis);
    formData.append('nom', nomStr);  // ✅ cohérent avec le backend
    formData.append('age', this.age.toString());

    this.isLoading = true;

    this.imageService.uploadImage(formData).subscribe({
      next: (response) => {
        this.isLoading = false;

        const analyseId = response.id || response._id;
        const imageUrl = response.imageUrl || '';
        const anomalies = response.anomalies || [];
        const commentaire = response.commentaire || '';
        const report = response.deepseek_report || '';

        if (!analyseId) {
          alert('❌ ID de l’analyse non reçu du serveur.');
          return;
        }

        alert(response.message || '✅ Téléchargement réussi !');

        this.router.navigate(['/analyse-report'], {
          queryParams: {
            id: analyseId,
            report: report,
            imageSrc: imageUrl,
            cin: cinStr,
            nom: nomStr,
            age: this.age,
            anomalies: JSON.stringify(anomalies),
            commentaire: commentaire
          }
        });
      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
        alert('❌ Échec du téléchargement : ' + (err.error?.error || 'Erreur inconnue.'));
      }
    });
  }
}
