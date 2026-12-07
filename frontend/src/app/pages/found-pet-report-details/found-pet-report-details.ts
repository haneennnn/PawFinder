import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { FoundPetReportService } from '../../core/services/found-pet-report';

@Component({
  selector: 'app-found-pet-report-details',
  imports: [FormsModule],
  templateUrl: './found-pet-report-details.html',
  styleUrl: './found-pet-report-details.css'
})
export class FoundPetReportDetails implements OnInit {

  private foundPetReportService = inject(FoundPetReportService);
  private route = inject(ActivatedRoute);

  report = signal<any>(null);

  isLoading = signal(true);
  isSubmitting = signal(false);

  errorMessage = signal('');
  successMessage = signal('');

  selectedFile: File | null = null;

  // ID comes from /found-pet-reports/:id
  reportId = '';

  ngOnInit(): void {
    this.reportId = this.route.snapshot.paramMap.get('id') || '';

    if (!this.reportId) {
      this.errorMessage.set('Found pet report ID was not found.');
      this.isLoading.set(false);
      return;
    }

    this.loadReport();
  }

  loadReport(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.foundPetReportService
      .getFoundPetReportById(this.reportId)
      .subscribe({
        next: (response) => {
          console.log(
            'Found pet report details success:',
            response
          );

          this.report.set(response.report || response);
          this.isLoading.set(false);
        },

        error: (error) => {
          console.error(
            'Found pet report details error:',
            error
          );

          this.errorMessage.set(
            error.error?.message ||
            'Could not load found pet report.'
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
      this.errorMessage.set('Found pet report could not be loaded.');
      this.isSubmitting.set(false);
      return;
    }

    const formData = new FormData();

    formData.append(
      'animalName',
      currentReport.animalName || ''
    );

    formData.append(
      'animalType',
      currentReport.animalType
    );

    formData.append(
      'breed',
      currentReport.breed || ''
    );

    formData.append(
      'location',
      currentReport.location
    );

    formData.append(
      'description',
      currentReport.description
    );

    formData.append(
      'dateFound',
      currentReport.dateFound
    );

    formData.append(
      'status',
      currentReport.status
    );

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.foundPetReportService
      .updateFoundPetReport(this.reportId, formData)
      .subscribe({
        next: (response) => {
          console.log(
            'Update found pet report success:',
            response
          );

          this.successMessage.set(
            response.message ||
            'Found pet report updated successfully.'
          );

          this.isSubmitting.set(false);
          this.selectedFile = null;

          this.loadReport();
        },

        error: (error) => {
          console.error(
            'Update found pet report error:',
            error
          );

          this.errorMessage.set(
            error.error?.message ||
            'Could not update found pet report.'
          );

          this.isSubmitting.set(false);
        }
      });
  }

  deleteReport(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    const confirmed = confirm(
      'Are you sure you want to delete this found pet report?'
    );

    if (!confirmed) {
      return;
    }

    this.foundPetReportService
      .deleteFoundPetReport(this.reportId)
      .subscribe({
        next: (response) => {
          console.log(
            'Delete found pet report success:',
            response
          );

          this.successMessage.set(
            response.message ||
            'Found pet report deleted successfully.'
          );

          this.report.set(null);
        },

        error: (error) => {
          console.error(
            'Delete found pet report error:',
            error
          );

          this.errorMessage.set(
            error.error?.message ||
            'Could not delete found pet report.'
          );
        }
      });
  }


}