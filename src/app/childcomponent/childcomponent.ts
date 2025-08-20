import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-childcomponent',
  imports: [FormsModule,CommonModule],
  templateUrl: './childcomponent.html',
  styleUrl: './childcomponent.css'
})
export class Childcomponent {
@Input() public fname:any;
@Output() public msgevent=new EventEmitter()
public msg=''
firstname=""
email=''
send(){
  let x=90
  this.msgevent.emit(this.msg);
  this.msg=''
  // console.log(this.msg);
  
}
submitform(formone:any){
  if(formone.invalid){
    console.log(`form is invalid.${formone}`);
    
  }
  else{
    console.log('valid form');
    
  }
}


}
