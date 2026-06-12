import { AsyncPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser';
import { type Observable, switchMap, map } from 'rxjs';
import { IconService } from './icon.service';

@Component({
  selector: 'app-icon',
  imports: [AsyncPipe],
  templateUrl: './icon.html',
  styleUrl: './icon.css'
})
export class Icon {
  public name = input.required<string>();

  private readonly _iconService = inject(IconService);
  private readonly _sanitizer = inject(DomSanitizer);

  protected readonly svg$: Observable<SafeHtml> = toObservable(this.name).pipe(
    switchMap((name) => this._iconService.load(name)),
    map((svg) => this._sanitizer.bypassSecurityTrustHtml(svg))
  );
}
