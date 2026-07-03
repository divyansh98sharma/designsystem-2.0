import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { EcwInputComponent } from './input.component';

const meta: Meta<EcwInputComponent> = {
  title: 'Components/Input',
  component: EcwInputComponent,
  decorators: [moduleMetadata({ imports: [EcwInputComponent] })],
  argTypes: {
    orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    value: { control: 'text' },
    disabled: { control: 'boolean' },
    showSearch: { control: 'boolean' },
    showCountryCode: { control: 'boolean' },
    countryCode: { control: 'text' },
    clearable: { control: 'boolean' },
    showChevron: { control: 'boolean' },
    showCalendar: { control: 'boolean' },
    showClock: { control: 'boolean' },
    showFavorite: { control: 'boolean' },
    showFilter: { control: 'boolean' },
    showDialpad: { control: 'boolean' },
    showReferral: { control: 'boolean' },
    showLookup: { control: 'boolean' },
    assignToSelf: { control: 'boolean' },
    showIcon: { control: 'boolean' },
    icon: { control: 'text' },
    multiSelect: { control: 'boolean' },
    showInlineError: { control: 'boolean' },
    showTrailingButton: { control: 'boolean' },
    trailingButtonLabel: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'The design-system input field (PE-256861) — a faithful build of the Figma `InputField` ' +
          'mega-component. A bottom-bordered field with an optional label, a real native `<input>`, ' +
          'a leading search / country-code slot, and a trailing region of opt-in affordances ' +
          '(chips, inline-error tooltip, clock, calendar, favorite, filter, dial-pad, referral, a ' +
          'custom icon, "assign to self", look-up dots, clear, chevron) plus an optional trailing ' +
          'button. Empty/Filled/Disabled/Hover map to real runtime state. Colours are hard-coded ' +
          'from Figma pending `--ecw-input-*` design tokens.',
      },
    },
  },
};
export default meta;

type Story = StoryObj<EcwInputComponent>;

/** Interactive playground — toggle every slot from the controls panel. */
export const Playground: Story = {
  args: {
    orientation: 'vertical',
    label: 'Label',
    placeholder: 'Search',
    value: '',
    disabled: false,
    showSearch: true,
    showChevron: true,
    showLookup: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width:420px; padding:24px;">
        <ecw-input
          [orientation]="orientation"
          [label]="label"
          [placeholder]="placeholder"
          [value]="value"
          [disabled]="disabled"
          [showSearch]="showSearch"
          [showCountryCode]="showCountryCode"
          [countryCode]="countryCode"
          [clearable]="clearable"
          [showChevron]="showChevron"
          [showCalendar]="showCalendar"
          [showClock]="showClock"
          [showFavorite]="showFavorite"
          [showFilter]="showFilter"
          [showDialpad]="showDialpad"
          [showReferral]="showReferral"
          [showLookup]="showLookup"
          [assignToSelf]="assignToSelf"
          [showIcon]="showIcon"
          [icon]="icon"
          [multiSelect]="multiSelect"
          [showInlineError]="showInlineError"
          [showTrailingButton]="showTrailingButton"
          [trailingButtonLabel]="trailingButtonLabel"
        />
      </div>
    `,
  }),
};

/** Empty / filled / disabled, plus a hint to hover the field for the warm surface. */
export const States: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:24px; width:420px; padding:24px;">
        <ecw-input label="Empty" placeholder="Search" showSearch showChevron />
        <ecw-input label="Filled" value="Jane Cooper" showSearch clearable showChevron />
        <ecw-input label="Disabled" value="Jane Cooper" disabled showSearch showChevron />
        <small style="color:#717171; font:12px/16px Inter, sans-serif;">
          Hover any field above to see the Figma "Hover" surface (#fbf3e6).
        </small>
      </div>
    `,
  }),
};

/** Vertical (label above) vs horizontal (label inline before the field). */
export const Orientation: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:24px; width:520px; padding:24px;">
        <ecw-input orientation="vertical" label="Vertical" placeholder="Search" showSearch showChevron />
        <ecw-input orientation="horizontal" label="Horizontal" placeholder="Search" showSearch showChevron />
      </div>
    `,
  }),
};

/** The trailing affordance slots, one per row. */
export const Slots: Story = {
  render: () => ({
    template: `
      <div style="display:flex; flex-direction:column; gap:20px; width:420px; padding:24px;">
        <ecw-input label="Search + chevron + look-up" placeholder="Search" showSearch showChevron showLookup />
        <ecw-input label="Calendar" placeholder="Pick a date" showCalendar />
        <ecw-input label="Clock" placeholder="Pick a time" showClock />
        <ecw-input label="Favorite" placeholder="Search" showFavorite />
        <ecw-input label="Filter" placeholder="Search" showFilter />
        <ecw-input label="Dial-pad" placeholder="Extension" showDialpad />
        <ecw-input label="Referral" placeholder="Refer to…" showReferral />
        <ecw-input label="Assign to self" value="Task title" [assignToSelf]="true" />
        <ecw-input label="Custom icon" placeholder="Search" showIcon icon="stethoscope" />
        <ecw-input label="Clearable (filled)" value="Jane Cooper" clearable />
      </div>
    `,
  }),
};

/** Leading country-code selector. */
export const CountryCode: Story = {
  render: () => ({
    template: `
      <div style="width:420px; padding:24px;">
        <ecw-input label="Phone" placeholder="000 000 0000" showCountryCode countryCode="+1" />
      </div>
    `,
  }),
};

/** Multi-select chips with an overflow pill. */
export const MultiSelect: Story = {
  render: () => ({
    props: { chips: ['Cardiology', 'Neurology'] },
    template: `
      <div style="width:520px; padding:24px;">
        <ecw-input
          label="Departments"
          value=" "
          multiSelect
          [chips]="chips"
          [chipOverflow]="3"
          showChevron
        />
      </div>
    `,
  }),
};

/** Inline error — hover / focus the warning icon to reveal the tooltip. */
export const InlineError: Story = {
  render: () => ({
    template: `
      <div style="width:420px; padding:48px 24px;">
        <ecw-input
          label="Email"
          value="not-an-email"
          showInlineError
          errorMessage="Enter a valid email address."
        />
      </div>
    `,
  }),
};

/** Horizontal field with a trailing secondary button. */
export const TrailingButton: Story = {
  render: () => ({
    template: `
      <div style="width:560px; padding:24px;">
        <ecw-input
          orientation="horizontal"
          label="Invite"
          placeholder="name@clinic.com"
          showTrailingButton
          trailingButtonLabel="Send"
        />
      </div>
    `,
  }),
};
