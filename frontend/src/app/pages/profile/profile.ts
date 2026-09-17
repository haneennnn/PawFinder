import { Component, inject, OnInit, signal } from '@angular/core';
import { UserService } from '../../core/services/user';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {

  private userService = inject(UserService);

  user = signal<any>(null);
  errorMessage = signal('');
  isLoading = signal(true);

  ngOnInit() {
    console.log('Profile page started');

    this.userService.getProfile().subscribe({
      next: (response) => {
        console.log('Profile success:', response);

        this.user.set(response.user);
        this.isLoading.set(false);
      },

      error: (error) => {
        console.error('Profile error:', error);

        this.errorMessage.set(
          error.error?.message || 'Could not load profile.'
        );

        this.isLoading.set(false);
      }
    });
  }
}