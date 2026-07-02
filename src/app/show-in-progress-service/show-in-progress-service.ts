import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Imported OnInit and ChangeDetectorRef
import { HttpClient } from '@angular/common/http';
import { Schedules } from '../models/schedules';
import { Router } from '@angular/router';

@Component({
  selector: 'app-show-in-progress-service',
  imports: [],
  templateUrl: './show-in-progress-service.html',
  styleUrl: './show-in-progress-service.css',
})
export class ShowInProgressService implements OnInit { // 2. Implemented OnInit
  
  inprogressServiceData: Array<Schedules> = [];

  // 3. Inject ChangeDetectorRef
  constructor(
    private client: HttpClient, 
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.client.get<Schedules[]>("https://localhost:7036/api/ServiceSchedule/getstatus/In-Progress")
      .subscribe({
        next: (data) => {
          this.inprogressServiceData = data;
          
          // 4. Force UI update after data is assigned
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error("Error fetching in-progress services:", error);
          alert("Failed to load in-progress services.");
        }
      });
  }
}