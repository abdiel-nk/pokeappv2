import { Component, inject } from '@angular/core';
import { PokeServiceService } from '../core/services/poke.service.service';
import { CardComponent } from './card/card.component';

@Component({
    standalone: true,
    selector: 'poke-list',
    imports: [CardComponent],
    template: `
    
      <h1 class="title">My Pokemon List</h1>
      <div class="poke-container">
        @if(pokeListResource.isLoading()){
          <p>Loading...</p>
        }@else if(pokeListResource.error()){
          <p>Error Loading Pokemon</p>
        }@else {
          <div class="poke-container">
            @let pokeList = pokeListResource.value();

            @for (pokeResult of pokeList?.results; track pokeResult) {
              <poke-card [pokeResult]="pokeResult" />
            }
          </div>
        }
      </div>
  `,
    styleUrl: './list.component.css'
})
export class ListComponent {
  readonly #pokeService = inject(PokeServiceService);
  protected readonly pokeListResource = this.#pokeService.getPokeList();
}
