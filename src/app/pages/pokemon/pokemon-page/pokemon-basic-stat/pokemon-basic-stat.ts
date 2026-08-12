import { Component, input } from '@angular/core';
import { Stat } from '../../../../interfaces/pokemon';

@Component({
  selector: 'app-pokemon-basic-stat',
  imports: [],
  templateUrl: './pokemon-basic-stat.html',
  styleUrl: './pokemon-basic-stat.css',
})
export class PokemonBasicStat {

  stat = input.required<Stat>();
}
