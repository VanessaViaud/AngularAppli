import { Component, inject, signal } from '@angular/core';
import { User } from '../../models/user';
import { UserService } from '../../services/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  users = signal<User[]>([]);
  router = inject(Router);

  private userService: UserService = inject(UserService);

  email: string = '';
  password: string = '';

  saveEmail(email: string) {
    this.email = email;
  }
  savePassword(password: string) {
    this.password = password;
  }

  onSubmit(email: string, password: string) {
    this.users.set(this.userService.getAllUsers());
    const user = this.users().find((u) => u.email === email && u.password === password);
    if (!user) {
      alert('Password or email incorrect');
      return;
    }

    const newUser: User = new User(email, password);
    sessionStorage.setItem('user', JSON.stringify(newUser));
    alert('Login successful, wonderful !!!');
    this.router.navigate(['/profile']);  
}


}
