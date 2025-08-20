import { Component } from '@angular/core';
import { Second } from '../services/second';

@Component({
  selector: 'app-secondcomponent',
  imports: [],
  templateUrl: './secondcomponent.html',
  styleUrl: './secondcomponent.css'
})
export class Secondcomponent {
  public student:any
constructor(public std:Second){}
ngOnInit(){
  this.std.newobj.subscribe((data)=>{
    // console.log(data);
    this.student=data
    console.log(this.student);
    
  })
}
}
