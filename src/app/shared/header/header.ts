import { Component, computed, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user';
import { User } from '../../models/user';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  
  isLoggedIn = computed(() => sessionStorage.getItem('user') !== null);

  constructor(private readonly userService: UserService, private readonly router: Router) {}

  logout() {
    this.userService.logout();
    this.router.navigate(['/login']);
  }
  isAdmin() {
    return this.userService.isAdmin();
}
}
