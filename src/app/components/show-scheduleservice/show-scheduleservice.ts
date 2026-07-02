import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; 
import { HttpClient, HttpParams, HttpHeaders} from '@angular/common/http';
import { ServiceAssignment } from '../../models/service-assignment';
import { CommonModule, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { ScheduleAssignmentService } from '../../services/show-scheduleservice';
import { forkJoin } from 'rxjs'; // Use forkJoin for multiple parallel requests


@Component({
  selector: 'app-show-scheduleservice',
  templateUrl: './show-scheduleservice.html',
  styleUrl: './show-scheduleservice.css',
  standalone: true, // Ensure this is explicitly set
  imports: [DatePipe, CommonModule] 
})

export class ShowScheduleservice implements OnInit {
  nId: string = '';
  serviceAssignments: ServiceAssignment[] = [];

  constructor(
    private saService: ScheduleAssignmentService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    const email = localStorage.getItem("email");
    if (!email) { alert("No user logged in."); return; }

    this.saService.getTechnicianId(email).subscribe({
      next: (id) => {
        this.nId = id;
        this.loadAssignments();
      },
      error: (err) => console.error("Error finding technician:", err)
    });
  }

  loadAssignments() {
    this.saService.getAssignments(this.nId).subscribe({
      next: (data) => {
        this.serviceAssignments = Array.isArray(data) ? data : [data];
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert("Error loading assignments: " + err.message);
        this.serviceAssignments = [];
        this.cdr.detectChanges();
      }
    });
  }

  updatestatus(serviceId: string) {
    // Using forkJoin to ensure both requests finish before notifying the user
    forkJoin([
      this.saService.updateAssignmentStatus(serviceId),
      this.saService.updateScheduleStatus(serviceId)
    ]).subscribe({
      next: () => {
        alert("Status updated successfully!");
        this.loadAssignments();
      },
      error: (err) => console.error("Update failed", err)
    });
  }

  cp(s: ServiceAssignment) {
    this.router.navigate(['tech-portal/complete-service', s.serviceId]);
  }
}



