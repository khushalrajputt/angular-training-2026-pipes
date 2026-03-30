import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DEMO_USER } from '../../constants/demo-data';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-custom-pipes',
  imports: [FormsModule, TruncatePipe],
  templateUrl: './custom-pipes.component.html'
})
export class CustomPipesComponent {
  readonly bio = DEMO_USER.bio;

  limit = 50;
  suffix = '…';
}

