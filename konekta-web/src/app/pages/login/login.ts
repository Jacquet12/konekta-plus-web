import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { LoginRequest } from '../../core/models/auth';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ]
})
export class LoginComponent {

  public request: LoginRequest = {
    email: '',
    password: ''
  };

  public loading = false;
  public error: string | null = null;

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  public submit(): void {
    if (!this.request.email || !this.request.password) {
      this.error = 'Preencha todos os campos';
      return;
    }

    this.loading = true;
    this.error = null;

    this.authService.login(this.request).subscribe({
      next: (response) => {
        this.authService.saveToken(response.accessToken);
        this.router.navigate(['/feed']);
      },
      error: () => {
        this.error = 'E-mail ou senha inválidos';
        this.loading = false;
      }
    });
  }
}
