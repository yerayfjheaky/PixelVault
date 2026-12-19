import { Component } from '@angular/core';

@Component({
  selector: 'app-inicio',
  standalone: true,
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css'],
})
export class InicioComponent {
  readonly games = [
    { title: 'Echoes of Aster', genre: 'Aventura y misterio', price: '19,99 €', cover: 'aster' },
    { title: 'Frostline Protocol', genre: 'Supervivencia', price: '29,99 €', cover: 'frostline' },
    { title: 'Neon Rift', genre: 'Carreras futuristas', price: '24,99 €', cover: 'rift' },
    { title: 'Ironwood', genre: 'Fantasía y exploración', price: '34,99 €', cover: 'ironwood' },
    { title: 'Solar Drift', genre: 'Exploración espacial', price: '39,99 €', cover: 'solar' },
  ];
}
