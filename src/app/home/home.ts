import { Component, signal } from '@angular/core';
import { Greating } from '../components/greating/greating';
import { CounterComponent } from '../components/counter-component/counter-component';

@Component({
  selector: 'app-home',
  imports: [Greating,CounterComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
    HomeMessage=signal('hello world from home component');
    keyUpHandler(event: KeyboardEvent) {
      console.log(`User pressed key: ${event.key} Key`);
    }
}
