import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly loginUrl = 'http://localhost:5050/api/User/login';

  constructor(private http: HttpClient) {}

  login(user: User): Observable<any> {   //methodname : return type
    return this.http.post(this.loginUrl, user);
  }

  
  saveSession(data: any) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    localStorage.setItem("email", data.email);
  }

  logout() {
    localStorage.clear();
  }
}