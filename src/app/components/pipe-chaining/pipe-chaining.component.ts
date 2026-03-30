import { Component } from '@angular/core';
import { DatePipe, SlicePipe, UpperCasePipe } from '@angular/common';
import { DEMO_USER } from '../../constants/demo-data';

@Component({
  selector: 'app-pipe-chaining',
  imports: [UpperCasePipe, SlicePipe, DatePipe],
  templateUrl: './pipe-chaining.component.html'
})
export class PipeChainingComponent {
  readonly user = DEMO_USER;
  readonly message = 'angular pipes are simple and powerful';
}

