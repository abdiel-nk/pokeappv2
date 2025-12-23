import { Injectable } from '@angular/core';
import { httpResource} from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class PokeServiceService {

  readonly #pokeUrl = 'GET https://pokeapi.co/api/v2/';
  getPokeList(){
    return httpResource(()=>`${this.#pokeUrl}/pokemon?limit=151`)
  }
  constructor() { }
}
