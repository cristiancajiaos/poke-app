import { Component, input } from '@angular/core';
import { Ability } from '../../../../interfaces/pokemon';

@Component({
  selector: 'app-pokemon-ability',
  imports: [],
  templateUrl: './pokemon-ability.html',
  styleUrl: './pokemon-ability.css',
})
export class PokemonAbility {

  ability = input.required<Ability>();
}
