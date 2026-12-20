import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  title = 'Courier B2M';
  isLoading = true;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // Check if user is already logged in
    this.authService.checkAuthStatus();
    this.isLoading = false;
  }
}
