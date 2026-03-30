import { Pipe, PipeTransform } from '@angular/core';

type TruncateOptions = {
  readonly limit: number;
  readonly suffix: string;
};

const DEFAULTS: TruncateOptions = {
  limit: 40,
  suffix: '…'
};

@Pipe({
  name: 'truncate'
})
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined, limit = DEFAULTS.limit, suffix = DEFAULTS.suffix): string {
    const text = (value ?? '').trim();
    if (!text) return '';

    const safeLimit = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : DEFAULTS.limit;
    if (text.length <= safeLimit) return text;

    return `${text.slice(0, safeLimit)}${suffix}`;
  }
}

