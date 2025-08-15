import { Pipe, PipeTransform } from '@angular/core';
import { TodoTypes } from '../model/todo.type';

@Pipe({
  name: 'filterTodos'
})
export class FilterTodosPipe implements PipeTransform {

  transform(todos: TodoTypes[], searchTerm:string): TodoTypes[] {
   if(!searchTerm){
     return todos;
   }
   const text= searchTerm.toLowerCase();
   return todos.filter(todo=>{
    return todo.title.toLocaleLowerCase().includes(text);
   })

  }

}
