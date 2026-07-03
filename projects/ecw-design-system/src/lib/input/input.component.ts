import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  model,
  output,
} from '@angular/core';
import { EcwIconComponent, EcwIconSource } from '../icon/icon.component';
import { EcwTooltipComponent } from '../tooltip/tooltip.component';
import { EcwButtonComponent } from '../button/button.component';

let nextId = 0;

/** Orientation of the label relative to the field (Figma `orientation`). */
export type EcwInputOrientation = 'vertical' | 'horizontal';

/**
 * `<ecw-input>` — the design-system input field (Jira PE-256861).
 *
 * A faithful reproduction of the Figma `InputField` mega-component: a bottom-bordered
 * field with an optional label (above in `vertical`, beside in `horizontal`), a real
 * native `<input>` for text entry, and the full set of Figma slots — a leading search
 * icon and/or country code, and a trailing region of opt-in affordances (multi-select
 * chips, inline-error warning + tooltip, clock, calendar, favorite, filter, dialpad,
 * referral, a custom icon, an "assign to self" chip, look-up dots, a clear button, a
 * chevron) plus an optional trailing button.
 *
 * The Figma variant matrix maps to real runtime state rather than static props:
 * - **Empty vs Filled** is derived from `value` (empty → placeholder, filled → text).
 * - **Disable** is the `disabled` input (native — removed from the tab order).
 * - **Hover** is a real CSS `:hover` (the surface warms to `#fbf3e6`); the clear
 *   button surfaces on hover when the field is `clearable` and has a value.
 *
 * Icons render via `<ecw-icon>`; the trailing button via `<ecw-button>`; the inline
 * error tip via `<ecw-tooltip>` — so the component composes the existing primitives.
 *
 * NOTE ON TOKENS: the Figma `InputField` colours are raw hex (the design team has not
 * yet published `--ecw-input-*` component tokens), so the colours here are hard-coded
 * per that gap. Spacing / radius / typography still reference the shared token layer.
 */
@Component({
  selector: 'ecw-input',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [EcwIconComponent, EcwTooltipComponent, EcwButtonComponent],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss',
  host: {
    class: 'ecw-input',
    '[attr.data-orientation]': 'orientation()',
    '[attr.data-disabled]': 'disabled() ? "" : null',
    '[attr.data-filled]': 'value() ? "" : null',
  },
})
export class EcwInputComponent {
  /* ----- structure ----- */

  /** Label placement: `vertical` (above) or `horizontal` (inline before the field). */
  readonly orientation = input<EcwInputOrientation>('vertical');

  /** Visible label text. Omit to hide the label (Figma `label=false`). */
  readonly label = input<string>();

  /** Placeholder shown while empty. */
  readonly placeholder = input('Search');

  /** Field value. Two-way bindable: `[(value)]`. Non-empty → the Figma "Filled" state. */
  readonly value = model('');

  /** Disables the field (native — removed from the tab order). */
  readonly disabled = input(false, { transform: booleanAttribute });

  /** Native input `name` (for form submission). */
  readonly name = input<string>();

  /** Accessible label when no visible `label` is provided. */
  readonly ariaLabel = input<string>();

  /** Stable id linking the label and the native input. */
  readonly inputId = input<string>(`ecw-input-${nextId++}`);

  /* ----- leading ----- */

  /** Leading search icon. */
  readonly showSearch = input(false, { transform: booleanAttribute });

  /** Leading country-code selector (`+1` + chevron). */
  readonly showCountryCode = input(false, { transform: booleanAttribute });

  /** Country dial code shown when {@link showCountryCode} is set. */
  readonly countryCode = input('+1');

  /* ----- trailing affordances (Figma slots) ----- */

  /** Clear ("×") button — surfaces on hover once the field has a value. */
  readonly clearable = input(false, { transform: booleanAttribute });

  /** Trailing chevron (dropdown affordance). */
  readonly showChevron = input(false, { transform: booleanAttribute });

  /** Trailing calendar icon. */
  readonly showCalendar = input(false, { transform: booleanAttribute });

  /** Trailing clock (schedule) icon. */
  readonly showClock = input(false, { transform: booleanAttribute });

  /** Trailing favorite (star) icon. */
  readonly showFavorite = input(false, { transform: booleanAttribute });

  /** Trailing filter icon. */
  readonly showFilter = input(false, { transform: booleanAttribute });

  /** Trailing dial-pad icon. */
  readonly showDialpad = input(false, { transform: booleanAttribute });

  /** Trailing referral icon. */
  readonly showReferral = input(false, { transform: booleanAttribute });

  /** Trailing look-up (more-horizontal dots) icon. */
  readonly showLookup = input(false, { transform: booleanAttribute });

  /** Trailing "assign to self" chip (`Me`). */
  readonly assignToSelf = input(false, { transform: booleanAttribute });

  /** A custom trailing icon (the Figma "dummy"/`changeIcon` slot). */
  readonly showIcon = input(false, { transform: booleanAttribute });

  /** Name of the custom trailing icon when {@link showIcon} is set. */
  readonly icon = input('circle');

  /** Icon set the custom trailing icon resolves from. */
  readonly iconSource = input<EcwIconSource>('material');

  /* ----- multi-select chips ----- */

  /** Render selected values as chips (Figma `multiSelect`). */
  readonly multiSelect = input(false, { transform: booleanAttribute });

  /** Chip labels shown when {@link multiSelect} is set. */
  readonly chips = input<string[]>([]);

  /** Overflow count shown as a trailing `+N` chip (0 hides it). */
  readonly chipOverflow = input(0);

  /* ----- inline error ----- */

  /** Trailing warning icon that reveals {@link errorMessage} in a tooltip on hover/focus. */
  readonly showInlineError = input(false, { transform: booleanAttribute });

  /** Message shown in the inline-error tooltip. */
  readonly errorMessage = input('A simple text popup tip.');

  /* ----- trailing button ----- */

  /** Trailing secondary button (Figma `showButtonTailing`, horizontal orientation). */
  readonly showTrailingButton = input(false, { transform: booleanAttribute });

  /** Label of the trailing button. */
  readonly trailingButtonLabel = input('Button');

  /* ----- outputs ----- */

  /** Emits when the clear button is pressed (after the value is cleared). */
  readonly cleared = output<void>();

  /** Emits when the "assign to self" chip is pressed. */
  readonly assignSelf = output<void>();

  /** Emits when the trailing button is pressed. */
  readonly trailingButtonClick = output<void>();

  /** Stable id for the inline-error tooltip (for `aria-describedby`). */
  protected errorTipId(): string {
    return `${this.inputId()}-error`;
  }

  /** Mirror native input into the two-way `value` model. */
  protected onInput(event: Event): void {
    this.value.set((event.target as HTMLInputElement).value);
  }

  /** Clear the value and refocus the field. */
  protected onClear(input: HTMLInputElement): void {
    this.value.set('');
    this.cleared.emit();
    input.focus();
  }
}
