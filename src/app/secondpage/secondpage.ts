import { Component } from '@angular/core';
import { Todo } from '../services/todo';
import { Settings } from '../settings/settings';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-secondpage',
  imports: [Settings,CommonModule,FormsModule],
  templateUrl: './secondpage.html',
  styleUrl: './secondpage.css'
})
export class Secondpage {
  constructor(public todoser:Todo){}
  public beh=''
  newmsg=''
  msg=''

ngOnInit(){
console.log(this.todoser.behavior.value);
this.todoser.behavior.subscribe((data)=>{
  console.log(data);
  this.newmsg=data
})



}
changemsg(){
  this.todoser.behavior.next(this.msg)
}
}
