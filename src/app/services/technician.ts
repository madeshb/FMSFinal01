import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServiceAssignment } from '../models/service-assignment';

@Injectable({
  providedIn: 'root'
})
export class TechnicianService {
  private readonly baseUrl = 'http://localhost:5063/api/Technicians';
  private readonly assignmentUrl = 'https://localhost:7062/api/ScheduleAssignment';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem("token");
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  getTechnicianId(email: string): Observable<string> {
    const encodedEmail = encodeURIComponent(email);
    return this.http.get(`${this.baseUrl}/getid/${encodedEmail}`, { 
      headers: this.getHeaders(), 
      responseType: 'text' 
    });
  }

  getInProgressCount(techId: string): Observable<number> {
    return this.http.get<number>(`${this.assignmentUrl}/countip/${techId}`, { headers: this.getHeaders() });
  }

  getCompletedCount(techId: string): Observable<number> {
    return this.http.get<number>(`${this.assignmentUrl}/countc/${techId}`, { headers: this.getHeaders() });
  }

  getPendingCount(techId: string): Observable<number> {
    return this.http.get<number>(`${this.assignmentUrl}/countpend/${techId}`, { headers: this.getHeaders() });
  }

  getUrgentTasks(techId: string): Observable<ServiceAssignment[]> {
    return this.http.get<ServiceAssignment[]>(`${this.assignmentUrl}/urgent-tasks/${techId}`, { headers: this.getHeaders() });
  }
}