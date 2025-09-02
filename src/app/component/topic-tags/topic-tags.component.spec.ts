import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopicTagsComponent } from './topic-tags.component';

describe('TopicTagsComponent', () => {
  let component: TopicTagsComponent;
  let fixture: ComponentFixture<TopicTagsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TopicTagsComponent]
    });
    fixture = TestBed.createComponent(TopicTagsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
