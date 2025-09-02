import { Component } from '@angular/core';

@Component({
  selector: 'app-topic-tags',
  templateUrl: './topic-tags.component.html',
  styleUrls: ['./topic-tags.component.scss']
})
export class TopicTagsComponent {
  topics = [
    { name: 'Cardiologist', count: 4 },
    { name: 'Emergency', count: 2 },
    { name: 'General Medicine', count: 9 },
    { name: 'General Medicine', count: 4 },
    { name: 'Emergency Medicine', count: 8 },
    { name: 'General Medicine', count: 4 },
    { name: 'Emergency', count: 2 },
    { name: 'Cardiologist', count: 4 },
    { name: 'Emergency Medicine', count: 8 },
    { name: 'Cardiologist', count: 4 },
    { name: 'Emergency', count: 2 },
    { name: 'Emergency Medicine', count: 8 },
  ];
}
