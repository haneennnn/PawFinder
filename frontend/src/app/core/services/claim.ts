import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

import { API_URL } from '../constants/api.constants';

@Service()
export class ClaimService {
  private httpClient = inject(HttpClient);

  private baseUrl = `${API_URL}/claims`;

  getClaims(): Observable<any[]> {
    return this.httpClient.get<any[]>(
      `${this.baseUrl}/my-claims`
    );
  }

  getClaimById(id: string): Observable<any> {
    return this.httpClient.get<any>(
      `${this.baseUrl}/${id}`
    );
  }

  createClaim(claim: any): Observable<any> {
    return this.httpClient.post<any>(
      this.baseUrl,
      claim
    );
  }

  updateClaim(
    id: string,
    claim: any
  ): Observable<any> {
    return this.httpClient.patch<any>(
      `${this.baseUrl}/${id}`,
      claim
    );
  }

  deleteClaim(id: string): Observable<any> {
    return this.httpClient.delete<any>(
      `${this.baseUrl}/${id}`
    );
  }
}