import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServiceHistory } from '../models/servicehistory';

@Injectable({
  providedIn: 'root'
})
export class ShowServicecompletedService {
  private readonly techUrl = 'http://localhost:5063/api/Technicians';
  private readonly historyUrl = 'https://localhost:7049/api/ServiceHistory';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem("token")}`);
  }

  getTechnicianId(email: string): Observable<string> {
    return this.http.get(`${this.techUrl}/getid/${encodeURIComponent(email)}`, { 
      headers: this.getHeaders(), 
      responseType: 'text' 
    });
  }

  getCompletedServices(techId: string): Observable<ServiceHistory[]> {
    return this.http.get<ServiceHistory[]>(
      `${this.historyUrl}/getcompletedservicetech/${techId}`, 
      { headers: this.getHeaders() }
    );
  }
}