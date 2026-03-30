import { Component } from '@angular/core';
import { JsonPipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-pipes-intro',
  imports: [UpperCasePipe, LowerCasePipe, JsonPipe, TitleCasePipe],
  templateUrl: './pipes-intro.component.html'
})
export class PipesIntroComponent {
  readonly raw = {
    customerName: 'JoHn DoE',
    status: 'in progress',
    createdAtIso: '2026-03-30T10:30:00.000Z'
  } as const;
}

