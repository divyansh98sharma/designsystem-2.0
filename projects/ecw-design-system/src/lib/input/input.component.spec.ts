import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EcwInputComponent } from './input.component';

describe('EcwInputComponent', () => {
  let fixture: ComponentFixture<EcwInputComponent>;
  let component: EcwInputComponent;
  let host: HTMLElement;

  const q = (sel: string) => host.querySelector(sel) as HTMLElement | null;
  const qa = (sel: string) => Array.from(host.querySelectorAll(sel));
  const nativeInput = () => q('.ecw-input__control') as HTMLInputElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [EcwInputComponent] });
    fixture = TestBed.createComponent(EcwInputComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('creates', () => {
    expect(component).toBeTruthy();
  });

  it('reflects orientation onto the host (drives the layout CSS)', () => {
    expect(host.getAttribute('data-orientation')).toBe('vertical');
    fixture.componentRef.setInput('orientation', 'horizontal');
    fixture.detectChanges();
    expect(host.getAttribute('data-orientation')).toBe('horizontal');
  });

  it('renders the label and links it to the input via for/id', () => {
    expect(q('.ecw-input__label')).toBeNull();
    fixture.componentRef.setInput('label', 'First name');
    fixture.detectChanges();
    const label = q('.ecw-input__label') as HTMLLabelElement;
    expect(label?.textContent?.trim()).toBe('First name');
    expect(label?.getAttribute('for')).toBe(nativeInput().id);
  });

  it('shows the placeholder while empty and no data-filled marker', () => {
    fixture.componentRef.setInput('placeholder', 'Search patients');
    fixture.detectChanges();
    expect(nativeInput().placeholder).toBe('Search patients');
    expect(host.hasAttribute('data-filled')).toBe(false);
  });

  it('mirrors typing into the two-way value model and marks the host filled', () => {
    const input = nativeInput();
    input.value = 'Jane';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(component.value()).toBe('Jane');
    expect(host.hasAttribute('data-filled')).toBe(true);
  });

  it('disables the native input and marks the host disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    expect(nativeInput().disabled).toBe(true);
    expect(host.hasAttribute('data-disabled')).toBe(true);
  });

  describe('clear button', () => {
    it('is absent while empty even when clearable', () => {
      fixture.componentRef.setInput('clearable', true);
      fixture.detectChanges();
      expect(q('.ecw-input__clear')).toBeNull();
    });

    it('appears when clearable and filled, and clears + emits on click', () => {
      const emitted: void[] = [];
      component.cleared.subscribe(() => emitted.push(undefined));
      fixture.componentRef.setInput('clearable', true);
      fixture.componentRef.setInput('value', 'hello');
      fixture.detectChanges();

      const clear = q('.ecw-input__clear') as HTMLButtonElement;
      expect(clear).not.toBeNull();
      clear.click();
      fixture.detectChanges();

      expect(component.value()).toBe('');
      expect(emitted.length).toBe(1);
      expect(host.hasAttribute('data-filled')).toBe(false);
    });
  });

  it('renders leading and trailing icon slots on demand', () => {
    expect(qa('ecw-icon').length).toBe(0);
    fixture.componentRef.setInput('showSearch', true);
    fixture.componentRef.setInput('showChevron', true);
    fixture.detectChanges();
    const names = qa('ecw-icon').map((el) => el.getAttribute('name'));
    expect(names).toContain('search');
    expect(names).toContain('keyboard_arrow_down');
  });

  it('renders multi-select chips with an overflow pill', () => {
    fixture.componentRef.setInput('multiSelect', true);
    fixture.componentRef.setInput('chips', ['Alpha', 'Beta']);
    fixture.componentRef.setInput('chipOverflow', 3);
    fixture.detectChanges();
    const chips = qa('.ecw-input__chip').map((el) => el.textContent?.trim());
    expect(chips).toEqual(['Alpha', 'Beta', '+3']);
  });

  it('wires the inline-error tooltip to the trigger via aria-describedby', () => {
    fixture.componentRef.setInput('showInlineError', true);
    fixture.componentRef.setInput('errorMessage', 'Required field');
    fixture.detectChanges();

    const trigger = q('.ecw-input__error') as HTMLElement;
    const tip = q('.ecw-input__error-tip') as HTMLElement;
    expect(trigger.getAttribute('aria-describedby')).toBe(tip.id);
    expect(tip.textContent?.trim()).toBe('Required field');
  });

  it('renders the trailing button and emits on click', () => {
    const emitted: void[] = [];
    component.trailingButtonClick.subscribe(() => emitted.push(undefined));
    fixture.componentRef.setInput('showTrailingButton', true);
    fixture.componentRef.setInput('trailingButtonLabel', 'Go');
    fixture.detectChanges();

    const button = q('.ecw-input__button') as HTMLElement;
    expect(button).not.toBeNull();
    (button.querySelector('button') as HTMLButtonElement).click();
    expect(emitted.length).toBe(1);
  });
});
