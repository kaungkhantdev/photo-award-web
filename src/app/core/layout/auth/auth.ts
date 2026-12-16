import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Logo } from '../../../shared/logo/logo';

@Component({
  imports: [MatButton, RouterOutlet, RouterLink, Logo],
  selector: 'app-auth',
  styleUrl: './auth.css',
  templateUrl: './auth.html',
})
export class Auth {}
