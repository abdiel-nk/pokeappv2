import { Component, input } from '@angular/core';
import { PokeResult } from '../../core/models/poke-result.model';
import { NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { PokeImgPipe } from './poke-img.pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'poke-card',
  standalone: true,
  imports: [TitleCasePipe, PokeImgPipe, NgOptimizedImage, RouterLink],
  template: `
    <a class="poke-card" [routerLink]="pokeResult().name">
      <img 
        [ngSrc]="pokeResult().url| pokeImg"
        [alt]="pokeResult().name"
        width="120"
        height="120"
        >
        <p>{{pokeResult().name | titlecase}}</p>

      </a>
  `,
  styleUrl: './card.component.css',
})
export class CardComponent {
  readonly pokeResult = input.required<PokeResult>();
}
