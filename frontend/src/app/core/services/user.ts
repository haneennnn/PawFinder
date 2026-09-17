import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

import { API_URL } from '../constants/api.constants';

@Service()
export class UserService {
  private http = inject(HttpClient);

  private userUrl = `${API_URL}/users`;

  getProfile(): Observable<any> {
    return this.http.get(`${this.userUrl}/profile`);
  }
}