
import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../core/services/user';
import { User } from '../../models/user.interface';

@Component({
  selector: 'app-admin-users',
  imports: [DatePipe, RouterLink],
  templateUrl: './admin-users.html',
  styleUrl: './admin-users.css'
})
export class AdminUsers implements OnInit {
  private userService = inject(UserService);

  users = signal<User[]>([]);
  isLoading = signal(true);
  errorMessage = signal('');

  ngOnInit() {
    this.userService.getAllUsers().subscribe({
      next: (response) => {
        this.users.set(response.users);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set(
          error.error?.message || 'Could not load users.'
        );
        this.isLoading.set(false);
      }
    });
  }

  updateRole(user: User, event: Event) {
  const select = event.target as HTMLSelectElement;
  const newRole = select.value as User['role'];

  this.userService.updateUserRole(user._id, newRole).subscribe({
    next: () => {
      this.users.update(users =>
        users.map(u =>
          u._id === user._id ? { ...u, role: newRole } : u
        )
      );
    },
    error: (error) => {
      this.errorMessage.set(
        error.error?.message || 'Could not update user role.'
      );

      select.value = user.role;
    }
  });
}
}
