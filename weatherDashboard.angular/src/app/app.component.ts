import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { AccountService } from './services/account.service';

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
  constructor(private accountService: AccountService) {}
  ngOnInit(): void {
    this.accountService.IsLoggedIn();
  }
  title = 'weatherDashboard.angular';
}
