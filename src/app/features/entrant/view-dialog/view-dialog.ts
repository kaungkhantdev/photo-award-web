import { Component } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Stepper } from '../../../shared/stepper/stepper';
import { Icon } from '../../../shared/icon/icon';
import { ENTRY_STAGES, entryStage } from '../entry-stages';

@Component({
  imports: [MatDialogModule, MatButtonModule, Stepper, Icon],
  selector: 'app-view-dialog',
  styleUrl: './view-dialog.css',
  templateUrl: './view-dialog.html',
})
export class ViewDialog {
  protected readonly stages = ENTRY_STAGES;
  protected readonly stage = entryStage;
}
