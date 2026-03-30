import { Injectable } from '@angular/core';
import { Observable, map, timer } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LiveClockService {
  /**
   * Emits the current time every second.
   * Intended to be consumed via the async pipe (no manual subscription).
   */
  readonly now$: Observable<Date> = timer(0, 1000).pipe(map(() => new Date()));
}

