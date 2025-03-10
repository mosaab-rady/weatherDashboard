import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { AccountService } from './services/account.service';
import { LocationService } from './services/location.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  /**
   *
   */
  constructor(
    private accountService: AccountService,
    private locationService: LocationService
  ) {}
  ngOnInit(): void {
    this.accountService.IsLoggedIn().subscribe();
    this.accountService.User.subscribe((u) => {
      if (u !== null) {
        this.locationService.GetUserLocations(u.id).subscribe((locations) => {
          this.locationService.UserLocations = locations;
        });
      }
    });
  }
  // title = 'weatherDashboard.angular';
}
