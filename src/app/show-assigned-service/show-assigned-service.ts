import { ChangeDetectorRef, Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Schedules } from '../models/schedules';
import { Router } from '@angular/router';

@Component({
  selector: 'app-show-assigned-service',
  imports: [],
  templateUrl: './show-assigned-service.html',
  styleUrl: './show-assigned-service.css',
})
export class ShowAssignedService {
   constructor(private client: HttpClient,private router: Router,private cdr:ChangeDetectorRef) { }
  DueServiceData:Array<Schedules> = [];
  ngOnInit(){
    this.client.get<Schedules[]> ("https://localhost:7036/api/ServiceSchedule/getstatus/Assigned").subscribe({
      next: (data) =>{this.DueServiceData=data;this.cdr.detectChanges();},
      error: (error) => {alert(error);}
    });
  }
}
