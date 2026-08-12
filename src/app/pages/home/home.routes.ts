import { Routes } from "@angular/router";
import { Home } from "./home";

export const homeRoutes: Routes = [
  {path: '', component: Home, pathMatch: 'full'}
];

export default homeRoutes
