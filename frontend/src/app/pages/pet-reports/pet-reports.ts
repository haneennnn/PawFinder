import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PetReportService } from '../../core/services/pet-report';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth';
@Component({
  selector: 'app-pet-reports',
  imports: [FormsModule, RouterLink],
  templateUrl: './pet-reports.html',
  styleUrl: './pet-reports.css'
})
export class PetReports {

  private authService = inject(AuthService);

  isLoggedIn = this.authService.isLoggedInSignal;

  private petReportService = inject(PetReportService);

  reports = signal<any[]>([]);
  isLoading = signal(true);
  isSubmitting = signal(false);

  errorMessage = signal('');
  successMessage = signal('');

  selectedFile: File | null = null;

  report = {
    petName: '',
    animalType: '',
    breed: '',
    location: '',
    status: 'lost',
    description: ''
  };

  ngOnInit() {
    this.loadReports();
  }

  loadReports() {
    this.isLoading.set(true);

    this.petReportService.getPetReports().subscribe({
      next: (response) => {
        console.log('Pet reports success:', response);

        this.reports.set(response.reports || response);
        this.isLoading.set(false);
      },

      error: (error) => {
        console.error('Pet reports error:', error);

        this.errorMessage.set(
          error.error?.message || 'Could not load pet reports.'
        );

        this.isLoading.set(false);
      }
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];

      console.log('Selected image:', this.selectedFile);
    }
  }

  createReport() {
    this.errorMessage.set('');
    this.successMessage.set('');
    this.isSubmitting.set(true);

    const formData = new FormData();

    formData.append('petName', this.report.petName);
    formData.append('animalType', this.report.animalType);
    formData.append('breed', this.report.breed);
    formData.append('location', this.report.location);
    formData.append('status', this.report.status);
    formData.append('description', this.report.description);

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.petReportService.createPetReport(formData).subscribe({
      next: (response) => {
        console.log('Create pet report success:', response);

        this.successMessage.set(
          response.message || 'Pet report created successfully.'
        );

        this.isSubmitting.set(false);

        this.report = {
          petName: '',
          animalType: '',
          breed: '',
          location: '',
          status: 'lost',
          description: ''
        };

        this.selectedFile = null;

        this.loadReports();
      },

      error: (error) => {
        console.error('Create pet report error:', error);

        this.errorMessage.set(
          error.error?.message || 'Could not create pet report.'
        );

        this.isSubmitting.set(false);
      }
    });
  }
}
