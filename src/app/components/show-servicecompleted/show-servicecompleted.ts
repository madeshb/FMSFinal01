import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // Added ChangeDetectorRef
import { Router } from '@angular/router';
import { ServiceHistory } from '../../models/servicehistory';
import { HttpClient, HttpHeaders,HttpParams } from '@angular/common/http';
import { CommonModule, DatePipe } from '@angular/common';
import { ShowServicecompletedService } from '../../services/service-completed';

@Component({
  selector: 'app-show-servicecompleted',
  standalone:true,
  imports: [DatePipe,CommonModule],
  templateUrl: './show-servicecompleted.html',
  styleUrl: './show-servicecompleted.css',
})

export class ShowServicecompleted implements OnInit {
  servicehistories: ServiceHistory[] = [];

  constructor(
    private serviceCompletedService: ShowServicecompletedService, 
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const email = localStorage.getItem("email");
    if (!email) return;

    this.serviceCompletedService.getTechnicianId(email).subscribe({
      next: (id) => this.loadCompletedServices(id),
      error: (err) => console.error("Error fetching ID:", err)
    });
  }

  private loadCompletedServices(techId: string) {
    this.serviceCompletedService.getCompletedServices(techId).subscribe({
      next: (data) => {
        this.servicehistories = Array.isArray(data) ? data : [data];
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert("Error loading completed services.");
        this.servicehistories = [];
        this.cdr.detectChanges();
      }
    });
  }
}