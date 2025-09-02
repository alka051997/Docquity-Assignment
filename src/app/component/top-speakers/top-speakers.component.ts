import { Component } from '@angular/core';

@Component({
  selector: 'app-top-speakers',
  templateUrl: './top-speakers.component.html',
  styleUrls: ['./top-speakers.component.scss']
})
export class TopSpeakersComponent {
  speakers = [
    {
      name: 'Dr Chong wui',
      specialty: 'Gastroentero...',
      image: 'assets/tsp1.png',
      isLive: true
    },
    {
      name: 'Dr Wuyama Gurang',
      specialty: 'Gastroenterologist, Surgeon',
      image: 'assets/tsp1.png'
    },
    {
      name: 'Dr Wuyama Gurang',
      specialty: 'Gastroenterologist, Surgeon',
      image: 'assets/tsp1.png'
    },
    {
      name: 'Dr Wuyama Gurang',
      specialty: 'Cardiologist',
      image: 'assets/tsp1.png'
    },
    {
      name: 'Dr Wuyama Gurang',
      specialty: 'Gastroenterologist, Surgeon',
      image: 'assets/tsp1.png'
    },
  ];
}
