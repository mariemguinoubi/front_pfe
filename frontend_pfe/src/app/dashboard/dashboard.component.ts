import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  // Définition des statistiques
  statistics = {
    totalUsers: 5000,
    validReports: 120,
    reportedAccounts: 15,
    medicalImages: 250,
    radiologists: 30,
    doctors: 100
  };

  constructor() { }

  ngOnInit(): void {
    // Logique pour récupérer les données à partir d'une API ou d'un backend
  }
}
