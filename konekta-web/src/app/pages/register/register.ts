import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { RegisterRequest } from '../../core/models/auth';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
})
export class RegisterComponent {

  public request: RegisterRequest = {
    email: '',
    password: ''
  };

  public confirmPassword = '';

  public loading = false;
  public error: string | null = null;

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  public get passwordStrength(): 'weak' | 'medium' | 'strong' {
    const password = this.request.password;

    if (!password || password.length < 8) {
      return 'weak';
    }

    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[^a-zA-Z0-9]/.test(password);

    if (hasLetter && hasNumber && hasSpecial) {
      return 'strong';
    }

    if (hasLetter && hasNumber) {
      return 'medium';
    }

    return 'weak';
  }

  public get passwordsMatch(): boolean {
    return this.request.password === this.confirmPassword;
  }

  public submit(): void {
    if (this.passwordStrength === 'weak') {
      this.error = 'A senha deve ter no mínimo 8 caracteres e conter letras e números.';
      return;
    }

    if (!this.passwordsMatch) {
      this.error = 'As senhas não conferem.';
      return;
    }

    this.loading = true;
    this.error = null;

    this.authService.register(this.request).subscribe({
      next: () => {
        this.router.navigate(['/auth/login']);
      },
      error: () => {
        this.error = 'Erro ao criar conta';
        this.loading = false;
      }
    });
  }
}
