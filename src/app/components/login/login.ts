import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
//import { Auth } from '../../services/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { User } from '../../models/user';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {
  u: User = new User();
  errorMessage: string = '';

  constructor(
    private authService: AuthService, 
    private router: Router, 
    private cdr: ChangeDetectorRef
  ) {}

  OnClick() {
    this.errorMessage = '';

    this.authService.login(this.u).subscribe({
      next: (res: any) => {
        this.authService.saveSession(res);

        if (res.role === 'Manager') {
          this.router.navigate(['/manager-portal/dashboard']);
        } else if (res.role === 'Tech') {
          this.router.navigate(['/tech-portal/techhome']);
        }
      },
      error: (err) => {
        this.errorMessage = err.status === 401 
          ? "Invalid email or password." 
          : "Server error. Please try again later.";
        this.cdr.detectChanges();
      }
    });
  }
}
    
    
