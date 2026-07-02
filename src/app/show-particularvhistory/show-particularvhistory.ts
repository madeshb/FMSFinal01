import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Added ChangeDetectorRef
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiceHistory } from '../models/servicehistory';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-show-particularvhistory',
  imports: [DatePipe],
  templateUrl: './show-particularvhistory.html',
  styleUrl: './show-particularvhistory.css',
})
export class ShowParticularvhistory implements OnInit {
  vehicleid: string | null = '';
  Gpvservice: Array<ServiceHistory> = [];

  // 2. Inject ChangeDetectorRef
  constructor(
    private client: HttpClient,
    private router: Router,
    private ac: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.vehicleid = this.ac.snapshot.paramMap.get('id');

    // 3. Define headers here to ensure the token is retrieved when the component is ready
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders({
      'Authorization': 'Bearer ' + token
    });

    this.client.get<ServiceHistory[]>("https://localhost:7049/api/ServiceHistory/getbyvehicleid/" + this.vehicleid, { headers })
      .subscribe({
        next: (data) => {
          this.Gpvservice = data;
          
          // 4. Force UI update after data is assigned
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error("Error fetching service history:", error);
          alert("Failed to load service history.");
        }
      });
  }
}