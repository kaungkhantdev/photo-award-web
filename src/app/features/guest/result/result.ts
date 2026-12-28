import { Component } from '@angular/core';
import { AwardBadge } from '../../../shared/award-badge/award-badge';

@Component({
  imports: [AwardBadge],
  selector: 'app-result',
  styleUrl: './result.css',
  templateUrl: './result.html',
})
export class Result {}
