import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Vehicles } from '../models/vehicles';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-vehicles',
  imports: [FormsModule],
  templateUrl: './add-vehicles.html',
  styleUrl: './add-vehicles.css',
})
export class AddVehicles {
  v=new Vehicles();
  constructor(private _client:HttpClient,private router:Router){}
  token=localStorage.getItem("token");
  headers = new HttpHeaders({
    'Authorization':'Bearer '+this.token
  })
  
  addVehicle(){


    const hasEmptyFields = !this.v.regId || !this.v.vType || !this.v.make || 
                         !this.v.model || !this.v.manufactureYear || 
                         !this.v.chasisNumber || !this.v.kilo || 
                         !this.v.permitEndDate || !this.v.pollutionCheckDate || 
                         !this.v.insuranceEndDate || !this.v.fcRenewal || 
                         !this.v.lastServiceDate;

  if (hasEmptyFields) {
    alert("Please fill in all the fields before saving.");
    return; // Stops the function here
  }

    console.log("Add");
    const regIdPattern = /^[A-Z]{2}-\d{2}-[A-Z]{2}-\d{4}$/;

  // Use .toUpperCase() to ensure the input matches the pattern even if user types lowercase
  const formattedRegId = this.v.regId.toUpperCase();

  if (!regIdPattern.test(formattedRegId)) {
    alert("Invalid Registration ID! Format must be 'TN-20-AA-3131'.");
    return;
  }

  // Assign the formatted/uppercase ID back to the object
  this.v.regId = formattedRegId;
    this._client.post("http://localhost:5157/api/Vehicles",this.v,{headers:this.headers}).subscribe({
       next :response =>{
        console.log(response);
        alert("vehicle added sucessfully")
      },
       error: (error) => {
      alert(error);}
       }
    );


    console.log(this.v);
  }
  back(){
    this.router.navigate(['manager-portal/dashboard']);
    
    


  }
}

