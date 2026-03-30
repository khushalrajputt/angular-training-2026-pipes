import { Component, signal } from '@angular/core';
import { PipesIntroComponent } from './components/pipes-intro/pipes-intro.component';
import { BuiltInPipesComponent } from './components/built-in-pipes/built-in-pipes.component';
import { ParameterizedPipesComponent } from './components/parameterized-pipes/parameterized-pipes.component';
import { PipeChainingComponent } from './components/pipe-chaining/pipe-chaining.component';
import { CustomPipesComponent } from './components/custom-pipes/custom-pipes.component';
import { PureVsImpureComponent } from './components/pure-vs-impure/pure-vs-impure.component';
import { AsyncPipeComponent } from './components/async-pipe/async-pipe.component';

@Component({
  selector: 'app-root',
  imports: [
    PipesIntroComponent,
    BuiltInPipesComponent,
    ParameterizedPipesComponent,
    PipeChainingComponent,
    CustomPipesComponent,
    PureVsImpureComponent,
    AsyncPipeComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Angular Pipes Workshop');
}
