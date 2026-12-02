import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { AddChildModalComponent } from './add-child-modal.component';

describe('AddChildModalComponent', () => {
  let component: AddChildModalComponent;
  let fixture: ComponentFixture<AddChildModalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [AddChildModalComponent, IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(AddChildModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
