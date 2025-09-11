import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header-component/header-component';
import { HeroComponent } from './hero-component/hero-component';
import { FooterComponent } from './footer-component/footer-component';
import { SignUpComponent } from './sign-up-component/sign-up-component';
import { DashbordComponent } from './dashbord-component/dashbord-component';
// import { LogoDGI } from './DGI-removebg-preview.png';
@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeaderComponent,
    HeroComponent,
    FooterComponent,
    SignUpComponent,
    DashbordComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('RHappDGI');
}
