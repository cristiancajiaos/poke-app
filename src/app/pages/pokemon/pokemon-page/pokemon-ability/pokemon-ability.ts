import { Component, input } from '@angular/core';
import { Ability } from '../../../../interfaces/pokemon';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-pokemon-ability',
  imports: [JsonPipe],
  templateUrl: './pokemon-ability.html',
  styleUrl: './pokemon-ability.css',
})
export class PokemonAbility {

  ability = input.required<Ability>();
}
