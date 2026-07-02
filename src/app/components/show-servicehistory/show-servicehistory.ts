import { Component, OnInit } from '@angular/core';
import { ServiceHistory } from '../../models/servicehistory';
import { FormsModule } from '@angular/forms';
import { ServiceHistoryService } from '../../services/service-history'; // Import the service
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-show-servicehistory',
  standalone: true, // Ensure standalone is true if using imports array
  imports: [FormsModule, DatePipe],
  templateUrl: './show-servicehistory.html',
  styleUrl: './show-servicehistory.css',
})
export class ShowServicehistory implements OnInit {
  histories: ServiceHistory[] = [];

  constructor(private historyService: ServiceHistoryService) {}

  ngOnInit(): void {
    this.historyService.getServiceHistories().subscribe({
      next: (data) => {
        this.histories = data;
      },
      error: (error) => {
        console.error('Error fetching service history:', error);
        alert('Failed to load service history.');
      }
    });
  }
}