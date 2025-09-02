import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './component/header/header.component';
import { ContinueWatchingComponent } from './component/continue-watching/continue-watching.component';
import { CardioWebinarsComponent } from './component/cardio-webinars/cardio-webinars.component';
import { TopSpeakersComponent } from './component/top-speakers/top-speakers.component';
import { TopicTagsComponent } from './component/topic-tags/topic-tags.component';
import { AllWebinarListComponent } from './component/all-webinar-list/all-webinar-list.component';
import { WebinarTabsComponent } from './component/webinar-tabs/webinar-tabs.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    ContinueWatchingComponent,
    CardioWebinarsComponent,
    TopSpeakersComponent,
    TopicTagsComponent,
    AllWebinarListComponent,
    WebinarTabsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
