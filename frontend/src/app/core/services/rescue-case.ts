import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

import { API_URL } from '../constants/api.constants';

@Service()
export class RescueCaseService {
  private http = inject(HttpClient);

  private rescueCaseUrl = `${API_URL}/rescueCases`;

  getRescueCases(): Observable<any> {
    return this.http.get(this.rescueCaseUrl);
  }

  getRescueCaseById(id: string): Observable<any> {
    return this.http.get(
      `${this.rescueCaseUrl}/${id}`
    );
  }

  createRescueCase(rescueCase: any): Observable<any> {
    return this.http.post(
      this.rescueCaseUrl,
      rescueCase
    );
  }

  updateRescueCase(
    id: string,
    rescueCase: any
  ): Observable<any> {
    return this.http.patch(
      `${this.rescueCaseUrl}/${id}`,
      rescueCase
    );
  }

  deleteRescueCase(id: string): Observable<any> {
    return this.http.delete(
      `${this.rescueCaseUrl}/${id}`
    );
  }
}