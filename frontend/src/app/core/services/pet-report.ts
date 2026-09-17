import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

import { API_URL } from '../constants/api.constants';

@Service()
export class PetReportService {
  private http = inject(HttpClient);

  private petReportUrl = `${API_URL}/petReports`;

  getPetReports(): Observable<any> {
    return this.http.get(this.petReportUrl);
  }

  getPetReportById(id: string): Observable<any> {
    return this.http.get(`${this.petReportUrl}/${id}`);
  }

  createPetReport(formData: FormData): Observable<any> {
    return this.http.post(this.petReportUrl, formData);
  }

  updatePetReport(
    id: string,
    formData: FormData
  ): Observable<any> {
    return this.http.patch(
      `${this.petReportUrl}/${id}`,
      formData
    );
  }

  deletePetReport(id: string): Observable<any> {
    return this.http.delete(`${this.petReportUrl}/${id}`);
  }
}