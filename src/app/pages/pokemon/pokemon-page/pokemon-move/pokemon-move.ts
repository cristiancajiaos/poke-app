import { Component, input } from '@angular/core';
import { Move } from '../../../../interfaces/pokemon';

@Component({
  selector: 'app-pokemon-move',
  imports: [],
  templateUrl: './pokemon-move.html',
  styleUrl: './pokemon-move.css',
})
export class PokemonMove {

  move = input.required<Move>();
}
