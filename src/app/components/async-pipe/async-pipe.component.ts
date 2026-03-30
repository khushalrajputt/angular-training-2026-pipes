import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { LiveClockService } from '../../services/live-clock.service';
import { QuoteStreamService } from '../../services/quote-stream.service';

@Component({
  selector: 'app-async-pipe',
  imports: [AsyncPipe, DatePipe],
  templateUrl: './async-pipe.component.html'
})
export class AsyncPipeComponent {
  private readonly clock = inject(LiveClockService);
  private readonly quotes = inject(QuoteStreamService);

  readonly now$ = this.clock.now$;
  readonly quote$ = this.quotes.quote$;
}

