import { Component, input, output } from '@angular/core';
import { TodoTypes } from '../../model/todo.type';
import { HighlightCompeletedTodo } from '../../directives/highlight-compeleted-todo';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-todos-items',
  imports: [HighlightCompeletedTodo,UpperCasePipe],
  templateUrl: './todos-items.html',
  styleUrl: './todos-items.scss'
})
export class TodosItems {
  todo=input.required<TodoTypes>();
  todoToggle=output<TodoTypes>();


  todoClicked(){
    this.todoToggle.emit(this.todo());
  }
}
