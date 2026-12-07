
import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../constants/api.constants';
import { User } from '../../models/user.interface';

@Service()
export class UserService {
  private http = inject(HttpClient);
  private userUrl = `${API_URL}/users`;

  getProfile(): Observable<any> {
    return this.http.get(`${this.userUrl}/profile`);
  }

  getAllUsers(): Observable<{ count: number; users: User[] }> {
    return this.http.get<{ count: number; users: User[] }>(
      this.userUrl
    );
  }

  updateUserRole(userId: string, role: string): Observable<any> {
  return this.http.patch(`${this.userUrl}/${userId}/role`, { role });
}
}
