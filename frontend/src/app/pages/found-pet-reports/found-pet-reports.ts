import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FoundPetReportService } from '../../core/services/found-pet-report';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth';
@Component({
  selector: 'app-found-pet-reports',
  imports: [FormsModule, DatePipe, RouterLink],
  templateUrl: './found-pet-reports.html',
  styleUrl: './found-pet-reports.css'
})
export class FoundPetReports {

  private authService = inject(AuthService);

  isLoggedIn = this.authService.isLoggedInSignal;

  private foundPetReportService = inject(FoundPetReportService);

  reports = signal<any[]>([]);

  isLoading = signal(true);
  isSubmitting = signal(false);

  errorMessage = signal('');
  successMessage = signal('');

  selectedFile: File | null = null;

  report = {
    animalName: '',
    animalType: '',
    breed: '',
    location: '',
    description: '',
    dateFound: '',
    status: 'found'
  };

  ngOnInit() {
    this.loadReports();
  }

  loadReports() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.foundPetReportService.getFoundPetReports().subscribe({
      next: (response) => {
        console.log('Found pet reports success:', response);

        this.reports.set(response.reports || response);
        this.isLoading.set(false);
      },

      error: (error) => {
        console.error('Found pet reports error:', error);

        this.errorMessage.set(
          error.error?.message ||
          'Could not load found pet reports.'
        );

        this.isLoading.set(false);
      }
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  createReport() {
    this.errorMessage.set('');
    this.successMessage.set('');
    this.isSubmitting.set(true);

    const formData = new FormData();

    formData.append('animalName', this.report.animalName);
    formData.append('animalType', this.report.animalType);
    formData.append('breed', this.report.breed);
    formData.append('location', this.report.location);
    formData.append('description', this.report.description);
    formData.append('dateFound', this.report.dateFound);
    formData.append('status', this.report.status);

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.foundPetReportService
      .createFoundPetReport(formData)
      .subscribe({
        next: (response) => {
          console.log(
            'Create found pet report success:',
            response
          );

          this.successMessage.set(
            response.message ||
            'Found pet report created successfully.'
          );

          this.isSubmitting.set(false);

          this.report = {
            animalName: '',
            animalType: '',
            breed: '',
            location: '',
            description: '',
            dateFound: '',
            status: 'found'
          };

          this.selectedFile = null;

          this.loadReports();
        },

        error: (error) => {
          console.error(
            'Create found pet report error:',
            error
          );

          this.errorMessage.set(
            error.error?.message ||
            'Could not create found pet report.'
          );

          this.isSubmitting.set(false);
        }
      });
  }


openWhatsApp(report: any): void {
  console.log('Report owner:', report.createdBy);
  const phone = report.createdBy?.phone;

  if (!phone) {
    alert('Contact number is not available.');
    return;
  }

  let whatsappNumber = phone.replace(/\D/g, '');

  if (whatsappNumber.startsWith('0')) {
    whatsappNumber = '20' + whatsappNumber.substring(1);
  }

  const petName = report.animalName || report.animalType;

  const message = `Hello! I am contacting you about the pet you found: ${petName}.`;

  const whatsappUrl =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, '_blank');
}
}
