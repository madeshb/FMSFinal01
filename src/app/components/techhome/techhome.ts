import { Component,ChangeDetectorRef } from '@angular/core';
import { RouterLink,Router } from '@angular/router';
import { HttpClient,HttpHeaders } from '@angular/common/http';
import { ServiceAssignment } from '../../models/service-assignment';
import { OnInit } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { TechnicianService } from '../../services/technician';

@Component({
  selector: 'app-techhome',
  imports: [RouterLink,DatePipe],
  templateUrl: './techhome.html',
  styleUrl: './techhome.css',
})

export class Techhome implements OnInit {
  nId: string = '';
  cip: number = 0;
  cc: number = 0;
  cpend: number = 0;
  serviceAssignments: ServiceAssignment[] = [];

  // Inject the service
  constructor(private techService: TechnicianService, private cdr: ChangeDetectorRef, private router: Router) {}

  ngOnInit(): void {
    const email = localStorage.getItem("email");
    if (!email) { alert("No user logged in."); return; }

    this.techService.getTechnicianId(email).subscribe({
      next: (id) => {
        this.nId = id;
        this.loadAssignments();
        this.fetchCounts();
      },
      error: (err) => console.error("Error finding technician:", err)
    });
  }

  fetchCounts() {
    this.techService.getInProgressCount(this.nId).subscribe(c => { this.cip = c; this.cdr.markForCheck(); });
    this.techService.getCompletedCount(this.nId).subscribe(c => { this.cc = c; this.cdr.markForCheck(); });
    this.techService.getPendingCount(this.nId).subscribe(c => { this.cpend = c; this.cdr.markForCheck(); });
  }

  loadAssignments() {
    this.techService.getUrgentTasks(this.nId).subscribe({
      next: (data) => {
        this.serviceAssignments = Array.isArray(data) ? data : [data];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("Error loading:", err);
        this.serviceAssignments = [];
        this.cdr.detectChanges();
      }
    });
  }
  
  // ... rest of your methods

  
  // ... rest of your methods
  ongoService(){

    this.router.navigate(['tech-portal/show-scheduleservice']);

  }

  moveScheduleAssignment(){
    this.router.navigate(['tech-portal/show-scheduleservice'])
  }


}