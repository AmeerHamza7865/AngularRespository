import { Component, inject, OnInit, signal } from '@angular/core';
import {TodosService} from '../services/TodosService'
import { TodoTypes } from '../model/todo.type';
import { catchError } from 'rxjs';
import { TodosItems } from '../components/todos-items/todos-items';
import { FormsModule } from '@angular/forms';
import { FilterTodosPipe } from '../pipes/filter-todos-pipe';

@Component({
  selector: 'app-todos',
  imports: [TodosItems,FormsModule,FilterTodosPipe],
  templateUrl: './todos.html',
  styleUrl: './todos.scss'
})


export class Todos implements OnInit {
  todosService = inject(TodosService);
  todos: TodoTypes[] = []; // Initialize with empty array
  todosItems=signal<Array<TodoTypes>>([]);
  searchTerm=signal('');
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

  updateTodoItem(todoItem: TodoTypes) {
    this.todosItems.update((todos)=>{
      return todos.map((todo)=>{

        if( todo.id===todoItem.id){
          return{
            ...todo,
            completed:!todo.completed
          }
        } 


        return todo;
      })
    })
  }

}
