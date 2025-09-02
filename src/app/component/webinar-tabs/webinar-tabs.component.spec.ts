import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WebinarTabsComponent } from './webinar-tabs.component';

describe('WebinarTabsComponent', () => {
  let component: WebinarTabsComponent;
  let fixture: ComponentFixture<WebinarTabsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WebinarTabsComponent]
    });
    fixture = TestBed.createComponent(WebinarTabsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
