import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { HistCost } from '../../models/hist-cost';

@Component({
  selector: 'app-complete-service',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './complete-service.html',
  styleUrls:['./complete-service.css']
})
export class CompleteServiceComponent implements OnInit {
  assignmentId: string = '';
  costs:HistCost = new HistCost();
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private client: HttpClient
  ) {}

  ngOnInit(): void {
    // Get the assignmentId from the URL route parameter
    this.costs.serviceId = this.route.snapshot.paramMap.get('id') || '';
  }

  // Automatically calculate total whenever a cost changes
  calculateTotal() {
    this.costs.total = Number(this.costs.totalLabourCost) + Number(this.costs.totalPartsCost);
  }

  submitCompletion() {
    const serviceId = this.costs.serviceId;

    if (!this.costs.serviceType || this.costs.totalLabourCost < 100 || this.costs.totalPartsCost < 100) {
    alert("Please fill in all fields correctly & Minimun Cost 100Rs.");
    return;
  }

  // Proceed with API call
  console.log("Submitting:", this.costs);
    const headers = new HttpHeaders().set('Authorization', `Bearer ${localStorage.getItem("token")}`);

    this.client.post(`https://localhost:7049/api/ServiceHistory`, this.costs, { headers })
      .subscribe({
        next: () => {
          alert("Service Completed and History Updated!");
          this.router.navigate(['tech-portal/show-scheduleservice']); 
        },
        error: (err) => {
          console.error("Submission failed:", err);
          alert("Failed to update history: " + err.message);
        } 
      });



      this.client.put(`https://localhost:7036/api/ServiceSchedule/update-stat/${serviceId}`,null,{headers})
    .subscribe(() => {
        alert("Status updated!");
      // Refresh list
    });
  }
}