import { Component, OnInit } from '@angular/core';
import { CalendarEvent } from 'angular-calendar';
import { formatDate } from 'date-fns';
import { StatisticsService } from '../statistics.service';  // Assurez-vous que le service est correctement créé

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  events: CalendarEvent[] = [];  // Liste des événements sur le calendrier
  selectedDate: string = '';  // Date sélectionnée
  stats: any = {};  // Données statistiques simulées

  constructor(private statisticsService: StatisticsService) {}

  ngOnInit(): void {
    this.loadCalendarEvents();  // Charger les événements pour le calendrier
  }

  // Simuler les événements du calendrier (ici, des anomalies)
  loadCalendarEvents(): void {
    this.events = [
      {
        start: new Date(),  // Mettre la date actuelle comme exemple
        title: 'Anomalie détectée',
        color: { primary: '#1e90ff', secondary: '#D1E8FF' },
        meta: { dayStats: 'Cliquez pour voir les statistiques du jour' }
      },
      {
        start: new Date(2025, 2, 25),  // Exemple pour une autre date
        title: 'Anomalie détectée',
        color: { primary: '#ff6347', secondary: '#FF7F7F' },
        meta: { dayStats: 'Cliquez pour voir les statistiques du jour' }
      },
      // Vous pouvez ajouter d'autres dates ici
    ];
  }

  // Cette fonction est appelée lorsque l'utilisateur clique sur une date
  onDateClick(event: { day: any; sourceEvent: MouseEvent | KeyboardEvent }): void {
    const clickedDate = event.day.date;  // Accéder à la date via event.day.date
    console.log('Date cliquée:', clickedDate);  // Vérifiez si c'est bien un objet Date
    this.selectedDate = formatDate(clickedDate, 'yyyy-MM-dd');  // Formater la date au format souhaité
    this.loadStatisticsForDate(this.selectedDate);  // Charger les statistiques pour cette date
  }

  // Simuler le chargement des statistiques
  loadStatisticsForDate(date: string): void {
    // Ici, on appelle le service pour obtenir des données simulées
    this.stats = this.statisticsService.getSimulatedStatistics(date);  // Service qui renvoie les données
  }
}
