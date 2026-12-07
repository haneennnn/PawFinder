
import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../constants/api.constants';

export interface DashboardStats {
  totalUsers: number;
  totalLostPetReports: number;
  totalFoundPetReports: number;
  pendingClaims: number;
  activeRescueCases: number;
}

@Service()
export class DashboardService {
  private http = inject(HttpClient);

  private dashboardUrl = `${API_URL}/dashboard`;

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(
      `${this.dashboardUrl}/stats`
    );
  }
}
