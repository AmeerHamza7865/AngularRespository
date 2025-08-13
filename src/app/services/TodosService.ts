import { HttpClient } from '@angular/common/http';
import { inject,Injectable } from '@angular/core';
import { TodoTypes } from '../model/todo.type';


@Injectable({
  providedIn: 'root'
})
export class TodosService {
  http = inject(HttpClient);
//   todoItems:Array<TodoTypes>=[
//     {
//     id:0,
//     userId:1,
//     title:'grocery shopping',
//     completed:false
//   },
//   {
//     id:1,
//     userId:1,
//     title:'Car washing',
//     completed:false
//   },
// ]

getTodosFromAPI(){
  const url=`https://jsonplaceholder.typicode.com/todos`;
  return this.http.get<Array<TodoTypes>>(url);
}

}
