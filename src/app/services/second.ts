import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Second {

  constructor() { }
   public newobj=new BehaviorSubject({name:'', id:0,address:''})
}
