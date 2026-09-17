import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-signup',
  imports: [FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {

  private authService = inject(AuthService);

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
  console.log('Signup started');
  console.log('User data:', this.user);

  this.message = '';
  this.errorMessage = '';
  this.isLoading = true;

  this.authService.signup(this.user).subscribe({
    next: (response) => {
      console.log('Signup success:', response);

      this.message = response.message || 'Account created successfully.';
      this.isLoading = false;

      this.user = {
        name: '',
        email: '',
        password: '',
        phone: ''
      };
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