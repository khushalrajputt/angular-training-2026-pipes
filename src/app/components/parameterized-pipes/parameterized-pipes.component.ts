import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, PercentPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CURRENCY_CODES, DATE_FORMATS, DEMO_USER } from '../../constants/demo-data';

type CurrencyCode = (typeof CURRENCY_CODES)[number];

@Component({
  selector: 'app-parameterized-pipes',
  imports: [FormsModule, DatePipe, CurrencyPipe, PercentPipe],
  templateUrl: './parameterized-pipes.component.html'
})
export class ParameterizedPipesComponent {
  readonly user = DEMO_USER;

  readonly dateFormats = DATE_FORMATS;
  readonly currencyCodes: readonly CurrencyCode[] = CURRENCY_CODES;

  selectedDateFormat: keyof typeof DATE_FORMATS = 'medium';
  selectedCurrency: CurrencyCode = 'INR';
}

