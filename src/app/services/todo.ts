import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Todo {
  public todoarray:any=[]
 public ind:any
 public behavior=new BehaviorSubject('I am going to the market')
  constructor() { }
  ngOnInit(){
    
    this.todoarray=JSON.parse(localStorage.getItem('savetodo') || '[]')
    return this.todoarray
    // console.log(this.todoarray);
    
  }
  public deletetodo(index:number){
  
  this.ngOnInit() 
   
  this.todoarray.splice(index,1)

   
  localStorage.setItem('savetodo',JSON.stringify(this.todoarray))


  }
  public alltodo(){
    return this.todoarray 
  }
  
}
