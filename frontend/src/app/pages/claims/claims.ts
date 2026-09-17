import {
  Component,
  inject,
  OnInit,
  signal
} from '@angular/core';

import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { ClaimService } from '../../core/services/claim';
import { PetReportService } from '../../core/services/pet-report';

@Component({
  selector: 'app-claims',
  imports: [FormsModule],
  templateUrl: './claims.html',
  styleUrl: './claims.css'
})
export class Claims implements OnInit {

  private claimService = inject(ClaimService);
  private petReportService = inject(PetReportService);

  claims = signal<any[]>([]);
  petReports = signal<any[]>([]);

  isLoading = signal(true);
  isSubmitting = signal(false);

  errorMessage = signal('');
  successMessage = signal('');

  claim = {
    petReport: '',
    claimantName: '',
    contactEmail: '',
    description: ''
  };

  ngOnInit(): void {
    this.loadClaims();
    this.loadPetReports();
  }

  loadClaims(): void {

    this.isLoading.set(true);
    this.errorMessage.set('');

    this.claimService.getClaims().subscribe({

      next: (data) => {

        console.log('Claims:', data);

        this.claims.set(data);

        this.isLoading.set(false);
      },

      error: (error: HttpErrorResponse) => {

        console.error('Claims error:', error);

        this.errorMessage.set(
          error.error?.message ||
          'Could not load claims.'
        );

        this.isLoading.set(false);
      }

    });
  }

 loadPetReports(): void {

  this.petReportService.getPetReports().subscribe({

    next: (data) => {

      console.log('Pet reports for claims:', data);

      const reports = data.reports || data;

      const lostReports = reports.filter(
        (report: any) => report.status === 'lost'
      );

      this.petReports.set(lostReports);
    },

    error: (error: HttpErrorResponse) => {

      console.error('Pet reports error:', error);

      this.errorMessage.set(
        error.error?.message ||
        'Could not load pet reports.'
      );
    }

  });
}

  createClaim(): void {

    this.errorMessage.set('');
    this.successMessage.set('');
    this.isSubmitting.set(true);

    this.claimService.createClaim(this.claim).subscribe({

      next: (data) => {

        console.log('Create claim success:', data);

        this.successMessage.set(
          'Claim created successfully.'
        );

        this.isSubmitting.set(false);

        this.claim = {
          petReport: '',
          claimantName: '',
          contactEmail: '',
          description: ''
        };

        this.loadClaims();
      },

      error: (error: HttpErrorResponse) => {

        console.error('Create claim error:', error);

        this.errorMessage.set(
          error.error?.message ||
          'Could not create claim.'
        );

        this.isSubmitting.set(false);
      }

    });
  }

  deleteClaim(claimId: string): void {

    const confirmed = confirm(
      'Are you sure you want to delete this claim?'
    );

    if (!confirmed) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    this.claimService.deleteClaim(claimId).subscribe({

      next: (data) => {

        console.log('Delete claim success:', data);

        this.successMessage.set(
          'Claim deleted successfully.'
        );

        this.loadClaims();
      },

      error: (error) => {
        console.error('Delete claim error:', error);
        this.errorMessage.set(
          error.error?.message || 'Could not delete claim.'
      );
      }
    });
  }
}
