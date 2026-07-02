import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Added ChangeDetectorRef
import { Technician } from '../models/technician';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-show-technician',
  imports: [],
  templateUrl: './show-technician.html',
  styleUrl: './show-technician.css',
})
export class ShowTechnician implements OnInit {
  techniciansData: Array<Technician> = [];

  // 2. Inject ChangeDetectorRef
  constructor(
    private _client: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    // Moved token retrieval inside ngOnInit to ensure it's fresh when called
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders({
      'Authorization': 'Bearer ' + token
    });

    this._client.get<Technician[]>("http://localhost:5063/api/Technicians", { headers })
      .subscribe({
        next: (data) => {
          this.techniciansData = data;
          
          // 3. Trigger change detection to ensure the UI updates
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error("Error fetching technicians:", error);
          alert("Failed to load technicians.");
        }
      });
  }
}