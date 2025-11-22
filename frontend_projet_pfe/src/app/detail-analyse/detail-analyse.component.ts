import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ImageService } from '../../services/image.service';
import { CommonModule } from '@angular/common';
import { NavradioComponent } from "../navradio/navradio.component";
import { NavbarAdminComponent } from "../navbar-admin/navbar-admin.component";
@Component({
  imports: [CommonModule, NavradioComponent, NavbarAdminComponent],
  selector: 'app-detail-analyse',
  templateUrl: './detail-analyse.component.html',
  styleUrls: ['./detail-analyse.component.css']
})
export class DetailAnalyseComponent implements OnInit {
  analyse: any;
  error: string | null = null; // Variable pour l'erreur

  constructor(
    private route: ActivatedRoute,
    private imageService: ImageService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.imageService.getAnalyseById(id).subscribe({
        next: (data) => {
          this.analyse = data;
          this.error = null; // Réinitialise l'erreur si la récupération est réussie
        },
        error: (err) => {
          this.error = "Erreur lors de la récupération de l'analyse."; // Affiche un message d'erreur
          console.error("Erreur lors de la récupération de l'analyse :", err);
        }
      });
    }
  }
}
