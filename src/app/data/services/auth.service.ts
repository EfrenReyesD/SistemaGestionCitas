import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { User, LoginCredentials, AuthResponse } from '../models/user.interface';
import { MOCK_USERS } from '../mock/data.mock';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'currentUser';
  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    // Verificar si hay un usuario guardado al inicializar
    const savedUser = this.getUserFromStorage();
    if (savedUser) {
      this.currentUserSubject.next(savedUser);
    }
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    return of(MOCK_USERS).pipe(
      delay(800), // Simular delay de red
      map(users => {
        const user = users.find(u => 
          u.username === credentials.username && 
          u.password === credentials.password &&
          u.isActive
        );

        if (user) {
          const userWithoutPassword = { ...user };
          delete (userWithoutPassword as any).password;
          
          this.setUserInStorage(userWithoutPassword);
          this.currentUserSubject.next(userWithoutPassword);
          
          return {
            success: true,
            user: userWithoutPassword,
            token: this.generateMockToken(user.id),
            message: 'Login exitoso'
          };
        } else {
          return {
            success: false,
            message: 'Usuario o contraseña incorrectos'
          };
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem('authToken');
    this.currentUserSubject.next(null);
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getUserRole(): string | null {
    const user = this.getCurrentUser();
    return user ? user.role : null;
  }

  private getUserFromStorage(): User | null {
    try {
      const userJson = localStorage.getItem(this.STORAGE_KEY);
      return userJson ? JSON.parse(userJson) : null;
    } catch {
      return null;
    }
  }

  private setUserInStorage(user: Omit<User, 'password'>): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
  }

  private generateMockToken(userId: string): string {
    const token = `mock_token_${userId}_${Date.now()}`;
    localStorage.setItem('authToken', token);
    return token;
  }
}