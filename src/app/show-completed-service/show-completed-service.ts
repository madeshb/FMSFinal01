import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Added OnInit and ChangeDetectorRef
import { HttpClient } from '@angular/common/http';
import { Schedules } from '../models/schedules';
import { Router } from '@angular/router';

@Component({
  selector: 'app-show-completed-service',
  imports: [],
  templateUrl: './show-completed-service.html',
  styleUrl: './show-completed-service.css',
})
export class ShowCompletedService implements OnInit { // 2. Implemented OnInit
  
  CompletedServiceData: Array<Schedules> = [];

  // 3. Inject ChangeDetectorRef
  constructor(
    private client: HttpClient, 
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.client.get<Schedules[]>("https://localhost:7036/api/ServiceSchedule/getstatus/Completed")
      .subscribe({
        next: (data) => {
          this.CompletedServiceData = data;
          
          // 4. Force UI update after data is assigned
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error("Error fetching completed services:", error);
          alert("Failed to load completed services.");
        }
      });
  }
}