import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Added ChangeDetectorRef
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Schedules } from '../models/schedules';

@Component({
  selector: 'app-show-upcoming-service',
  imports: [],
  templateUrl: './show-upcoming-service.html',
  styleUrl: './show-upcoming-service.css',
})
export class ShowUpcomingService implements OnInit { // 2. Added implements OnInit
  
  DueServiceData: Array<Schedules> = [];

  // 3. Inject ChangeDetectorRef
  constructor(
    private client: HttpClient, 
    private router: Router,
    private cdr: ChangeDetectorRef 
  ) { }

  ngOnInit() {
    this.client.get<Schedules[]>("https://localhost:7036/api/ServiceSchedule/getstatus/Upcoming")
      .subscribe({
        next: (data) => {
          this.DueServiceData = data;
          
          // 4. Force Angular to update the UI
          this.cdr.detectChanges(); 
        },
        error: (error) => {
          console.error("Error fetching schedules:", error);
          alert("Failed to load upcoming services.");
        }
      });
  }
}