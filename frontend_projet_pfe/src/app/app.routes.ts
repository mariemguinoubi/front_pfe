import { Routes } from '@angular/router';
import { UserComponent } from './user/user.component';
import { SignInComponent } from './sign-in/sign-in.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { UserListComponent } from './user-list/user-list.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProfileComponent } from './profile/profile.component';
import { NotificationsComponent } from './notifications/notifications.component';
import { NavbarAdminComponent } from './navbar-admin/navbar-admin.component';
import { NavradioComponent } from './navradio/navradio.component';
import { HomeComponent } from './home/home.component';
import { NavmedecinComponent } from './navmedecin/navmedecin.component';
import { MedecinComponent } from './medecin/medecin.component';
import { PatientFormComponent } from './patient-form/patient-form.component';
import { PatientProfileComponent } from './patient-profile/patient-profile.component';
import { RapportMedicalComponent } from './rapport-medical/rapport-medical.component';
import { ImageUploadComponent } from './image-upload/image-upload.component';
import { HistoriqueRapportComponent } from './historique-rapport/historique-rapport.component';
import { ChatComponent } from './chat/chat.component';
import { RadiologueComponent } from './radiologue/radiologue.component';
import { AnalyseReportComponent } from './analyse-report/analyse-report.component';
import { DetailAnalyseComponent } from './detail-analyse/detail-analyse.component';
import { FinishedAnalysisNotificationsComponent } from './pages/finished-analysis-notifications/finished-analysis-notifications.component';
import { ProfileMedecinComponent } from './profile-medecin/profile-medecin.component'; 
import { ProfileAdminComponent} from './profile-admin/profile-admin.component';
import { ArchiveAdminComponent } from './archive-admin/archive-admin.component';
import { DetailAdminComponent } from './detail-admin/detail-admin.component';



export const routes: Routes = [
    { path: 'home', component: HomeComponent},
    { path: 'user', component: UserComponent },
  
    { path: 'sign-in', component: SignInComponent },
    { path: 'sidebar', component: SidebarComponent },
    { path: 'user-list', component: UserListComponent},
    { path: 'dashboard', component: DashboardComponent},
    { path: 'profile', component: ProfileComponent },
    { path: 'notifications', component: NotificationsComponent },
    { path: 'navbar-admin', component: NavbarAdminComponent },
    { path: 'navradio', component: NavradioComponent },
    { path: 'navmedecin', component: NavmedecinComponent },

    { path: 'medecin', component: MedecinComponent },
    { path: 'patient-form', component: PatientFormComponent },
    { path: 'patient-profile', component: PatientProfileComponent },
    { path: 'patient-profile/:file_number', component: PatientProfileComponent },
    { path: 'rapport-medical', component:RapportMedicalComponent },
    { path: 'rapport-medical/:id', component:RapportMedicalComponent },
    { path: 'image-upload', component: ImageUploadComponent},
    { path: 'historique-rapport', component:HistoriqueRapportComponent},
    { path: 'chat', component:ChatComponent},
    { path: 'radiologue', component:RadiologueComponent},
    { path: 'analyse-report', component:AnalyseReportComponent},
    { path: 'analyse-report/:file_number', component:AnalyseReportComponent},
    { path: 'notifications/analyse-terminees', component: FinishedAnalysisNotificationsComponent },
    { path: 'profile-medecin',component:ProfileMedecinComponent},
    { path: 'profile-admin',component:ProfileAdminComponent},
    { path: 'archive-admin',component: ArchiveAdminComponent},


    {
        path: 'analyse/:id',
        component: DetailAnalyseComponent
      },
   
{ path: 'patient-profile/:file_number', component: PatientProfileComponent },





    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: '**', redirectTo: '/home' },

];
