import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServiceAssignment } from '../models/service-assignment';

@Injectable({
  providedIn: 'root'
})
export class ScheduleAssignmentService {
  private readonly techUrl = 'http://localhost:5063/api/Technicians';
  private readonly assignmentUrl = 'https://localhost:7062/api/ScheduleAssignment';
  private readonly scheduleUrl = 'https://localhost:7036/api/ServiceSchedule';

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

  getAssignments(techId: string): Observable<ServiceAssignment[]> {
    return this.http.get<ServiceAssignment[]>(`${this.assignmentUrl}/${techId}`, { 
      headers: this.getHeaders() 
    });
  }

  updateAssignmentStatus(serviceId: string): Observable<any> {
    return this.http.put(`${this.assignmentUrl}/upd-status/${serviceId}`, null, { 
      headers: this.getHeaders() 
    });
  }

  updateScheduleStatus(serviceId: string): Observable<any> {
    return this.http.put(`${this.scheduleUrl}/update-status/${serviceId}`, null, { 
      headers: this.getHeaders() 
    });
  }
}