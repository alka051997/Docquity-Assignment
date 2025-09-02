import { Component } from '@angular/core';

@Component({
  selector: 'app-webinar-tabs',
  templateUrl: './webinar-tabs.component.html',
  styleUrls: ['./webinar-tabs.component.scss']
})
export class WebinarTabsComponent {
  activeTab: string = 'for-you';

  setTab(tab: string) {
    this.activeTab = tab;
  }
}
