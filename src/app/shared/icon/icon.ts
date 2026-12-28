import { Component, EnvironmentProviders, inject, input, provideAppInitializer } from '@angular/core';
import { MatIcon, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

/**
 * Every icon the app has — one SVG file each in public/icons/.
 *
 * To add one:
 *  1. Export it as SVG on a 24×24 grid and save it as public/icons/<name>.svg
 *     (lower-case, hyphens: info-square.svg).
 *  2. Make it take the text colour: change the hard-coded colour to
 *     currentColor (usually stroke="#130F26" → stroke="currentColor" on the
 *     <svg>), and delete any id, width and height attributes.
 *  3. Add <name> to this list, so a misspelt name is a compile error rather
 *     than a blank square.
 */
export type IconName = 'home' | 'image' | 'info' | 'layers' | 'star' | 'activity' | 'camera' | 'setting' | 'submission' | 'user' | 'wallet' | 'trophy';

/**
 * Teaches Angular Material where icons live: the name "home" is the file
 * icons/home.svg. Provided once in app.config.ts. The URL is trusted because
 * it is built from an IconName — a fixed list — never from user input.
 */
export function provideIcons(): EnvironmentProviders {
  return provideAppInitializer(() => {
    const registry = inject(MatIconRegistry);
    const sanitizer = inject(DomSanitizer);
    registry.addSvgIconResolver((name) =>
      sanitizer.bypassSecurityTrustResourceUrl(`icons/${name}.svg`),
    );
  });
}

/**
 * A 20px line icon that takes its colour from the surrounding text. Always
 * decorative (MatIcon sets aria-hidden): the label next to it says what it
 * means.
 */
@Component({
  selector: 'app-icon',
  imports: [MatIcon],
  styleUrl: './icon.css',
  templateUrl: './icon.html',
  host: { class: 'inline-flex shrink-0' },
})
export class Icon {
  readonly name = input.required<IconName>();
}
