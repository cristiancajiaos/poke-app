import { Component, inject, signal } from '@angular/core';
import { PokemonService } from '../../../services/pokemon-service';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { Loading } from '../../../shared/loading/loading';
import { SinglePokemon } from './single-pokemon/single-pokemon';
import { ActivatedRoute, Router } from '@angular/router';
import { map, tap } from 'rxjs';
import { PaginationService } from '../../../shared/pagination/pagination-service';
import { Pagination } from '../../../shared/pagination/pagination';

@Component({
  selector: 'app-pokemons-page',
  imports: [Loading, SinglePokemon, Pagination],
  templateUrl: './pokemons-page.html',
  styleUrl: './pokemons-page.css',
})
export class PokemonsPage {
  private pokemonService = inject(PokemonService);
  private activatedRoute = inject(ActivatedRoute);

  paginationService = inject(PaginationService);

  private router = inject(Router);

  offset = signal(0);
  limit = signal(20);

  pokemonResource = rxResource({
    params: () => ({
      offset: this.paginationService.currentPage()! - 1,
      limit: this.limit().toString(),
    }),
    stream: (req) => {
      return this.pokemonService.getPokemon((req.params.offset! * 20).toString(), req.params.limit);
    },
  });

  foo = toSignal(
    this.activatedRoute.queryParamMap.pipe(
      map((params) => params.get('page')),
      tap((params) => {
        if (params?.includes('0')) {
          this.router.navigateByUrl('/pokemon?page=1');
        }
      }),
    ),
  );

  previousPage(event: boolean): void {
    this.router.navigateByUrl(`/pokemon?page=${this.paginationService.currentPage()! - 1}`);
  }

  nextPage(event: boolean): void {
    this.router.navigateByUrl(`/pokemon?page=${this.paginationService.currentPage()! + 1}`);
  }
}
