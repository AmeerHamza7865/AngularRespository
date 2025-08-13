import { Component, inject, OnInit, signal } from '@angular/core';
import {TodosService} from '../services/TodosService'
import { TodoTypes } from '../model/todo.type';
import { catchError } from 'rxjs';

@Component({
  selector: 'app-todos',
  imports: [],
  templateUrl: './todos.html',
  styleUrl: './todos.scss'
})


export class Todos implements OnInit {
  todosService = inject(TodosService);
  todos: TodoTypes[] = []; // Initialize with empty array
  todosItems=signal<Array<TodoTypes>>([]);
  ngOnInit(): void {


    this.todosService
    .getTodosFromAPI()
    .pipe(
      catchError((err)=>{
        console.error(err);
      throw err;
      })
    )
    .subscribe((todo)=>{
      this.todosItems.set(todo);
     
    })


   
  }
}
