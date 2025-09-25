import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  isAuthenticated(): boolean {
    if (sessionStorage.getItem('user') === null) {
      return false;
    }
    else if (JSON.parse(sessionStorage.getItem('user')!).role !== 'admin') {
      return false;
    }
    return true;
  }
}
