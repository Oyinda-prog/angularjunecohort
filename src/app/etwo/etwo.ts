import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-etwo',
  imports: [FormsModule],
  templateUrl: './etwo.html',
  styleUrl: './etwo.css'
})
export class Etwo {
  public msg=''
@Input() public receivemsg=''
@Output() public event=new EventEmitter()

sendmsg(){
  console.log(this.msg);
  
  this.event.emit(this.msg)
}
}
