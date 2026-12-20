import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';
import { HeaderComponent } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import { PortfolioComponent } from './components/portfolio/portfolio';
import { ProcessComponent } from './components/process/process';
import { ServicesComponent } from './components/services/services';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeaderComponent,
    HeroComponent,
    ServicesComponent,
    ProcessComponent,
    PortfolioComponent,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
