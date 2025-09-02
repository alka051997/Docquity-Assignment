import { Component } from '@angular/core';

@Component({
  selector: 'app-all-webinar-list',
  templateUrl: './all-webinar-list.component.html',
  styleUrls: ['./all-webinar-list.component.scss']
})
export class AllWebinarListComponent {
 webinars = [
    {
      org: 'PDGI Indonesia',
      sponsoredBy: 'Roche',
      followers: '28,615',
      time: '30 min ago',
      banner: 'assets/allWeb1.png',
      credits: '1.5 Credits',
      expiry: 'Expiring in 23h 30m',
      title: 'Perspectives in The Covid19 Management of Parox Health caretime',
      highlights: 'Manage chronic and complex diseases',
      duration: '24:50',
      likes: 20,
      comments: 12,
      views: 750
    },
    {
      org: 'PDGI Indonesia',
      sponsoredBy: 'Roche',
      followers: '28,615',
      time: '30 min ago',
      banner: 'assets/allweb2.jpg',
      credits: '2 Credits',
      expiry: 'Expiring in 12 days',
      title: 'New Perspectives in The Covid19 Management of Parox Health caretime',
      highlights: 'Manage chronic and complex diseases',
      duration: '24:50',
      likes: 20,
      comments: 12,
      views: 750
    },
        {
      org: 'PDGI Indonesia',
      sponsoredBy: 'Roche',
      followers: '28,615',
      time: '30 min ago',
      banner: 'assets/allweb3.png',
      credits: '1.5 Credits',
      expiry: 'Expiring in 23h 30m',
      title: 'Perspectives in The Covid19 Management of Parox Health caretime',
      highlights: 'Manage chronic and complex diseases',
      duration: '24:50',
      likes: 20,
      comments: 12,
      views: 750
    },
    {
      org: 'PDGI Indonesia',
      sponsoredBy: 'Roche',
      followers: '28,615',
      time: '30 min ago',
      banner: 'assets/allWeb4.jpg',
      credits: '2 Credits',
      expiry: 'Expiring in 12 days',
      title: 'New Perspectives in The Covid19 Management of Parox Health caretime',
      highlights: 'Manage chronic and complex diseases',
      duration: '24:50',
      likes: 20,
      comments: 12,
      views: 750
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
