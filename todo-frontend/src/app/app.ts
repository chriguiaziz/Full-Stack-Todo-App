// Composant racine : la barre de navigation + la zone où le routeur affiche la page
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeadBar } from './components/head-bar/head-bar';

@Component({
  imports: [HeadBar, RouterOutlet],   // composants utilisés dans app.html
  selector: 'app-root',               // balise <app-root> de index.html
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('todo-frontend');
}
