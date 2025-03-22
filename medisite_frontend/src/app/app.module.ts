import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';

// Composants
import { AppComponent } from './app.component';
import { UserComponent } from './user/user.component';
import { SignInComponent } from './sign-in/sign-in.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { ProfileComponent } from './profile/profile.component';
import { NavbarComponent } from './navbar/navbar.component';
import { AdminSidebarComponent } from './admin-sidebar/admin-sidebar.component';
import { UserListComponent } from './user-list/user-list.component';
import { DashboardComponent } from './dashboard/dashboard.component';

// Angular Material Modules
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// Angular Calendar Module
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';

@NgModule({
  declarations: [
    AppComponent,
    UserComponent,
    SignInComponent,
    SidebarComponent,
    ProfileComponent,
    NavbarComponent,
    AdminSidebarComponent,
    UserListComponent,
    DashboardComponent,  // Composant Dashboard
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    MatTableModule,
    MatIconModule,
    MatSnackBarModule,
    MatCardModule,
    BrowserAnimationsModule,
    // Configuration du CalendarModule avec date-fns
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory // Utilisation de date-fns
    }),
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule { }
