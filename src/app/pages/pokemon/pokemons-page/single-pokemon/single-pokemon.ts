import { Component, input } from '@angular/core';
import { PokemonResult } from '../../../../interfaces/pokemon-response';
import { RouterLink } from '@angular/router';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-single-pokemon',
  imports: [RouterLink, TitleCasePipe],
  templateUrl: './single-pokemon.html',
  styleUrl: './single-pokemon.css',
})
export class SinglePokemon {

  pokemon = input.required<PokemonResult>();
}
