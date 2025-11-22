import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavradioComponent } from "../navradio/navradio.component";
import { ImageService } from '../../services/image.service';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatRippleModule } from '@angular/material/core';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-historique-rapport',
  standalone: true,
  imports: [
    CommonModule, RouterModule, NavradioComponent, FormsModule,
    MatTableModule, MatButtonModule, MatIconModule, MatRippleModule, MatSortModule
  ],
  templateUrl: './historique-rapport.component.html',
  styleUrls: ['./historique-rapport.component.css']
})
export class HistoriqueRapportComponent implements OnInit {
  displayedColumns: string[] = ['file_number','cin', 'type_analysis', 'image_date', 'image', 'actions'];
  dataSource = new MatTableDataSource<any>();
  analyses: any[] = [];  searchInput: string = '';
  searchDate: string = '';
  filterType: string = '';

  constructor(
    private router: Router,
    private imageService: ImageService
  ) {}
  
  selectedImageUrl: string | null = null;

  openImageModal(imageId: string) {
    this.selectedImageUrl = `http://localhost:8000/api/image/${imageId}/`;
    console.log('Image URL:', this.selectedImageUrl);
  }
  
  closeImageModal() {
    this.selectedImageUrl = null;
  }
  
  ngOnInit(): void {
    this.chargerRapports();
  }

  chargerRapports() {
    this.imageService.getAllAnalyses().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.applyFilter();
      },
      error: (err) => {
        console.error('Erreur lors du chargement des rapports :', err);
      }
    });
  }

  applyFilter() {
    const searchInput = this.searchInput.toLowerCase();
    const searchDate = this.searchDate;
    const filterType = this.filterType;

    this.dataSource.filterPredicate = (data: any) => {
      const matchesSearchInput =
        data.cin?.toLowerCase().includes(searchInput) ||
        data.file_number?.toLowerCase().includes(searchInput) ||
        data.type_analysis?.toLowerCase().includes(searchInput);

      const matchesSearchDate = searchDate ? data.image_date?.includes(searchDate) : true;
      const matchesFilterType = filterType ? data.type_analysis === filterType : true;

      return matchesSearchInput && matchesSearchDate && matchesFilterType;
    };

    // Applique le filtre sans changer la clé
    this.dataSource.filter = searchInput;
  }
  voirRapport(rapport: any) {
  const analysisId = rapport._id || rapport.id;

  if (!analysisId) {
    console.error("ID d’analyse introuvable :", rapport);
    return;
  }

  console.log("Naviguer vers le rapport avec l'ID :", analysisId);

  this.imageService.getAnalyseById(analysisId).subscribe({
    next: (data) => {
      console.log("Analyse récupérée avec succès :", data);

      // Vérifie si deepseek_report est présent
      if (!data.deepseek_report) {
        console.warn("Le champ 'deepseek_report' est manquant dans les données :", data);
      }

      // Navigue vers la page du rapport avec tous les détails nécessaires
      this.router.navigate(['/analyse-report'], {
        queryParams: {
          deepseek_report: JSON.stringify(data.deepseek_report),  // <<-- Ajouté ici
          report: data.rapportIA,
          imageSrc: data.imageSrc,
          file_number: data.file_number,
          cin: data.cin,
          anomalies: JSON.stringify(data.anomalies),
          commentaire: data.commentaire
        }
      });
    },
    error: (err) => {
      console.error('Erreur lors de la récupération de l’analyse :', err);
    }
  });
}

  voirDetail(rapport: any) {
  const analysisId = rapport._id || rapport.id;

  if (!analysisId) {
    console.error("ID d’analyse introuvable :", rapport);
    return;
  }

  console.log('Naviguer vers les détails de l’analyse avec ID :', analysisId);

  // Naviguer vers la page de détail avec l'ID
  this.router.navigate(['/analyse', analysisId]);
}

  
} 