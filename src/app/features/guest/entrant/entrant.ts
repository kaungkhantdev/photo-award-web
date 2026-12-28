import { Component } from '@angular/core';
import { AwardBadge } from '../../../shared/award-badge/award-badge';
import { RouterLink } from '@angular/router';

@Component({
  imports: [AwardBadge, RouterLink],
  selector: 'app-entrant',
  styleUrl: './entrant.css',
  templateUrl: './entrant.html',
})
export class Entrant {}
