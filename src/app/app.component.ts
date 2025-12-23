import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'poke-root',
    imports: [RouterOutlet],
    template: `
    <main class="container"></main>
    <router-outlet />
  `,
    styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'pokedex';
}
