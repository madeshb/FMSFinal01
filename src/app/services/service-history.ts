import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServiceHistory } from '../models/servicehistory';

@Injectable({
  providedIn: 'root'
})
export class ServiceHistoryService {
  private readonly apiUrl = 'https://localhost:7049/api/ServiceHistory';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem("token");
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  getServiceHistories(): Observable<ServiceHistory[]> {
    return this.http.get<ServiceHistory[]>(this.apiUrl, { headers: this.getHeaders() });
  }
}