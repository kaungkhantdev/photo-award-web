import { Component, inject } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ViewDialog } from '../view-dialog/view-dialog';
import { MatButtonModule } from '@angular/material/button';
import { Stepper } from '../../../shared/stepper/stepper';
import { ENTRY_STAGES, entryStage } from '../entry-stages';

@Component({
  imports: [MatButtonModule, MatDialogModule, Stepper],
  selector: 'app-entries',
  styleUrl: './entries.css',
  templateUrl: './entries.html',
})
export class Entries {
  readonly dialog = inject(MatDialog);

  protected readonly stages = ENTRY_STAGES;
  protected readonly stage = entryStage;

  openDialog() {
    const dialogRef = this.dialog.open(ViewDialog);

    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
    });
  }
}
