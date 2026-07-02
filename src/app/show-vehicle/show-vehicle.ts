import { ChangeDetectorRef, Component, OnInit } from '@angular/core'; // 1. Import
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Vehicles } from '../models/vehicles';
import { Router } from '@angular/router';

@Component({
  selector: 'app-show-vehicle',
  imports: [],
  templateUrl: './show-vehicle.html',
  styleUrl: './show-vehicle.css',
})
export class ShowVehicle implements OnInit {
  vehiclesData: any = [];

  // Perform dependency injection
  constructor(
    private client: HttpClient, 
    private route: Router,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit() {
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders({
      'Authorization': 'Bearer ' + token
    });

    this.client.get<Vehicles[]>("http://localhost:5157/api/vehicles", { headers })
      .subscribe({
        next: (data) => {
          this.vehiclesData = data;
          console.log("Data loaded");
          
          // 3. Manually trigger change detection
          this.cdr.detectChanges(); 
        },
        error: (error) => {
          console.error("Error fetching vehicles:", error);
          alert("Failed to load vehicles.");
        }
      });
  }

  navigateToDetails(vid: string) {
    this.route.navigate(['manager-portal/show-particularvhistory/', vid]);
  }
}
