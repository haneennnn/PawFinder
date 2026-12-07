import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { PetReportService } from '../../core/services/pet-report';

@Component({
  selector: 'app-pet-report-details',
  imports: [FormsModule],
  templateUrl: './pet-report-details.html',
  styleUrl: './pet-report-details.css'
})
export class PetReportDetails implements OnInit {

  private petReportService = inject(PetReportService);
  private route = inject(ActivatedRoute);

  report = signal<any>(null);

  isLoading = signal(true);
  isSubmitting = signal(false);

  errorMessage = signal('');
  successMessage = signal('');

  selectedFile: File | null = null;

  // ID comes from /pet-reports/:id
  reportId = '';

  ngOnInit(): void {
    this.reportId = this.route.snapshot.paramMap.get('id') || '';

    if (!this.reportId) {
      this.errorMessage.set('Pet report ID was not found.');
      this.isLoading.set(false);
      return;
    }

    this.loadReport();
  }

  loadReport(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.petReportService.getPetReportById(this.reportId).subscribe({
      next: (response) => {
        console.log('Pet report details success:', response);

        this.report.set(response.report || response);
        this.isLoading.set(false);
      },

      error: (error) => {
        console.error('Pet report details error:', error);

        this.errorMessage.set(
          error.error?.message || 'Could not load pet report.'
        );

        this.isLoading.set(false);
      }
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  updateReport(): void {
    this.errorMessage.set('');
    this.successMessage.set('');
    this.isSubmitting.set(true);

    const currentReport = this.report();

    if (!currentReport) {
      this.errorMessage.set('Pet report could not be loaded.');
      this.isSubmitting.set(false);
      return;
    }

    const formData = new FormData();

    formData.append('petName', currentReport.petName);
    formData.append('animalType', currentReport.animalType);
    formData.append('breed', currentReport.breed);
    formData.append('location', currentReport.location);
    formData.append('status', currentReport.status);
    formData.append('description', currentReport.description);

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.petReportService
      .updatePetReport(this.reportId, formData)
      .subscribe({
        next: (response) => {
          console.log('Update pet report success:', response);

          this.successMessage.set(
            response.message || 'Pet report updated successfully.'
          );

          this.isSubmitting.set(false);
          this.selectedFile = null;

          this.loadReport();
        },

        error: (error) => {
          console.error('Update pet report error:', error);

          this.errorMessage.set(
            error.error?.message || 'Could not update pet report.'
          );

          this.isSubmitting.set(false);
        }
      });
  }

  deleteReport(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    const confirmed = confirm(
      'Are you sure you want to delete this pet report?'
    );

    if (!confirmed) {
      return;
    }

    this.petReportService.deletePetReport(this.reportId).subscribe({
      next: (response) => {
        console.log('Delete pet report success:', response);

        this.successMessage.set(
          response.message || 'Pet report deleted successfully.'
        );

        this.report.set(null);
      },

      error: (error) => {
        console.error('Delete pet report error:', error);

        this.errorMessage.set(
          error.error?.message || 'Could not delete pet report.'
        );
      }
    });
  }



}