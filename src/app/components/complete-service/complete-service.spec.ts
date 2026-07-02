import { TestBed, ComponentFixture } from '@angular/core/testing';
import { CompleteServiceComponent } from './complete-service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('CompleteServiceComponent', () => {
  let component: CompleteServiceComponent;
  let fixture: ComponentFixture<CompleteServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompleteServiceComponent, HttpClientTestingModule],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => '123' } } }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CompleteServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and set serviceId from route', () => {
    expect(component).toBeTruthy();
    expect(component.costs.serviceId).toBe('123');
  });

  it('should calculate total correctly', () => {
    component.costs.totalLabourCost = 200;
    component.costs.totalPartsCost = 300;
    component.calculateTotal();
    expect(component.costs.total).toBe(500);
  });
});