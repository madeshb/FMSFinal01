import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [RouterLink,CommonModule,RouterOutlet],
  templateUrl: './navigation.html',
  styleUrl: './navigation.css',
})
export class Navigation {
  constructor(private route:Router){}
  isMenuOpen = false;   
  // Method to flip the open/closed state
  toggleMenu() {     
    this.isMenuOpen = !this.isMenuOpen;   
  }
  onlogout(){
    this.route.navigate(['login']);

  }
}
