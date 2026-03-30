import { Injectable } from '@angular/core';
import { Observable, map, timer } from 'rxjs';

const QUOTES: readonly string[] = [
  'Pipes make templates readable and consistent.',
  'Built-in pipes cover most UI formatting needs.',
  'Custom pipes are great for reusable view logic.',
  'Pure pipes are fast, but rely on immutable inputs.',
  'Async pipe handles subscribe + unsubscribe for you.'
];

@Injectable({ providedIn: 'root' })
export class QuoteStreamService {
  /**
   * Simulates "live server updates" by emitting a quote every 2.5 seconds.
   */
  readonly quote$: Observable<string> = timer(0, 2500).pipe(map((i) => QUOTES[i % QUOTES.length]));
}

