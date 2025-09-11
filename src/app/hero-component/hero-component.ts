import { Component } from '@angular/core';
import { ConnexionComponent } from '../connexion-component/connexion-component';
import { SignUpComponent } from '../sign-up-component/sign-up-component';

@Component({
  selector: 'app-hero-component',
  imports: [ConnexionComponent, SignUpComponent],
  templateUrl: './hero-component.html',
  styleUrl: './hero-component.scss',
})
export class HeroComponent {}
