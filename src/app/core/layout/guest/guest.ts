import { Component } from '@angular/core';
import { Logo } from '../../../shared/logo/logo';
import { RouterLink, RouterOutlet } from '@angular/router';
import { inject } from 'vitest';

@Component({
  imports: [Logo, RouterOutlet, RouterLink],
  selector: 'app-guest',
  styleUrl: './guest.css',
  templateUrl: './guest.html',
})
export class Guest {}
