import { Injectable, Signal } from '@angular/core';
import { httpResource, HttpResourceRef} from '@angular/common/http';
import { PokeList } from '../models/poke-list.model';
import { Pokemon } from '../models/pokemon.model';
@Injectable({
  providedIn: 'root'
})
export class PokeServiceService {

  readonly #pokeUrl = 'https://pokeapi.co/api/v2/';
  getPokeList(): HttpResourceRef<PokeList | undefined>{
    return httpResource<PokeList>(()=>`${this.#pokeUrl}/pokemon?limit=151`)
  }

  getPokemon(name: Signal<string>):HttpResourceRef<Pokemon | undefined>{
    return httpResource<Pokemon>(()=>`${this.#pokeUrl}/pokemon/${name()}`);
  }
 
}
