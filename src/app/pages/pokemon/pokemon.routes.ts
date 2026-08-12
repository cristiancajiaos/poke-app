import { Routes } from "@angular/router";
import { PokemonsPage } from "./pokemons-page/pokemons-page";
import { PokemonPage } from "./pokemon-page/pokemon-page";

export const pokemonRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        component: PokemonsPage
      },
      {
        path: ':id',
        component: PokemonPage
      }
    ]
  }
];

export default pokemonRoutes;
