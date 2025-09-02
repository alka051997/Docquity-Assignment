import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-cardio-webinars',
  templateUrl: './cardio-webinars.component.html',
  styleUrls: ['./cardio-webinars.component.scss']
})
export class CardioWebinarsComponent {
 @Input() heading: string = 'Webinars based on cardiology';
  @Input() buttonText: string = 'View all';
  @Input() webinars: any[] = [];
}
