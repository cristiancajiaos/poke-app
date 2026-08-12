import { Component, inject, signal } from '@angular/core';
import { PokemonService } from '../../../services/pokemon-service';
import { ActivatedRoute } from '@angular/router';
import { Pokemon } from '../../../interfaces/pokemon';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { I18nPluralPipe, TitleCasePipe } from '@angular/common';
import { Loading } from '../../../shared/loading/loading';
import { PokemonAbility } from './pokemon-ability/pokemon-ability';
import { PokemonMove } from './pokemon-move/pokemon-move';
import { PokemonBasicStat } from './pokemon-basic-stat/pokemon-basic-stat';

@Component({
  selector: 'app-pokemon-page',
  imports: [TitleCasePipe, Loading, PokemonAbility, I18nPluralPipe, PokemonMove, PokemonBasicStat],
  templateUrl: './pokemon-page.html',
  styleUrl: './pokemon-page.css',
})
export class PokemonPage {

  private pokemonService = inject(PokemonService);
  private activatedRoute = inject(ActivatedRoute);

  typesMap = signal({
    '=0': 'No types',
    '=1': 'Type',
    'other': 'Types'
  });

  pokemon = toSignal(
    this.activatedRoute.params.pipe(
      switchMap(({id}) => this.pokemonService.getPokemonById(id))
    )
  )
}
