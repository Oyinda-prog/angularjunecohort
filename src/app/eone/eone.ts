import { Component } from '@angular/core';
import { Etwo } from '../etwo/etwo';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-eone',
  imports: [Etwo, FormsModule],
  templateUrl: './eone.html',
  styleUrl: './eone.css'
})
export class Eone {
  constructor(public router:Router){}
msg=''
data=''
receive(data:string){
  console.log(data);
  
 this.data=data
}
ngOnInit(){
  localStorage.setItem('set',JSON.stringify({name:'Oyindamola',age:10  }))
}
remove(){
  localStorage.removeItem('set')
  this.router.navigate(['/signup'])
}
}
