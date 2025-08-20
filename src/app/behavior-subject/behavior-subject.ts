import { Component } from '@angular/core';
import { Behaviorsubject } from '../services/behaviorsubject';

import { Secondcomponent } from '../secondcomponent/secondcomponent';
import { Second } from '../services/second';

@Component({
  selector: 'app-behavior-subject',
  imports: [Secondcomponent],
  templateUrl: './behavior-subject.html',
  styleUrl: './behavior-subject.css'
})
export class BehaviorSubject {
  public student:any
constructor(public beh:Behaviorsubject , public std:Second){}
ngOnInit(){
  // console.log(this.beh.behaviorsubject);
  // this.beh.sub.subscribe((data)=>{
  //   console.log(data);
    
  // })

  this.std.newobj.subscribe((data)=>{
this.student=data
  })
}

changeBehavior(){
  let obj={
    name:"Owolabi",
    id:3,
    address:'Iwo'
  }
 this.std.newobj.next(obj)
}
}
