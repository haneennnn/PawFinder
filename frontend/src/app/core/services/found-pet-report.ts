import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

import { API_URL } from '../constants/api.constants';

@Service()
export class FoundPetReportService {
  private http = inject(HttpClient);

  private foundPetReportUrl = `${API_URL}/foundPetReports`;

  getFoundPetReports(): Observable<any> {
    return this.http.get(this.foundPetReportUrl);
  }

  getFoundPetReportById(id: string): Observable<any> {
    return this.http.get(
      `${this.foundPetReportUrl}/${id}`
    );
  }

  createFoundPetReport(formData: FormData): Observable<any> {
    return this.http.post(
      this.foundPetReportUrl,
      formData
    );
  }

  updateFoundPetReport(
    id: string,
    formData: FormData
  ): Observable<any> {
    return this.http.patch(
      `${this.foundPetReportUrl}/${id}`,
      formData
    );
  }

  deleteFoundPetReport(id: string): Observable<any> {
    return this.http.delete(
      `${this.foundPetReportUrl}/${id}`
    );
  }
}