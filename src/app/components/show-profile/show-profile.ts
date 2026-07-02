import { Component,OnInit } from '@angular/core';
import { Profile } from '../../models/profile';
import { HttpClient,HttpHeaders } from '@angular/common/http';
@Component({
  selector: 'app-show-profile',
  imports: [],
  templateUrl: './show-profile.html',
  styleUrl: './show-profile.css',
})
export class ShowProfile implements OnInit {
  technician: any = {};

  constructor(private client: HttpClient) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile() {
    const email = localStorage.getItem("email");
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    
    // Replace with your actual endpoint
    this.client.get(`http://localhost:5063/api/Technicians/getid/${email}`, { headers })
      .subscribe({
        next: (data) => this.technician = data,
        error: (err) => console.error("Error loading profile", err)
      });
  }
}