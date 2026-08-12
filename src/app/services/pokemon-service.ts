import { PokemonResponse, PokemonResult } from './../interfaces/pokemon-response';
import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { delay, map, Observable, of, tap } from 'rxjs';
import { Pokemon } from '../interfaces/pokemon';

@Service()
export class PokemonService {

  private http = inject(HttpClient);

  private environment = environment;

  private cacheResult = new Map<string, PokemonResult[]>();

  getPokemon(offset: string, limit: string): Observable<PokemonResult[]> {
    if (this.cacheResult.get(`${offset}-${limit}`)) {
      return of(this.cacheResult.get(`${offset}-${limit}`)!);
    }

    return this.http.get<PokemonResponse>(`${environment.baseUrl}/pokemon`, {
      params: {
        offset: offset,
        limit: limit
      }
    }).pipe(
      delay(3000),
      map((res) => res.results),
      tap((res) => this.cacheResult.set(`${offset}-${limit}`,res))
    )
  }

  getPokemonById(id: string): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${environment.baseUrl}/pokemon/${id}`);
  }
}
