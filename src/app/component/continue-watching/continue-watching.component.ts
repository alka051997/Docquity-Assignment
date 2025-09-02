import { Component } from '@angular/core';

@Component({
  selector: 'app-continue-watching',
  templateUrl: './continue-watching.component.html',
  styleUrls: ['./continue-watching.component.scss']
})
export class ContinueWatchingComponent {
  videos = [
    {
      title: 'New Perspectives in The Covid19 Management',
      author: 'Pfizer Indonesia',
      timeLeft: '10 min left',
      duration: '24:50',
      image: 'assets/wc1.jpg'
    },
    {
      title: 'Perspectives in The Covid19 Management',
      author: 'Bayer',
      timeLeft: '10 min left',
      duration: '24:50',
     image: 'assets/wc1.jpg'
    },
    {
      title: 'New Perspectives in The 12',
      author: 'Bayer',
      timeLeft: '10 min left',
      duration: '24:50',
     image: 'assets/wc1.jpg',
    },
    {
      title: 'New Perspectives in The 12',
      author: 'Bayer',
      timeLeft: '10 min left',
      duration: '24:50',
      image: 'assets/wc1.jpg',
    }
  ];
}
