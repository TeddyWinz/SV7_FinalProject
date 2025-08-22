import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, of } from 'rxjs';
import { User } from '../models/user.model';

const AUTH_STORAGE_KEY = 'tech_store_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
	private readonly currentUserSubject = new BehaviorSubject<User | null>(this.loadUser());
	readonly currentUser$ = this.currentUserSubject.asObservable();

	constructor(private readonly http: HttpClient) {}

	private loadUser(): User | null {
		const saved = localStorage.getItem(AUTH_STORAGE_KEY);
		if (!saved) return null;
		try { return JSON.parse(saved) as User; } catch { return null; }
	}

	private persist(user: User | null): void {
		if (user) localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
		else localStorage.removeItem(AUTH_STORAGE_KEY);
	}

	login(username: string, password: string) {
		return this.http.get<User[]>(`api/users`).pipe(
			map(users => users.find(u => u.username === username && u.password === password) || null),
			map(user => {
				this.currentUserSubject.next(user);
				this.persist(user);
				return user;
			})
		);
	}

	register(newUser: Omit<User, 'id' | 'role'>) {
		// Mock: client-side only registration, assign id and role customer
		const user: User = { id: Date.now(), role: 'customer', ...newUser } as User;
		this.currentUserSubject.next(user);
		this.persist(user);
		return of(user);
	}

	logout(): void {
		this.currentUserSubject.next(null);
		this.persist(null);
	}

	get isLoggedIn(): boolean { return !!this.currentUserSubject.value; }
	get isAdmin(): boolean { return this.currentUserSubject.value?.role === 'admin'; }
}


