import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { type Observable, of, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class IconService {
  private readonly _http = inject(HttpClient);
  private readonly _cache = new Map<string, string>();

  public load(name: string): Observable<string> {
    const cached = this._cache.get(name);
    if (cached !== undefined) return of(cached);

    return this._http
      .get(`/icons/${name}.svg`, { responseType: 'text' })
      .pipe(tap((svg) => this._cache.set(name, svg)));
  }
}
