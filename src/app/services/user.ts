import { inject, Injectable, signal } from '@angular/core';
import { User } from '../models/user';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private users = signal<User[]>(this.loadUsersFromStorage());
  router = inject(Router);

  private loadUsersFromStorage(): User[] {
    const data = localStorage.getItem('users');
    return data
      ? JSON.parse(data)
      : [
          { email: 'vv@email.com', password: '1234' , role: 'admin'},
          { email: 'other@email.com', password: 'abcd' , role: 'user'},
        ];
  }

  private saveUsersToStorage(users: User[]) {
    localStorage.setItem('users', JSON.stringify(users));
  }

  getAllUsers() {
    return this.users();
  }

  getUserByEmail(email: string): User | undefined {
    return this.users().find((user) => user.email === email);
  }

  addUser(newUser: User) {
    const currentUsers = this.users();
    const updatedUsers = [...currentUsers, newUser];
    this.users.set(updatedUsers);

    this.saveUsersToStorage(updatedUsers);
  }

  logout() {
    sessionStorage.removeItem('user');
    this.router.navigate(['/home']);
  }

  isAdmin(): boolean {
    const userJson = sessionStorage.getItem('user');
    if (userJson) {
      const user: User = JSON.parse(userJson);
      if (user.role === 'admin') {
        return true;
      }
      return false;
    }
    return false;
}}