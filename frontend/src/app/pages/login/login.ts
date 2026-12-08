import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  credentials = {
    email: '',
    password: ''
  };

  message = '';
  errorMessage = '';
  isLoading = false;

  login(): void {
    this.message = '';
    this.errorMessage = '';
    this.isLoading = true;

    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        this.message = response.message || 'Login successful!';
        this.isLoading = false;

        const role = this.authService.getRole();

        if (role === 'admin') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/']);
        }
      },

      error: (error) => {
        this.errorMessage =
          error.error?.message || 'Login failed. Please try again.';
        this.isLoading = false;
      }
    });
  }
}