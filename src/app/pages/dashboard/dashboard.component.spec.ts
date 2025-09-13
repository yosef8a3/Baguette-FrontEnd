import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { DashboardComponent } from './dashboard.component';
import { environment } from '../../../environments/environment';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DashboardComponent],
      imports: [HttpClientTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load dashboard data on init', () => {
    const mockResponse = {
      messages: ['بارگزاری اطلاعات با موفقیت انجام شد'],
      result: {
        label: 'داشبورد',
        data: {
          ordersToday: 5,
          revenueToday: 200000,
          unpaidOrders: 2,
          overdueOrders: 1,
          lowStockItems: ['آرد: 2kg', 'شکر: 1kg']
        }
      }
    };

    // وقتی ngOnInit اجرا میشه
    const req = httpMock.expectOne(`${environment.apiUrl}/Dashboard`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);

    expect(component.report).toEqual(mockResponse.result.data);
    expect(component.loading).toBeFalse();
    expect(component.error).toBe('');
  });

  it('should handle error when API fails', () => {
    const req = httpMock.expectOne(`${environment.apiUrl}/Dashboard`);
    req.flush('خطا', { status: 500, statusText: 'Server Error' });

    expect(component.error).toBe('خطا در بارگذاری داشبورد');
    expect(component.loading).toBeFalse();
  });
});
