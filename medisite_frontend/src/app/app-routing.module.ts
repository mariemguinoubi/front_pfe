import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignInComponent } from './sign-in/sign-in.component';
import { UserComponent } from './user/user.component';
import { ProfileComponent } from './profile/profile.component';
import { SidebarComponent} from './sidebar/sidebar.component';
import { UserListComponent} from './user-list/user-list.component';
import { AdminSidebarComponent } from './admin-sidebar/admin-sidebar.component';
import { DashboardComponent } from './dashboard/dashboard.component';

const routes: Routes = [
  {path:'user', component:UserComponent},
  {path:'sign-in', component:SignInComponent},
  {path:'profile',component:ProfileComponent},
  {path:'sidebar',component:SidebarComponent},
  {path:'user-list',component:UserListComponent},
  {path:'admin-sidebar',component:AdminSidebarComponent},
  {path:'dashboard',component:DashboardComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
