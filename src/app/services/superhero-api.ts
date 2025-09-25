import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development'; 
import { Superhero } from '../models/superhero-api';

@Injectable({
  providedIn: 'root',
})
export class SuperheroApiService {
  private readonly http: HttpClient = inject(HttpClient);

  getHeroes(): Observable<Superhero> {
    return this.http.get<Superhero>(`${environment.BASE_URL_SUPERHERO_API}/all.json`);
   
  }
}
