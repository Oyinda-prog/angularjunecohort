import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class User {

  public userarray:any[]=[]
  constructor() { }
ngOnInit()
{
  this.userarray=this.getuser();
  console.log(this.userarray);
} 
 receiveuser(user:any){
   this.userarray.push(user) 
  localStorage.setItem('anguser', JSON.stringify(this.userarray));
    // return user
console.log(localStorage['anguser']);

  }
  getuser(){
    return JSON.parse(localStorage.getItem('anguser') || '[]');
  }
  // public receiveuser(user:any) {
  //   // console.log('User received:', user);
  //   this.userarray.push(user);
  //   console.log('Current user array:', this.userarray);
  //   localStorage.setItem('anguser', JSON.stringify(this.userarray));
    

  }
  

