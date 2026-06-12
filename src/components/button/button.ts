import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';
import { type BUTTON_SIZE, type BUTTON_TYPE } from './constants/button.constant';
import { type TValueOf, type TOptional } from '@/core/models/utility.model';

@Component({
  selector: 'app-button',
  imports: [NgClass],
  templateUrl: './button.html',
  styleUrl: './button.css'
})
export class Button {
  public text = input<TOptional<string>>();
  public buttonType = input<TValueOf<typeof BUTTON_TYPE>>('primary');
  public buttonSize = input<TValueOf<typeof BUTTON_SIZE>>('md');
}
