import { Component } from '@angular/core';
import { LogImpurePipe, LogPurePipe } from '../../pipes/console-log.pipe';

@Component({
  selector: 'app-pure-vs-impure',
  imports: [LogPurePipe, LogImpurePipe],
  templateUrl: './pure-vs-impure.component.html'
})
export class PureVsImpureComponent {
  /**
   * We intentionally keep this value stable to show the key difference:
   * - Pure pipe: transform() runs once and then stops (inputs unchanged).
   * - Impure pipe: transform() runs again and again on ANY change detection.
   */
  readonly stableValue = 'John Doe';

  labelPure = 'pureDemo';
  labelImpure = 'impureDemo';

  togglePureLabel(): void {
    this.labelPure = this.labelPure === 'pureDemo' ? 'pureDemoAlt' : 'pureDemo';
  }
}

