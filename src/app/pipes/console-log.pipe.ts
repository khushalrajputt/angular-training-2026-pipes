import { Pipe, PipeTransform } from '@angular/core';

type UnknownRecord = Record<string, unknown>;

/**
 * PURE pipe (default):
 * - `transform()` runs only when any input reference changes.
 * - Great for performance, but should stay side-effect free in real apps.
 */
@Pipe({ name: 'logPure' })
export class LogPurePipe implements PipeTransform {
  transform<T>(value: T, label = 'logPure'): T {
    // For training only: demonstrate when pure pipes execute.
    // In production, avoid side effects inside pipes.
    console.log('--------------------------------------------------');
    console.log(`[${label}] pure pipe transform() called`, value);
    console.log('--------------------------------------------------');
    return value;
  }
}

/**
 * IMPURE pipe:
 * - `transform()` runs on every change detection cycle.
 * - This can be expensive; use sparingly.
 */
@Pipe({ name: 'logImpure', pure: false })
export class LogImpurePipe implements PipeTransform {
  transform<T>(value: T, label = 'logImpure'): T {
    console.log(`[${label}] impure pipe transform() called`, value);
    return value;
  }
}

