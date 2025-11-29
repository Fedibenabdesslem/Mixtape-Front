import { Component, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
declare var $: any;

@Component({
  selector: 'app-root',
  standalone: true, // ✅ obligatoire pour les composants standalone
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit {
  title = 'mixtape';

  ngAfterViewInit() {
    // Initialise les fonctions du header après le rendu complet
    const win = window as any;
    if (typeof win.setHeader === 'function') {
      win.setHeader();
    }
  }
}
