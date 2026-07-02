import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit, ChangeDetectorRef, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import Chart from 'chart.js/auto';

// Assuming these models exist in your project path
import { Schedules } from '../models/schedules';
import { Technician } from '../models/technician';
import { ScheduleAssignmentDto } from '../models/schedule-assignment-dto';
import { Vehicles } from '../models/vehicles';

@Component({
  selector: 'app-dashboard',
  standalone: true, // Recommended for modern Angular
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  // Data Properties
  scheduleData: Schedules[] = [];
  TechnicianData: Technician[] = [];
  schedulesassign: ScheduleAssignmentDto[] = [];
  VechileData: Vehicles[] = [];
  
  // Counts
  vechicleCount: number = 0;
  technicianCount: number = 0;
  assignedCount: number = 0;
  inProgressCount: number = 0;
  dueCount: number = 0;
  completedCount: number = 0;
  UpcomingCount: number = 0;
  technicianAssignmentCount: any[] = [];

  private token = localStorage.getItem("token");
  private headers = new HttpHeaders({
    'Authorization': 'Bearer ' + this.token
  });

  constructor(
    private _client: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef // Injected for manual UI updates
  ) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  private loadDashboardData() {
    // 1. Fetch Vehicles
    this._client.get<Vehicles[]>("http://localhost:5157/api/vehicles", { headers: this.headers })
      .subscribe(data => {
        this.VechileData = data;
        this.vechicleCount = data.length;
        this.cdr.detectChanges();
      });

    // 2. Fetch Technicians
    this._client.get<Technician[]>("http://localhost:5063/api/Technicians", { headers: this.headers })
      .subscribe(data => {
        this.TechnicianData = data;
        this.technicianCount = data.length;
        this.calculateAssignmentCounts();
        this.cdr.detectChanges();
      });

    // 3. Fetch Schedules
    this._client.get<Schedules[]>("https://localhost:7036/api/ServiceSchedule", { headers: this.headers })
      .subscribe(data => {
        this.scheduleData = data;
        this.assignedCount = data.filter(x => x.status === 'Assigned').length;
        this.inProgressCount = data.filter(x => x.status === 'In-progress').length;
        this.dueCount = data.filter(x => x.status === 'Due').length;
        this.completedCount = data.filter(x => x.status === 'Completed').length;
        this.UpcomingCount = data.filter(x => x.status === 'Upcoming').length;
        this.cdr.detectChanges();
      });

    // 4. Fetch Assignments
    this._client.get<ScheduleAssignmentDto[]>("https://localhost:7062/api/ScheduleAssignment", { headers: this.headers })
      .subscribe(data => {
        this.schedulesassign = data;
        this.calculateAssignmentCounts();
        this.cdr.detectChanges();
      });
  }

  calculateAssignmentCounts() {
    if (this.TechnicianData.length > 0 && this.schedulesassign.length > 0) {
      this.technicianAssignmentCount = this.TechnicianData.map(tech => ({
        technicianName: tech.technicianName,
        assignmentCount: this.schedulesassign.filter(assign => assign.technicianId == tech.technicianId).length
      }));
      this.createTechnicianChart();
    }
  }

  createTechnicianChart() {
    const labels = this.technicianAssignmentCount.map(x => x.technicianName);
    const counts = this.technicianAssignmentCount.map(x => x.assignmentCount);

    // Destroy existing chart if it exists to prevent memory leaks and ghost charts
    const canvas = document.getElementById('technicianChart') as HTMLCanvasElement;
    if (canvas) {
      new Chart(canvas, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            label: 'Assignments',
            data: counts,
            backgroundColor: ['#1e88e5', '#43a047', '#fb8c00', '#8e24aa', '#e53935'],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: { title: { display: true, text: 'Technician Name' } },
            y: { beginAtZero: true, title: { display: true, text: 'Assignment Count' } }
          }
        }
      });
    }
  }

  // Navigation Methods
  goToVehicles() { this.router.navigate(['manager-portal/showVehicle']); }
  goToTechnician() { this.router.navigate(['manager-portal/showTechnicians']); }
  goToShowDueService() { this.router.navigate(['manager-portal/showDueSchedules']); }
  gotoShowAssigned() { this.router.navigate(['manager-portal/showAssignedService']); }
  goToCompletedServices() { this.router.navigate(['manager-portal/show-CompletedService']); }
  goToUpcomingServices() { this.router.navigate(['manager-portal/Show-UpcomingService']); }
}
