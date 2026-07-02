import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Schedules } from '../models/schedules';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
@Component({
  selector: 'app-assign',
  imports: [],
  templateUrl: './assign.html',
  styleUrl: './assign.css',
})
export class Assign {
  s:Schedules=new Schedules();

  constructor(private client:HttpClient, private ac:ActivatedRoute,private router:Router){}

  ngOnInit(){
    let id = this.ac.snapshot.paramMap.get('id');
    
    this.client.get<Schedules>("https://localhost:7036/api/ServiceSchedule/" + id).subscribe({     
      next: (data) => { 
        this.s = data;
        console.log(this.s);},
      error: (error) => {console.error("Error fetching due services:", error);}
    });
  } 

  
  tech(){
    console.log(this.s);
    this.router.navigate(['manager-portal/assign-technician', this.s.serviceId ]);

  }
  backToDue(){
    this.router.navigate(['manager-portal/dashboard']);
  }


}
