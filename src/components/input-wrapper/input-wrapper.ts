import { Component, input } from '@angular/core';

@Component({
  selector: 'app-input-wrapper',
  imports: [],
  templateUrl: './input-wrapper.html',
  styleUrl: './input-wrapper.css'
})
export class InputWrapper {
  public id = input<string>('');
  public label = input<string>('');
  public error = input<string>('');
  public disabled = input<boolean>(false);
}
