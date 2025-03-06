import { Component, OnInit } from '@angular/core';
import { LocationModel } from '../../models/LocationModel';
import { LocationService } from '../../services/location.service';
import { AccountService } from '../../services/account.service';
import { CommonModule } from '@angular/common';
import { LocationComponent } from '../location/location.component';

@Component({
  selector: 'app-recentlocation-page',
  imports: [CommonModule, LocationComponent],
  templateUrl: './recentlocation-page.component.html',
  styleUrl: './recentlocation-page.component.css',
})
export class RecentlocationPageComponent implements OnInit {
  private _locations: LocationModel[] = [];
  public get locations(): LocationModel[] {
    return this._locations;
  }
  public set locations(v: LocationModel[]) {
    this._locations = v;
  }

  /**
   *
   */
  constructor(
    private locationService: LocationService,
    private accountService: AccountService
  ) {}

  ngOnInit(): void {
    this.accountService.User.subscribe((u) => {
      if (u !== null) {
        this.locationService
          .GetUserLocations(u.id)
          .subscribe((l) => (this.locations = l));
      }
    });
  }

  // handle location deleted
  locationDeleted(locationId: string) {
    this.locations = this.locations.filter((l) => l.id !== locationId);
  }
}
