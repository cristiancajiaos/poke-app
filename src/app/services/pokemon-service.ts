import { PokemonResponse, PokemonResult } from './../interfaces/pokemon-response';
import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { map, Observable } from 'rxjs';
import { Pokemon } from '../interfaces/pokemon';

@Service()
export class PokemonService {

  private http = inject(HttpClient);

  private environment = environment;

  getPokemon(offset: string, limit: string): Observable<PokemonResult[]> {
    return this.http.get<PokemonResponse>(`${environment.baseUrl}/pokemon`, {
      params: {
        offset: offset,
        limit: limit
      }
    }).pipe(
      map((res) => res.results)
    )
  }

  getPokemonById(id: string): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${environment.baseUrl}/pokemon/${id}`);
  }
}
