import { Routes } from "@angular/router";
import { Heroes } from "./heroes";
import { Hero } from "../hero/hero";

export const HEROES_ROUTES: Routes = [
  { path: 'heroes', component: Heroes },
  { path: 'heroes/id/:id.json', component: Hero },
];
