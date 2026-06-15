import { Component, input } from '@angular/core';
import { type TPrettify } from '@/core/models/utility.model';

@Component({
  selector: 'app-input',
  templateUrl: './input.html',
  styleUrl: './input.css'
})
export class Input {
  public props = input<TPrettify<HTMLInputElement>>();
  public label = input<string>();
}
