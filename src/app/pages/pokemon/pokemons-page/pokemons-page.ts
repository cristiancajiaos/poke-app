import { Component, inject,signal } from '@angular/core';
import { PokemonService } from '../../../services/pokemon-service';
import { rxResource } from '@angular/core/rxjs-interop';
import { JsonPipe, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Loading } from '../../../shared/loading/loading';
import { SinglePokemon } from './single-pokemon/single-pokemon';

@Component({
  selector: 'app-pokemons-page',
  imports: [JsonPipe, TitleCasePipe, RouterLink, Loading, SinglePokemon],
  templateUrl: './pokemons-page.html',
  styleUrl: './pokemons-page.css',
})
export class PokemonsPage {

  private pokemonService = inject(PokemonService);

  offset = signal(0);
  limit = signal(20);

  pokemonResource = rxResource({
    params: () => ({
      offset: this.offset().toString(),
      limit: this.limit().toString()
    }),
    stream: (req) => {
      return this.pokemonService.getPokemon(req.params.offset, req.params.limit)
    }
  })
}
