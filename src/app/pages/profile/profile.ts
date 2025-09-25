import { Component } from '@angular/core';
import { User } from '../../models/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  user: User | null = null;

  constructor(private router: Router) {}

  ngOnInit() {
    
    const userData = sessionStorage.getItem('user');
    if (userData) {
      this.user = JSON.parse(userData);
    }

    if (!this.user) {
     
      this.router.navigate(['/login']); 
    }
  }
}
