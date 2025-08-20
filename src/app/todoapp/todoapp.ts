import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../services/todo';

@Component({
  selector: 'app-todoapp',
  imports: [FormsModule,CommonModule],
  templateUrl: './todoapp.html',
  styleUrl: './todoapp.css'
})
export class Todoapp {
  constructor(public todoservice:Todo){}
public tasktime=''
public task=''
public todoarray:any=[]

ngOnInit(){
  this.todoservice.ngOnInit()
this.todoarray=JSON.parse(localStorage.getItem('savetodo') || '[]');
}
createtodo(){
  // console.log(this.task);
  
  let todoobj={
    tasktime:this.tasktime,
    task:this.task
  }
this.todoarray.push(todoobj)
console.log(this.todoarray);
localStorage.setItem('savetodo',JSON.stringify(this.todoarray))

}
public del(i:number){
this.todoservice.deletetodo(i)
this.todoarray=JSON.parse(localStorage.getItem('savetodo') || '[]')


}

}
