import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Login } from './login';
import { HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
// Replace this:
// import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

// With this:
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting} from '@angular/common/http/testing';
describe('Login Component', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  let httpMock: HttpTestingController;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    // 1. Create a spy object for Router
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      // 2. Import the component and the HTTP testing module
      imports: [Login], 
      providers: [
        provideHttpClient(), // Add this
    provideHttpClientTesting(),
        { provide: Router, useValue: routerSpy },
        ChangeDetectorRef // Provide the ChangeDetectorRef
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should navigate to /manager-portal on success', () => {
    // 3. Trigger the method
    component.OnClick();

    // 4. Expect a specific request
    const req = httpMock.expectOne('http://localhost:5050/api/User/login');
    expect(req.request.method).toBe('POST');

    // 5. Mock the server response
    req.flush({ token: 'abc', role: 'Manager', email: 'test@test.com' });

    // 6. Verify navigation
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/manager-portal']);
  });
});