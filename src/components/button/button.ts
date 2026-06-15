import { Component, computed, input } from '@angular/core';
import { type BUTTON_SIZE, type BUTTON_TYPE } from './constants/button.constant';
import { type TValueOf, type TOptional } from '@/core/models/utility.model';

@Component({
  selector: 'button[app-button]',
  templateUrl: './button.html',
  styleUrl: './button.css',
  host: {
    '[class]': 'hostClasses()'
  }
})
export class Button {
  public text = input<TOptional<string>>();
  public buttonType = input<TValueOf<typeof BUTTON_TYPE>>('primary');
  public buttonSize = input<TValueOf<typeof BUTTON_SIZE>>('md');

  protected readonly hostClasses = computed(() => ({
    btn: true,
    [this.buttonType()]: true,
    [this.buttonSize()]: true
  }));
}
