import { Component, OnInit } from '@angular/core';
import { ChartOptions, ChartData, ChartType } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import { CommonModule } from '@angular/common';
import { NavbarAdminComponent } from "../navbar-admin/navbar-admin.component";
import { DashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgChartsModule, CommonModule, NavbarAdminComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  chartOptions: ChartOptions = {
    responsive: true,
  };

  // Initialisation des données (vides)
  analysesData: ChartData<'bar'> = { labels: [], datasets: [] };
  imagesData: ChartData<'line'> = { labels: [], datasets: [] };
  usersData: ChartData<'pie'> = { labels: [], datasets: [] };
  doctorActivityData: ChartData<'bar'> = { labels: [], datasets: [] };
  radiologistActivityData: ChartData<'bar'> = { labels: [], datasets: [] };
  detectionData: ChartData<'doughnut'> = { labels: [], datasets: [] };

  analysesType: ChartType = 'bar';
  imagesType: ChartType = 'line';
  usersType: ChartType = 'pie';
  doctorActivityType: ChartType = 'bar';
  radiologistActivityType: ChartType = 'bar';
  detectionType: ChartType = 'doughnut';

  analysesLegend = true;
  imagesLegend = true;
  usersLegend = true;
  doctorActivityLegend = true;
  radiologistActivityLegend = true;
  detectionLegend = true;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getDashboardStats().subscribe(data => {
      // Remplir les données des graphiques dynamiquement
      this.analysesData = {
        labels: ['Jour', 'Semaine', 'Mois'],
        datasets: [
          { data: [data.analyses.day, data.analyses.week, data.analyses.month], label: 'Analyses effectuées' }
        ]
      };

      this.imagesData = {
        labels: ['Jour', 'Semaine', 'Mois'],
        datasets: [
          { data: [data.images.day, data.images.week, data.images.month], label: 'Images traitées' }
        ]
      };

      this.usersData = {
        labels: ['Médecins', 'Radiologues'],
        datasets: [
          { data: [data.users.medecins, data.users.radiologues], label: 'Utilisateurs enregistrés' }
        ]
      };

      // Activités des médecins
      this.doctorActivityData = {
        labels: data.medecin_activities.map((item: any) => {
          if (item.type === 'ordonnances') return "Gestion d'ordonnance";
          if (item.type === 'lettres_orientation') return "Lettres d’orientation";
          return item.type;
        }),
        datasets: [
          {
            data: data.medecin_activities.map((item: any) => item.count),
            label: 'Activités des médecins'
          }
        ]
      };

      // Activités des radiologues
      this.radiologistActivityData = {
        labels: ['Téléversements d’images', 'Rapports validés', 'Rapports modifiés'],
        datasets: [
          {
            data: [
              data.radiologue_activities.televersements || 0,
              data.radiologue_activities.rapports_valides || 0,
              data.radiologue_activities.rapports_modifies || 0
            ],
            label: 'Activités des radiologues'
          }
        ]
      };

      this.detectionData = {
        labels: ['Précision IA', 'Faux positifs', 'Faux négatifs'],
        datasets: [
          {
            data: [
              data.taux_detection.precision_ia,
              data.taux_detection.faux_positifs,
              data.taux_detection.faux_negatifs
            ],
            label: 'Taux de détection (%)'
          }
        ]
      };
    });
  }
}
