import { Component, input } from '@angular/core';

@Component({
  selector: 'app-greating',
  imports: [],
  templateUrl: './greating.html',
  styleUrl: './greating.scss'
})
export class Greating {
  message=input('Default Hello helo')
}
