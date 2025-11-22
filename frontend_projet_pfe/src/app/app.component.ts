import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {  HTTP_INTERCEPTORS } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet ],
  providers: [
   
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend_projet_pfe';
}
