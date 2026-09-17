import {
  Component,
  inject,
  OnInit,
  signal
} from '@angular/core';

import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { RescueCaseService } from '../../core/services/rescue-case';
import { UserService } from '../../core/services/user';

@Component({
  selector: 'app-rescue-cases',
  imports: [FormsModule],
  templateUrl: './rescue-cases.html',
  styleUrl: './rescue-cases.css'
})
export class RescueCases implements OnInit {
  private rescueCaseService = inject(RescueCaseService);
  private userService = inject(UserService);

  rescueCases = signal<any[]>([]);
  isLoading = signal(true);
  isSubmitting = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  isRescueOrganization = signal(false);

  rescueCase = {
    animalName: '',
    animalType: '',
    location: '',
    description: '',
    rescueStatus: 'reported',
    organizationName: ''
  };

  ngOnInit(): void {
    this.userService.getProfile().subscribe({
      next: (response) => {
        this.isRescueOrganization.set(
          response.user?.role === 'rescueOrganization'
        );

        this.loadRescueCases();
      },
      error: () => {
        this.loadRescueCases();
      }
    });
  }

  loadRescueCases(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.rescueCaseService.getRescueCases().subscribe({
      next: (data) => {
        console.log('Rescue cases:', data);
        this.rescueCases.set(data);
        this.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        console.error('Rescue cases error:', error);
        this.errorMessage.set(
          error.error?.message || 'Could not load rescue cases.'
        );
        this.isLoading.set(false);
      }
    });
  }

  createRescueCase(): void {
    this.errorMessage.set('');
    this.successMessage.set('');
    this.isSubmitting.set(true);

    this.rescueCaseService.createRescueCase(this.rescueCase).subscribe({
      next: (data) => {
        console.log('Create rescue case success:', data);

        this.successMessage.set('Rescue case created successfully.');
        this.isSubmitting.set(false);

        this.rescueCase = {
          animalName: '',
          animalType: '',
          location: '',
          description: '',
          rescueStatus: 'reported',
          organizationName: ''
        };

        this.loadRescueCases();
      },
      error: (error: HttpErrorResponse) => {
        console.error('Create rescue case error:', error);

        this.errorMessage.set(
          error.error?.message || 'Could not create rescue case.'
        );

        this.isSubmitting.set(false);
      }
    });
  }

  deleteRescueCase(caseId: string): void {
    const confirmed = confirm(
      'Are you sure you want to delete this rescue case?'
    );

    if (!confirmed) return;

    this.errorMessage.set('');
    this.successMessage.set('');

    this.rescueCaseService.deleteRescueCase(caseId).subscribe({
      next: () => {
        this.successMessage.set('Rescue case deleted successfully.');
        this.loadRescueCases();
      },
      error: (error) => {
        console.error('Delete rescue case error:', error);
        this.errorMessage.set(
          error.error?.message || 'Could not delete rescue case.'
        );
      }
    });
  }
}