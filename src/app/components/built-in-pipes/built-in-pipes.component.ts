import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, JsonPipe, LowerCasePipe, PercentPipe, UpperCasePipe } from '@angular/common';
import { DEMO_USER } from '../../constants/demo-data';

@Component({
  selector: 'app-built-in-pipes',
  imports: [DatePipe, UpperCasePipe, LowerCasePipe, CurrencyPipe, PercentPipe, JsonPipe],
  templateUrl: './built-in-pipes.component.html'
})
export class BuiltInPipesComponent {
  readonly user = DEMO_USER;
  readonly serverPayload = {
    userId: DEMO_USER.id,
    featureFlags: { pipesDemo: true, asyncDemo: true },
    roles: ['trainee', 'admin-view']
  } as const;
}

