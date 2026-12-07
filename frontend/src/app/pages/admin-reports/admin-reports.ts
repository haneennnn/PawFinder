
import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { PetReportService } from '../../core/services/pet-report';
import { FoundPetReportService } from '../../core/services/found-pet-report';

interface PetReport {
  _id: string;
  petName: string;
  animalType: string;
  breed: string;
  location: string;
  status: string;
  description: string;
  image?: string;
  createdBy: string | { _id?: string; name?: string; email?: string };
  createdAt?: string;
}

interface FoundPetReport {
  _id: string;
  animalName?: string;
  animalType: string;
  breed?: string;
  location: string;
  status: string;
  description: string;
  dateFound: string;
  image?: string;
  createdBy: string | { _id?: string; name?: string; email?: string };
  createdAt?: string;
}

@Component({
  selector: 'app-admin-reports',
  imports: [DatePipe, RouterLink],
  templateUrl: './admin-reports.html',
  styleUrl: './admin-reports.css'
})
export class AdminReports implements OnInit {
  private petReportService = inject(PetReportService);
  private foundPetReportService = inject(FoundPetReportService);

  activeTab = signal<'lost' | 'found'>('lost');

  petReports = signal<PetReport[]>([]);
  foundPetReports = signal<FoundPetReport[]>([]);

  isLoading = signal(true);
  errorMessage = signal('');
  successMessage = signal('');
  deletingId = signal('');

  ngOnInit() {
    this.loadReports();
  }

  loadReports() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    let completedRequests = 0;

    const finishLoading = () => {
      completedRequests++;

      if (completedRequests === 2) {
        this.isLoading.set(false);
      }
    };

    this.petReportService.getPetReports().subscribe({
      next: (response) => {
        this.petReports.set(response.reports || []);
        finishLoading();
      },
      error: (error) => {
        this.errorMessage.set(
          error.error?.message || 'Could not load lost pet reports.'
        );
        finishLoading();
      }
    });

    this.foundPetReportService.getFoundPetReports().subscribe({
      next: (response) => {
        this.foundPetReports.set(response.reports || []);
        finishLoading();
      },
      error: (error) => {
        this.errorMessage.set(
          error.error?.message || 'Could not load found pet reports.'
        );
        finishLoading();
      }
    });
  }

  deleteLostReport(report: PetReport) {
    const confirmed = confirm(
      `Are you sure you want to delete the report for ${report.petName}?`
    );

    if (!confirmed) {
      return;
    }

    this.deletingId.set(report._id);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.petReportService.deletePetReport(report._id).subscribe({
      next: () => {
        this.petReports.update(reports =>
          reports.filter(item => item._id !== report._id)
        );

        this.successMessage.set('Lost pet report deleted successfully.');
        this.deletingId.set('');
      },
      error: (error) => {
        this.errorMessage.set(
          error.error?.message || 'Could not delete lost pet report.'
        );
        this.deletingId.set('');
      }
    });
  }

  deleteFoundReport(report: FoundPetReport) {
    const confirmed = confirm(
      `Are you sure you want to delete the report for ${report.animalName || report.animalType}?`
    );

    if (!confirmed) {
      return;
    }

    this.deletingId.set(report._id);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.foundPetReportService.deleteFoundPetReport(report._id).subscribe({
      next: () => {
        this.foundPetReports.update(reports =>
          reports.filter(item => item._id !== report._id)
        );

        this.successMessage.set('Found pet report deleted successfully.');
        this.deletingId.set('');
      },
      error: (error) => {
        this.errorMessage.set(
          error.error?.message || 'Could not delete found pet report.'
        );
        this.deletingId.set('');
      }
    });
  }

  getOwnerName(createdBy: PetReport['createdBy']): string {
    if (typeof createdBy === 'object' && createdBy !== null) {
      return createdBy.name || createdBy.email || createdBy._id || '—';
    }

    return createdBy || '—';
  }
}
