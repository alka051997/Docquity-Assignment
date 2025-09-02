import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllWebinarListComponent } from './all-webinar-list.component';

describe('AllWebinarListComponent', () => {
  let component: AllWebinarListComponent;
  let fixture: ComponentFixture<AllWebinarListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AllWebinarListComponent]
    });
    fixture = TestBed.createComponent(AllWebinarListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
