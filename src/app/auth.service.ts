import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  login(usuario: string, senha: string): boolean {
    if (usuario === 'admin' && senha === '123') {
      if (typeof window !== 'undefined') {
        localStorage.setItem('isLoggedIn', 'true');
      }
      return true;
    }
    return false;
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('isLoggedIn');
    }
  }

  isLoggedIn(): boolean {
    if (typeof window === 'undefined') {
      return false; //
    }
    return localStorage.getItem('isLoggedIn') === 'true';
  }
}
