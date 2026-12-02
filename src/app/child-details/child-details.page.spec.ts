import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChildDetailsPage } from './child-details.page';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';

describe('ChildDetailsPage', () => {
  let component: ChildDetailsPage;
  let fixture: ComponentFixture<ChildDetailsPage>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ChildDetailsPage],
      providers: [provideRouter([]), {
        provide: ActivatedRoute,
        useValue: { snapshot: { queryParamMap: convertToParamMap({ name: 'Ana' }) } },
      }],
    });
    fixture = TestBed.createComponent(ChildDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
