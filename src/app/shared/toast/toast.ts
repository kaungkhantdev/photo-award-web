import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

/** The ui-kit's four toast tones. Colour carries the meaning, as everywhere
 *  else: ink for done, plum for neutral news, coral only for a failure. */
export type ToastTone = 'success' | 'info' | 'error' | 'warn';

/**
 * The one toast. A thin layer over MatSnackBar so every caller gets the same
 * tone classes and the same 2.6s the ui-kit's `ui.toast()` used — no page
 * picks its own duration or invents a colour. The look is in
 * material-theme.scss, under `.lumen-toast-*`.
 */
@Injectable({ providedIn: 'root' })
export class Toast {
  private readonly snackBar = inject(MatSnackBar);

  show(message: string, tone: ToastTone = 'success') {
    this.snackBar.open(message, undefined, {
      duration: 2600,
      panelClass: `lumen-toast-${tone}`,
    });
  }
}
