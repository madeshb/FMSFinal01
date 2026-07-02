import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Technician } from '../models/technician';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-technician',
  imports: [FormsModule],
  templateUrl: './add-technician.html',
  styleUrl: './add-technician.css',
})
export class AddTechnician {
  t: Technician=new Technician();
  constructor(private _client:HttpClient,private router:Router){}
  token  = localStorage.getItem("token");

    headers = new HttpHeaders({
      'Authorization':'Bearer '+this.token
    })
  addTechnician(){
    this._client.post("http://localhost:5063/api/Technicians",this.t,{headers:this.headers}).subscribe({
      next :response =>{
       console.log(response);
     },
      error: (error) => {
     alert(error);}
      }
   );
  }
  gotoDashBoard(){
    this.router.navigate(['dashboard']);

  }
}
