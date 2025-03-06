import { Routes } from '@angular/router';
import { WeatherPageComponent } from './weather/weather-page/weather-page.component';
import { weatherguardGuard } from './weather/weatherguard.guard';
import { LoginComponent } from './account/login/login.component';
import { SignupComponent } from './account/signup/signup.component';
import { SearchPageComponent } from './location/search-page/search-page.component';
import { RecentlocationPageComponent } from './recentLoactions/recentlocation-page/recentlocation-page.component';
import { AccountGuard } from './account/account.guard';

export const routes: Routes = [
  {
    path: '',
    component: SearchPageComponent,
  },
  {
    path: 'weather',
    component: WeatherPageComponent,
    canActivate: [weatherguardGuard],
  },

  {
    path: 'recent',
    component: RecentlocationPageComponent,
    canActivate: [AccountGuard],
  },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
];
