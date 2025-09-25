import { Component, inject } from '@angular/core';
import {  SuperheroApiService } from '../../services/superhero-api';
import { Superhero } from '../../models/superhero-api';

@Component({
  selector: 'app-heroes',
  imports: [],
  templateUrl: './heroes.html',
  styleUrl: './heroes.css',
})
export class Heroes {
  heroes: Superhero[] = [];

  private readonly superHeroApi: SuperheroApiService = inject(SuperheroApiService);

  ngOnInit() {
    this.superHeroApi.getHeroes().subscribe({
      next: (hero) => {
        this.heroes = Array.isArray(hero) ? hero : [hero];
      },
      error: (error) => alert('Error fetching heroes:'),
    });
  }
}
