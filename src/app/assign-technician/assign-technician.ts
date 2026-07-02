import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Technician } from '../models/technician';
import { ActivatedRoute, Route } from '@angular/router';
import { Router } from '@angular/router';
import { Schedules } from '../models/schedules';
import {SchedulesAssignment} from '../models/schedules-assignment';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-assign-technician',
  imports: [],
  templateUrl: './assign-technician.html',
  styleUrl: './assign-technician.css',
})
export class AssignTechnician {
  constructor(private _client:HttpClient,private router:Router, private route: ActivatedRoute){}
  techniciansData:Array<Technician>=[];
  scheduleId:any;
  token=localStorage.getItem("token");
  headers = new HttpHeaders({
    'Authorization':'Bearer '+this.token
  })
  result:any;
  ngOnInit(){
    
    

    this._client.get<Technician[]>("http://localhost:5063/api/Technicians",{headers:this.headers}).subscribe({
      next: (data) =>{this.techniciansData=data;},
      error: (error) => {alert(error);}
    });
  }
  backToassign(){
    this.router.navigate(['manager-portal/showDueSchedules']);

  }
  assignShedule(t:any){
    
    var shedules=new SchedulesAssignment();
    this.scheduleId = this.route.snapshot.paramMap.get('id');
    console.log("Received Schedule ID:", this.scheduleId);
    shedules.serviceId=this.scheduleId.toString();
    shedules.technicianId=t.toString();
    console.log(shedules);

    // shedules.serviceId="SRV-20ACB54A";
    // shedules.technicianId="567";

    

    this._client.post("https://localhost:7062/api/ScheduleAssignment/create",shedules,{headers:this.headers}).subscribe({
      next: (data) =>{
        this.result=data;
        console.log(data);
      alert(this.result.message);
      },
      error: (error) => {alert(error);}
    });
    
    
    // var serviceID =localStorage.getItem("serviceID");
    // shedules.ServiceId=serviceID;
    // shedules.TechnicianId=t;
    // this._client.post("https://localhost:7062/api/ScheduleAssignment/create")


  }

}
