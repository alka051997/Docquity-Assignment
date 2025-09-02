import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardioWebinarsComponent } from './cardio-webinars.component';

describe('CardioWebinarsComponent', () => {
  let component: CardioWebinarsComponent;
  let fixture: ComponentFixture<CardioWebinarsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CardioWebinarsComponent]
    });
    fixture = TestBed.createComponent(CardioWebinarsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
