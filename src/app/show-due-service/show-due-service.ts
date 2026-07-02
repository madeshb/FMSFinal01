import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Added ChangeDetectorRef
import { HttpClient } from '@angular/common/http';
import { Schedules } from '../models/schedules';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-show-due-service',
  imports: [RouterOutlet],
  templateUrl: './show-due-service.html',
  styleUrl: './show-due-service.css',
})
export class ShowDueService implements OnInit {
  
  // 2. Inject ChangeDetectorRef
  constructor(
    private client: HttpClient, 
    private router: Router,
    private cdr: ChangeDetectorRef 
  ) { }

  DueServiceData: Array<Schedules> = [];

  ngOnInit() {
    this.client.get<Schedules[]>("https://localhost:7036/api/ServiceSchedule/getstatus/Due")
      .subscribe({
        next: (data) => {
          this.DueServiceData = data;
          
          // 3. Force UI update after data is assigned
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error("Error fetching due services:", error);
          alert("Failed to load due services.");
        }
      });
  }

  assignService(t: string) {
    this.router.navigate(['manager-portal/assign', t]);
  }
}