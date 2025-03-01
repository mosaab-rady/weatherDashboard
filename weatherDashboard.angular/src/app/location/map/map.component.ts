import { AfterContentInit, AfterViewInit, Component } from '@angular/core';
import * as L from 'leaflet';
import 'leaflet-control-geocoder';
import { CurrentlocationService } from '../../services/currentlocation.service';
@Component({
  selector: 'app-map',
  imports: [],
  templateUrl: './map.component.html',
  styleUrl: './map.component.css',
})
export class MapComponent implements AfterViewInit {
  private map!: L.Map;

  /**
   *
   */
  constructor(private currentLocationService: CurrentlocationService) {}

  // used ngAfterViewInit Because ngAfterViewInit() ensures the DOM is completely rendered before we interact with it.
  // Use ngAfterViewInit() for DOM-dependent actions (Leaflet maps, third-party libraries, animations).
  ngAfterViewInit(): void {
    this.initMap();
  }

  private initMap() {
    this.map = new L.Map('map');
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(this.map);

    // Add a search box
    (L.Control as any)
      .geocoder({
        defaultMarkGeocode: true,
      })
      .on('markgeocode', (event: any) => {
        //
        const latlng = event.geocode.center;
        // console.log('Searched Location:', latlng);

        this.map.setView(latlng, 15);
        L.marker(latlng)
          .addTo(this.map)
          .bindPopup(event.geocode.name)
          .openPopup();

        // Move map to searched location
        this.map.setView(latlng, 13);

        // change currnet location to the searched location
        this.changeCurrentLocation(latlng.lat, latlng.lng);
      })
      .addTo(this.map);

    // 📌 Listen for Click Events
    this.map.on('click', (e: L.LeafletMouseEvent) => {
      // Add a marker at the clicked location
      L.marker(e.latlng)
        .addTo(this.map)
        .bindPopup(`Latitude: ${e.latlng.lat} <br> Longitude: ${e.latlng.lng}`)
        .openPopup();

      //  send the clicked location to currentlocationservice
      this.changeCurrentLocation(e.latlng.lat, e.latlng.lng);
    });

    this.map.setView([30.0444, 31.2357], 10);
    L.marker([30.0444, 31.2357]).addTo(this.map);
  }

  private changeCurrentLocation(lat: number, lon: number) {
    //  send the clicked location to currentlocationservice
    this.currentLocationService.ChangeCurrentLocation({
      lat: lat,
      lon: lon,
      country: '',
      id: '',
      isDefault: false,
      localtime: '',
      name: '',
      region: '',
      tz_id: '',
      userId: '',
    });
  }
}
