import { Component } from '@angular/core';
import { Todo } from '../services/todo';
import { BehaviorSubject } from '../behavior-subject/behavior-subject';

@Component({
  selector: 'app-settings',
  imports: [],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings {
constructor(public ser:Todo , public behavior:BehaviorSubject ){}
public dat=''
ngOnInit(){
  // this.ser.behavior.subscribe((data)=>{
  //   console.log(data);
  //   this.dat=data

    
  // })
  this.behavior.beh.sub.subscribe((data)=>{
    console.log(data);
    
  })
  // this.behavior.beh.newobj.subscribe((data)=>{
  //   console.log(data);

    
  // })
  
}
}
