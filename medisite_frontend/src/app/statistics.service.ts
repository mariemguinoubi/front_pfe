import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StatisticsService {

  constructor() { }

  // Exemple de méthode qui retourne des statistiques simulées pour une date donnée
  getSimulatedStatistics(date: string): any {
    // Vous pouvez personnaliser les données renvoyées en fonction de la date
    return {
      date: date,
      numberOfUsers: Math.floor(Math.random() * 100),  // Nombre d'utilisateurs simulés
      validatedReports: Math.floor(Math.random() * 50),  // Nombre de rapports validés simulés
      numberOfImages: Math.floor(Math.random() * 200),  // Nombre d'images simulées
      numberOfRadiologists: Math.floor(Math.random() * 20)  // Nombre de radiologues simulés
    };
  }
}
