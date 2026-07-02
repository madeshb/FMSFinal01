import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Added ChangeDetectorRef
import { Schedules } from '../models/schedules';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-show-schedules',
  imports: [],
  templateUrl: './show-schedules.html',
  styleUrl: './show-schedules.css',
})
export class ShowSchedules implements OnInit {
  schedulesData: any = [];

  // 2. Inject ChangeDetectorRef
  constructor(
    private client: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    // 3. Move token and header logic here to ensure they are current
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders({
      'Authorization': 'Bearer ' + token
    });

    console.log("Fetching schedules with token:", token);

    this.client.get<Schedules[]>("https://localhost:7036/api/ServiceSchedule", { headers })
      .subscribe({
        next: (data) => {
          this.schedulesData = data;
          console.log("Schedules loaded successfully");
          
          // 4. Force UI update
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error("Error fetching schedules:", error);
          alert("Failed to load schedules. Please check your login status.");
        }
      });
  }
}