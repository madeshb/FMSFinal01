import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Odometer } from '../models/odometer';
import { FormsModule } from '@angular/forms';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-add-odometer',
  imports: [FormsModule],
  templateUrl: './add-odometer.html',
  styleUrl: './add-odometer.css',
})
export class AddOdometer {
  constructor(private _client:HttpClient){}
  reading=new Odometer();
  token=localStorage.getItem("token");
   headers = new HttpHeaders({
    'Authorization':'Bearer '+this.token
  })
  
  insert(){
    this._client.post("https://localhost:7176/api/Odometer",this.reading,{headers:this.headers}).subscribe({
       next :response =>{
        console.log(response);
      },
       error: (error) => {
      alert(error);}
       }
    );


    if (!this.reading.regId || this.reading.current_Kilometer == null || this.reading.current_Kilometer < 0) {
    alert("Please provide valid information.");
    return;
  }

  // API Call
  

  }
}
