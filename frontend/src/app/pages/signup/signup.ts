import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-signup',
  imports: [FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  private authService = inject(AuthService);
  private router = inject(Router);

  user = {
    name: '',
    email: '',
    password: '',
    phone: ''
  };

  message = '';
  errorMessage = '';
  isLoading = false;

  signup() {
    this.message = '';
    this.errorMessage = '';
    this.isLoading = true;

    this.authService.signup(this.user).subscribe({
      next: (response) => {
        this.message = response.message || 'Account created successfully.';
        this.isLoading = false;

        this.router.navigate(['/']);
      },

      error: (error) => {
        console.log('Signup error:', error);

        this.errorMessage =
          error.error?.message || 'Something went wrong. Please try again.';

        this.isLoading = false;
      }
    });
  }
}