import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Behaviorsubject {

  constructor() { }
  public sub=new BehaviorSubject('I work at SQI College of ICT,Ogbomoso')
  public newobj=new BehaviorSubject({name:'Oyindamola', id:1,address:'Ogbomoso'})
}
