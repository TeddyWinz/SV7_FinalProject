import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: false,
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss'
})
export class AuthComponent {
  username = '';
  password = '';
  user$: Observable<User | null>;

  constructor(private readonly auth: AuthService) {
    this.user$ = this.auth.currentUser$;
  }

  login(): void {
    this.auth.login(this.username, this.password).subscribe();
  }
}
