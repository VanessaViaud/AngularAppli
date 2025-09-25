import { Component, inject, signal } from '@angular/core';
import { User } from '../../models/user';
import { UserService } from '../../services/user';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  users = signal<User[]>([]);

  private userService: UserService = inject(UserService);
  private router: Router = inject(Router);

  email: string = '';
  password: string = '';
  role: 'user' | 'admin' = 'user';

  onSubmit(email: string, password: string ) {
    const newUser: User = { email, password, role: 'user' };
    localStorage.setItem('user', JSON.stringify(newUser));
    this.userService.addUser(newUser);
    this.router.navigate(['/profile']);
  }
}
