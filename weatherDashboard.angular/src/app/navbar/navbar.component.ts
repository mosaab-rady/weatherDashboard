import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AccountService } from '../services/account.service';
import { UserModel } from '../models/UserModel';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  name: string | null = null;
  /**
   *
   */
  constructor(private accountService: AccountService) {
    accountService.User.subscribe((u) => (this.name = u?.firstName!));
  }

  logout(): void {
    if (this.accountService.User) this.accountService.Logout();
  }
}
