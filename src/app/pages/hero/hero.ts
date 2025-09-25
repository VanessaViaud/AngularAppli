import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-heroe',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  heroId!: number;
  private readonly route: ActivatedRoute = inject(ActivatedRoute);

  ngOnInit() {
    this.heroId = this.route.snapshot.params['id'];
  }
}
