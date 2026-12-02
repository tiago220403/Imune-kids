import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ChildCardComponent } from './child-card.component';
import { ChildService } from '../../services/child';

describe('ChildCardComponent', () => {
  let component: ChildCardComponent;
  let fixture: ComponentFixture<ChildCardComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ChildCardComponent, IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ChildCardComponent);
    component = fixture.componentInstance;
    component.child = TestBed.inject(ChildService).getChildren()[0];
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
