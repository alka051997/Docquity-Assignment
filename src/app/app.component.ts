import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Docquity-task';
   webinars = [
    {
      title: 'The Covid19 Management of Parox Health caretime',
      credits: '2 Credits',
      author: 'PCGI Indonesia',
      duration: '24:50',
      isLive: false,
      date: null,
      guideline: 'Diclofenac in post operative pain management',
      image: 'assets/wc1.jpg',
      type: 'watch'
    },
    {
      title: 'New Perspectives in The Covid19 Management of Parox Health caretime',
      credits: '3 Credits',
      author: 'PCGI Indonesia',
      duration: null,
      isLive: false,
      date: '7 Jan 2025, 12:30 PM',
      guideline: 'Diclofenac in post operative pain management',
      image: 'assets/wb2.png',
      type: 'notify'
    },
    {
      title: 'Metapneumovirus is like any other respiratory virus that causes common',
      credits: '1.5 Credits (till 15 Dec 2024)',
      author: 'Bayer Indonesia',
      duration: '24:50',
      isLive: true,
      date: null,
      viewers: '200+',
      guideline: 'Diclofenac in post operative pain management',
       image: 'assets/wc1.jpg',
      type: 'watch'
    }
  ];
   Upcomingwebinars = [
    {
      title: 'The Covid19 Management of Parox Health caretime',
      credits: '1.5 Credits (Expiring in 20 days)',
      author: 'PCGI Indonesia',
      date: '7 Jan 2025, 12:30 PM',
      image: 'assets/uweb1.jpg'
    },
    {
      title: 'Perspectives in The Covid19 Management of Parox Health',
      credits: '2 Credits',
      author: 'PCGI Indonesia',
      date: '7 Jan 2025, 12:30 PM',
      image: 'assets/uweb2.png'
    },
    {
      title: 'The Covid19 Management of Parox Health caretime',
      credits: '2 Credits',
      author: 'PCGI Indonesia',
      date: '7 Jan 2025, 12:30 PM',
      image: 'assets/uweb3.jpg'
    }
  ];
   webinarsList = [
    {
      title: 'Controversies in Bipolar 1 Disorder (BP-1): Implications for Asthma',
      credits: '2 Credits',
      author: 'PCGI Indonesia',
      duration: '24:50',
      viewers: '200+',
      image: 'assets/allWeb1.png',
      icon:'assets/icon1.png'
    },
    {
      title: 'Virus is like any other respiratory virus that causes common',
      credits: '1.5 Credits (Expiring in 23h 30m)',
      author: 'GSK',
      duration: '24:50',
      viewers: '200+',
      image: 'assets/allWeb1.png',
       icon:'assets/icon2.png'
    },
    {
      title: 'Virus is like any other respiratory virus that causes common',
      credits: '2 Credits',
      author: 'Bayer',
      duration: '24:50',
      viewers: '200+',
      image: 'assets/allWeb1.png',
       icon:'assets/icon3.png'
    }
  ];

  filters = {
    specialties: [
      'Acupuncture', 'Allergy and Immunology', 'Anaesthesiology', 'Clinical Nutrition', 'General Practitioner'
    ],
    topics: [],
    speakers: [],
    pharma: []
  };
}
